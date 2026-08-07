# RA Ecosun Company — PRD

## Original Problem Statement
"We are a company and we work for solar power plant in mechanical, electrical, and also we supply dune sand. Can you make a website for us?"

## Brand
- Name: RA Ecosun Company
- Tagline: Clean & Green
- HQ: Jeddah, Kingdom of Saudi Arabia
- Contact: Raees Hussain — +966 50 698 1154 — raees.h@raecosun.com

## Services featured
- 01 Piling Work
- 02 Post Alignment
- 03 Tracker Installation
- 04 Solar Module Installation
- 05 HV / MV / LV Cable Laying
- 06 Dune Sand Supply

## User personas
- **Utility-scale developer** browsing for EPC subcontractors in KSA
- **Procurement manager** looking for dune sand supply
- **Raees / staff** managing inbound leads via /admin

## Architecture
- Backend: FastAPI + MongoDB. All routes prefixed `/api`. Auth via password → bearer token in `Authorization` header.
- Frontend: React 19 + framer-motion + lenis smooth scroll + Tailwind (Oswald / JetBrains Mono / Manrope). Dark ink base with safety-yellow accents. Shadcn primitives with radius 0.

## Implemented (2026-12)
- Award-worthy landing site: kinetic masked hero, parallax background, marquee, projects gallery, 6-service bento, numbered manifesto chapters, testimonials, contact form, footer.
- Backend endpoints: `/api/`, `/api/services`, `/api/projects`, `/api/testimonials`, `/api/inquiries` (POST), `/api/admin/login`, `/api/admin/inquiries` (GET/PATCH/DELETE), `/api/admin/stats`.
- Admin panel at `/admin` with password `raecosun2026` (see `/app/memory/test_credentials.md`).
- Contact form persists to MongoDB and shows sonner toasts.
- Company logo displayed in Nav / Footer / Admin.

## Verified
- Backend 12/12 endpoints pass (curl + testing agent).
- Contact form E2E submits and toast confirms.
- Admin login → dashboard → mark-read verified via Playwright.

## Backlog
- Email notification on new inquiry (Resend integration).
- Blog / news section.
- Get-a-quote kW → estimated price calculator.
- Arabic (RTL) language toggle.
- Real project photography swap once client supplies assets.
