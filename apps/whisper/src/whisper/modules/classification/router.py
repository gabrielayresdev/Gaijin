from fastapi import APIRouter, HTTPException, status
from whisper.modules.classification.services import classify
from whisper.core.database import DB
from whisper.repositories.transcriptions import Transcription

router = APIRouter(tags=["Classification"])

@router.post("/sessions/{session_id}/classify")
def classify_session(session_id: int, db: DB) -> list[Transcription]:
    return classify(db, session_id)