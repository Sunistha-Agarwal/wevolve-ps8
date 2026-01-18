# mapping_utils.py

import random
from typing import List, Tuple
from ml.skill_mapping import SKILL_RESPONSIBILITIES
from ml.culture_mapping import CULTURE_BENEFITS
from ml.company_mapping import COMPANY_DESCRIPTIONS


# ==================================================
# 1. MAP SKILLS → RESPONSIBILITIES (ROLE AWARE)
# ==================================================
def map_skills_to_responsibilities(
    industry: str,
    role: str,
    skills: List[str],
    max_items: int = 7
) -> List[str]:
    """
    Maps skills to 5-7 responsibility bullets
    using industry + role specific mappings
    """

    responsibilities = []

    role_mapping = (
        SKILL_RESPONSIBILITIES
        .get(industry, {})
        .get(role, {})
    )

    for skill in skills:
        if skill in role_mapping:
            responsibilities.append(
                random.choice(role_mapping[skill])
            )

        if len(responsibilities) >= max_items:
            break

    return responsibilities


# ==================================================
# 2. SPLIT REQUIRED & PREFERRED SKILLS (FIXED)
# ==================================================
def split_required_and_preferred_skills(
    industry: str,
    role: str,
    skills: List[str]
) -> Tuple[List[str], List[str]]:
    """
    Splits skills into Required and Preferred based on whether
    responsibility mappings exist for the given industry + role.
    """

    if not skills:
        return [], []

    role_mapping = SKILL_RESPONSIBILITIES[industry][role]

    required_skills = []
    preferred_skills = []

    for skill in skills:
        if skill in role_mapping:
            required_skills.append(skill)
        else:
            preferred_skills.append(skill)

    



    return required_skills, preferred_skills


# ==================================================
# 3. MAP CULTURE → BENEFITS
# ==================================================
def map_culture_to_benefits(culture: str) -> List[str]:
    """
    Returns benefits based on company culture
    """
    return CULTURE_BENEFITS.get(culture, CULTURE_BENEFITS["default"])


# ==================================================
# 4. COMPANY DESCRIPTION
# ==================================================
def get_company_description(company: str) -> List[str]:
    """
    Returns company description paragraphs
    """
    return [
        text.format(company=company)
        for text in COMPANY_DESCRIPTIONS.get("default", [])
    ]



  

