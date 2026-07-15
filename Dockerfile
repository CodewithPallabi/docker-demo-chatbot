# used an official lightweight Python image
FROM python:3.12-slim
# set the working directory inside the container
WORKDIR /app
# copied the requirements file from the host into the container
COPY backend/requirements.txt .
# installed the Python packages
RUN pip install --no-cache-dir -r requirements.txt
# copied the rest of the backend files into the container's working directory
COPY backend/ .
# The runtime port of the container
EXPOSE 8000
# Defined the command to start the FastAPI server
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
