# Job Application Tracker (MERN)

A full-stack web app for tracking job and internship applications: which companies you applied to, where each application stands, and what needs follow-up.

Built with MongoDB, Express.js, React and Node.js.

## Problem it solves

Students applying to many companies lose track of statuses, dates and links in scattered notes and spreadsheets. This app keeps every application in one searchable, filterable list with a live summary of how many are in each stage.

## Features

- Add, edit and delete applications (company, role, status, applied date, job URL, notes)
- Change an application's status directly from its card: Wishlist, Applied, Interview, Offer or Rejected
- Search by company or role, and filter by status
- Live summary counts per status (MongoDB aggregation)
- Client-side and server-side validation with clear error messages
- Consistent JSON error responses (400 / 404 / 500) from a central error handler
- Automated API tests (13 passing)

## Technologies used

| Layer | Technology |
|---|---|
| Database | MongoDB Atlas, Mongoose |
| Backend | Node.js, Express.js |
| Frontend | React 18, Vite |
| Testing | Jest, Supertest, mongodb-memory-server |
| Tooling | Git/GitHub, nodemon, Code0 (VS Code extension) |

## Application architecture

```
client/ (React + Vite)                server/ (Express)
  App.jsx  (state, data loading)        routes/       URL -> controller
  components/ (form, list, filters)     controllers/  request handling
  api/applications.js (fetch layer)     models/       Mongoose schema + validation
        |  /api (Vite proxy in dev)     middleware/   central error handler
        +-----------------------------> config/      DB connection
                                                |
                                         MongoDB Atlas
```

**Project structure**

```
job-tracker/
├── client/
│   └── src/
│       ├── api/applications.js
│       ├── components/ (ApplicationForm, ApplicationList, FilterBar, StatsBar)
│       ├── App.jsx, main.jsx, constants.js, styles.css
├── server/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/applicationController.js
│   │   ├── middleware/errorHandler.js
│   │   ├── models/Application.js
│   │   ├── routes/applicationRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   └── tests/applications.test.js
└── docs/ (screenshots)
```

**REST API**

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications?status=&q=` | List, filter by status, search by company or role |
| GET | `/api/applications/stats` | Counts per status |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create |
| PUT | `/api/applications/:id` | Update |
| DELETE | `/api/applications/:id` | Delete |
| GET | `/api/health` | Health check |

**Key design decisions**

- Controllers only copy allowed fields from the request body (`pickEditable`), so clients cannot set fields like `_id` or `createdAt`.
- Search input is regex-escaped, so characters like `.*` are treated as plain text.
- All errors go through one handler that maps Mongoose validation errors, bad ids and bad JSON to 400, missing records to 404, and everything else to a generic 500.
- `/stats` is declared before `/:id` so it isn't read as an id.

## Setup and installation

**Requirements:** Node.js 18+, Git, and a MongoDB database (a free MongoDB Atlas cluster works).

```bash
git clone https://github.com/pranavitholeti/job-tracker.git
cd job-tracker

# backend
cd server
npm install
cp .env.example .env        # Windows: copy .env.example .env

# frontend
cd ../client
npm install
```

Open `server/.env` and set your values:

```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/job_tracker?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

For a local MongoDB instead, use `MONGO_URI=mongodb://127.0.0.1:27017/job_tracker`.

## Running the application

Use two terminals.

```bash
# Terminal 1: API on http://localhost:5000
cd server
npm run dev

# Terminal 2: React app on http://localhost:5173
cd client
npm run dev
```

Open the address Vite prints (usually `http://localhost:5173`).

**Run the tests**

```bash
cd server
npm test
```

The tests use an in-memory MongoDB, so they don't touch your real database. They cover creating with validation, rejecting bad status and URL values, malformed JSON, listing, filtering, search (including regex-injection input), stats, update, 404 for a missing id, 400 for a malformed id, and delete.

## Screenshots

**Dashboard**

![Dashboard](docs/dashboard.png.png)

**Validation errors**

![Validation](docs/validation.png.png)

**Editing an application**

![Edit](docs/edit.png.png)

## Testing and debugging notes

- Automated: 13 API tests pass (`npm test`).
- Manual: add, edit, delete, inline status change, search, filter, empty-form and bad-URL validation, and data persisting after a page refresh.
- Bug fixed: the server failed to start with `querySrv ECONNREFUSED` because the local DNS could not resolve the Atlas `mongodb+srv` address. Fixed by setting Node's DNS servers at the top of `server/src/server.js`.

## Known limitations

- No user accounts: all data is in one shared collection
- No pagination (fine for hundreds of records, not thousands)
- No automated frontend tests; the UI was tested manually
- Search uses a regex scan rather than a text index
- The DNS override in `server.js` is a workaround for restrictive networks and can be removed on networks where Atlas resolves normally

## AI development experience (Code0)

I used the Code0 VS Code extension during development to understand code, debug errors, and extend the project. I treated its output as a suggestion: I read each change, ran the tests, and tested in the browser before keeping anything.

### 1. Debugging the MongoDB Atlas connection error
- **What I asked Code0:** <paste your actual prompt, e.g. why `querySrv ECONNREFUSED` happens with Atlas>
- **How it helped:** <what it explained or suggested>
- **What I verified myself:** <e.g. applied the change and confirmed the terminal printed "MongoDB connected" and `/api/health` returned ok>
- **Outcome:** <e.g. server now connects to Atlas>

### 2. Understanding the controller code
- **What I asked Code0:** <e.g. explain `applicationController.js` function by function and why `pickEditable` is used>
- **How it helped:** <summary of its explanation>
- **What I verified myself:** <e.g. compared the explanation with the code, and checked that sending `_id` in a request is ignored>
- **Outcome:** <what you now understand or changed>

### 3. Writing an additional test
- **What I asked Code0:** <e.g. add a test that updating with an invalid `jobUrl` returns 400>
- **How it helped:** <what it generated>
- **What I verified myself:** <e.g. read the test, ran `npm test`, confirmed it passes and fails if the validation is removed>
- **Outcome:** <number of tests passing>

### 4. <Add a feature, e.g. follow-up date field>
- **What I asked Code0:** <prompt>
- **How it helped:** <what it changed across model, API, form and list>
- **What I verified myself:** <manual test in the browser, test run>
- **Outcome:** <result>

### 5. <Optional: code review or refactor>
- **What I asked Code0:** <prompt>
- **How it helped:** <suggestions>
- **What I verified myself:** <what you checked>
- **Outcome:** <which suggestion you applied and why>

## Author

Tholeti Pranavi Reddy
GitHub: [pranavitholeti](https://github.com/pranavitholeti)