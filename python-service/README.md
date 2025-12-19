# Python ML Service for AMD

FastAPI service providing Hugging Face model inference for answering machine detection.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Set environment variables (optional):
```bash
export HUGGINGFACE_API_TOKEN=your_token_here
```

3. Run the service:
```bash
python app.py
```

Or with uvicorn:
```bash
uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```

## Docker

Build and run:
```bash
docker build -t amd-ml-service .
docker run -p 8000:8000 amd-ml-service
```

## Endpoints

- `GET /` - Health check
- `GET /health` - Detailed health with model status
- `POST /predict` - Upload audio file for AMD prediction
- `POST /predict-base64` - Send base64 encoded audio

## Usage

```bash
curl -X POST http://localhost:8000/predict \
  -F "file=@audio.wav"
```

Response:
```json
{
  "label": "machine",
  "confidence": 0.95,
  "all_predictions": [...]
}
```

