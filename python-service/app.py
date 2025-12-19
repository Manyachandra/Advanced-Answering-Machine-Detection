"""
Python FastAPI service for AMD detection using Hugging Face models
"""
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import io
import wave
import numpy as np
from transformers import pipeline
import logging
import os
from typing import Optional

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="AMD ML Service")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Hugging Face model
model_name = "jakeBland/wav2vec-vm-finetune"
classifier = None

try:
    logger.info(f"Loading model: {model_name}")
    classifier = pipeline(
        "audio-classification",
        model=model_name,
        device=-1,  # Use CPU, change to 0 for GPU if available
    )
    logger.info("Model loaded successfully")
except Exception as e:
    logger.error(f"Failed to load model: {e}")
    logger.warning("AMD predictions will fail until model is loaded")


def process_audio(audio_bytes: bytes) -> dict:
    """
    Process audio bytes and return AMD prediction
    
    Args:
        audio_bytes: Raw audio bytes (WAV format expected)
        
    Returns:
        dict with 'label' and 'confidence' keys
    """
    if classifier is None:
        raise HTTPException(
            status_code=503,
            detail="Model not loaded. Please check service logs."
        )
    
    try:
        # Convert bytes to format expected by pipeline
        # The pipeline expects audio as numpy array or file path
        audio_io = io.BytesIO(audio_bytes)
        
        # Run inference
        predictions = classifier(audio_io)
        
        # Extract top prediction
        # Model returns: [{'label': 'voicemail', 'score': 0.95}, ...]
        if predictions and len(predictions) > 0:
            top_pred = predictions[0]
            label = top_pred.get("label", "unknown")
            confidence = top_pred.get("score", 0.5)
            
            # Normalize label (model may return 'voicemail', we want 'machine')
            if label == "voicemail":
                label = "machine"
            elif label not in ["human", "machine"]:
                label = "human"  # Default to human if unclear
            
            return {
                "label": label,
                "confidence": float(confidence),
                "all_predictions": predictions,
            }
        else:
            return {
                "label": "unknown",
                "confidence": 0.5,
            }
            
    except Exception as e:
        logger.error(f"Error processing audio: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Error processing audio: {str(e)}"
        )


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "ok",
        "model_loaded": classifier is not None,
        "model": model_name if classifier else None,
    }


@app.get("/health")
async def health():
    """Health check with model status"""
    return {
        "status": "healthy" if classifier else "degraded",
        "model_loaded": classifier is not None,
    }


@app.post("/predict")
async def predict_amd(file: UploadFile = File(...)):
    """
    Predict if audio contains human or voicemail/machine
    
    Accepts audio file (WAV format recommended)
    Returns JSON with 'label' ('human' or 'machine') and 'confidence'
    """
    try:
        # Read audio file
        audio_bytes = await file.read()
        
        if len(audio_bytes) == 0:
            raise HTTPException(status_code=400, detail="Empty audio file")
        
        # Process audio
        result = process_audio(audio_bytes)
        
        return JSONResponse(content=result)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )


@app.post("/predict-base64")
async def predict_amd_base64(data: dict):
    """
    Predict from base64 encoded audio
    
    Body: {"audio": "base64_string", "format": "wav"}
    """
    try:
        audio_b64 = data.get("audio")
        if not audio_b64:
            raise HTTPException(status_code=400, detail="Missing 'audio' field")
        
        import base64
        audio_bytes = base64.b64decode(audio_b64)
        result = process_audio(audio_bytes)
        
        return JSONResponse(content=result)
        
    except Exception as e:
        logger.error(f"Base64 prediction error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)

