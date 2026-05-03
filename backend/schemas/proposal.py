import uuid
from sqlalchemy import Column, String, Text, DateTime, Boolean, Integer
from sqlalchemy.dialects.postgresql import UUID as PGUUID
from sqlalchemy.sql import func
from core.database import Base
from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from uuid import UUID


class Proposal(Base):
    __tablename__ = "proposals"
    id = Column(PGUUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_input = Column(Text, nullable=False)
    venue_name = Column(String, nullable=True)
    location = Column(String, nullable=True)
    estimated_cost = Column(String, nullable=True)
    why_it_fits = Column(Text, nullable=True)
    status = Column(String, default="pending")
    is_saved = Column(Boolean, default=False)
    rating = Column(Integer, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class ProposalRequest(BaseModel):
    user_input: str


class ProposalResponse(BaseModel):
    id: UUID
    user_input: str
    venue_name: Optional[str]
    location: Optional[str]
    estimated_cost: Optional[str]
    why_it_fits: Optional[str]
    status: str
    is_saved: bool
    rating: Optional[int]
    created_at: datetime

    class Config:
        from_attributes = True
