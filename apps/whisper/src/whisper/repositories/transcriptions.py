import sqlite3
from dataclasses import dataclass, asdict

@dataclass
class Transcription:
    segment_id: int
    language: str
    reliability: float
    transcription: str | None = None

def register_transcription(db: sqlite3.Connection, data: Transcription) -> int:
    id = db.execute(
        """INSERT INTO transcriptions (segment_id, language, reliability, transcription) 
        VALUES (:segment_id, :language, :reliability, :transcription) 
        ON CONFLICT(segment_id) DO UPDATE SET
            language = excluded.language,
            reliability = excluded.reliability,
            transcription = excluded.transcription
        RETURNING id""", asdict(data)
    ).fetchone()["id"]

    return id
