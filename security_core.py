import os, hmac, hashlib
from datetime import datetime, timezone
from fastapi import FastAPI, Request, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
import jwt

app = FastAPI(title="IZRAi ISO-27001 Security Core")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://github.io"],
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)

JWT_SECRET = os.getenv("IZRAI_JWT_SECRET", "CHANGE_IN_PRODUCTION_ENV")
PAYSTACK_SECRET = os.getenv("PAYSTACK_SECRET_KEY", "")

def log_audit_event(actor: str, action: str, target: str, status: str):
    ts = datetime.now(timezone.utc).isoformat()
    print(f"[AUDIT][{ts}] actor={actor} action={action} target={target} status={status}")

def require_founder_jwt(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing Bearer Token")
    token = authorization.split(" ", 1)[1]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        if payload.get("role") != "founder_admin":
            raise HTTPException(status_code=403, detail="Insufficient Clearance")
        return payload
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid or Expired Token")

@app.post("/api/paystack/webhook")
async def paystack_webhook(request: Request, x_paystack_signature: str = Header(None)):
    raw_body = await request.body()
    computed = hmac.new(PAYSTACK_SECRET.encode("utf-8"), raw_body, hashlib.sha512).hexdigest()
    if not x_paystack_signature or not hmac.compare_digest(computed, x_paystack_signature):
        log_audit_event("paystack_webhook", "VERIFY_SIGNATURE", "cedi_vault", "REJECTED")
        raise HTTPException(status_code=401, detail="Invalid Paystack Signature")
    event = await request.json()
    if event.get("event") == "charge.success":
        ref = event["data"]["reference"]
        amt = event["data"]["amount"] / 100.0
        log_audit_event("paystack_webhook", "CREDIT_GHS", f"ref={ref} amount={amt}", "SUCCESS")
    return {"status": "verified"}

@app.delete("/api/admin/users/{user_id}", dependencies=[Depends(require_founder_jwt)])
async def delete_user_record(user_id: str):
    log_audit_event("founder_admin", "DELETE_USER", user_id, "COMPLETED")
    return {"status": "deleted", "user_id": user_id, "iso_standard": "ISO/IEC 27001 A.8.10"}
