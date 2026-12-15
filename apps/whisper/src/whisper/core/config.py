import os
from pathlib import Path
class Settings():
    database_url: str = os.environ["GAIJIN_DB_PATH"]
    records_dir: str =  (Path.cwd() / ".." / "listener" / "records").resolve()

settings = Settings()
