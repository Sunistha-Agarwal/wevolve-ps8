import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
import sys
import os

# Add parent dir to sys path to import server and existing modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from server import app, get_db
from backend.app.database import Base
import backend.app.models as models

# Setup Test Database
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

# Fixture to create/drop tables
@pytest.fixture(autouse=True)
def run_around_tests():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)

def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"status": "active", "service": "Job Description Generator API"}

def test_generate_jd_flow():
    """
    Test the full generation flow.
    Note: This will actually call the LLM if the API key in llm_model.py is valid.
    If testing without internet/API credits, you might want to mock 'get_text_response'.
    """
    payload = {
        "job_title": "backend",
        "industry_domain": "software",
        "experience_level": "mid",
        "key_skills": ["Python", "FastAPI"],
        "company_culture": "Startup",
        "company": "TestCo",
        "special_requirements": ""
    }
    
    # We will mock the LLM response to save tokens and ensure test stability
    from unittest.mock import patch
    
    mock_response = {
        "A": {"job_header": "Header A"},
        "B": {"job_header": "Header B"},
        "C": {"job_header": "Header C"}
    }
    
    # Patching 'server.get_text_response' to return mock data
    with patch("server.get_text_response", return_value=mock_response):
        response = client.post("/generate", json=payload)
        
        assert response.status_code == 201
        data = response.json()
        assert data["company"] == "TestCo"
        assert "variants" in data
        assert "A" in data["variants"]

def test_get_descriptions():
    # 1. Create a dummy entry directly in DB
    db = TestingSessionLocal()
    dummy_jd = models.JobDescription(
        job_title="frontend",
        company="WebDevs",
        industry_domain="software",
        input_payload={},
        generated_content={"A": "content"}
    )
    db.add(dummy_jd)
    db.commit()
    db.close()

    # 2. Fetch via API
    response = client.get("/descriptions")
    assert response.status_code == 200
    data = response.json()
    assert len(data) > 0
    assert data[0]["job_title"] == "frontend"