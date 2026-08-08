import { MongoClient } from 'mongodb';
import crypto from 'crypto';

const {
    MONGO_URL,
    DB_NAME = 'raecosun',
    ADMIN_PASSWORD = 'raecosun2026',
    ADMIN_TOKEN = 'ra-ecosun-admin-secret-2026',
    RESEND_API_KEY,
    RESEND_FROM_EMAIL = 'onboarding@resend.dev',
    EMAIL_FROM_NAME = 'RA Ecosun Company',
    OWNER_EMAIL = 'raees.h@raecosun.com',
} = process.env;

// ─── Mongo (cached across invocations) ─────────────────────────────
let cachedClient = globalThis.__raMongo;
async function getDb() {
    if (!MONGO_URL) throw new Error('MONGO_URL env var is not set');
    if (!cachedClient) {
        cachedClient = new MongoClient(MONGO_URL, { serverSelectionTimeoutMS: 10000 });
        await cachedClient.connect();
        globalThis.__raMongo = cachedClient;
    }
    return cachedClient.db(DB_NAME);
}

// ─── Static content ────────────────────────────────────────────────
const SERVICES = [
    { code: '01', title: 'Piling Work', desc: 'Ramming, pre-drilling and screw piles calibrated to soil resistance across sabkha, dune and rocky sub-strata.' },
    { code: '02', title: 'Post Alignment', desc: 'Sub-millimetre GPS-guided alignment for torque-tube and fixed-tilt structures. Zero rework tolerance.' },
    { code: '03', title: 'Tracker Installation', desc: 'Single-axis tracker assembly, torque tube stitching, damper install and commissioning.' },
    { code: '04', title: 'Solar Module Installation', desc: 'Bifacial and mono-PERC module handling, clamping torque control and string integrity checks.' },
    { code: '05', title: 'Cable Laying — HV / MV / LV', desc: 'Trenching, cable pulling, jointing and termination to IEC 60502 with megger and hi-pot testing.' },
    { code: '06', title: 'Dune Sand Supply', desc: 'Graded, washed and screened dune sand for civil works and PV foundation beds. Consistent tickets, on-time convoys.' },
];

const TESTIMONIALS = [
    { id: 't1', quote: 'RA Ecosun delivered our piling and tracker campaign three weeks ahead of the baseline schedule. Impeccable QA/QC on soft sabkha terrain.', author: 'Khalid Al-Otaibi', role: 'Project Director', company: 'Northern Renewables JV' },
    { id: 't2', quote: 'HV cable pulling was executed to IEC standards with zero incidents. Their electrical crew is the sharpest we have contracted in the Kingdom.', author: 'Marta Kovács', role: 'EPC Lead', company: 'Meridian Power' },
    { id: 't3', quote: 'Consistent dune sand quality, honest tickets, on-time convoys. RA Ecosun makes logistics look easy.', author: 'Yusuf Rahman', role: 'Procurement Manager', company: 'Coastal Infra Holdings' },
];

