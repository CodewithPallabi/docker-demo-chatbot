import os
from pathlib import Path
from dotenv import load_dotenv

config_dir = Path(__file__).resolve().parent

project_root = config_dir.parent

# Path to the .env file in the project root
env_path = project_root / '.env'

if env_path.exists():
    load_dotenv(dotenv_path=env_path)
else:
    load_dotenv()

# Retrieve the API key from environment variables
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

