import sqlite3
from whisper.repositories.segments import list_segments
from whisper.repositories.transcriptions import upsert_transcription, Transcription
from whisper.core.model import get_model
from whisper.core.config import settings

def transcribe(db: sqlite3.Connection, session_id: int) -> list[Transcription]:
    model = get_model()
    segments = list_segments(db, session_id)
    results: list[Transcription] = []
    
    for segment in segments: 
        audio_path =  (settings.records_dir / segment.path).resolve()
        sentences, info = model.transcribe(audio_path, language=segment.transcription.language, beam_size=5)

        transcription = "".join(s.text for s in sentences).strip()
        print(transcription)

        data = Transcription(segment.id, info.language, info.language_probability, transcription)

        upsert_transcription(db, data)
        results.append(data)

    db.commit()

    return results