from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import httpx
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Annotated
from bson import ObjectId
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'raecosun2026')
ADMIN_TOKEN = os.environ.get('ADMIN_TOKEN', 'ra-ecosun-admin-secret-2026')

# Email — supports both Emergent-managed Resend proxy AND direct Resend API
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY", "")
RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "")
RESEND_FROM_EMAIL = os.environ.get("RESEND_FROM_EMAIL", "onboarding@resend.dev")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "RA Ecosun Company")
OWNER_EMAIL = os.environ.get("OWNER_EMAIL", "raees.h@raecosun.com")

app = FastAPI(title="RA Ecosun API")
api_router = APIRouter(prefix="/api")


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


# ---------- Models ----------
class InquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str = Field(min_length=3, max_length=200)
    phone: Optional[str] = Field(default=None, max_length=40)
    company: Optional[str] = Field(default=None, max_length=200)
    service: str = Field(default="General", max_length=80)
    message: str = Field(min_length=5, max_length=4000)


class Inquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    service: str = "General"
    message: str
    status: str = "new"  # new | read | archived
    created_at: str = Field(default_factory=now_iso)


class InquiryUpdate(BaseModel):
    status: str


class AdminLogin(BaseModel):
    password: str


class AdminLoginResponse(BaseModel):
    token: str


# ---------- Auth dep ----------
def require_admin(authorization: Annotated[Optional[str], Header()] = None):
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Missing token")
    token = authorization.split(" ", 1)[1].strip()
    if token != ADMIN_TOKEN:
        raise HTTPException(status_code=401, detail="Invalid token")
    return True


# ---------- Public routes ----------
@api_router.get("/")
async def root():
    return {"message": "RA Ecosun API", "status": "online"}


@api_router.post("/inquiries", response_model=Inquiry, status_code=201)
async def create_inquiry(payload: InquiryCreate, background: BackgroundTasks):
    inq = Inquiry(**payload.model_dump())
    await db.inquiries.insert_one(inq.model_dump())
    background.add_task(_notify_owner_email, inq)
    background.add_task(_notify_visitor_email, inq)
    return inq


async def _send_email(to: str, subject: str, html: str, reply_to: Optional[str] = None) -> None:
    """Send email via direct Resend API (preferred) or Emergent proxy fallback."""
    if not to:
        return

    # Preferred: direct Resend API with user's own key
    if RESEND_API_KEY:
        body = {
            "from": f"{EMAIL_FROM_NAME} <{RESEND_FROM_EMAIL}>",
            "to": [to],
            "subject": subject,
            "html": html,
        }
        if reply_to:
            body["reply_to"] = reply_to
        try:
            async with httpx.AsyncClient(timeout=30) as h:
                r = await h.post(
                    "https://api.resend.com/emails",
                    headers={"Authorization": f"Bearer {RESEND_API_KEY}", "Content-Type": "application/json"},
                    json=body,
                )
                r.raise_for_status()
                logger.info(f"[Resend] Email sent to {to}: {r.json().get('id')}")
        except httpx.HTTPStatusError as e:
            logger.error(f"[Resend] send failed {e.response.status_code}: {e.response.text}")
        except Exception as e:
            logger.error(f"[Resend] send error: {e}")
        return

    # Fallback: Emergent-managed proxy (only works on Emergent hosting)
    if EMAIL_KEY:
        body = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
        if reply_to:
            body["contact_email"] = reply_to
        try:
            async with httpx.AsyncClient(timeout=30) as h:
                r = await h.post(
                    f"{EMAIL_BASE_URL}/api/v1/email/send",
                    headers={"X-Email-Key": EMAIL_KEY},
                    json=body,
                )
                r.raise_for_status()
                logger.info(f"[Emergent] Email sent to {to}: {r.json().get('id')}")
        except httpx.HTTPStatusError as e:
            logger.error(f"[Emergent] send failed {e.response.status_code}: {e.response.text}")
        except Exception as e:
            logger.error(f"[Emergent] send error: {e}")
        return

    logger.warning("No email provider configured; skipping send.")


