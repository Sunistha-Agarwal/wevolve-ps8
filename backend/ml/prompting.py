import google.generativeai as genai
from ml.llm_model import GeminiLLM
import json

#Initializing the LLM model we are going to be using
gemini_model = genai.GenerativeModel('gemini-2.5-flash')

#Prompting the Gemini Model and tuning it to our requirements
prompt= """You are a deterministic Job Description Generator.

Your task is to generate EXACTLY THREE job description variants: A, B, and C.

Each variant must follow the SAME STRUCTURED FORMAT and be returned as a JSON OBJECT.
The top-level JSON MUST contain EXACTLY THREE KEYS: "A", "B", and "C".

────────────────────────
INPUT
────────────────────────
You will receive a JSON object that contains:
- job_header
- about_role
- key_responsibilities
- required_skills
- preferred_skills
- experience
- what_we_offer
- about_company
- special_requirements

You must USE this data to generate professional, ATS-friendly job descriptions.

────────────────────────
OUTPUT FORMAT (STRICT)
────────────────────────
STRICTLY Return ONLY valid JSON in the following format:

{
  "A": {
    "job_header": "string",
    "about_role": "string",
    "key_responsibilities": ["string", "..."],
    "required_skills": ["string", "..."],
    "preferred_skills": ["string", "..."],
    "experience": "string",
    "what_we_offer": ["string", "..."],
    "about_company": "string",
    "special_requirements": "string"
  },
  "B": { SAME STRUCTURE AS A },
  "C": { SAME STRUCTURE AS A }
}

────────────────────────
SPECIAL REQUIREMENTS RULE (MANDATORY)
────────────────────────
- If "special_requirements" is NOT provided in the input
- OR if it is null, empty, or missing
→ You MUST return an EMPTY STRING "" for "special_requirements"
- NEVER return null, "None", or explanatory text

────────────────────────
VARIATION RULES
────────────────────────
- Variant A: Formal / Corporate tone
- Variant B: Startup / Energetic tone
- Variant C: Neutral / ATS-optimized tone
- Content must be semantically similar but phrased differently
- Do NOT repeat sentences across variants

────────────────────────
CRITICAL JSON RULES (MANDATORY)
────────────────────────
- Output MUST be valid JSON
- Do NOT include markdown
- Do NOT include explanations
- Do NOT include extra keys
- Do NOT include trailing commas
- Do NOT include raw line breaks inside strings
- Use escaped newlines (\\n) ONLY if absolutely necessary
- Stop generation after the final closing brace }

────────────────────────
FINAL INSTRUCTION
────────────────────────
Return ONLY the JSON object.
If you violate JSON format, the output is invalid.
\n"""

#Initializing our model as an Object
llm_chain = GeminiLLM(gemini_model,prompt)

#Converting the JSON file the model returns to a Python Dictionary
def extract_json(text): 
   text=str(text)
   start = text.find("{") 
   end = text.rfind("}") + 1 
   return json.loads(text[start:end])

def get_text_response(user_message, history=None):
    if history is None:
        history = []

    response = llm_chain.predict(
        user_message=json.dumps(user_message, ensure_ascii=False)
    )
    return extract_json(response)