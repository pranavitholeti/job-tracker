# Job Application Tracker (MERN)

A full-stack app for tracking job and internship applications: which companies you applied to, where each one stands, and what to follow up on.

## Problem it solves
Students applying to many places lose track of statuses, dates and links in scattered notes. This app keeps them in one searchable, filterable list with a quick status summary.

## Features
- Add, edit and delete applications (company, role, status, applied date, job URL, notes)
- Change status inline: Wishlist → Applied → Interview → Offer / Rejected
- Search by company or role, filter by status
- Live summary counts per status (MongoDB aggregation)
- Client-side and server-side validation with clear error messages
- Consistent JSON error responses (400 / 404 / 500)
- Automated API tests

## Tech stack
MongoDB + Mongoose, Express.js, React (Vite), Node.js. Tests: Jest, Supertest, mongodb-memory-server.

## Architecture
```
client/ (React)                     server/ (Express)
  App.jsx  (state, data loading)      routes/       URL -> controller
  components/ (form, list, filters)   controllers/  request handling
  api/applications.js (fetch layer)   models/       Mongoose schema + validation
        |  /api (Vite proxy in dev)   middleware/   central error handler
        +---------------------------> config/      DB connection
                                              |
                                          MongoDB
```
**REST API**

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications?status=&q=` | List, filter, search |
| GET | `/api/applications/stats` | Counts per status |
| GET | `/api/applications/:id` | One application |
| POST | `/api/applications` | Create |
| PUT | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |

## Setup
Requires Node 18+ and a running MongoDB (local, or an Atlas connection string).
```bash
git clone <your-repo-url>
cd job-tracker

cd server && npm install && cp .env.example .env   # edit MONGO_URI if needed
cd ../client && npm install
```

## Run
```bash
# terminal 1
cd server && npm run dev      # http://localhost:5000

# terminal 2
cd client && npm run dev      # http://localhost:5173
```

## Tests
```bash
cd server && npm test
```
Covers create/validation, filtering, search (including regex-injection input), stats, update, 404, malformed id and malformed JSON.

## Screenshots
_Add screenshots here: `docs/dashboard.png`, `docs/edit.png`_

## Known limitations
- No user accounts: all data is shared in one collection
- No pagination (fine for hundreds of records, not thousands)
- No frontend automated tests; the UI was tested manually
- Search uses a regex scan rather than a text index

## AI development experience (Code0)
_Fill this in with what you actually did. Use this format for 3-5 entries:_

### 1. <task, e.g. Designing the Mongoose schema>
- **What I asked Code0:** 
- **How it helped:** 
- **What I verified myself:** 
- **Outcome:** 

(Repeat for each task.)