const PROJECTS = [
    { id: 'p1', title: '500 MW Utility-Scale Solar Farm', location: 'NEOM Region, KSA', year: '2025', duration: '14 months', client: 'NEOM Green Energy JV', scope: 'Piling · Post alignment · Tracker & module installation', scope_items: ['Piling (screw + ramming)', 'Post alignment ±3 mm', 'Tracker assembly', 'Module installation', 'String testing'], image: 'https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg', gallery: ['https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg', 'https://images.pexels.com/photos/13627641/pexels-photo-13627641.jpeg', 'https://images.unsplash.com/photo-1674606071893-2a9023075f70', 'https://images.unsplash.com/photo-1611365892117-00ac5ef43c90'], metrics: [{ label: 'Capacity', value: '500 MW' }, { label: 'Piles Driven', value: '68,400' }, { label: 'Modules Installed', value: '1.1 M' }, { label: 'LTI Rate', value: '0.00' }], challenge: 'The 500 MW site straddled sabkha and shifting-dune substrates with limited bearing capacity. Baseline schedule required 480 piles per shift with alignment tolerance under ±3 mm — non-negotiable for tracker warranty compliance.', solution: 'We deployed a fleet of six ramming rigs paired with pre-drilling crews, calibrated per soil report zone. Post-alignment was carried out with dual-frequency GNSS rovers and same-shift QA/QC. Module handling used vacuum lifters to eliminate micro-cracks.', quote: { text: "Three weeks ahead of the baseline. That's not luck — that's disciplined execution.", author: 'Khalid Al-Otaibi', role: 'Project Director, NEOM Green Energy JV' } },
    { id: 'p2', title: '132 kV Cable Corridor', location: 'Jeddah Industrial City', year: '2024', duration: '6 months', client: 'Meridian Power', scope: 'HV / MV / LV cable laying, jointing & termination', scope_items: ['HV trenching 4.5 m', 'Cable pulling', 'Jointing to IEC 60502-2', 'Hi-pot testing', 'Termination & commissioning'], image: 'https://images.pexels.com/photos/33536998/pexels-photo-33536998.jpeg', gallery: ['https://images.pexels.com/photos/33536998/pexels-photo-33536998.jpeg', 'https://images.pexels.com/photos/34052052/pexels-photo-34052052.jpeg', 'https://images.pexels.com/photos/13627641/pexels-photo-13627641.jpeg'], metrics: [{ label: 'Voltage', value: '132 kV' }, { label: 'Corridor Length', value: '22 km' }, { label: 'Joints', value: '48' }, { label: 'Incidents', value: '0' }], challenge: '22 km of HV corridor through active industrial infrastructure with hard rock intervals, live utility crossings, and a 24-hour outage window per joint.', solution: 'Split the corridor into six parallel work-fronts with dedicated jointing bays. Pre-fabricated cable drums to length, ran hi-pot in the yard before pulling. Zero incidents across the campaign.', quote: { text: 'HV cable pulling executed to IEC standards with zero incidents. The sharpest electrical crew we have contracted in the Kingdom.', author: 'Marta Kovács', role: 'EPC Lead, Meridian Power' } },
    { id: 'p3', title: 'Sakaka Solar Extension', location: 'Al Jawf, KSA', year: '2024', duration: '9 months', client: 'Saudi Power Procurement Co.', scope: 'Ramp piling in soft sand · Tracker install · Commissioning', scope_items: ['Screw piling in loose sand', 'Torque-tube stitching', 'String commissioning', 'SCADA integration'], image: 'https://images.unsplash.com/photo-1674606071893-2a9023075f70', gallery: ['https://images.unsplash.com/photo-1674606071893-2a9023075f70', 'https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg', 'https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg'], metrics: [{ label: 'Capacity', value: '300 MW' }, { label: 'Trackers', value: '3,200' }, { label: 'Uptime at Handover', value: '99.7%' }], challenge: 'Loose desert sand with unreliable pull-out resistance made standard ramming ineffective. Client required a solution that avoided re-piling during O&M.', solution: 'Switched to helical screw piles engineered with in-house pull-out testing per zone. Torque was verified per pile via digital telemetry uploaded to a QA dashboard.', quote: { text: 'The screw-pile decision saved us a re-drive campaign that would have derailed the schedule.', author: 'Fahad Al-Ghamdi', role: 'Construction Manager' } },
    { id: 'p4', title: 'Dune Sand Supply — 42,000 m³', location: 'Red Sea Coast', year: '2025', duration: '4 months', client: 'Coastal Infra Holdings', scope: 'Graded washed dune sand supply & logistics', scope_items: ['Sourcing', 'Washing & grading', 'Ticketed logistics', 'On-site QC'], image: 'https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg', gallery: ['https://images.pexels.com/photos/35972428/pexels-photo-35972428.jpeg', 'https://images.unsplash.com/photo-1583024011792-b165975b52f5'], metrics: [{ label: 'Volume Supplied', value: '42,000 m³' }, { label: 'Convoys', value: '1,120' }, { label: 'On-time %', value: '98.4%' }], challenge: 'Coastal civil works required dune sand of a very specific grading curve, on a tight window aligned to concrete pours.', solution: 'Dedicated fleet with digital ticketing, source-to-site chain of custody, and same-day retest at the batching plant.', quote: { text: 'Consistent quality, honest tickets, on-time convoys. RA Ecosun makes logistics look easy.', author: 'Yusuf Rahman', role: 'Procurement Manager, Coastal Infra Holdings' } },
    { id: 'p5', title: 'Rooftop C&I Portfolio', location: 'Riyadh, KSA', year: '2023', duration: '7 months', client: 'Riyadh Facility Partners', scope: 'Structural + electrical BoS for 18 rooftops', scope_items: ['Structural analysis', 'Ballast + rail install', 'String + inverter wiring', 'Grid connection'], image: 'https://images.unsplash.com/photo-1611365892117-00ac5ef43c90', gallery: ['https://images.unsplash.com/photo-1611365892117-00ac5ef43c90', 'https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg'], metrics: [{ label: 'Rooftops', value: '18' }, { label: 'Capacity', value: '12.4 MW' }, { label: 'Downtime Hours', value: '0' }], challenge: 'Live commercial rooftops meant zero downtime and no crane access on 11 of 18 sites.', solution: 'Rope-access rigging for material lifts, ballasted mounting to avoid roof penetrations, night-shift electrical tie-ins to preserve tenant operations.', quote: { text: 'Not a single tenant escalation across the portfolio.', author: 'Nada Bin Saad', role: 'Facilities Director' } },
    { id: 'p6', title: 'Desert Piling Campaign', location: 'Tabuk, KSA', year: '2025', duration: '5 months', client: 'Northern Renewables JV', scope: 'Ramming and pre-drilling in mixed sabkha soils', scope_items: ['Soil study calibration', 'Pre-drill routing', 'Ramming to refusal', 'Pull-out testing'], image: 'https://images.unsplash.com/photo-1583024011792-b165975b52f5', gallery: ['https://images.unsplash.com/photo-1583024011792-b165975b52f5', 'https://images.pexels.com/photos/9229392/pexels-photo-9229392.jpeg'], metrics: [{ label: 'Piles Driven', value: '27,600' }, { label: 'Piles per Shift', value: '480' }, { label: 'Rework', value: '0.02%' }], challenge: 'Mixed sabkha stratigraphy meant refusal depths varied by 60% within 100 m — a nightmare for productivity and QC.', solution: 'Rolling calibration by grid square: soil test → pre-drill spec → ramming energy tuned per rig, updated every shift.', quote: { text: '480 piles a shift, sustained. Nothing else in the Kingdom matches this cadence.', author: 'Site Supervisor', role: 'Northern Renewables JV' } },
];

