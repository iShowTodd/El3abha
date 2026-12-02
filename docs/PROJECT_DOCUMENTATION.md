# El3abha Project Documentation

**Document status:** Implementation-based draft  
**Project repository:** [omar-gamal18/El3abha](https://github.com/omar-gamal18/El3abha)  
**Documentation date:** 2 December 2026

This document follows the DEPI project documentation guidelines and is grounded in the backend code and the team information supplied for this project. The checked-out repository contains the backend only; frontend implementation details below are included only where supplied by the team. Items requiring lecturer feedback, confirmed team details, frontend artifacts, or deployment evidence are called out instead of being presented as verified facts.

## 1. Project Planning & Management

### 1.1 Project proposal

El3abha is a sports-venue discovery and booking platform. Players can find active, approved venues, inspect available times, and submit booking requests with payment-receipt images. Venue owners manage their venues and schedules and review booking requests. Administrators moderate users, owners, venues, bookings, categories, complaints, and platform settings.

**Objectives**

- Make sports venue information and booking availability easier to access.
- Give venue owners tools to publish venues, manage schedules, and review requests.
- Provide administrative workflows for platform moderation and operational reporting.
- Protect role-specific actions with authentication, authorization, validation, and centralized error handling.

**Scope evidenced in the backend**

- Player, owner, and administrator accounts and role-protected APIs.
- Sign-up, login, refresh/logout, and password reset flows.
- Venue discovery, venue management, availability, bookings, and receipt uploads.
- Owner booking, schedule, dashboard, earnings, and payout-account endpoints.
- Administrator moderation, management, settings, activity, and reports.

The web frontend and any payment settlement integration are outside the checked-out repository, so their implementation and completion cannot be verified here.

### 1.2 Project plan and milestones

The dates below reproduce the checkpoints in the supplied DEPI guideline; they are not independently verified completion dates. No Gantt chart, actual progress log, or deployment schedule was present in the repository.

| Work item                                | DEPI Industry checkpoint | DEPI checkpoint | Deliverables                                                    |
| ---------------------------------------- | -----------------------: | --------------: | --------------------------------------------------------------- |
| Project planning & management            |               2 Oct 2026 |     16 Oct 2026 | Proposal, plan, responsibilities, risks, KPIs                   |
| Literature review                        |               9 Oct 2026 |     16 Oct 2026 | Feedback, improvement opportunities, grading criteria           |
| Requirements gathering                   |               9 Oct 2026 |     16 Oct 2026 | Stakeholders, user stories, functional and quality requirements |
| System analysis & design                 |               9 Oct 2026 |      6 Nov 2026 | Architecture, data model, flows, UI/UX and deployment design    |
| Implementation (source code & execution) |              16 Oct 2026 |     30 Nov 2026 | Source code, setup, API information, execution instructions     |
| Final presentation, testing & reports    |              16 Oct 2026 |      4 Dec 2026 | Test evidence, user/technical documentation, presentation       |

### 1.3 Team responsibilities

The brief identifies six people by name: four frontend contributors and two backend contributors. It also says there are three backend contributors, which conflicts with the named roster. Confirm whether a seventh person or a different team count was intended before final submission.

| Team member    | Area     | Responsibility supplied by the team                                                        |
| -------------- | -------- | ------------------------------------------------------------------------------------------ |
| Youssef Wageh  | Frontend | Sign-up, login, and forgot/reset-password pages                                            |
| Habiba Mohamed | Frontend | Owner dashboard pages                                                                      |
| Farah Shabaan  | Frontend | Administrator pages, including the dashboard                                               |
| Rewan Tarek    | Frontend | Frontend contributor; specific feature assignment not supplied                             |
| Omar Gamal     | Backend  | Main backend structure and setup, authentication, and venue, booking, and user controllers |
| Ahmed Arafa    | Backend  | Remaining backend work                                                                     |

The responsibility descriptions above are team-reported and were not checked against frontend source or commit history. The supplied brief does not identify a third backend developer.

### 1.4 Risk assessment and mitigation

| Risk                                                                             | Impact                                                                                    | Mitigation                                                                                                                             |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Backend schema/contract does not include every model used by current handlers    | Owner/admin functions may fail against the checked-in database client                     | Reconcile `prisma/schema.prisma`, generated contract, migrations, and controller queries; run migration and endpoint integration tests |
| Frontend source and design artifacts are not in this checkout                    | End-to-end behavior and UI/UX cannot be verified                                          | Add the frontend repository or source location and versioned wireframes/screenshots to the project documentation                       |
| Sensitive configuration is required for database, JWT, email, and image services | Startup or external-service operations can fail; leaked keys can compromise accounts/data | Keep secrets in environment configuration, do not commit `.env`, rotate exposed keys, and document safe setup                          |
| Booking requests may conflict when simultaneous users choose the same slot       | Duplicate or inconsistent reservations                                                    | Enforce conflict handling atomically at the database/service layer and test concurrent requests                                        |
| Test automation and deployment evidence are absent from this repository          | Regressions or environment-specific failures may go unnoticed                             | Add repeatable unit/integration tests and document a verified deployment pipeline                                                      |
| Unconfirmed team count and incomplete feature assignments                        | Incorrect contribution record in final report                                             | Confirm the roster and map each member to reviewed deliverables                                                                        |

### 1.5 Proposed KPIs

These are recommended acceptance targets, not measured project results. Collect measurements under a documented workload before reporting them as achieved.

| KPI                            |                                                                         Proposed target | Measurement                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------: | ------------------------------------------------------------------ |
| Successful API request latency |                                            p95 under 500 ms for standard read endpoints | Load-test timings, excluding external upload/email latency         |
| API availability               |                                        At least 99% during the agreed evaluation period | Health-check monitoring and incident log                           |
| Booking integrity              |                              Zero duplicate active bookings for a venue/date/start time | Concurrent booking integration test and database constraint checks |
| Critical workflow completion   | 100% pass rate for auth, booking, owner review, and admin approval acceptance scenarios | Recorded acceptance test run                                       |
| Error observability            |                    All unexpected server errors logged with a traceable request context | Log review during test runs                                        |

## 2. Literature Review & Evaluation

### 2.1 Related concepts

The implemented feature set follows common patterns for multi-role booking platforms: role-based access, venue discovery, schedule availability, booking review, moderation, and operational reporting. Authentication uses signed access and refresh tokens; uploaded venue and receipt images use a cloud media provider; and relational data is stored in PostgreSQL.

This is a project feature review, not a cited academic literature review. No external papers, lecturer feedback, evaluation notes, or official grading rubric were included in the repository or supplied brief. Add institution-approved sources and the lecturer’s actual assessment before treating this section as final.

### 2.2 Feedback, improvement opportunities, and grading

- **Lecturer feedback:** Not provided.
- **Suggested improvements:** Align the live schema with the complete set of models referenced by the controllers; add automated tests and API examples; include the frontend source/design artifacts; record accessibility and responsive-design checks; and document a verified deployment.
- **Final grading criteria:** The supplied guideline says grading covers documentation, implementation, testing, and presentation, but gives no weights or mark breakdown. Obtain the official breakdown from the lecturer rather than inventing percentages.

## 3. Requirements Gathering

### 3.1 Stakeholders

| Stakeholder             | Needs                                                                                                           |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| Player                  | Discover venues, check availability, submit a booking and receipt, manage profile, and review own bookings      |
| Venue owner             | Publish and maintain venues, define weekly availability and blocked dates, review bookings, and view earnings   |
| Administrator           | Review owner/venue requests, manage users and bookings, handle complaints/categories/settings, and view reports |
| Project team            | Maintain clear API contracts, consistent database definitions, secure configuration, and testable workflows     |
| DEPI lecturer/evaluator | Review project scope, implementation evidence, tests, documentation, and presentation                           |

### 3.2 User stories and use cases

- As a **player**, I want to register and authenticate so I can access player-only actions.
- As a **player**, I want to browse approved active venues and see available time slots so I can choose a venue and time.
- As a **player**, I want to submit booking details and a receipt image so the owner can review my request.
- As an **owner**, I want to create a venue and maintain its schedule so players can request valid bookings.
- As an **owner**, I want to confirm or reject a pending booking so its state is explicit.
- As an **administrator**, I want to moderate venues, users, and platform operations so the service remains manageable.

### 3.3 Functional requirements

1. The system shall register and authenticate users with `PLAYER`, `OWNER`, or `ADMIN` roles.
2. The system shall support access-token authorization and refresh/logout flows.
3. The system shall provide an email password-reset flow using a verification code and expiring reset session.
4. The system shall expose public discovery for approved, active venues and provide venue details.
5. The system shall let owners manage their venues, schedules, blocked dates/times, and booking decisions.
6. The system shall accept a booking request only for a valid available slot and require a receipt image.
7. The system shall let players view bookings and maintain their profile and profile picture.
8. The system shall provide administrator endpoints for overview, moderation, categories, complaints, settings, activity, and reports.
9. The system shall validate selected inputs and return structured success/error responses.

### 3.4 Non-functional requirements

- **Security:** Password hashing, signed tokens, role checks, HTTP security headers, restricted CORS origins, HTTP-only cookies, and server-side validation.
- **Performance:** Paginate/filter administrative and owner listings where supported; verify performance against the proposed KPI targets.
- **Usability:** Provide separate player, owner, and administrator workflows. Frontend accessibility/responsiveness requires review against frontend source.
- **Reliability:** Centralized not-found/error handling, database connectivity checks at startup, and consistent booking state transitions.
- **Maintainability:** Separate routes, controllers, validators, middleware, utility functions, and persistence configuration.
- **Privacy:** Do not expose password fields or unmasked payout account references in responses; protect `.env` and uploaded/private data.

## 4. System Analysis & Design

### 4.1 Problem statement and objectives

Players and sports-venue operators need a shared workflow for finding venues, publishing availability, and handling booking requests. El3abha provides role-specific APIs and reported frontend dashboards for those workflows, with administrators responsible for platform moderation. The objectives are summarized in [Project proposal](#11-project-proposal).

### 4.2 Use case overview

```mermaid
flowchart LR
  Player --> Auth[Register / sign in / reset password]
  Player --> Browse[Browse approved venues and slots]
  Player --> Booking[Submit receipt-backed booking]
  Player --> Profile[Manage profile]
  Owner --> Venue[Manage venues and photos]
  Owner --> Schedule[Manage weekly slots and blocked times]
  Owner --> Review[Confirm or reject bookings]
  Owner --> Earnings[View dashboard, earnings, payout account]
  Admin --> Moderation[Manage users, owners, venues, bookings]
  Admin --> Operations[Manage categories, complaints, settings]
  Admin --> Reports[View reports and activity]
```

### 4.3 Software architecture

The backend is a modular Express application with controller-based request handling and a PostgreSQL persistence layer through Prisma ORM/Postgres runtime. It is a single API application (not a microservices architecture).

```mermaid
flowchart LR
  Browser[Web client - source not in this repository] -->|HTTPS / JSON / multipart| Express[Express API]
  Express --> Middleware[Security, CORS, cookies, auth, validation]
  Middleware --> Routes[Versioned route groups]
  Routes --> Controllers[Controllers]
  Controllers --> Helpers[Utilities and response/error helpers]
  Controllers --> DB[(PostgreSQL via Prisma runtime)]
  Controllers --> Cloudinary[Cloudinary image storage]
  Controllers --> Email[Resend email service]
```

Requests are mounted under `/api/v1`. The application applies Helmet, a CORS allowlist, JSON parsing, and cookie parsing, then mounts auth, venue, booking, user, owner, and admin routers. A not-found middleware and centralized error handler follow the routes.

### 4.4 Database design and data model

The checked-in `prisma/schema.prisma` and `src/prisma/contract.json` define four core models:

| Model        | Main data                                                                                                   | Relationships and constraints                                     |
| ------------ | ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `User`       | Name, unique email, phone, password hash, role, active state, password-reset fields, creation time          | One user can own venues and make bookings                         |
| `Venue`      | Owner, name, sport/pitch/surface, description, pricing, address/location, hours, facilities, approval state | Belongs to a user; has photos and bookings                        |
| `VenuePhoto` | Image URL and Cloudinary public ID                                                                          | Belongs to a venue; public ID is unique                           |
| `Booking`    | Player, venue, date/time, price/deposit/balance, receipt, state, rejection reason                           | Belongs to a player and venue; unique venue/date/start-time tuple |

The schema uses PostgreSQL, integer auto-increment identifiers, foreign keys, enums for user role, sports, pitch size/surface, venue status, and booking status, plus indexes for common owner/location/status/date lookups. Cascading deletes are declared for venue owner, venue photo, and booking relationships. The core booking states are `pending`, `confirmed`, `rejected`, and `cancelled`; venue states are `pending`, `approved`, and `rejected`.

```mermaid
erDiagram
  USER ||--o{ VENUE : owns
  USER ||--o{ BOOKING : makes
  VENUE ||--o{ VENUE_PHOTO : has
  VENUE ||--o{ BOOKING : receives
  USER {
    int id PK
    string email UK
    string role
    boolean isActive
  }
  VENUE {
    int id PK
    int ownerId FK
    string status
    int hourlyPrice
  }
  VENUE_PHOTO {
    int id PK
    int venueId FK
    string publicId UK
  }
  BOOKING {
    int id PK
    int playerId FK
    int venueId FK
    date date
    string startTime
    string status
  }
```

**Schema alignment warning:** Several owner/admin handlers also query entities/fields such as `VenueSlot`, `BlockedSlot`, `PayoutAccount`, `SportCategoryRecord`, `Complaint`, `PlatformSetting`, and `AuditLog`; these are not present in the checked-in Prisma schema or generated contract. Reconcile the schema, generated contract, and migrations with the implemented handlers before claiming those workflows are deployment-ready. The model descriptions above intentionally reflect only the committed schema/contract.

### 4.5 Data flow and system behavior

**Context-level data flow**

```mermaid
flowchart LR
  Player -->|Search, credentials, booking, receipt| API[El3abha API]
  Owner -->|Venue, schedule, booking decisions| API
  Admin -->|Moderation and operations| API
  API -->|Results and status| Player
  API -->|Dashboard and booking data| Owner
  API -->|Reports and moderation results| Admin
  API <--> DB[(PostgreSQL)]
  API -->|Images| Media[Cloudinary]
  API -->|Password-reset email| Mail[Resend]
```

**Booking request sequence (as implemented in the core booking controller)**

```mermaid
sequenceDiagram
  actor Player
  participant API
  participant DB as PostgreSQL
  participant Media as Cloudinary
  Player->>API: Request slot availability
  API->>DB: Read approved active venue and bookings for date
  DB-->>API: Venue and occupied slots
  API-->>Player: Slots with availability
  Player->>API: Submit venue, date, time, receipt image
  API->>DB: Validate venue and slot / check existing booking
  API->>Media: Upload receipt
  Media-->>API: Receipt URL and public ID
  API->>DB: Create pending booking with price/deposit
  DB-->>API: Booking record
  API-->>Player: Booking submitted
```

The sequence reflects current code behavior; the separate legacy booking controller should be reviewed against the newer owner/admin booking APIs to confirm one canonical booking workflow.

**Booking state flow**

```mermaid
stateDiagram-v2
  [*] --> Pending: Player submits request
  Pending --> Confirmed: Owner confirms
  Pending --> Rejected: Owner or admin rejects
  Confirmed --> Cancelled: Admin cancels
  Rejected --> [*]
  Cancelled --> [*]
```

The primary owner booking handler only allows confirmation/rejection from `pending`. The checked-in schema enum also allows `cancelled`; cancellation permissions and transitions should be verified against all routes and the live schema.

### 4.6 UI/UX and prototyping

The team reports separate player authentication, owner dashboard, and administrator dashboard frontend work. No frontend files, wireframes, mockups, style guide, or accessibility evidence are in this repository. Add those artifacts from the frontend repository to document the actual colors, typography, responsive behavior, and accessibility decisions; do not infer them from API code.

### 4.7 Technology, integration, and deployment

**Verified backend stack:** Node.js/CommonJS, Express 5, PostgreSQL, Prisma client/runtime tooling, `express-validator`, `jsonwebtoken`, `bcryptjs`, `helmet`, `cors`, `cookie-parser`, `multer`, Cloudinary, Resend, and dotenv.

**Deployment status:** No deployment configuration, hosting link, CI/CD workflow, or production runbook is present in the checked-out repository. Treat hosting and deployment as not documented until verified.

**Component boundaries:** HTTP application and route groups; authentication/authorization and validation middleware; controllers; persistence; Cloudinary image storage; Resend email delivery.

## 5. Implementation (Source Code & Execution)

### 5.1 Source structure and coding practices

| Path                                  | Purpose                                                                                            |
| ------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `src/app.js`, `src/server.js`         | Express setup, route mounting, database connection, server start                                   |
| `src/routes/`                         | Route definitions grouped by authentication, venues, bookings, users, owners, and admins           |
| `src/controllers/`                    | Request handling and business workflows                                                            |
| `src/validators/`                     | Request validation rules                                                                           |
| `src/middlewares/`                    | Authentication, role authorization, uploads, error handling, validation errors, not-found handling |
| `src/utils/`                          | API responses/errors, Cloudinary, email, filtering, and owner/admin helpers                        |
| `prisma/schema.prisma`, `src/prisma/` | Database schema and generated persistence contract/runtime                                         |

The code is organized by responsibility and uses role middleware, validation helpers, shared response formatting, and a common error handler. Passwords are hashed with bcrypt; uploads accept JPEG, PNG, and WebP with a 5 MB middleware limit. The repository has no configured lint or automated test script: `npm test` is a placeholder that exits with “Error: no test specified”.

### 5.2 API overview

Base URL in local development: `http://localhost:<PORT>/api/v1`. Protected endpoints require `Authorization: Bearer <access-token>` unless using an auth cookie flow. Upload endpoints use `multipart/form-data`. Success responses use `success`, `message`, and `data`; paginated responses may include `meta`. Error responses use `success: false` and an `error.message`.

| Group    | Method and path (relative to `/api/v1`)                                                                       | Purpose / access                                  |
| -------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Auth     | `POST /auth/signup`, `/auth/login`                                                                            | Register or sign in                               |
| Auth     | `POST /auth/forgotPassword`, `/auth/verifyResetCode`, `/auth/resetPassword`                                   | Password reset email/code/session                 |
| Auth     | `POST /auth/refresh`, `/auth/logout`                                                                          | Refresh access token / end refresh-cookie session |
| Venues   | `GET /venues`, `GET /venues/:id`                                                                              | Public venue discovery/details                    |
| Venues   | `GET /venues/my`, `POST /venues`                                                                              | Owner’s venues / create venue (owner)             |
| Venues   | `GET /venues/admin/all`                                                                                       | Administrator venue listing                       |
| Venues   | `PATCH /venues/:id/pause`, `/resume`, `DELETE /venues/:id`                                                    | Owner/admin venue controls                        |
| Venues   | `PATCH /venues/:id/approve`, `/reject`                                                                        | Administrator moderation                          |
| Bookings | `GET /bookings/venues/:id/slots`                                                                              | Authenticated availability lookup                 |
| Bookings | `POST /bookings/bookings`                                                                                     | Player booking request with receipt               |
| Bookings | `GET /bookings/bookings/my`                                                                                   | Player’s bookings                                 |
| Bookings | `GET /bookings/bookings/venue/:venueId`, `PATCH /bookings/bookings/:id/status`                                | Owner booking management                          |
| Users    | `GET/PATCH/DELETE /users/profile`                                                                             | Authenticated profile management                  |
| Users    | `POST/DELETE /users/profile/picture`                                                                          | Profile picture upload/removal                    |
| Owners   | `GET/POST /owners/venues`, `PUT/DELETE /owners/venues/:id`                                                    | Owner venue management                            |
| Owners   | `GET/POST /owners/venues/:venueId/slots`, `PUT/DELETE /owners/venues/:venueId/slots/:id`                      | Weekly slot management                            |
| Owners   | `GET/POST /owners/venues/:venueId/blocked-slots`, `DELETE /owners/venues/:venueId/blocked-slots/:blockId`     | Blocked date/time management                      |
| Owners   | `GET /owners/bookings`, `/owners/bookings/:id`; `PATCH /owners/bookings/:id/confirm`, `/reject`               | Owner booking review                              |
| Owners   | `GET /owners/overview`, `/earnings`, `/payout-account`; `PUT /owners/payout-account`                          | Owner dashboard and payout details                |
| Admins   | `GET /admins/overview`, `/users`, `/owners`                                                                   | Administrator overview and account lists          |
| Admins   | `PATCH /admins/users/:id/active`; `GET/PATCH /admins/owners/:id/verification`                                 | User state and owner verification                 |
| Admins   | `GET /admins/venues`, `/venues/approvals`, `/venues/:id`; `PATCH /admins/venues/:id/approve`, `/reject`       | Venue moderation                                  |
| Admins   | `GET /admins/bookings`, `/bookings/:id`; `PATCH /admins/bookings/:id/reject`, `/cancel`                       | Booking management                                |
| Admins   | `GET/POST/PUT/PATCH/DELETE /admins/categories...`                                                             | Category management                               |
| Admins   | `GET /admins/complaints`, `/complaints/:id`; `PATCH /admins/complaints/:id/resolve`                           | Complaint management                              |
| Admins   | `GET/PUT /admins/settings`, `GET /admins/activity`, `GET /admins/reports`, `GET /admins/reports/download.csv` | Platform operations, audit, and reporting         |

The booking router is mounted at `/api/v1/bookings` and also defines several paths beginning `/bookings`; the doubled `/bookings/bookings` paths above are therefore the literal paths produced by the current router setup. Confirm whether that prefix is intentional before publishing a stable API contract. The source also contains an older booking/venue controller route group alongside dedicated owner/admin routes, so endpoint behavior should be validated against the current database schema.

### 5.3 Local installation and execution

Prerequisites: Node.js/npm compatible with the installed package versions, PostgreSQL 15 or newer (as specified by `.env.example`), and credentials for the external services used by the workflows being exercised.

1. Clone the repository and install dependencies:

   ```sh
   git clone https://github.com/omar-gamal18/El3abha.git
   cd El3abha
   npm ci
   ```

2. Copy `.env.example` to `.env` and configure the database and service credentials. Never commit `.env`.
3. Configure the Prisma/PostgreSQL connection. Before applying schema changes, verify the migration plan against a disposable or backed-up database; reconcile the schema/contract mismatch noted above.
4. Start the API:

   ```sh
   npm start
   ```

5. Check `GET http://localhost:<PORT>/api/v1/health`. The server connects to the database before listening.

The package also defines `npm run contract:emit`, `npm run migrate`, and `npm run db:update`. Review the migration plan and target database before running database-changing commands. The repository does not declare a Node engine version or include a complete setup README.

**Environment variables referenced by source**

| Variable                                                               | Use                                                      |
| ---------------------------------------------------------------------- | -------------------------------------------------------- |
| `DATABASE_URL`                                                         | PostgreSQL connection                                    |
| `PORT`                                                                 | HTTP listener port                                       |
| `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`                              | Sign/verify access and refresh tokens                    |
| `JWT_ACCESS_EXPIRES_MINUTES`, `JWT_REFRESH_EXPIRES_DAYS`               | Token expiry settings                                    |
| `RESEND_API_KEY`                                                       | Password-reset email delivery                            |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Image storage                                            |
| `NODE_ENV`                                                             | Production cookie security and development error details |
| `SERVICE_FEE`, `BOOKING_HOLD_MINUTES`                                  | Fallback booking-policy settings                         |

Only `DATABASE_URL` is listed in the checked-in `.env.example`; supply and validate the other required settings from the source without placing real secrets in documentation. CORS currently allows the Apidog documentation origin and localhost ports 3000/5000; adjust intentionally for the deployed frontend origin.

### 5.4 Version control and collaboration

The configured repository URL is `https://github.com/omar-gamal18/El3abha`. No branching policy, contribution guide, CI/CD workflow, or pull-request checklist was found in the repository. Adopt and record a team workflow (for example, short-lived feature branches with reviewed pull requests), require tests and migration review for relevant changes, and use meaningful commit/PR descriptions. Do not claim a workflow is already in place without repository evidence.

## 6. Testing & Quality Assurance

### 6.1 Current evidence

No test files or functioning test runner are present in the checked-out project. The `test` script in `package.json` intentionally exits with an error indicating no tests are specified. The test cases below are a proposed manual/integration acceptance plan, not completed test results.

### 6.2 Test plan

| ID        | Scenario                                                                | Expected result                                                                                 |
| --------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| AUTH-01   | Register with valid details; attempt duplicate email                    | First request creates a user; duplicate is rejected with a conflict                             |
| AUTH-02   | Login with valid and invalid credentials                                | Valid login returns user/access token and sets refresh cookie; invalid credentials are rejected |
| AUTH-03   | Complete password reset with valid, expired, and invalid codes          | Only a valid unexpired code permits password update; reset session is cleared                   |
| ACCESS-01 | Call protected endpoint without token or with insufficient role         | Request is rejected with 401 or 403                                                             |
| VENUE-01  | Browse venues with pending/rejected/inactive states                     | Only approved active venues appear in public discovery                                          |
| VENUE-02  | Owner creates venue with valid/invalid image                            | Valid submission is pending review; invalid or missing image is rejected                        |
| BOOK-01   | Request available slot and submit booking with receipt                  | Availability is returned; valid booking is created pending with computed amount                 |
| BOOK-02   | Submit a second active booking for same venue/date/start time           | Conflict is rejected; no duplicate active booking is created                                    |
| OWNER-01  | Confirm/reject pending booking; attempt decision after transition       | First valid transition succeeds; repeated/invalid transition is rejected                        |
| OWNER-02  | Add overlapping weekly schedule or block a booked time                  | Conflicting schedule/block operation is rejected                                                |
| ADMIN-01  | Approve/reject venue and deactivate user with admin role                | Valid moderation action succeeds and is reflected in subsequent reads                           |
| API-01    | Send malformed IDs, invalid payloads, and unsupported upload MIME types | Validation/error middleware returns a useful client error without exposing secrets              |
| DB-01     | Run core and owner/admin endpoints against a clean migrated database    | All queried models/fields exist and workflows complete without schema errors                    |

Record actual run date, environment, test data, result, and bug references when these tests are performed. Add automated unit/integration tests around booking conflicts, permissions, and state transitions before release.

### 6.3 Bug and deployment tracking

No verified bug log, CI results, hosted environment, or deployment URL was present in the repository. Track defects and resolutions in the project issue tracker and attach test evidence to the final report.

## 7. Final Presentation & Reports

- **User manual:** Create role-specific instructions for players, venue owners, and administrators from the running frontend; frontend source/screenshots were not available for this draft.
- **Technical documentation:** This document records the backend architecture, current core schema, APIs, setup, and identified schema alignment work.
- **Presentation:** Prepare a project overview, architecture/data model, role-based workflows, implementation evidence, testing results, limitations, and next steps. No presentation file was included.
- **Video demonstration:** Optional; record a short walkthrough only after validating the full stack against a working database and frontend.

## Appendix: repository review notes

- Backend source and package configuration were reviewed in the checked-out repository on 2 December 2026.
- The project README and frontend code are not present in this checkout.
- The Prisma schema/contract and some current controller model references are inconsistent; see [Database design and data model](#44-database-design-and-data-model).
- No environment secret values are included in this document.
