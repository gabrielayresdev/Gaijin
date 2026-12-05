export LD_LIBRARY_PATH=$(uv run python -c 'import nvidia.cublas.lib as a, nvidia.cudnn.lib as b; print(list(a.**path**)[0] + ":" + list(b.**path**)[0])')
uv run --env-file ../../.env fastapi dev src/whisper/main.py