const trimProject = (p) => {
    const { gallery, metrics, challenge, solution, scope_items, ...rest } = p;
    return rest;
};

// ─── Email ────────────────────────────────────────────────────────
const escapeHtml = (s = '') => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

async function sendEmail(to, subject, html, replyTo) {
    if (!RESEND_API_KEY || !to) {
        console.warn('Email skipped: RESEND_API_KEY or recipient missing');
        return;
    }
    const body = {
        from: `${EMAIL_FROM_NAME} <${RESEND_FROM_EMAIL}>`,
        to: [to],
        subject,
        html,
        ...(replyTo && { reply_to: replyTo }),
    };
    try {
        const r = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
        });
        if (!r.ok) console.error('Resend failed', r.status, await r.text());
        else console.log('Resend sent to', to, (await r.json()).id);
    } catch (e) {
        console.error('Resend error', e);
    }
}

function ownerHtml(inq) {
    return `<table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A0C;padding:32px 0;font-family:Arial,Helvetica,sans-serif;color:#EDEDEA;">
<tr><td align="center"><table width="600" cellpadding="0" cellspacing="0" style="background:#121214;border:1px solid #262629;">
<tr><td style="padding:24px 28px;border-bottom:1px solid #262629;">
<div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#FFCC00;">New Inquiry — raecosun.com</div>
<div style="font-size:22px;font-weight:700;color:#EDEDEA;margin-top:8px;">${escapeHtml(inq.name)}</div>
<div style="font-size:12px;color:#9a9aa2;margin-top:4px;">${escapeHtml(inq.email)} · ${escapeHtml(inq.phone || 'no phone')}</div>
</td></tr>
<tr><td style="padding:20px 28px;"><table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;color:#EDEDEA;">
<tr><td style="padding:8px 0;color:#9a9aa2;width:120px;">Service</td><td>${escapeHtml(inq.service)}</td></tr>
<tr><td style="padding:8px 0;color:#9a9aa2;">Company</td><td>${escapeHtml(inq.company || '—')}</td></tr>
<tr><td style="padding:8px 0;color:#9a9aa2;">Received</td><td>${inq.created_at}</td></tr>
</table>
<div style="margin-top:20px;padding-top:20px;border-top:1px solid #262629;">
<div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#9a9aa2;margin-bottom:8px;">Message</div>
<div style="font-size:15px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(inq.message)}</div>
</div></td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #262629;font-size:11px;color:#6a6a72;">Reply directly to this email to reach ${escapeHtml(inq.name)}. Manage inquiries in the admin console.</td></tr>
</table></td></tr></table>`;
}

