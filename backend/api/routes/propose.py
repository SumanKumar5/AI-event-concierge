import uuid
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from core.database import get_db
from schemas.proposal import Proposal, ProposalRequest, ProposalResponse
from workers.tasks import generate_proposal

router = APIRouter()


@router.post("/propose", response_model=ProposalResponse)
def create_proposal(request: ProposalRequest, db: Session = Depends(get_db)):
    existing = db.query(Proposal).filter(
        Proposal.user_input == request.user_input,
        Proposal.status == "completed"
    ).order_by(Proposal.created_at.desc()).first()

    new_proposal = Proposal(
        id=uuid.uuid4(),
        user_input=request.user_input,
        status="pending"
    )
    db.add(new_proposal)
    db.commit()
    db.refresh(new_proposal)

    generate_proposal.delay(str(new_proposal.id), new_proposal.user_input,
                            existing.venue_name if existing else None)

    return new_proposal
