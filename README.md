# Demo Chatbot (Docker + FastAPI + Mock API)

A simple chatbot project built for implementing Docker.

## Tech Stack

- FastAPI
- Google Gemini API
- HTML/CSS/JavaScript
- Docker
- Docker Compose

## Project Structure

```text
Demo_Chatbot/
├── backend/
│   ├── main.py          
│   ├── llm.py           
│   ├── config.py        # Dynamic configuration & environment variables
│   └── requirements.txt 
├── frontend/
│   ├── index.html       
│   ├── style.css        
│   └── script.js        
├── Dockerfile           # Backend container blueprint
├── docker-compose.yml   # Multi-service manager (Backend + Frontend)
├── .env.example         
├── .dockerignore        # Ignoring files and folders when the docker image is building
├── .gitignore          
└── README.md            
```

## Run

```bash
docker compose up --build
```

# It opens,

Frontend:

```
http://localhost:8080
```

Backend Docs:

```
http://localhost:8000/docs
```

## Environment

Create a `.env` file:

```env
GEMINI_API_KEY=your_api_key_here(API Key is not added)
```

---