async def _notify_visitor_email(inq: "Inquiry") -> None:
    """Auto-reply confirmation to the visitor."""
    safe = lambda s: (s or "").replace("<", "&lt;").replace(">", "&gt;")
    html = f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A0C;padding:32px 0;font-family:Arial,Helvetica,sans-serif;color:#EDEDEA;">
      <tr><td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#121214;border:1px solid #262629;">
          <tr><td style="padding:32px 32px 8px;">
            <div style="font-size:11px;letter-spacing:0.28em;text-transform:uppercase;color:#FFCC00;">RA ECOSUN · CLEAN &amp; GREEN</div>
            <div style="font-size:28px;font-weight:700;letter-spacing:-0.01em;color:#EDEDEA;margin-top:14px;line-height:1.15;">Thanks {safe(inq.name.split()[0] if inq.name else 'there')} — we've got your brief.</div>
          </td></tr>
          <tr><td style="padding:12px 32px 20px;font-size:15px;line-height:1.65;color:#c7c7cc;">
            <p style="margin:0 0 14px;">This is an automated confirmation that your inquiry landed with our team in Jeddah. <strong style="color:#EDEDEA;">Raees Hussain</strong> personally reviews every message and will reply within one business day.</p>
            <p style="margin:0 0 14px;">If your project is urgent, call or WhatsApp directly:</p>
            <p style="margin:0 0 4px;"><a href="tel:+966506981154" style="color:#FFCC00;text-decoration:none;font-weight:700;">+966 50 698 1154</a></p>
            <p style="margin:0;"><a href="mailto:raees.h@raecosun.com" style="color:#FFCC00;text-decoration:none;">raees.h@raecosun.com</a></p>
          </td></tr>
          <tr><td style="padding:20px 32px;border-top:1px solid #262629;">
            <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#9a9aa2;margin-bottom:10px;">A copy of your brief</div>
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px;color:#EDEDEA;">
              <tr><td style="padding:6px 0;color:#9a9aa2;width:110px;">Service</td><td style="padding:6px 0;">{safe(inq.service)}</td></tr>
              <tr><td style="padding:6px 0;color:#9a9aa2;">Company</td><td style="padding:6px 0;">{safe(inq.company or '—')}</td></tr>
              <tr><td style="padding:6px 0;color:#9a9aa2;">Phone</td><td style="padding:6px 0;">{safe(inq.phone or '—')}</td></tr>
            </table>
            <div style="margin-top:14px;padding:14px;background:#0A0A0C;border-left:2px solid #FFCC00;font-size:14px;line-height:1.6;white-space:pre-wrap;color:#c7c7cc;">{safe(inq.message)}</div>
          </td></tr>
          <tr><td style="padding:22px 32px;border-top:1px solid #262629;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#6a6a72;">
            RA Ecosun Company · Jeddah, Kingdom of Saudi Arabia
          </td></tr>
        </table>
      </td></tr>
    </table>
    """
    await _send_email(
        to=inq.email,
        subject="We received your inquiry — RA Ecosun Company",
        html=html,
        reply_to=OWNER_EMAIL,
    )


async def _notify_owner_email(inq: "Inquiry") -> None:
    """Send a transactional email to the site owner (non-blocking, logs on failure)."""
    if not OWNER_EMAIL:
        return

    safe = lambda s: (s or "").replace("<", "&lt;").replace(">", "&gt;")
    html = f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A0C;padding:32px 0;font-family:Arial,Helvetica,sans-serif;color:#EDEDEA;">
      <tr><td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#121214;border:1px solid #262629;">
          <tr><td style="padding:24px 28px;border-bottom:1px solid #262629;">
            <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#FFCC00;">New Inquiry — raecosun.com</div>
            <div style="font-size:22px;font-weight:700;letter-spacing:0.02em;color:#EDEDEA;margin-top:8px;">{safe(inq.name)}</div>
            <div style="font-size:12px;color:#9a9aa2;margin-top:4px;">{safe(inq.email)} · {safe(inq.phone or 'no phone')}</div>
          </td></tr>
          <tr><td style="padding:20px 28px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;color:#EDEDEA;">
              <tr><td style="padding:8px 0;color:#9a9aa2;width:120px;">Service</td><td style="padding:8px 0;">{safe(inq.service)}</td></tr>
              <tr><td style="padding:8px 0;color:#9a9aa2;">Company</td><td style="padding:8px 0;">{safe(inq.company or '—')}</td></tr>
              <tr><td style="padding:8px 0;color:#9a9aa2;">Received</td><td style="padding:8px 0;">{inq.created_at}</td></tr>
            </table>
            <div style="margin-top:20px;padding-top:20px;border-top:1px solid #262629;">
              <div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#9a9aa2;margin-bottom:8px;">Message</div>
              <div style="font-size:15px;line-height:1.6;white-space:pre-wrap;">{safe(inq.message)}</div>
            </div>
          </td></tr>
          <tr><td style="padding:16px 28px;border-top:1px solid #262629;font-size:11px;color:#6a6a72;">
            Reply directly to this email to reach {safe(inq.name)}. Manage inquiries in the admin console.
          </td></tr>
        </table>
      </td></tr>
    </table>
    """
    await _send_email(
        to=OWNER_EMAIL,
        subject=f"New inquiry from {inq.name} — {inq.service}",
        html=html,
        reply_to=inq.email,
    )


