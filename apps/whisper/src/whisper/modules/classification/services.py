import sqlite3
from whisper.repositories.segments import list_segments
from whisper.repositories.transcriptions import register_transcription, Transcription
from faster_whisper import WhisperModel

model_size = "large-v3"

model = WhisperModel(model_size, device="cpu", compute_type="int8")

def classify(db: sqlite3.Connection, session_id: int):
    segments = list_segments(db, session_id)

    for segment in segments: 
        sentences, info = model.transcribe(segment.path, beam_size=5)

        transcription = "".join(s.text for s in sentences).strip()

        data = Transcription(segment.id, info.language, info.language_probability, transcription)

        register_transcription(db, data)

    db.commit()