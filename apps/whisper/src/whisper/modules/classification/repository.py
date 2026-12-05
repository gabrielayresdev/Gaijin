import sqlite3
from dataclasses import dataclass, asdict

@dataclass
class Segment:
    id: int
    path: str

@dataclass
class Transcription:
    segment_id: int
    language: str
    reliability: float
    transcription: str

def list_segments(db: sqlite3.Connection, session_id: int) -> list[Segment]:
    rows = db.execute(
        "SELECT id, path FROM segments WHERE session_id = ? ORDER BY id", (session_id,),
    ).fetchall()

    return [Segment(**row) for row in rows]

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

