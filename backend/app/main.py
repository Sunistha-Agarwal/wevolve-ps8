from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

# Import your existing ML modules
from ml.main import process_job_input

# Import local backend modules
import app.models as models
import app.schemas as schemas
from app.database import engine, get_db

# Create DB Tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Job Description Generator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/generate", response_model=schemas.JobDescriptionResponse, status_code=status.HTTP_201_CREATED)
def generate_jd(input_data: schemas.JobInputSchema, db: Session = Depends(get_db)):
    """
    Generates 3 variants (A, B, C) of a job description based on inputs.
    Saves the result to the database.
    """
    try:
        # 1. Convert Pydantic model to Dict
        raw_input = input_data.model_dump()
        print('1')

        # 2. Call the ML function to process the input and generate job descriptions
        llm_result = process_job_input(raw_input)
        print('2')
        # 3. Save to Database
        db_jd = models.JobDescription(
            job_title=raw_input["job_title"],
            company=raw_input["company"],
            industry_domain=raw_input["industry_domain"],
            input_payload=raw_input,
            generated_content=llm_result
        )
        db.add(db_jd)
        db.commit()
        db.refresh(db_jd)
        print('3')

        return {
            "id": db_jd.id,
            "job_title": db_jd.job_title,
            "company": db_jd.company,
            "variants": llm_result
        }

    except ValueError as ve:
        raise HTTPException(status_code=400, detail=f"Input Error: {str(ve)}")
        print('4')
    except Exception as e:
        # In production, log this error
        raise HTTPException(status_code=500, detail=f"Generation failed: {str(e)}")
        print('5')

@app.get("/descriptions", response_model=List[schemas.SavedJobResponse])
def get_all_descriptions(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    """
    Retrieve history of generated descriptions.
    """
    jds = db.query(models.JobDescription).offset(skip).limit(limit).all()
    return jds

@app.get("/descriptions/{jd_id}", response_model=schemas.JobDescriptionResponse)
def get_description_by_id(jd_id: int, db: Session = Depends(get_db)):
    """
    Retrieve a specific generated description by ID.
    """
    jd = db.query(models.JobDescription).filter(models.JobDescription.id == jd_id).first()
    if not jd:
        raise HTTPException(status_code=404, detail="Job Description not found")
    
    return {
        "id": jd.id,
        "job_title": jd.job_title,
        "company": jd.company,
        "variants": jd.generated_content
    }

# Health check
@app.get("/")
def read_root():
    return {"status": "active", "service": "Job Description Generator API"}