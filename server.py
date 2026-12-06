import os, hmac, hashlib
from datetime import datetime, timezone
from fastapi import FastAPI, Request, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import jwt

app = FastAPI(title="IZRAi 7-in-1 OS Cloud Sphere V1 (K=10)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://github.io", "http://localhost:8000"],
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

JWT_SECRET = os.getenv("IZRAI_JWT_SECRET", "CHANGE_IN_PRODUCTION_ENV")
PAYSTACK_SECRET = os.getenv("PAYSTACK_SECRET_KEY", "")
SYNC_STORE = []

def audit(actor: str, action: str, target: str, status: str):
    print(f"[AUDIT][{datetime.now(timezone.utc).isoformat()}] {actor} | {action} | {target} | {status}")

def require_founder(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing Token")
    try:
        p = jwt.decode(authorization.split(" ", 1)[1], JWT_SECRET, algorithms=["HS256"])
        if p.get("role") != "founder_admin": raise HTTPException(status_code=403, detail="Forbidden")
        return p
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid Token")

class SyncPacket(BaseModel):
    core: str
    action: str
    cipher_payload: str
    k_factor: int = 10

@app.get("/api/health")
async def health():
    return {"status": "ONLINE", "engine": "ZAI-UNIFIED-001", "K": 10}

@app.post("/api/sync")
async def sync_packet(pkt: SyncPacket):
    SYNC_STORE.append(pkt.model_dump())
    return {"status": "synced", "K": pkt.k_factor, "total_stored": len(SYNC_STORE)}

@app.post("/api/drain")
async def drain_queue(packets: list[SyncPacket]):
    for p in packets: SYNC_STORE.append(p.model_dump())
    return {"status": "drained", "count": len(packets)}

@app.post("/api/paystack/webhook")
async def paystack_webhook(request: Request, x_paystack_signature: str = Header(None)):
    raw = await request.body()
    sig = hmac.new(PAYSTACK_SECRET.encode(), raw, hashlib.sha512).hexdigest()
    if not x_paystack_signature or not hmac.compare_digest(sig, x_paystack_signature):
        audit("paystack", "WEBHOOK", "cedi_vault", "REJECTED")
        raise HTTPException(status_code=401, detail="Invalid Signature")
    ev = await request.json()
    if ev.get("event") == "charge.success":
        audit("paystack", "CREDIT_GHS", f"ref={ev['data']['reference']} ghs={ev['data']['amount']/100}", "OK")
    return {"status": "verified"}

@app.delete("/api/admin/purge", dependencies=[Depends(require_founder)])
async def blind_purge():
    SYNC_STORE.clear()
    audit("founder", "BLIND_PURGE", "sync_store", "COMPLETED")
    return {"status": "purged", "iso": "ISO/IEC 27001 A.8.10"}
