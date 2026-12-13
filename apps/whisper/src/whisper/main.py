from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from whisper.modules.classification.router import router as classification_router
from whisper.modules.transcription.router import router as transcription_router

app = FastAPI()

# Electron renderer: dev server (http://localhost:<port>) or file:// in build (Origin: null)
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"^(https?://(localhost|127\.0\.0\.1)(:\d+)?|null)$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"Hello": "World"}

app.include_router(classification_router)
app.include_router(transcription_router)
