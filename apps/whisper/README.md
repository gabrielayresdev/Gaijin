# whisper

Serviço local de detecção de idioma e transcrição.

```bash
uv run --env-file ../../.env fastapi dev src/whisper/main.py
```

O modelo roda na CPU. Para usar uma GPU NVIDIA, troque o `device` em `src/whisper/core/model.py` para `cuda` e, antes de iniciar o serviço, rode:

```bash
export LD_LIBRARY_PATH=$(uv run python -c 'import nvidia.cublas.lib as a, nvidia.cudnn.lib as b; print(list(a.__path__)[0] + ":" + list(b.__path__)[0])')
```
