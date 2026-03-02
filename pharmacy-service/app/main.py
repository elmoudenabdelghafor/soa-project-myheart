from fastapi import FastAPI

app = FastAPI(title="Pharmacy Service", version="1.0.0")

@app.get("/api/v1/pharmacy/health")
async def health():
    return {"status": "Pharmacy Service is up and running!"}