# ---------- Static content ----------
PROJECTS = [
    {
        "id": "p1",
        "title": "500 MW Utility-Scale Solar Farm",
        "location": "NEOM Region, KSA",
        "year": "2025",
        "duration": "14 months",
        "client": "NEOM Green Energy JV",
        "scope": "Piling · Post alignment · Tracker & module installation",
        "scope_items": ["Piling (screw + ramming)", "Post alignment ±3 mm", "Tracker assembly", "Module installation", "String testing"],
        "image": "https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg",
        "gallery": [
            "https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg",
            "https://images.pexels.com/photos/13627641/pexels-photo-13627641.jpeg",
            "https://images.unsplash.com/photo-1674606071893-2a9023075f70",
            "https://images.unsplash.com/photo-1611365892117-00ac5ef43c90",
        ],
        "metrics": [
            {"label": "Capacity", "value": "500 MW"},
            {"label": "Piles Driven", "value": "68,400"},
            {"label": "Modules Installed", "value": "1.1 M"},
            {"label": "LTI Rate", "value": "0.00"},
        ],
        "challenge": "The 500 MW site straddled sabkha and shifting-dune substrates with limited bearing capacity. Baseline schedule required 480 piles per shift with alignment tolerance under ±3 mm — non-negotiable for tracker warranty compliance.",
        "solution": "We deployed a fleet of six ramming rigs paired with pre-drilling crews, calibrated per soil report zone. Post-alignment was carried out with dual-frequency GNSS rovers and same-shift QA/QC. Module handling used vacuum lifters to eliminate micro-cracks.",
        "quote": {
            "text": "Three weeks ahead of the baseline. That's not luck — that's disciplined execution.",
            "author": "Khalid Al-Otaibi",
            "role": "Project Director, NEOM Green Energy JV",
        },
    },
    {
        "id": "p2",
        "title": "132 kV Cable Corridor",
        "location": "Jeddah Industrial City",
        "year": "2024",
        "duration": "6 months",
        "client": "Meridian Power",
        "scope": "HV / MV / LV cable laying, jointing & termination",
        "scope_items": ["HV trenching 4.5 m", "Cable pulling", "Jointing to IEC 60502-2", "Hi-pot testing", "Termination & commissioning"],
        "image": "https://images.pexels.com/photos/33536998/pexels-photo-33536998.jpeg",
        "gallery": [
            "https://images.pexels.com/photos/33536998/pexels-photo-33536998.jpeg",
            "https://images.pexels.com/photos/34052052/pexels-photo-34052052.jpeg",
            "https://images.pexels.com/photos/13627641/pexels-photo-13627641.jpeg",
        ],
        "metrics": [
            {"label": "Voltage", "value": "132 kV"},
            {"label": "Corridor Length", "value": "22 km"},
            {"label": "Joints", "value": "48"},
            {"label": "Incidents", "value": "0"},
        ],
        "challenge": "22 km of HV corridor through active industrial infrastructure with hard rock intervals, live utility crossings, and a 24-hour outage window per joint.",
        "solution": "Split the corridor into six parallel work-fronts with dedicated jointing bays. Pre-fabricated cable drums to length, ran hi-pot in the yard before pulling. Zero incidents across the campaign.",
        "quote": {
            "text": "HV cable pulling executed to IEC standards with zero incidents. The sharpest electrical crew we have contracted in the Kingdom.",
            "author": "Marta Kovács",
            "role": "EPC Lead, Meridian Power",
        },
    },
    {
        "id": "p3",
        "title": "Sakaka Solar Extension",
        "location": "Al Jawf, KSA",
        "year": "2024",
        "duration": "9 months",
        "client": "Saudi Power Procurement Co.",
        "scope": "Ramp piling in soft sand · Tracker install · Commissioning",
        "scope_items": ["Screw piling in loose sand", "Torque-tube stitching", "String commissioning", "SCADA integration"],
        "image": "https://images.unsplash.com/photo-1674606071893-2a9023075f70",
        "gallery": [
            "https://images.unsplash.com/photo-1674606071893-2a9023075f70",
            "https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg",
            "https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg",
        ],
        "metrics": [
            {"label": "Capacity", "value": "300 MW"},
            {"label": "Trackers", "value": "3,200"},
            {"label": "Uptime at Handover", "value": "99.7%"},
        ],
        "challenge": "Loose desert sand with unreliable pull-out resistance made standard ramming ineffective. Client required a solution that avoided re-piling during O&M.",
        "solution": "Switched to helical screw piles engineered with in-house pull-out testing per zone. Torque was verified per pile via digital telemetry uploaded to a QA dashboard.",
        "quote": {
            "text": "The screw-pile decision saved us a re-drive campaign that would have derailed the schedule.",
            "author": "Fahad Al-Ghamdi",
            "role": "Construction Manager",
        },
    },
    {
        "id": "p4",
        "title": "Dune Sand Supply — 42,000 m³",
        "location": "Red Sea Coast",
        "year": "2025",
        "duration": "4 months",
        "client": "Coastal Infra Holdings",
        "scope": "Graded washed dune sand supply & logistics",
        "scope_items": ["Sourcing", "Washing & grading", "Ticketed logistics", "On-site QC"],
        "image": "https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg",
        "gallery": [
            "https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg",
            "https://images.unsplash.com/photo-1583024011792-b165975b52f5",
        ],
        "metrics": [
            {"label": "Volume Supplied", "value": "42,000 m³"},
            {"label": "Convoys", "value": "1,120"},
            {"label": "On-time %", "value": "98.4%"},
        ],
        "challenge": "Coastal civil works required dune sand of a very specific grading curve, on a tight window aligned to concrete pours.",
        "solution": "Dedicated fleet with digital ticketing, source-to-site chain of custody, and same-day retest at the batching plant.",
        "quote": {
            "text": "Consistent quality, honest tickets, on-time convoys. RA Ecosun makes logistics look easy.",
            "author": "Yusuf Rahman",
            "role": "Procurement Manager, Coastal Infra Holdings",
        },
    },
    {
        "id": "p5",
        "title": "Rooftop C&I Portfolio",
        "location": "Riyadh, KSA",
        "year": "2023",
        "duration": "7 months",
        "client": "Riyadh Facility Partners",
        "scope": "Structural + electrical BoS for 18 rooftops",
        "scope_items": ["Structural analysis", "Ballast + rail install", "String + inverter wiring", "Grid connection"],
        "image": "https://images.unsplash.com/photo-1611365892117-00ac5ef43c90",
        "gallery": [
            "https://images.unsplash.com/photo-1611365892117-00ac5ef43c90",
            "https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg",
        ],
        "metrics": [
            {"label": "Rooftops", "value": "18"},
            {"label": "Capacity", "value": "12.4 MW"},
            {"label": "Downtime Hours", "value": "0"},
        ],
        "challenge": "Live commercial rooftops meant zero downtime and no crane access on 11 of 18 sites.",
        "solution": "Rope-access rigging for material lifts, ballasted mounting to avoid roof penetrations, night-shift electrical tie-ins to preserve tenant operations.",
        "quote": {
            "text": "Not a single tenant escalation across the portfolio.",
            "author": "Nada Bin Saad",
            "role": "Facilities Director",
        },
    },
    {
        "id": "p6",
        "title": "Desert Piling Campaign",
        "location": "Tabuk, KSA",
        "year": "2025",
        "duration": "5 months",
        "client": "Northern Renewables JV",
        "scope": "Ramming and pre-drilling in mixed sabkha soils",
        "scope_items": ["Soil study calibration", "Pre-drill routing", "Ramming to refusal", "Pull-out testing"],
        "image": "https://images.unsplash.com/photo-1583024011792-b165975b52f5",
        "gallery": [
            "https://images.unsplash.com/photo-1583024011792-b165975b52f5",
            "https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg",
        ],
        "metrics": [
            {"label": "Piles Driven", "value": "27,600"},
            {"label": "Piles per Shift", "value": "480"},
            {"label": "Rework", "value": "0.02%"},
        ],
        "challenge": "Mixed sabkha stratigraphy meant refusal depths varied by 60% within 100 m — a nightmare for productivity and QC.",
        "solution": "Rolling calibration by grid square: soil test → pre-drill spec → ramming energy tuned per rig, updated every shift.",
        "quote": {
            "text": "480 piles a shift, sustained. Nothing else in the Kingdom matches this cadence.",
            "author": "Site Supervisor",
            "role": "Northern Renewables JV",
        },
    },
]


