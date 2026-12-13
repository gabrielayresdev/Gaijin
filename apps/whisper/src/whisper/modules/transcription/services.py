import sqlite3
from whisper.repositories.segments import list_segments
from whisper.repositories.transcriptions import upsert_transcription, Transcription
from faster_whisper import WhisperModel

model_size = "large-v3"

model = WhisperModel(model_size, device="cpu", compute_type="int8")

def transcribe(db: sqlite3.Connection, session_id: int) -> list[Transcription]:
    segments = list_segments(db, session_id)
    results: list[Transcription] = []
    
    for segment in segments: 
        sentences, info = model.transcribe(segment.path, language=segment.transcription.language, beam_size=5)

        transcription = "".join(s.text for s in sentences).strip()
        print(transcription)

        data = Transcription(segment.id, info.language, info.language_probability, transcription)

        upsert_transcription(db, data)
        results.append(data)

    db.commit()

    return results