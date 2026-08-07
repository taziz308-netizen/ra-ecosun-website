from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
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
async def create_inquiry(payload: InquiryCreate):
    inq = Inquiry(**payload.model_dump())
    await db.inquiries.insert_one(inq.model_dump())
    return inq


# ---------- Static content ----------
@api_router.get("/projects")
async def list_projects():
    return [
        {
            "id": "p1",
            "title": "500 MW Utility-Scale Solar Farm",
            "location": "NEOM Region, KSA",
            "year": "2025",
            "scope": "Piling · Post alignment · Tracker & module installation",
            "image": "https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg",
        },
        {
            "id": "p2",
            "title": "132 kV Cable Corridor",
            "location": "Jeddah Industrial City",
            "year": "2024",
            "scope": "HV / MV / LV cable laying, jointing & termination",
            "image": "https://images.pexels.com/photos/33536998/pexels-photo-33536998.jpeg",
        },
        {
            "id": "p3",
            "title": "Sakaka Solar Extension",
            "location": "Al Jawf, KSA",
            "year": "2024",
            "scope": "Ramp piling in soft sand · Tracker install · Commissioning",
            "image": "https://images.unsplash.com/photo-1674606071893-2a9023075f70",
        },
        {
            "id": "p4",
            "title": "Dune Sand Supply — 42,000 m³",
            "location": "Red Sea Coast",
            "year": "2025",
            "scope": "Graded washed dune sand supply & logistics",
            "image": "https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg",
        },
        {
            "id": "p5",
            "title": "Rooftop C&I Portfolio",
            "location": "Riyadh, KSA",
            "year": "2023",
            "scope": "Structural + electrical BoS for 18 rooftops",
            "image": "https://images.unsplash.com/photo-1611365892117-00ac5ef43c90",
        },
        {
            "id": "p6",
            "title": "Desert Piling Campaign",
            "location": "Tabuk, KSA",
            "year": "2025",
            "scope": "Ramming and pre-drilling in mixed sabkha soils",
            "image": "https://images.unsplash.com/photo-1583024011792-b165975b52f5",
        },
    ]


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
