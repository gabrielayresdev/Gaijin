import sqlite3
from dataclasses import dataclass

@dataclass
class Segment:
    id: int
    path: str

def list_segments(db: sqlite3.Connection, session_id: int) -> list[Segment]:
    rows = db.execute(
        "SELECT id, path FROM segments WHERE session_id = ? ORDER BY id", (session_id,),
    ).fetchall()

    return [Segment(**row) for row in rows]