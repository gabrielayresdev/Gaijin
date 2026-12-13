from fastapi import APIRouter, HTTPException, status
from whisper.modules.transcription.services import transcribe
from whisper.core.database import DB
from whisper.repositories.transcriptions import Transcription

router = APIRouter(tags=["Transcription"])

@router.post("/sessions/{session_id}/transcribe")
def transcribe_session(session_id: int, db: DB) -> list[Transcription]:
    return transcribe(db, session_id)