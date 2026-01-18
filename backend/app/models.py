from sqlalchemy import Column, Integer, String, JSON, DateTime
from sqlalchemy.sql import func
from app.database import Base

class JobDescription(Base):
    __tablename__ = "job_descriptions"

    id = Column(Integer, primary_key=True, index=True)
    job_title = Column(String, index=True)
    company = Column(String)
    industry_domain = Column(String)
    
    # Store the full input payload used to generate it
    input_payload = Column(JSON)
    
    # Store the AI generated result (Variants A, B, C)
    generated_content = Column(JSON)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())