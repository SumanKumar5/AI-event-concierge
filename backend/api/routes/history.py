from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel

from core.database import get_db
from schemas.proposal import Proposal, ProposalResponse

router = APIRouter()


def get_proposal_or_404(db: Session, proposal_id: str) -> Proposal:
    proposal = db.query(Proposal).filter(Proposal.id == proposal_id).first()
    if not proposal:
        raise HTTPException(status_code=404, detail="Proposal not found")
    return proposal


class RatingRequest(BaseModel):
    rating: int


@router.get("/history", response_model=List[ProposalResponse])
def get_history(
    saved: Optional[bool] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(Proposal)

    if saved is not None:
        query = query.filter(Proposal.is_saved == saved)

    return query.order_by(Proposal.created_at.desc()).all()


@router.get("/propose/{proposal_id}", response_model=ProposalResponse)
def get_proposal(proposal_id: str, db: Session = Depends(get_db)):
    return get_proposal_or_404(db, proposal_id)


@router.delete("/history/{proposal_id}")
def delete_proposal(proposal_id: str, db: Session = Depends(get_db)):
    proposal = get_proposal_or_404(db, proposal_id)

    db.delete(proposal)
    db.commit()

    return {"message": "Proposal deleted successfully"}


@router.patch("/history/{proposal_id}/toggle-save", response_model=ProposalResponse)
def toggle_save(proposal_id: str, db: Session = Depends(get_db)):
    proposal = get_proposal_or_404(db, proposal_id)

    proposal.is_saved = not proposal.is_saved
    db.commit()
    db.refresh(proposal)

    return proposal


@router.patch("/history/{proposal_id}/rate", response_model=ProposalResponse)
def rate_proposal(
    proposal_id: str,
    payload: RatingRequest,
    db: Session = Depends(get_db)
):
    if payload.rating < 1 or payload.rating > 5:
        raise HTTPException(
            status_code=400, detail="Rating must be between 1 and 5")

    proposal = get_proposal_or_404(db, proposal_id)

    proposal.rating = payload.rating
    db.commit()
    db.refresh(proposal)

    return proposal
