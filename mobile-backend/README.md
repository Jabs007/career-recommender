# Backend README

## FastAPI Backend for AI Career Roadmap Mobile App

This is the REST API backend that exposes the career recommendation engine for mobile app consumption.

### Quick Start

1. **Install dependencies**:
```bash
pip install -r requirements.txt
```

2. **Run the server**:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### API Documentation

Once the server is running, visit:
- Interactive docs: http://localhost:8000/docs
- Alternative docs: http://localhost:8000/redoc

### Key Endpoints

- `POST /api/v1/recommendations` - Get personalized career recommendations
- `GET /api/v1/departments` - List all departments
- `GET /api/v1/programs/search` - Search for programs
- `GET /api/v1/stats` - Get system statistics

### Configuration

Copy `.env.example` to `.env` and configure as needed:
```bash
cp .env.example .env
```

### Development

The server runs with auto-reload enabled in development mode. Any changes to the code will automatically restart the server.

### Testing

Test the API using the interactive documentation at `/docs` or with curl:

```bash
# Health check
curl http://localhost:8000/

# Get recommendations
curl -X POST http://localhost:8000/api/v1/recommendations \
  -H "Content-Type: application/json" \
  -d '{
    "career_interest": "I want to build mobile apps",
    "kcse_results": {
      "mean_grade": "B+",
      "mathematics": "A-",
      "english": "B+",
      "kiswahili": "B"
    },
    "top_n": 10
  }'
```

### CORS Configuration

The API is configured to allow all origins in development. For production, update the `allow_origins` in `main.py` to specify your mobile app's origin.

### Dependencies

- FastAPI - Modern web framework
- Uvicorn - ASGI server
- Pydantic - Data validation
- Pandas - Data processing
- Scikit-learn - ML models
- NLTK - Natural language processing
