from fastapi import FastAPI

app = FastAPI(title="Medical Record Service", version="1.0.0")

@app.get("/api/v1/medical-records/health")
async def health():
    return {"status": "Medical Record Service is up and running!"}
