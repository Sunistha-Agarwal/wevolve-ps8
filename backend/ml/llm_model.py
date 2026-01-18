import os
import google.generativeai as genai
from app.config import settings



genai.configure(api_key=settings.API_KEY)
from google.generativeai.types import GenerationConfig


class GeminiLLM:
    def __init__(self, model, system_prompt: str):
        self.model = model
        self.system_prompt = system_prompt

    def predict(self, user_message: str) -> str:
        prompt = (
            self.system_prompt.strip()
            + "\n\nINPUT JSON:\n"
            + user_message
            + "\n\nOUTPUT JSON:"
        )

        response = self.model.generate_content(
            prompt,
            generation_config=GenerationConfig(
                temperature=0.1,
                max_output_tokens=4096,
                stop_sequences=['```']
            )
        )

        if not response.candidates:
            raise RuntimeError("No candidates returned by Gemini")

        parts = response.candidates[0].content.parts
        if not parts:
            raise RuntimeError("No content parts returned by Gemini")

        return parts[0].text.strip()


if __name__ == "__main__":
    print("")