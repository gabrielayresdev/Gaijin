import sqlite3
from collections.abc import Iterator
from whisper.core.config import settings
from typing import Annotated
from fastapi import Depends

def connect() -> sqlite3.Connection: 
    connection = sqlite3.connect(settings.database_url, timeout=5, check_same_thread=False)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection

def get_db() -> Iterator[sqlite3.Connection]:
    connection = connect()
    try: 
        yield connection
    finally:
        connection.close()

DB = Annotated[sqlite3.Connection, Depends(get_db)]