@api_router.get("/projects")
async def list_projects():
    # Return trimmed listing (no heavy fields) for the landing gallery
    return [
        {k: v for k, v in p.items() if k not in ("gallery", "metrics", "challenge", "solution", "scope_items")}
        for p in PROJECTS
    ]


@api_router.get("/projects/{project_id}")
async def get_project(project_id: str):
    for p in PROJECTS:
        if p["id"] == project_id:
            return p
    raise HTTPException(status_code=404, detail="Project not found")


@api_router.get("/testimonials")
async def list_testimonials():
    return [
        {
            "id": "t1",
            "quote": "RA Ecosun delivered our piling and tracker campaign three weeks ahead of the baseline schedule. Impeccable QA/QC on soft sabkha terrain.",
            "author": "Khalid Al-Otaibi",
            "role": "Project Director",
            "company": "Northern Renewables JV",
        },
        {
            "id": "t2",
            "quote": "HV cable pulling was executed to IEC standards with zero incidents. Their electrical crew is the sharpest we have contracted in the Kingdom.",
            "author": "Marta Kovács",
            "role": "EPC Lead",
            "company": "Meridian Power",
        },
        {
            "id": "t3",
            "quote": "Consistent dune sand quality, honest tickets, on-time convoys. RA Ecosun makes logistics look easy.",
            "author": "Yusuf Rahman",
            "role": "Procurement Manager",
            "company": "Coastal Infra Holdings",
        },
    ]


