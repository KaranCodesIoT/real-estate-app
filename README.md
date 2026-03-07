# UrjaBuilds
### India's AI-Powered Construction Ecosystem

**Connecting Builders · Contractors · Engineers · Architects · Suppliers · Labour**

Live Demo: https://docs.google.com/videos/d/1z41OW6poCRnE-vgu3hyIQi4TVPx7esUQLGStjWeb_OI/edit?usp=sharing

GitHub Repository: https://github.com/KaranCodesIoT/real-estate-app.git

---

## Table of Contents

- [About the Project](#about-the-project)
- [The Problem](#the-problem)
- [Our Solution](#our-solution)
- [Key Features](#key-features)
- [Screenshots](#screenshots)
- [System Architecture](#system-architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [API Reference](#api-reference)
- [Team](#team)
- [References](#references)

---

## About the Project

UrjaBuilds is a full-stack, AI-powered digital marketplace built for India's construction industry. It eliminates fragmented hiring processes by connecting every stakeholder in the construction ecosystem — builders, developers, contractors, engineers, architects, suppliers, and skilled labour — through a single intelligent platform.

India's construction sector is worth over Rs. 20 lakh crore, yet hiring contractors, engineers, and skilled labour is still done through phone calls and middlemen with no verification, no transparency, and no system. UrjaBuilds changes that.

Built as part of the H-N Hackathon, UrjaBuilds addresses real-world inefficiencies by bringing trust, speed, and artificial intelligence to professional matching in construction.

---

## The Problem

The construction industry in India faces several critical challenges:

- No centralized platform to find verified contractors, engineers, or skilled labour
- Middlemen and agent fees that inflate project costs significantly
- Lack of transparency in hiring with no standardized verification or review system
- Inefficient job matching that is manual, time-consuming, and unreliable
- Communication gaps between clients and professionals across project stages
- Zero government oversight or compliance tracking at the site level

---

## Our Solution

UrjaBuilds is a unified construction ecosystem that solves each of these problems:

| Feature | Description |
|---|---|
| AI Job Matching | Groq/OpenAI-powered engine matches jobs to the right professionals automatically |
| Verified Profiles | KYC-based verification using GSTIN, PAN, RERA, Aadhaar, and e-Shram |
| Real-time Chat | Built-in direct messaging between clients and professionals |
| Smart Job Posting | AI generates job descriptions from simple inputs |
| Global Job Board | Centralized board for all construction job requirements |
| Government Dashboard | Nodal officer access with compliance alerts and workforce analytics |
| Role-based Access | Separate dashboards for Builder, Contractor, Labour, Architect, and Gov roles |

---

## Key Features

### For Builders and Developers
- Post projects and receive AI-matched contractor and engineer suggestions
- Track project status and manage all hiring from one dashboard
- Access a verified professional pool with no middlemen

### For Contractors and Engineers
- Create a verified professional profile with skills, portfolio, and KYC documents
- Receive smart job alerts matched to their expertise and location
- Direct communication with clients through secure chat

### For Architects and Interior Designers
- List services and design offerings
- Get discovered by active construction projects
- Government-verified profile badge (GST, Council of Architecture)

### For Skilled Labour
- On-demand work discovery based on skills and location
- Aadhaar and e-Shram based verification
- Simple onboarding with no technical barrier

### For Government (Nodal Officers)
- Level 4 Authorization access dashboard
- Real-time workforce analytics (1.2 Crore registered workforce)
- Active project monitoring (4,520+ active projects)
- e-Shram integration with monthly registration trends
- Live compliance alerts for safety violations and GSTIN mismatches

---

## Screenshots

### Landing Page
![Landing Page](./real-estate/screenshots.png)

### Unified Construction Network - Find Professionals
![Find Professionals](real-estate\screenshots\Screenshot 2026-03-07 174630.png)

### Professional Directory with Verified Profiles
![Professional Directory](real-estate\screenshots\Screenshot 2026-03-07 174643.png)

### Global Job Board
![Job Board](real-estate/screenshots/Screenshot 2026-03-07 174655.png)

### Real-time Messaging
![Messages](./screenshots/messages.png)

### Identity and KYC Submission
![KYC](real-estate/screenshots/Screenshot 2026-03-07 174709.png)

### Government Dashboard
![Gov Dashboard](real-estate\screenshots\Screenshot 2026-03-07 174808.png)

---

## System Architecture

```
FRONTEND
React.js  |  Bootstrap5  |  HTML5/CSS
Renders UI, sends API requests, mobile-first dashboard
        |
        | HTTP / REST
        |
BACKEND
Node.js  |  Express.js  |  JWT Auth
Handles authentication, processes API requests, role-based access
        |
        | DB Queries
        |
AI MODULE
Groq API  |  OpenAI  |  Matching Engine
Smart job matching, job description generation, voice chatbot
        |
        | CRUD Operations
        |
DATABASE
MongoDB Atlas  |  Firebase
Users, Jobs, Profiles, KYC documents, Chats
        |
        | Cloud Services
        |
CLOUD AND INTEGRATIONS
Vercel  |  Netlify  |  GitHub CI/CD  |  Firebase Auth
Hosting, auto-deployment, authentication, cloud database
```

### Data Flow

```
Step 01  User Registers or Logs In
         Submits credentials on React frontend

Step 02  JWT Token Generated
         Backend validates and issues signed token

Step 03  User Posts a Job
         Authenticated POST request to /api/jobs

Step 04  Job Stored in MongoDB
         Backend writes to Atlas collection

Step 05  Matching Algorithm Runs
         AI scores professionals against job requirements

Step 06  Professionals Fetched
         Top-ranked results queried from database

Step 07  Data Sent to Frontend
         JSON response via REST API

Step 08  Results on Dashboard
         Matches displayed in real-time UI

         If Unresolved
         AI Escalation to Customer Support Agent
```

---

## Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Component-based UI framework |
| Bootstrap 5 | Responsive design system |
| HTML5 and CSS3 | Structure and styling |
| JavaScript ES6+ | Client-side logic |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | RESTful API framework |
| JWT | Secure authentication tokens |
| REST APIs | Client-server communication |

### AI and Intelligence

| Technology | Purpose |
|---|---|
| Groq API | High-speed AI inference for job matching |
| OpenAI API | Job description generation and chatbot |
| Speech-to-Text / Text-to-Speech | Voice input and output capabilities |

### Database and Cloud

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Cloud-hosted NoSQL database |
| Firebase Auth | User authentication and security |
| Vercel / Netlify | Frontend deployment and CDN |
| GitHub CI/CD | Continuous integration and delivery |

---

## Getting Started

### Prerequisites

Make sure you have the following installed and configured:

- Node.js v18 or higher
- MongoDB Atlas account
- Firebase project
- Groq API key or OpenAI API key

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/KaranCodesIoT/real-estate-app.git
cd real-estate-app
```

**2. Install backend dependencies**

```bash
cd server
npm install
```

**3. Install frontend dependencies**

```bash
cd ../client
npm install
```

**4. Configure environment variables**

Create a `.env` file in the `/server` directory:

```
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
FIREBASE_API_KEY=your_firebase_api_key
GROQ_API_KEY=your_groq_api_key
OPENAI_API_KEY=your_openai_api_key
```

Create a `.env` file in the `/client` directory:

```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_FIREBASE_CONFIG=your_firebase_config_object
```

**5. Start the application**

```bash
# Terminal 1 - Start backend
cd server
npm run dev

# Terminal 2 - Start frontend
cd client
npm start
```

**6. Open in browser**

```
http://localhost:3000
```

---

## API Reference

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user with role selection |
| POST | /api/auth/login | Login and receive JWT token |
| GET | /api/auth/me | Get current authenticated user profile |

### Jobs

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/jobs | Create a new job posting |
| GET | /api/jobs | Get all available jobs on the board |
| GET | /api/jobs/:id | Get a specific job by ID |
| PUT | /api/jobs/:id | Update an existing job |
| DELETE | /api/jobs/:id | Delete a job posting |

### Professionals

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/professionals | Get all verified professionals |
| GET | /api/professionals/:id | Get a specific professional profile |
| PUT | /api/professionals/:id | Update professional profile |

### AI Matching

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/ai/match | Run AI matching algorithm for a job |
| POST | /api/ai/generate-description | Auto-generate job description |
| POST | /api/ai/chat | Chat with the AI assistant |

### KYC

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/kyc/submit | Submit KYC documents for verification |
| GET | /api/kyc/status | Check current KYC verification status |

---

## Team

**Team Name: NirmanAI**

| Name | Role |
|---|---|
| Karan | Full Stack Developer and Team Lead |
| [Suhsil 2] | Frontend Developer |
| [Ankit 3] | Backend and AI Integration |
| [Abhay 4] | UI/UX and Research |

Institution: [Your College Name]
Event: H-N Hackathon

---

## References

- Smart Cities Mission, Government of India — https://smartcities.gov.in
- Groq API Documentation — https://console.groq.com/docs
- MongoDB Atlas Documentation — https://www.mongodb.com/docs/atlas
- Firebase Documentation — https://firebase.google.com/docs
- React.js Documentation — https://react.dev
- Express.js Guide — https://expressjs.com/en/guide/routing.html
- e-Shram Portal — https://eshram.gov.in

---



---

UrjaBuilds — One Platform. Every Stakeholder. Zero Middlemen.
