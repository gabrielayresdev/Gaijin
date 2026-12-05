import sqlite3
from whisper.modules.classification.repository import list_segments



def classify(db: sqlite3.Connection, session_id: int):
    segments = list_segments(db, session_id)
    print(segments)