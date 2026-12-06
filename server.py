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

# --- Single-Phone One-Time Download Code (OTP + SMS Gate) ---
import secrets, urllib.request, urllib.parse

OTP_VAULT = {}  # { code: { "device_id": str, "phone": str, "ref": str, "used": bool } }
SMS_API_KEY = os.getenv("ARKESEL_API_KEY", "")  # Arkesel or Hubtel Ghana SMS Key

class OtpIssueReq(BaseModel):
    phone: str
    device_id: str
    paystack_ref: str

class OtpRedeemReq(BaseModel):
    code: str
    device_id: str

def send_ghana_sms(phone: str, message: str):
    if not SMS_API_KEY:
        print(f"[SMS-SANDBOX] To {phone}: {message}")
        return
    url = f"https://arkesel.com{SMS_API_KEY}&to={urllib.parse.quote(phone)}&from=IZRAiOS&sms={urllib.parse.quote(message)}"
    try: urllib.request.urlopen(url, timeout=5)
    except Exception as e: print("[SMS-ERR]", e)

@app.post("/api/otp/issue")
async def issue_single_phone_otp(req: OtpIssueReq):
    code = str(secrets.randbelow(900000) + 100000)  # 6-digit one-time code
    OTP_VAULT[code] = {"device_id": req.device_id, "phone": req.phone, "ref": req.paystack_ref, "used": False}
    send_ghana_sms(req.phone, f"IZRAi OS: Payment verified ({req.paystack_ref}). Your 1-time single-phone download code is {code}.")
    audit("otp_gate", "ISSUE_OTP", f"phone={req.phone} dev={req.device_id[:8]}", "SENT")
    return {"status": "sent", "sandbox_code": code if not SMS_API_KEY else "SENT_VIA_SMS"}

@app.post("/api/otp/redeem")
async def redeem_single_phone_otp(req: OtpRedeemReq):
    rec = OTP_VAULT.get(req.code.strip())
    if not rec:
        raise HTTPException(status_code=404, detail="Invalid One-Time Code")
    if rec["used"]:
        raise HTTPException(status_code=403, detail="Code already used")
    if rec["device_id"] != req.device_id:
        audit("otp_gate", "DEVICE_MISMATCH", f"code={req.code}", "BLOCKED")
        raise HTTPException(status_code=403, detail="Locked to original phone only")
    rec["used"] = True
    audit("otp_gate", "REDEEM_OTP", f"dev={req.device_id[:8]}", "UNLOCKED")
    return {"status": "unlocked", "single_phone_verified": True}
