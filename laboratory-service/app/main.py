from fastapi import FastAPI

app = FastAPI(title="Laboratory Service", version="1.0.0")

@app.get("/api/v1/laboratory/health")
async def health():
    return {"status": "Laboratory Service is up and running!"}
