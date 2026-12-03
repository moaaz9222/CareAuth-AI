# Production Dockerfile for CareAuth AI Backend (Railway / Render / Cloud)
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application codebase
COPY . .

# Create persistent storage directories
RUN mkdir -p /app/uploads

# Expose port (Railway passes $PORT dynamically)
ENV PORT=8000
EXPOSE 8000

# Start command
CMD ["sh", "-c", "python -m uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]
