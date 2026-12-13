from threading import Lock
from faster_whisper import WhisperModel

MODEL_SIZE = "large-v3-turbo"

_model: WhisperModel | None = None
_lock = Lock() # Lock works as a mutex. with _lock is the same as acquiring the mutex and realeasing itt when finished

def get_model() -> WhisperModel:
    # Lazy so importing the app doesn't load the model;
    global _model
    if _model is None:
        with _lock:
            if _model is None:
                _model = WhisperModel(MODEL_SIZE, device="cpu", compute_type="int8")
    return _model
