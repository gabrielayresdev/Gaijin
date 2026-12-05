from fastapi import FastAPI
from whisper.modules.classification.router import router as classification_router

app = FastAPI()

@app.get("/")
def read_root():
    return {"Hello": "World"}

app.include_router(classification_router)
