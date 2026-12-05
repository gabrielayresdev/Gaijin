import os

class Settings():
    database_url: str = os.environ["GAIJIN_DB_PATH"]

settings = Settings()