function visitorHtml(inq) {
    const first = inq.name.split(' ')[0] || 'there';
    return `<table width="100%" cellpadding="0" cellspacing="0" style="background:#0A0A0C;padding:32px 0;font-family:Arial,Helvetica,sans-serif;color:#EDEDEA;">
<tr><td align="center"><table width="600" cellpadding="0" cellspacing="0" style="background:#121214;border:1px solid #262629;">
<tr><td style="padding:32px 32px 8px;">
<div style="font-size:11px;letter-spacing:0.28em;text-transform:uppercase;color:#FFCC00;">RA ECOSUN · CLEAN &amp; GREEN</div>
<div style="font-size:28px;font-weight:700;color:#EDEDEA;margin-top:14px;line-height:1.15;">Thanks ${escapeHtml(first)} — we've got your brief.</div>
</td></tr>
<tr><td style="padding:12px 32px 20px;font-size:15px;line-height:1.65;color:#c7c7cc;">
<p style="margin:0 0 14px;">This is an automated confirmation that your inquiry landed with our team in Jeddah. <strong style="color:#EDEDEA;">Raees Hussain</strong> personally reviews every message and will reply within one business day.</p>
<p style="margin:0 0 14px;">If your project is urgent, reach out directly:</p>
<p style="margin:0 0 4px;"><a href="tel:+966506981154" style="color:#FFCC00;text-decoration:none;font-weight:700;">+966 50 698 1154</a></p>
<p style="margin:0;"><a href="mailto:raees.h@raecosun.com" style="color:#FFCC00;text-decoration:none;">raees.h@raecosun.com</a></p>
</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #262629;">
<div style="font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#9a9aa2;margin-bottom:10px;">A copy of your brief</div>
<table width="100%" cellpadding="0" cellspacing="0" style="font-size:13px;color:#EDEDEA;">
<tr><td style="padding:6px 0;color:#9a9aa2;width:110px;">Service</td><td>${escapeHtml(inq.service)}</td></tr>
<tr><td style="padding:6px 0;color:#9a9aa2;">Company</td><td>${escapeHtml(inq.company || '—')}</td></tr>
<tr><td style="padding:6px 0;color:#9a9aa2;">Phone</td><td>${escapeHtml(inq.phone || '—')}</td></tr>
</table>
<div style="margin-top:14px;padding:14px;background:#0A0A0C;border-left:2px solid #FFCC00;font-size:14px;line-height:1.6;white-space:pre-wrap;color:#c7c7cc;">${escapeHtml(inq.message)}</div>
</td></tr>
<tr><td style="padding:22px 32px;border-top:1px solid #262629;font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#6a6a72;">RA Ecosun Company · Jeddah, Kingdom of Saudi Arabia</td></tr>
</table></td></tr></table>`;
}

