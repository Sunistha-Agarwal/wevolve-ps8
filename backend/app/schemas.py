from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class JobInputSchema(BaseModel):
    job_title: str = Field(..., example="Backend Engineer")
    industry_domain: str = Field(..., example="software")
    experience_level: str = Field(..., example="mid")
    key_skills: List[str] = Field(..., example=["Python", "FastAPI", "AWS"])
    company_culture: str = Field(..., example="Startup")
    company: str = Field(..., example="TechCorp")
    special_requirements: Optional[str] = Field("", example="Must have valid visa")

class JobDescriptionResponse(BaseModel):
    id: int
    job_title: str
    company: str
    variants: Dict[str, Any] # Holds A, B, C keys

    class Config:
        from_attributes = True

class SavedJobResponse(BaseModel):
    id: int
    job_title: str
    created_at: Any