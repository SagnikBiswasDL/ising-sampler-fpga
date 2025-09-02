from fastapi import FastAPI
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pathlib import Path
import json


ROOT = Path(__file__).resolve().parents[1]
STATIC_DIR = ROOT / "frontend"
DATA_DIR = ROOT / "data"


app = FastAPI(title="Sparse DBM Results Viewer")
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.get("/")
def index():
    index_file = STATIC_DIR / "index.html"
    return FileResponse(str(index_file))


@app.get("/api/summary")
def api_summary():
    summary_file = DATA_DIR / "summary.json"
    if summary_file.exists():
        return JSONResponse(json.loads(summary_file.read_text(encoding="utf-8")))
    return JSONResponse({"error": "summary not found"}, status_code=404)


@app.get("/api/metrics")
def api_metrics():
    metrics_file = DATA_DIR / "metrics.json"
    if metrics_file.exists():
        return JSONResponse(json.loads(metrics_file.read_text(encoding="utf-8")))
    return JSONResponse({"error": "metrics not found"}, status_code=404)


@app.get("/api/gallery")
def api_gallery():
    gallery_file = DATA_DIR / "gallery.json"
    if gallery_file.exists():
        return JSONResponse(json.loads(gallery_file.read_text(encoding="utf-8")))
    return JSONResponse({"error": "gallery not found"}, status_code=404)