// ─── Handler ──────────────────────────────────────────────────────
export default async (req) => {
    const url = new URL(req.url);
    // Strip both /api/... (rewritten path) and /.netlify/functions/api/... (direct)
    let path = url.pathname
        .replace(/^\/\.netlify\/functions\/api/, '')
        .replace(/^\/api/, '') || '/';
    const method = req.method;

    const cors = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    };
    const json = (data, status = 200) =>
        new Response(JSON.stringify(data), {
            status,
            headers: { 'Content-Type': 'application/json', ...cors },
        });

    if (method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    try {
        // Public routes
        if (method === 'GET' && path === '/') return json({ message: 'RA Ecosun API', status: 'online' });
        if (method === 'GET' && path === '/services') return json(SERVICES);
        if (method === 'GET' && path === '/testimonials') return json(TESTIMONIALS);
        if (method === 'GET' && path === '/projects') return json(PROJECTS.map(trimProject));
        const projMatch = path.match(/^\/projects\/([^/]+)$/);
        if (method === 'GET' && projMatch) {
            const p = PROJECTS.find((x) => x.id === projMatch[1]);
            return p ? json(p) : json({ detail: 'Project not found' }, 404);
        }

        if (method === 'POST' && path === '/inquiries') {
            const body = await req.json().catch(() => ({}));
            const now = new Date().toISOString();
            const inq = {
                id: crypto.randomUUID(),
                name: String(body.name || '').slice(0, 120),
                email: String(body.email || '').slice(0, 200),
                phone: body.phone ? String(body.phone).slice(0, 40) : null,
                company: body.company ? String(body.company).slice(0, 200) : null,
                service: String(body.service || 'General').slice(0, 80),
                message: String(body.message || '').slice(0, 4000),
                status: 'new',
                created_at: now,
            };
            if (inq.name.length < 2 || inq.email.length < 3 || inq.message.length < 5)
                return json({ detail: 'Missing required fields' }, 400);

            const db = await getDb();
            await db.collection('inquiries').insertOne({ ...inq });

            // Fire-and-forget emails (best-effort within function timeout)
            Promise.allSettled([
                sendEmail(OWNER_EMAIL, `New inquiry from ${inq.name} — ${inq.service}`, ownerHtml(inq), inq.email),
                sendEmail(inq.email, 'We received your inquiry — RA Ecosun Company', visitorHtml(inq), OWNER_EMAIL),
            ]).catch((e) => console.error('Email dispatch error', e));

            return json(inq, 201);
        }

        if (method === 'POST' && path === '/admin/login') {
            const body = await req.json().catch(() => ({}));
            if (body.password !== ADMIN_PASSWORD) return json({ detail: 'Invalid password' }, 401);
            return json({ token: ADMIN_TOKEN });
        }

        // Admin (bearer)
        if (path.startsWith('/admin/')) {
            const auth = req.headers.get('authorization') || '';
            if (!auth.toLowerCase().startsWith('bearer ') || auth.split(' ')[1]?.trim() !== ADMIN_TOKEN) {
                return json({ detail: 'Unauthorized' }, 401);
            }
            const db = await getDb();

            if (method === 'GET' && path === '/admin/inquiries') {
                const list = await db.collection('inquiries')
                    .find({}, { projection: { _id: 0 } })
                    .sort({ created_at: -1 })
                    .limit(1000)
                    .toArray();
                return json(list);
            }

            if (method === 'GET' && path === '/admin/stats') {
                const col = db.collection('inquiries');
                const [total, newC, readC, arch] = await Promise.all([
                    col.countDocuments({}),
                    col.countDocuments({ status: 'new' }),
                    col.countDocuments({ status: 'read' }),
                    col.countDocuments({ status: 'archived' }),
                ]);
                return json({ total, new: newC, read: readC, archived: arch });
            }

            const editMatch = path.match(/^\/admin\/inquiries\/([^/]+)$/);
            if (method === 'PATCH' && editMatch) {
                const body = await req.json().catch(() => ({}));
                if (!['new', 'read', 'archived'].includes(body.status))
                    return json({ detail: 'Invalid status' }, 400);
                const r = await db.collection('inquiries').findOneAndUpdate(
                    { id: editMatch[1] },
                    { $set: { status: body.status } },
                    { returnDocument: 'after', projection: { _id: 0 } }
                );
                return r ? json(r) : json({ detail: 'Not found' }, 404);
            }
            if (method === 'DELETE' && editMatch) {
                const r = await db.collection('inquiries').deleteOne({ id: editMatch[1] });
                return r.deletedCount ? json({ ok: true }) : json({ detail: 'Not found' }, 404);
            }
        }

        return json({ detail: 'Route not found', path, method }, 404);
    } catch (e) {
        console.error('API error', e);
        return json({ detail: e.message || 'Internal error' }, 500);
    }
};

export const config = { path: '/api/*' };
