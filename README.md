# Job Application Tracker (MERN)

A full-stack web application for tracking job and internship applications. It helps students manage company details, application statuses, interview progress, and follow-ups in one place.

Built using MongoDB, Express.js, React, and Node.js.

## Problem It Solves

Students applying to multiple companies often struggle to track application statuses, important dates, job links, and follow-ups across scattered notes and spreadsheets.

The Job Application Tracker solves this problem by providing a centralized dashboard where users can manage applications, search and filter records, and monitor their progress through different recruitment stages.

## Features

- Add, edit, and delete job or internship applications.
- Store company name, role, application status, applied date, job URL, and notes.
- Change application status directly from the application card.
- Track five application statuses: Wishlist, Applied, Interview, Offer, and Rejected.
- Search applications by company name or role.
- Filter applications by status.
- View live summary counts for each application status.
- MongoDB aggregation for calculating application statistics.
- Client-side and server-side validation with clear error messages.
- Centralized error handling with consistent JSON responses.
- Automated backend API testing using Jest and Supertest.

## Technologies Used

| Layer | Technology |
|---|---|
| Database | MongoDB Atlas, Mongoose |
| Backend | Node.js, Express.js |
| Frontend | React 18, Vite |
| API | REST API |
| Testing | Jest, Supertest, mongodb-memory-server |
| Development Tools | Git, GitHub, nodemon, Code0 (VS Code extension) |

## Application Architecture

The application follows a client-server architecture.

```text
          CLIENT (React + Vite)
                  |
             App.jsx
          (State Management)
                  |
       Components and API Layer
                  |
           Vite Proxy (/api)
                  |
                  v
          SERVER (Express.js)
                  |
              Routes
                  |
             Controllers
                  |
               Models
                  |
              Mongoose
                  |
                  v
             MongoDB Atlas
```

### Project Structure

```text
job-tracker/
|
├── client/
│   └── src/
│       ├── api/
│       │   └── applications.js
│       ├── components/
│       │   ├── ApplicationForm.jsx
│       │   ├── ApplicationList.jsx
│       │   ├── FilterBar.jsx
│       │   └── StatsBar.jsx
│       ├── App.jsx
│       ├── main.jsx
│       ├── constants.js
│       └── styles.css
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── applicationController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   ├── models/
│   │   │   └── Application.js
│   │   ├── routes/
│   │   │   └── applicationRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   └── tests/
│       └── applications.test.js
│
└── docs/
    ├── dashboard.png.png
    ├── validation.png.png
    └── edit.png.png
```

## REST API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| GET | `/api/applications?status=Applied` | Filter by status |
| GET | `/api/applications?q=Google` | Search by company or role |
| GET | `/api/applications/stats` | Get application statistics |
| GET | `/api/applications/:id` | Retrieve one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/health` | Check API health |

## Key Design Decisions

### 1. Editable Field Whitelisting

The `pickEditable()` function ensures that only permitted fields are copied from the request body.

Fields such as `_id` and `createdAt` cannot be modified through normal create and update requests.

### 2. Safe Search

Search input is escaped before being used in a regular expression. This ensures that special characters such as `.*` are treated as plain text instead of regular expression patterns.

### 3. Centralized Error Handling

All errors are processed through a central error-handling middleware.

- 400 – Invalid input, validation errors, malformed IDs, or invalid JSON.
- 404 – Application not found.
- 500 – Unexpected server errors.

### 4. Route Ordering

The `/stats` route is declared before the `/:id` route to prevent Express from interpreting `stats` as an application ID.

### 5. Database Aggregation

MongoDB aggregation is used to calculate application counts for each recruitment status and display them in the dashboard.

## Setup and Installation

### Prerequisites

- Node.js 18 or later
- npm
- Git
- MongoDB Atlas account or local MongoDB installation

### 1. Clone the Repository

```bash
git clone https://github.com/pranavitholeti/job-tracker.git

cd job-tracker
```

### 2. Install Backend Dependencies

```bash
cd server

npm install
```

Create a `.env` file using the example file:

```bash
cp .env.example .env
```

On Windows:

```bash
copy .env.example .env
```

### 3. Configure Environment Variables

Add the following values to `server/.env`:

```env
PORT=5000

MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/job_tracker?retryWrites=true&w=majority

CLIENT_URL=http://localhost:5173
```

Replace the MongoDB placeholders with your actual database credentials.

For a local MongoDB installation:

```env
MONGO_URI=mongodb://127.0.0.1:27017/job_tracker
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd client

npm install
```

## Running the Application

Run the backend and frontend in separate terminals.

### Terminal 1 – Backend

```bash
cd server

npm run dev
```

The Express API runs at:

`http://localhost:5000`

### Terminal 2 – Frontend

```bash
cd client

npm run dev
```

The React application runs at:

`http://localhost:5173`

Open the frontend URL in your browser to use the application.

## Screenshots

### Dashboard

![Dashboard](docs/dashboard.png.png)

### Form Validation

![Validation](docs/validation.png.png)

### Editing an Application

![Edit](docs/edit.png.png)

## Testing

The backend uses Jest, Supertest, and mongodb-memory-server for automated API testing.

Run the tests:

```bash
cd server

npm test
```

The tests use an in-memory MongoDB database, so they do not modify the actual MongoDB Atlas database.

### Test Coverage

The automated tests cover:

