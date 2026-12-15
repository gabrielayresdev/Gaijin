import sqlite3
from whisper.repositories.segments import list_segments
from whisper.repositories.transcriptions import upsert_transcription, Transcription
from faster_whisper import decode_audio
from whisper.core.model import get_model
from whisper.core.config import settings
from pathlib import Path

def classify(db: sqlite3.Connection, session_id: int) -> list[Transcription]:
    model = get_model()
    segments = list_segments(db, session_id)
    results: list[Transcription] = []
    
    for segment in segments: 
        audio_path =  (settings.records_dir / segment.path).resolve()
        audio = decode_audio(audio_path)
        language, language_probability, _all_language_probs = model.detect_language(audio)

        # transcription = "".join(s.text for s in sentences).strip()

        data = Transcription(segment.id, language, language_probability)

        upsert_transcription(db, data)
        results.append(data)

    db.commit()

    return results