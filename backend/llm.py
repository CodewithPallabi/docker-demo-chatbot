from google import genai
from google.genai.errors import APIError
from config import GEMINI_API_KEY

def get_ai_response(prompt: str) -> str:
    """
    Sends a prompt to the Google Gemini Flash API and returns the generated text.
    Handles configuration errors, API errors, and network issues.
    """
    # 1. Verify that the API Key is loaded
    if not GEMINI_API_KEY:
        raise ValueError("GEMINI_API_KEY is missing. Please add it to your .env file.")

    try:
        client = genai.Client(api_key=GEMINI_API_KEY)

        response = client.models.generate_content(
            model="gemini-1.5-flash",
            contents=prompt,
        )
        if not response.text:
            return "No response text returned from the model."
            
        return response.text

    except APIError as e:
        raise RuntimeError(f"Gemini API Error (Status {e.code}): {e.message}") from e
    
    except Exception as e:
        raise RuntimeError(f"Network or system error: {str(e)}") from e
