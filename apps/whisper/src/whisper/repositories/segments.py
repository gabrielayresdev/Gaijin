import sqlite3
from dataclasses import dataclass
from whisper.repositories.transcriptions import Transcription

@dataclass
class Segment:
    id: int
    path: str
    transcription: Transcription | None

def _row_to_segment(row: sqlite3.Row) -> Segment:
    transcription = None
    if row["segment_id"] is not None:  # LEFT JOIN found a match
        transcription = Transcription(
            segment_id=row["segment_id"],
            language=row["language"],
            reliability=row["reliability"],
            transcription=row["transcription"],
        )

    return Segment(id=row["id"], path=row["path"], transcription=transcription)

def list_segments(db: sqlite3.Connection, session_id: int) -> list[Segment]:
    rows = db.execute(
        """
        SELECT s.id, s.path,
               t.segment_id, t.language, t.reliability, t.transcription
        FROM segments s
        LEFT JOIN transcriptions t ON t.segment_id = s.id
        WHERE s.session_id = ?
        ORDER BY s.id
        """,
        (session_id,),
    ).fetchall()

    return [_row_to_segment(row) for row in rows]
