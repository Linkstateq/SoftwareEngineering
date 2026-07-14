# DevContext

**Full Project Title:** DevContext: A Personal Task and Work-Context Management System for Software Developers

**Selected Task:** Task 1 - Developer Task Management Software System

**Course / Subject:** DLBCSPSE01 - Project: Software Engineering

**University:** IU International University of Applied Sciences

**Student:** SK Sahil

**Project Type:** MERN-Stack Academic Prototype

## 1. About the Project

DevContext helps software developers manage personal tasks while preserving the
technical context required to resume interrupted work. It is a small, explainable
MERN application with secure accounts, projects, task workflows, focus records,
and owner-isolated data.

## 2. Problem Addressed

Ordinary task lists remember *what* is pending but often lose *where* the work
stopped. After switching work, a developer must reconstruct branches, files,
blockers, references, and the intended next action. DevContext keeps those clues
beside the task.

## 3. Individual and Unique Feature

The Context Snapshot records a task's Git branch, current file and module, last
completed action, next action, blocker, and reference URL. The Resume Work panel
turns that snapshot into a concise restart brief, including one-click copying of
the next action and safe opening of a saved reference.

## 4. Main Features

- JWT registration/login and protected, owner-isolated records
- Project and task CRUD; search, filters, sorting, overdue state, list and board
- Context snapshots with activity history
- Local focus timer, persisted sessions, and task minute accounting
- Dashboard status, deadline, recency, and focus summaries
- Responsive, accessible React interface with feedback and confirmation states

## 5. Technology Stack

MongoDB, Mongoose, Express 5, Node.js, React 19, Vite, Axios, React Router,
Context API, JWT, bcryptjs, express-validator, Helmet, CORS, rate limiting,
react-hot-toast, Vitest, and Supertest.

## 6. System Architecture

```mermaid
flowchart LR
  U[Registered Developer] --> C[React client]
  C -->|Bearer JWT / JSON| R[Express routes]
  R --> M[Auth and validation middleware]
  M --> K[Controllers]
  K --> S[Domain services]
  S --> O[Mongoose models]
  O --> D[(MongoDB)]
```

The API follows routes → middleware → controllers → services → models. Services
own business and ownership rules; controllers translate HTTP messages.

## 7. Project Structure

```text
client/             Vite React application
server/src/         Express API, models, services, controllers, routes
server/tests/       Vitest/Supertest integration tests
docs/               Requirements, models, architecture, tests, evaluation
```

## 8. Installation

Requirements: Node.js 20+, npm, and MongoDB 7+ (local or compatible hosted URI).

```bash
git clone <your-repository-url>
cd devcontext-mern
npm run install-all
cp server/.env.example server/.env
cp client/.env.example client/.env
```

## 9. Environment Configuration

Edit `server/.env`: set `MONGODB_URI`, replace `JWT_SECRET` with a long random
value, and keep `CLIENT_URL` aligned with the Vite origin. `client/.env` should
set `VITE_API_URL=http://127.0.0.1:5050/api`. Real `.env` files are ignored.

## 10. Running the Application

```bash
npm run dev       # API :5000 and client :5173
npm run server    # API only
npm run client    # client only
npm run build     # client production build
```

Open http://localhost:5173. API health: http://127.0.0.1:5050/api/health.

## 11. Demonstration Account

Create demonstration data after configuring MongoDB:

```bash
npm run seed
```

- Name: `Tahen Mun`
- Email: `tahen@devcontext.local`
- Password: `Tahen123!`

This account and its records are demonstration data only. The login form is
prefilled for convenience. Re-running the seed replaces only demonstration data.

## 12. API Overview

`/api/auth` provides registration, login, and current user; `/api/projects` and
`/api/tasks` provide CRUD; task subroutes update status and context;
`/api/focus-sessions` records/retrieves focus work; `/api/dashboard/summary`
returns user-scoped aggregates. See [API documentation](docs/api-documentation.md).

## 13. Testing

Tests use an ephemeral, dedicated MongoDB instance and never use development data.

```bash
npm test
npm run lint
npm run build
```

## 14. Software Engineering Documentation

The [docs](docs/) folder contains the problem, objectives, requirements,
scenarios, architecture, UML-style Mermaid models, API specification, test plan,
traceability matrix, and honest evaluation notes.

## 15. Security Measures

Passwords use bcrypt hashing; JWTs expire; protected calls require Bearer tokens;
service queries enforce owner identity; inputs are validated; payload size, CORS,
Helmet, and rate limits are configured; API errors omit internals in production.

## 16. Current Limitations

This is not production-ready. Session tokens in `sessionStorage` remain vulnerable
to successful XSS; there is no refresh/revocation flow, password recovery, email
verification, audit export, distributed timer, or multi-device synchronization.

## 17. Future Enhancements

Add httpOnly-cookie sessions with CSRF protection, accessibility/usability studies,
pagination, richer automated client tests, reminders, context templates, and
optional Git-provider integration after a privacy assessment.

## 18. Academic Context

This repository contains the prototypical implementation developed for the
DLBCSPSE01 Project: Software Engineering course. It presents the implementation
component of a broader software engineering project report covering requirements
analysis, system modelling, architectural design, object design and evaluation.

## 19. Author

SK Sahil — IU International University of Applied Sciences.
