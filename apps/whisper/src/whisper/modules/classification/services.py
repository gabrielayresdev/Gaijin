import sqlite3
from whisper.repositories.segments import list_segments
from whisper.repositories.transcriptions import register_transcription, Transcription
from faster_whisper import WhisperModel, decode_audio

model_size = "large-v3"

model = WhisperModel(model_size, device="cpu", compute_type="int8")

def classify(db: sqlite3.Connection, session_id: int) -> list[Transcription]:
    segments = list_segments(db, session_id)
    results: list[Transcription] = []
    
    for segment in segments: 
        audio = decode_audio(segment.path)
        language, language_probability, _all_language_probs = model.detect_language(audio)

        # transcription = "".join(s.text for s in sentences).strip()

        data = Transcription(segment.id, language, language_probability)

        register_transcription(db, data)
        results.append(data)

    db.commit()

    return results