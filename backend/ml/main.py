import json
from ml.jd_structure import generate_job_description
from ml.prompting import get_text_response

def process_job_input(input_data):
    """
    Formats the input data and generates job descriptions.
    """
    # Format input for generate_job_description
    print('gone to gen jd')
    formatted_input = generate_job_description(input_data)
    print('6')

    # Call the LLM prompter
    result = get_text_response(formatted_input)
    print('7')

    return result

def main():
    # Example input data
    input_data = {
        "job_title": "Software Engineer",
        "industry_domain": "Information Technology",
        "experience_level": "Mid-level",
        "key_skills": ["Python", "Machine Learning", "API Development"],
        "company_culture": "Innovative and inclusive",
        "company": "Tech Solutions Inc.",
        "special_requirements": "Must be located in the Bay Area"
    }

    # Process the input data
    result = process_job_input(input_data)

    # Print the result
    print("Generated Job Descriptions:")
    print(json.dumps(result, indent=4))

if __name__ == "__main__":
    main()