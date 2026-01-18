from ml.job_templates import JOB_TEMPLATES
from ml.mapping_utils import (
    map_skills_to_responsibilities,
    split_required_and_preferred_skills,
    map_culture_to_benefits,
    get_company_description    
)

def generate_job_description(input_data: dict) -> dict:
    """
    Generates job description for ANY role/industry
    """
    print('came to gen jd')
    industry = input_data["industry_domain"]         # backend / frontend / data / ml / ai
    job_title = input_data["job_title"]
    company = input_data["company"]
    experience_level = input_data["experience_level"]
    skills = input_data["key_skills"]
    culture = input_data["company_culture"]
    special_requirements = input_data["special_requirements"]

    print('step1 done in jd')


    # 1️ Select template dynamically
    template = JOB_TEMPLATES[job_title][experience_level]
    if not template:
     raise ValueError("Invalid industry or experience level")
    print('step2 done in jd')


    # 2️ About role
    about_role = [
        paragraph.format(job_title=job_title, company=company)
        for paragraph in template["about_role"]
    ]
    print('step3 done in jd')

    # 3️ Responsibilities
    responsibilities = map_skills_to_responsibilities(
        industry=industry,
        role=job_title,
        skills=skills
    )
    print('step4 done in jd')

    # 4️ Required & Preferred skills
    required_skills, preferred_skills = split_required_and_preferred_skills(skills=skills,industry=industry,role=job_title)
    print('step5 done in jd')

    # 5️ Benefits
    benefits = map_culture_to_benefits(culture)
    print('step6 done in jd')

    # 6️ Company description
    company_description = get_company_description(company)
    print('step7 done in jd')

    


    return {
        "job_header": template["job_header"].format(
            job_title=job_title,
            company=company
        ),
        "about_role": about_role,
        "key_responsibilities": responsibilities,
        "required_skills": required_skills,
        "preferred_skills": preferred_skills,
        "experience": template["experience"],
        "what_we_offer": benefits,
        "about_company": company_description,
        "special_requirements":special_requirements if special_requirements !=None else print("None")
    }