@api_router.get("/services")
async def list_services():
    return [
        {"code": "01", "title": "Piling Work", "desc": "Ramming, pre-drilling and screw piles calibrated to soil resistance across sabkha, dune and rocky sub-strata."},
        {"code": "02", "title": "Post Alignment", "desc": "Sub-millimetre GPS-guided alignment for torque-tube and fixed-tilt structures. Zero rework tolerance."},
        {"code": "03", "title": "Tracker Installation", "desc": "Single-axis tracker assembly, torque tube stitching, damper install and commissioning."},
        {"code": "04", "title": "Solar Module Installation", "desc": "Bifacial and mono-PERC module handling, clamping torque control and string integrity checks."},
        {"code": "05", "title": "Cable Laying — HV / MV / LV", "desc": "Trenching, cable pulling, jointing and termination to IEC 60502 with megger and hi-pot testing."},
        {"code": "06", "title": "Dune Sand Supply", "desc": "Graded, washed and screened dune sand for civil works and PV foundation beds. Consistent tickets, on-time convoys."},
    ]


# ---------- Admin ----------
@api_router.post("/admin/login", response_model=AdminLoginResponse)
async def admin_login(payload: AdminLogin):
    if payload.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid password")
    return AdminLoginResponse(token=ADMIN_TOKEN)


@api_router.get("/admin/inquiries", response_model=List[Inquiry])
async def admin_list_inquiries(_: bool = Depends(require_admin)):
    docs = await db.inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return docs


@api_router.patch("/admin/inquiries/{inquiry_id}", response_model=Inquiry)
async def admin_update_inquiry(inquiry_id: str, payload: InquiryUpdate, _: bool = Depends(require_admin)):
    if payload.status not in {"new", "read", "archived"}:
        raise HTTPException(status_code=400, detail="Invalid status")
    result = await db.inquiries.find_one_and_update(
        {"id": inquiry_id},
        {"$set": {"status": payload.status}},
        return_document=True,
        projection={"_id": 0},
    )
    if not result:
        raise HTTPException(status_code=404, detail="Not found")
    return result


@api_router.delete("/admin/inquiries/{inquiry_id}")
async def admin_delete_inquiry(inquiry_id: str, _: bool = Depends(require_admin)):
    r = await db.inquiries.delete_one({"id": inquiry_id})
    if r.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Not found")
    return {"ok": True}


@api_router.get("/admin/stats")
async def admin_stats(_: bool = Depends(require_admin)):
    total = await db.inquiries.count_documents({})
    new = await db.inquiries.count_documents({"status": "new"})
    read = await db.inquiries.count_documents({"status": "read"})
    archived = await db.inquiries.count_documents({"status": "archived"})
    return {"total": total, "new": new, "read": read, "archived": archived}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
