import json
from celery import Celery
from sqlalchemy.orm import Session
from openai import OpenAI
from core.config import settings
from core.database import SessionLocal
from schemas.proposal import Proposal
from uuid import UUID

celery_app = Celery("tasks", broker=settings.REDIS_URL,
                    backend=settings.REDIS_URL)

client = OpenAI(
    base_url="https://integrate.api.nvidia.com/v1",
    api_key=settings.NVIDIA_API_KEY
)


def get_db_session() -> Session:
    return SessionLocal()


@celery_app.task(bind=True)
def generate_proposal(self, proposal_id: str, user_input: str, previous_venue: str = None):
    db = get_db_session()
    try:
        proposal = db.query(Proposal).filter(
            Proposal.id == UUID(proposal_id)
        ).first()

        exclusion = f'Do NOT suggest "{previous_venue}" as the venue.' if previous_venue else ""

        prompt = f"""
        You are a professional corporate event planner. A client has described their event as follows:
        "{user_input}"

        {exclusion}

        Return a JSON object with exactly these fields:
        {{
            "venue_name": "name of the venue",
            "location": "city and country",
            "estimated_cost": "cost estimate as a string",
            "why_it_fits": "2-3 sentence justification"
        }}

        Return only the JSON object, no markdown, no extra text.
        """

        response = client.chat.completions.create(
            model="meta/llama-3.3-70b-instruct",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=500
        )

        result = json.loads(response.choices[0].message.content.strip())

        if previous_venue and result["venue_name"].lower() == previous_venue.lower():
            proposal.venue_name = previous_venue
            proposal.location = db.query(Proposal).filter(
                Proposal.venue_name == previous_venue
            ).first().location
            proposal.estimated_cost = db.query(Proposal).filter(
                Proposal.venue_name == previous_venue
            ).first().estimated_cost
            proposal.why_it_fits = db.query(Proposal).filter(
                Proposal.venue_name == previous_venue
            ).first().why_it_fits
        else:
            proposal.venue_name = result["venue_name"]
            proposal.location = result["location"]
            proposal.estimated_cost = result["estimated_cost"]
            proposal.why_it_fits = result["why_it_fits"]

        proposal.status = "completed"
        db.commit()

    except Exception as e:
        proposal = db.query(Proposal).filter(
            Proposal.id == UUID(proposal_id)
        ).first()
        if proposal:
            proposal.status = "failed"
            db.commit()
        raise self.retry(exc=e, countdown=5, max_retries=3)

    finally:
        db.close()
