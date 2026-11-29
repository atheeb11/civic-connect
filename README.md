<div align="center">

<img src="CivicConnect%20users/public/logo.jpg" alt="CivicConnect Logo" width="110" style="border-radius: 20px;" />

# CivicConnect

**AI-Assisted Civic Reporting and Government Coordination**

[![Event](https://img.shields.io/badge/GDGoC%20ITB-STACK%202026-1d4ed8?style=for-the-badge)](https://github.com/atheeb11/civic-connect)
[![Case](https://img.shields.io/badge/Case%202-Stronger%20Communities%20%26%20Everyday%20Services-0f766e?style=for-the-badge)](#overview)
[![Team](https://img.shields.io/badge/Team-saya__akan__lawan-111827?style=for-the-badge)](#team)
[![Location](https://img.shields.io/badge/Sukabumi-Indonesia-dc2626?style=for-the-badge)](#problem--user-research)

*Connecting the people who see neighborhood infrastructure problems with the people who can verify, route, and fix them.*

</div>

---

## Overview

**CivicConnect** gives Sukabumi residents a single, transparent place to report damaged roads, malfunctioning streetlights, blocked drains, and waste issues—and track what happens next.

Instead of reports getting lost between agencies or informal chats, CivicConnect pairs **photo + map-pin reporting** with **local RT/RW volunteer verification**, **advisory AI categorization/routing**, and **before-and-after repair evidence** that residents can confirm or dispute.

### Why CivicConnect? (Case 2 Fit)
CivicConnect directly addresses **STACK 2026 Case 2: Stronger Communities and Everyday Services** by closing the loop between citizens, neighborhood verifiers, and local government departments while keeping personal contact details private on public views.

---

## Problem & User Research

Preliminary fieldwork in **Sukabumi, Indonesia**—two qualitative resident interviews and a **38-response local survey** (mostly residents, plus one RT/RW representative)—revealed where reporting breaks down:

| Recurring Issue Reported | Survey Share |
| :--- | :---: |
| **Uneven or delayed road repairs** | **73.7%** (28/38) |
| **Malfunctioning streetlights** | **50.0%** (19/38) |
| **Clogged drainage or flooding** | **44.7%** (17/38) |

Key findings from the survey and interviews:
- **44.7%** (17/38) of respondents did not report these issues at all.
- **42.1%** cited unclear agency responsibility; **36.8%** cited slow follow-up or unclear status; **60.5%** were concerned about agency responsiveness.
- **21.1%** pointed to cumbersome procedures and social friction (such as reluctance to report issues involving influential neighbors).
- **68.4%** (26/38) rated the proposed CivicConnect workflow **4 or 5 out of 5** for helpfulness.
- **78.9%** (30/38) felt fairly or very comfortable with personal contact details hidden from public pages.

### How CivicConnect Compares

| Aspect | SP4N-LAPOR! | Informal RT/RW | **CivicConnect** |
| :--- | :--- | :--- | :--- |
| **Scope** | National public service complaints | Neighborhood concerns | **Local infrastructure & environment** |
| **Review** | Agency or institutional review | Direct conversations or group chats | **AI suggestions + volunteer/agency review** |
| **Follow-up** | Tracking ID and complaint response | Updates depend on local communication | **Structured status + resident confirmation/dispute** |

---

## Report-to-Repair Workflow

CivicConnect follows a 5-step closed-loop workflow (with pothole reporting as the primary demonstration scenario):

```mermaid
flowchart LR
    A["1. Submit\nPhoto, description & GPS/map pin"] --> B["2. Acknowledge\nReference ID & My Reports entry"]
    B --> C["3. Triage\nAdvisory AI + RT/RW volunteer check"]
    C --> D["4. Assign & Update\nDepartment staff / Super Admin"]
    D --> E["5. Verify Repair\nAfter photo + Resident confirm/dispute"]
    E -->|Disputed| C
```

1. **Submit:** The resident selects a category, describes the issue, attaches a photo, and sets the exact incident pin via GPS or map, then reviews details before submitting.
2. **Acknowledge:** The system issues a reference number and adds the case to **My Reports** with a timestamped status.
3. **Triage:** AI suggests a category and responsible department. During a short review window, an RT/RW volunteer checks the photo, pin, and description and can confirm or correct the route (with an optional site visit if evidence is unclear).
4. **Assign & Update:** Cases forward to the responsible department after verification (or on timeout with review marked pending). Unmapped cases route to the Super Admin. Unserved jurisdictions display *Awaiting Agency* without falsely implying agency receipt.
5. **Verify the Repair:** Department staff upload an **after photo** and mark the repair complete. The resident can **confirm** or **dispute** the result; a dispute returns the case to review with its full history intact.

---

## Roles & Key Features

| Role | App / Interface | Core Capabilities |
| :--- | :--- | :--- |
| **Resident (Citizen)** | Citizen & Volunteer App | Submit photo + GPS/map pin reports, track status in *My Reports*, view area-level public board, receive repair updates & emergency alerts, confirm or dispute repairs. |
| **RT/RW Volunteer** | Citizen & Volunteer App | Area-based verification queue, inspect evidence and AI suggestions, correct category/routing, mark *Verified*, *Incorrect / Not Found*, or *Needs More Information*. |
| **Department Staff** | Admin App | Receive verified/routed cases with location & evidence, assign field technicians, request info or reroute, post progress updates, upload repair evidence. |
| **Super Admin** | Admin App | Approve volunteer/officer accounts, manage roles and service areas, handle unmapped cases, reassign tickets, audit activity history. |

---

## Repository Structure

This repository contains the two interactive frontend prototypes built for the **CivicConnect** system:

```text
civic connect/
├── CivicConnect users/        # Citizen & RT/RW Volunteer prototype (React 19 + Vite + Tailwind CSS)
│   ├── public/logo.jpg
│   └── src/
│       ├── components/        # AuthScreens, HomeScreen, ReportScreen, JobsScreen, AccountScreen, VolunteerDashboard, IosFrame
│       └── data/              # Mock data & EN/ID translations
├── cicviConnect admin/        # Department Officer & Super Admin prototype (React 19 + TypeScript + Vite + Tailwind CSS)
│   ├── public/logo.jpg
│   └── src/
│       ├── components/        # AuthScreen, DepartmentDashboard, SuperAdminDashboard, VolunteerDashboard, ReportDetailModal, IPhoneShell
│       └── data/              # Mock cases, departments & rosters
└── README.md
```

---

## Tech Stack

### Current Prototype (This Repository)
- **Citizen & Volunteer App (`CivicConnect users/`):** React 19, Vite 6, Tailwind CSS 4, Lucide React (iOS mobile shell + EN/ID localization)
- **Admin App (`cicviConnect admin/`):** React 19, TypeScript, Vite 8, Tailwind CSS 4, Lucide React, Oxlint (mobile shell + Department/Super Admin web views)

### Target Production Architecture (Proposal Design)
| Component | Planned Technology | Purpose |
| :--- | :--- | :--- |
| **Mobile Clients** | Flutter | Citizen/volunteer app and separate Admin mobile app |
| **Admin Web App** | React.js | Browser-based case management, account approvals, and oversight |
| **Backend API** | Node.js with Express | Shared REST API for reports, roles, routing, and audit trails |
| **Database** | PostgreSQL with PostGIS | Account roles, area assignments, and geospatial report queries |
| **Media Storage** | Supabase Storage or Amazon S3 | Private storage for incident photos, videos, and repair evidence |
| **Authentication** | JWT with role & area checks | Role-based access control across Citizen, Volunteer, Officer, Super Admin |
| **Advisory AI** | Image-analysis API / CV model | Category & department suggestions, relevance checks, duplicate flagging |
| **Notifications** | Firebase Cloud Messaging (FCM) | Repair status updates and area-based emergency alerts |
| **Maps & Location** | Device GPS & OpenStreetMap | Coordinate capture and manual pin adjustment |

---

## Quick Start

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### 1. Run the Citizen & Volunteer App
```bash
cd "CivicConnect users"
npm install
npm run dev
```

### 2. Run the Admin & Department App
```bash
cd "cicviConnect admin"
npm install
npm run dev
```

To build either app for production:
```bash
npm run build
```

---

## Validation Plan & Safeguards

### Pilot & Walkthrough Targets
1. **Guided Walkthroughs:** Consenting Sukabumi residents report a pothole, adjust the pin, track status, and respond to repair evidence; RT/RW reviewers handle unclear routes and suspected duplicates.
2. **Two-Week Neighborhood Pilot:** Conducted with one Sukabumi RT/RW area, local verifiers, and one participating agency.

| Metric | Target |
| :--- | :--- |
| **Reporting speed & completion** | Median **< 3 minutes** from form open to reference ID; **>= 85%** complete without help |
| **Routing & duplicate suggestions** | **>= 80%** precision when evaluated by human reviewers |
| **Safe visibility** | **100%** of published records show area-level status only; **0** sensitive fields exposed |
| **Repair feedback** | **>= 70%** of cases with before/after evidence receive resident confirmation or dispute |
| **Privacy comfort** | **>= 80%** of follow-up respondents rate the public view as fairly or very comfortable |

### Privacy by Role & Risk Mitigations
- **Privacy by Role:** Public boards display only generalized area labels, issue categories, and status. Contact details, precise coordinates, private addresses, and original media are protected behind role and area checks. No KTP collection in the prototype.
- **Human-in-the-Loop AI:** Cases are saved before AI analysis begins. AI outputs are strictly advisory—reviewers and staff can override categories/routes, and human approval is required before dismissing duplicates.
- **Low Digital Familiarity:** Short forms, plain Bahasa Indonesia labels, manual pin placement, and assisted reporting during pilots.

---

## Development Roadmap

| Stage | Timeline | Scope |
| :--- | :--- | :--- |
| **Semifinal** | By 30 Nov 2026 | Proposal, UI/UX prototypes, and video walkthrough around the resident pothole scenario |
| **Product Improvement** | 7–16 Dec 2026 | Connect mobile report intake & tracking to the Express + PostGIS API with seeded neighborhood & test department |
| **Final Day** | 19 Dec 2026 | Complete end-to-end intake, review/routing fallback, and repair verification loop with sample data |
| **After MVP** | Post-competition | Two-week Sukabumi RT/RW pilot, web dashboard rollout, FCM live push, and optional community news/jobs modules |

---

## Team (`saya_akan_lawan`)

| Member | Role & Responsibilities |
| :--- | :--- |
| **Mubarak Atheeb** *(Team Leader)* | Lead reviewer & department integration; coordinates milestones, documentation, and team demonstration. |
| **Syifa Nurul Fadilah** | Lead Validation & Impact; defines usability tests, pilot metrics, expected benefits, and safeguards. |
| **Mughitsah Rimaya Al Mawla** | Lead Problem & User Analysis; synthesizes resident interviews & survey findings, identifies user needs, and compares channels. |
| **Mohamed Insab Uhail Ahamed** | Lead Frontend Development & Technical Implementation; builds mobile interfaces and prepares backend integration. |

---

## Known Limitations & AI Disclosure

- **Prototype Scope:** Both `CivicConnect users/` and `cicviConnect admin/` currently run on **simulated/mock data** in the browser; live Express/PostGIS backend integration, real AI image analysis, and FCM push delivery are planned for the next development phase.
- **Material AI Assistance Disclosure:** In accordance with STACK 2026 guidelines, OpenAI ChatGPT (Codex) assisted with structuring and drafting the semifinal proposal, aggregating survey responses, checking public references, and formatting documentation. Antigravity assisted with repository setup and preparing this README from the proposal document.

---

<div align="center">
  <sub>Built with care in Sukabumi, Indonesia · GDGoC ITB STACK 2026</sub>
</div>