- Creating applications with valid data.
- Rejecting missing required fields.
- Rejecting invalid status values.
- Rejecting invalid job URLs.
- Handling malformed JSON.
- Retrieving all applications.
- Filtering applications by status.
- Searching by company and role.
- Handling regular expression injection input.
- Rejecting invalid status filters.
- Calculating application statistics.
- Updating applications.
- Handling invalid application IDs.
- Returning 404 for missing records.
- Deleting applications.

**Reported test result:** 14 API tests passing after adding an additional update-validation test.

## Testing and Debugging Notes

### Automated Testing

- Used Jest for writing and running backend tests.
- Used Supertest to test REST API endpoints.
- Used mongodb-memory-server to create an isolated database for testing.
- Added a test for invalid job URLs during application updates.

### Manual Testing

Verified the following application operations:

- Adding new applications.
- Editing existing applications.
- Deleting applications.
- Changing application statuses.
- Searching and filtering applications.
- Empty-form and invalid-URL validation.
- Data persistence after refreshing the page.

### MongoDB Atlas Connection Issue

During development, the server encountered a `querySrv ECONNREFUSED` error because the local DNS resolver could not resolve the MongoDB Atlas `mongodb+srv` address.

The issue was addressed by configuring Node.js DNS servers in `server/src/server.js`.

This helped restore the MongoDB Atlas connection in the restrictive network environment.

## Known Limitations

- No user authentication or individual accounts. All users share the same application collection.
- No pagination, making the application better suited to a few hundred records.
- No automated frontend tests; frontend functionality was tested manually.
- Search uses regular expression matching instead of a dedicated text index.
- The DNS configuration workaround may not be necessary on networks where MongoDB Atlas resolves normally.

## AI Development Experience (Code0)

I used the Code0 VS Code extension as an AI-assisted development tool during the development of this project.

It helped me understand existing code, debug issues, improve API test coverage, and plan additional features.

I treated AI-generated suggestions as guidance rather than blindly accepting them. I reviewed the suggested changes, understood their purpose, and used testing and manual verification to validate the implementation.

### 1. Understanding Backend Controller Logic

- **What I asked Code0:**

  "Why is `pickEditable` used?"

- **How it helped:**

  Code0 explained how `pickEditable()` works as a whitelist function. It copies only permitted fields (`company`, `role`, `status`, `appliedOn`, `jobUrl`, and `notes`) from the request body and ignores restricted fields such as `_id` and `createdAt`.

- **What I verified myself:**

  I reviewed `applicationController.js` and traced how `pickEditable()` is used in both create and update operations.

- **Outcome:**

  I gained a better understanding of request-body handling, data protection, and how controllers prevent clients from modifying unintended database fields.

### 2. Adding Automated API Tests

- **What I asked Code0:**

  "Add a test in `server/tests/applications.test.js` that updating an application with an invalid jobUrl returns 400."

- **How it helped:**

  Code0 examined the existing Jest and Supertest test structure and added a test that creates an application, sends an update request with an invalid URL (`not-a-url`), and checks whether the API returns HTTP 400.

- **What I verified myself:**

  I reviewed the generated test and ran:

  ```bash
  npx jest tests/applications.test.js
  ```

  Code0 reported that all 14 tests passed.

- **Outcome:**

  The new test improved backend test coverage by checking server-side URL validation during application updates.

### 3. Planning a Follow-up Date Feature

- **What I asked Code0:**

  "Add an optional followUpDate field to the Application model, the create/update API, the form in ApplicationForm.jsx, and show it in ApplicationList.jsx."

- **How it helped:**

  Code0 analysed the relevant frontend and backend files and prepared a cross-file implementation plan.

  The proposed changes included:

  - Adding an optional Date field to the Mongoose Application schema.
  - Updating the controller's editable-field whitelist.
  - Adding a date input to `ApplicationForm.jsx`.
  - Displaying the follow-up date in `ApplicationList.jsx`.

- **What I verified myself:**

  I reviewed the proposed changes, the implementation plan, and the files involved.

- **Outcome:**

  I gained an understanding of how a new feature requires coordinated changes across the database model, API, frontend form, and application list. The plan was submitted for approval in Code0.

### 4. Understanding API Validation and Error Handling

- **What I used Code0 for:**

  Understanding the existing application controller and its validation-related logic while working on API tests.

- **How it helped:**

  Code0 helped me understand how invalid status values, invalid URLs, malformed IDs, and missing application records are handled by the backend.

- **What I verified myself:**

  I reviewed the existing test cases and the newly added invalid-URL update test.

- **Outcome:**

  I improved my understanding of REST API error handling, HTTP status codes, Mongoose validation, and automated backend testing.

### Overall Learning

Using Code0 helped me become more familiar with AI-assisted software development, debugging, backend architecture, API testing, and feature planning.

I also learned the importance of reviewing AI-generated code, understanding its functionality, and validating changes instead of relying entirely on AI-generated solutions.

## Future Improvements

- Implement user authentication and individual application records.
- Add follow-up reminders and notification support.
- Introduce pagination for larger application datasets.
- Add automated frontend testing.
- Improve search performance using MongoDB text indexes.
- Deploy the application for public access.

## Author

**Tholeti Pranavi Reddy**

GitHub: [pranavitholeti](https://github.com/pranavitholeti)

Project Repository: [Job Application Tracker](https://github.com/pranavitholeti/job-tracker)