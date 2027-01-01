# TURF RIVALRY
## System Design & Architecture Document

**Version:** 1.0  
**Status:** Initial Architecture Baseline  
**Architecture Style:** Feature-Based Modular Monolith  
**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)

---

# 1. Introduction

## 1.1 Purpose

This document defines the technical architecture and system design for Turf Rivalry.

It describes how the application will be structured, how its modules communicate, how data is stored, how live scoring works, and how the system maintains consistency and reliability.

It serves as the technical reference for implementation.

## 1.2 Product Overview

Turf Rivalry is a private cricket community platform designed for a group of friends who regularly participate in weekly tennis-ball turf cricket sessions.

The application will provide:

- Community and member management.
- Permanent Team A and Team B management.
- Weekly series creation.
- Match configuration and custom cricket rules.
- Ball-by-ball live scoring.
- Individual player career statistics.
- Automatic match and series awards.
- Team rivalry comparisons.
- Player comparisons.
- Historical match and series records.
- Community gallery and comments.
- PDF scorecard generation.

## 1.3 Architectural Goals

The architecture should prioritize:

1. Maintainability through feature-based organization.
2. Separation of business logic from infrastructure.
3. Accurate ball-by-ball scoring.
4. Reliable real-time score synchronization.
5. Consistent player statistics.
6. Secure authentication and authorization.
7. Easy testing and debugging.
8. Straightforward deployment.
9. Room for future enhancements without unnecessary complexity.

---

# 2. Architecture Overview

## 2.1 Selected Architecture Style

**Modular Monolithic Architecture**

Turf Rivalry will initially operate as one backend application organized into independent business modules.

Each module owns a specific business responsibility and exposes functionality through well-defined interfaces.

The application will not use microservices in V1.

### Why this architecture?

- One backend deployment is easier to maintain.
- Modules provide clear separation of responsibilities.
- Business logic can be tested independently.
- Modules can communicate internally without network overhead.
- The architecture can evolve without requiring an immediate distributed-system design.

## 2.2 High-Level System Architecture

```text
                 USERS
                   |
                   v
          REACT FRONTEND
                   |
          +--------+--------+
          |                 |
          v                 v
       REST API         SOCKET.IO
          |                 |
          +--------+--------+
                   |
                   v
          NODE.JS + EXPRESS
                   |
       MODULAR MONOLITH BACKEND
                   |
    +--------------+----------------+
    |              |                |
    v              v                v
  AUTH          MATCHES          SCORING
  USERS         SERIES           ENGINE
  PLAYERS       TEAMS            DELIVERY
  GALLERY       AWARDS           VALIDATION
  COMMENTS      STATISTICS
    |              |                |
    +--------------+----------------+
                   |
                   v
              MONGODB
                   |
          +--------+--------+
          |                 |
          v                 v
       CLOUDINARY       PDF GENERATION
```

## 2.3 External Services

| Service | Responsibility |
|---|---|
| MongoDB Atlas | Primary application database |
| Cloudinary | Gallery image storage and delivery |
| Frontend hosting | React application hosting |
| Backend hosting | Node.js application hosting |
| GitHub | Source code management |
| GitHub Actions | Automated testing and deployment |

---

# 3. Technology Stack

## 3.1 Frontend

| Technology | Purpose |
|---|---|
| React.js | User interface |
| JavaScript | Application programming language |
| Redux Toolkit | Shared client-side state |
| RTK Query | API communication and caching |
| Socket.IO Client | Real-time communication |
| React Router | Application navigation |
| CSS / CSS framework | Responsive styling |
| PDF download handling | Download generated scorecards |

## 3.2 Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | HTTP server and API framework |
| JavaScript | Backend programming language |
| MongoDB | Primary database |
| Mongoose | Database modeling and interaction |
| Socket.IO | Real-time communication |
| JWT | Authentication tokens |
| bcrypt | Password hashing |
| Cloudinary SDK | Image upload management |
| PDF generation library | Scorecard generation |

## 3.3 Communication

- REST APIs for normal application operations.
- Socket.IO for live match updates.
- MongoDB for persistent application data.
- Cloudinary for image assets.

---

# 4. Backend Architecture

## 4.1 Backend Folder Structure

The backend will follow a feature-based modular structure.

```text
backend/
│
├── src/
│   │
│   ├── config/
│   │   ├── database.js
│   │   ├── cloudinary.js
│   │   └── environment.js
│   │
│   ├── modules/
│   │   │
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   ├── auth.repository.js
│   │   │   ├── auth.model.js
│   │   │   └── auth.validation.js
│   │   │
│   │   ├── users/
│   │   ├── players/
│   │   ├── teams/
│   │   ├── series/
│   │   ├── matches/
│   │   ├── scoring/
│   │   ├── statistics/
│   │   ├── awards/
│   │   ├── gallery/
│   │   ├── comments/
│   │   └── dashboard/
│   │
│   ├── middleware/
│   │   ├── authenticate.js
│   │   ├── authorize.js
│   │   ├── validateRequest.js
│   │   ├── errorHandler.js
│   │   └── rateLimiter.js
│   │
│   ├── sockets/
│   │   ├── socket.js
│   │   ├── match.socket.js
│   │   └── socket.middleware.js
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   └── constants.js
│   │
│   ├── app.js
│   └── server.js
│
├── __test__/
│   ├── unit/
│   ├── integration/
│   ├── api/
│   └── sockets/
│
├── .env
├── .env.example
├── package.json
└── README.md
```

Each module will contain its own routes, controllers, services, repositories, models, and validation rules where applicable.

Smaller modules do not need to create empty files for every layer.

## 4.2 Backend Layer Responsibilities

### Routes

- Define API endpoints.
- Connect endpoints to controllers.
- Apply authentication and authorization middleware.

### Controllers

- Receive HTTP requests.
- Extract and validate request context.
- Call appropriate services.
- Return standardized responses.

Controllers should not contain cricket business logic.

### Services

- Implement business rules.
- Coordinate operations across repositories.
- Call other module services where necessary.

### Repositories

- Encapsulate database operations.
- Handle queries and persistence.
- Keep database access separate from business logic.

### Models

- Define MongoDB document structures using Mongoose.
- Define schema validation and indexes.

### Validators

- Validate incoming request data.
- Prevent invalid match configurations and scoring requests.

## 4.3 Module Responsibilities

| Module | Responsibility |
|---|---|
| Auth | Registration, login, logout and token management |
| Users | User accounts and roles |
| Players | Cricket player profiles |
| Teams | Permanent Team A and Team B |
| Series | Weekly series and participant selection |
| Matches | Match setup, configuration and completion |
| Scoring | Innings, deliveries and scoring engine |
| Statistics | Career statistics and comparisons |
| Awards | Match, series and all-time awards |
| Gallery | Photo uploads and moderation |
| Comments | Comments on matches and gallery photos |
| Dashboard | Aggregated community information |

---

# 5. Frontend Architecture

## 5.1 Selected Architecture

Feature-based React architecture.

Frontend features will be organized around business functionality rather than placing every component into global folders.

## 5.2 Frontend Folder Structure

```text
frontend/
│
├── src/
│   │
│   ├── app/
│   │   ├── store.js
│   │   └── rootReducer.js
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── users/
│   │   ├── players/
│   │   ├── teams/
│   │   ├── series/
│   │   ├── matches/
│   │   ├── scoring/
│   │   ├── statistics/
│   │   ├── awards/
│   │   ├── gallery/
│   │   └── comments/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   └── ui/
│   │
│   ├── hooks/
│   ├── services/
│   │   ├── api.js
│   │   └── socket.js
│   │
│   ├── routes/
│   ├── utils/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── __test__/
├── package.json
└── README.md
```

## 5.3 Frontend State Management

Redux Toolkit and RTK Query will be used together.

### RTK Query

Responsible for:

- Fetching player profiles.
- Fetching series and match information.
- Fetching scorecards.
- Fetching leaderboards.
- Managing API caching.
- Managing loading and error states.

### Redux Toolkit

Responsible for shared client-side application state, including:

- Authentication-related UI state.
- Active scoring interface state.
- Current match context.
- Temporary scoring workflow state.

Socket.IO events will update the relevant live match state and invalidate or refresh affected server-data caches when appropriate.

Local component state will handle temporary UI interactions.

---

# 6. API Architecture

## 6.1 REST API

REST will handle normal application operations.

Example API organization:

```text
/api/v1/auth
/api/v1/users
/api/v1/players
/api/v1/teams
/api/v1/series
/api/v1/matches
/api/v1/matches/:matchId/innings
/api/v1/matches/:matchId/scorecard
/api/v1/statistics
/api/v1/awards
/api/v1/gallery
/api/v1/comments
/api/v1/dashboard
```

Example operations:

| Method | Endpoint | Responsibility |
|---|---|---|
| POST | /auth/register | Register a user |
| POST | /auth/login | Login |
| GET | /players | List players |
| POST | /series | Create weekly series |
| GET | /series/:id | Get series details |
| POST | /matches | Create match |
| GET | /matches/:id | Get match details |
| GET | /matches/:id/scorecard | Get scorecard |
| GET | /statistics/players/:id | Get career statistics |
| POST | /gallery/upload-signature | Request upload authorization |
| POST | /comments | Create a comment |

The exact endpoint contracts will be finalized during API design.

## 6.2 Standard API Response

Successful response:

```json
{
  "success": true,
  "message": "Match created successfully",
  "data": {}
}
```

Error response:

```json
{
  "success": false,
  "message": "Invalid match configuration",
  "errorCode": "INVALID_MATCH_CONFIGURATION"
}
```

Consistent response structures will make frontend API handling easier.

---

# 7. Real-Time Architecture

## 7.1 Technology

Socket.IO will provide real-time score updates.

REST APIs will handle normal application operations, while Socket.IO will handle live match communication.

## 7.2 Match-Specific Rooms

Each live match will have its own Socket.IO room.

Example:

```text
match:matchId123
```

A user viewing a match joins its corresponding room.

Only users subscribed to that match receive its live score events.

## 7.3 Real-Time Scoring Flow

```text
SCORER
   |
   v
REACT SCORING INTERFACE
   |
   v
SUBMIT DELIVERY
   |
   v
NODE.JS BACKEND
   |
   v
AUTHENTICATION CHECK
   |
   v
ACTIVE SCORER CHECK
   |
   v
SCORING ENGINE VALIDATION
   |
   v
SAVE DELIVERY IN MONGODB
   |
   v
UPDATE INNINGS STATE
   |
   v
BROADCAST CONFIRMED EVENT
   |
   v
SOCKET.IO MATCH ROOM
   |
   v
ALL MATCH VIEWERS UPDATED
```

The backend is the authority for every scoring operation.

The frontend must never independently broadcast an unverified score as an official match update.

## 7.4 Socket.IO Events

Possible events include:

| Event | Direction | Responsibility |
|---|---|---|
| match:join | Client → Server | Join match room |
| match:leave | Client → Server | Leave match room |
| scoring:submit | Client → Server | Submit delivery |
| scoring:confirmed | Server → Client | Confirm saved delivery |
| scoring:rejected | Server → Client | Report rejected operation |
| innings:updated | Server → Client | Broadcast innings state |
| match:completed | Server → Client | Broadcast match completion |
| scorer:changed | Server → Client | Notify scorer handover |

Event names and payload contracts will be defined during implementation.

## 7.5 Scorer Concurrency

**Architecture decision: One active scorer per innings.**

Rules:

- Only one member can hold the active scoring responsibility for an innings.
- Other authorized members can view live scores.
- The active scorer can be changed through a controlled handover.
- The backend verifies the active scorer before accepting a scoring operation.
- The system records which member submitted each delivery.
- A scorer who loses the active role cannot continue submitting new deliveries.

Scorer handover should be handled as an atomic server-side operation so that two members cannot simultaneously become the active scorer.

## 7.6 Reliability and Duplicate Prevention

Every scoring command should include:

- A unique operation ID.
- Match ID.
- Innings ID.
- Expected innings version or sequence.
- Delivery information.

The backend should:

1. Authenticate the requester.
2. Verify active scorer permissions.
3. Check whether the operation was already processed.
4. Validate the innings state and delivery.
5. Persist the operation.
6. Update the authoritative innings state.
7. Broadcast the confirmed result.

If a client retries a request, the same operation ID must not create a second delivery.

If the server saves a delivery but the confirmation is lost, the client can safely retry and receive the existing result.

---

# 8. Cricket Scoring Engine

## 8.1 Design Principle

The scoring engine will be a dedicated domain layer inside the scoring module.

It will remain independent of:

- Express controllers.
- HTTP requests.
- Socket.IO connections.
- React components.
- Direct database operations.

This separation allows the cricket rules to be tested independently.

## 8.2 Scoring Engine Responsibilities

The engine will process:

- Runs.
- Extras.
- Legal and illegal deliveries.
- Over completion.
- Batter statistics.
- Bowler statistics.
- Dismissals.
- Retirement and return.
- Wicket allowance.
- Innings completion.
- Custom turf rules.
- Common-player representation.

## 8.3 Custom Rules Configuration

Every match must preserve its own rules configuration.

Potential configuration properties:

```text
Match Rules
│
├── Overs per innings
├── Players per team
├── Bowling quota
├── Extra wicket allowance
├── Common player configuration
├── Last batter solo play
├── Retirement rules
├── Catching rules
├── Run-out rules
└── Other custom turf rules
```

Rules must not be hardcoded around a single fixed match format.

The engine should read the match configuration and apply the appropriate behavior.

## 8.4 Important Cricket Rule Handling

### Unequal Team Sizes

When team sizes differ, the smaller team receives one additional wicket allowance according to the agreed community rule.

### Common Player

A common player is one actual player identity.

The player may represent different teams in different innings or participations.

Career statistics remain consolidated under one player identity, while team-level statistics must respect the team represented.

### Retired Batter

A retired batter can return at any time under the configured community rules.

Previously recorded runs and balls must remain intact.

Retirement must not automatically be treated as a dismissal.

### Last Batter Solo Play

The system must support one active batter without a non-striker.

The innings must not automatically end merely because the last batter is dismissed under the agreed last-batter rule.

The precise wicket-count and repeated-dismissal interpretation must be implemented according to the finalized rule definition.

### Bowling Quotas

Bowling quotas are configured per match.

The engine must prevent a bowler from exceeding the configured quota.

## 8.5 Scoring Engine Output

After processing a valid delivery, the engine should produce an updated state containing:

- Total runs.
- Wickets.
- Overs and balls.
- Current batter information.
- Non-striker information, if applicable.
- Bowler figures.
- Extras.
- Fall of wickets.
- Innings status.
- Updated version or sequence.

The backend persists the result and broadcasts the confirmed state.

---

# 9. Database Architecture

## 9.1 Database Technology

MongoDB with Mongoose.

MongoDB will store application entities and match records.

The database will be organized around business entities rather than creating one enormous document containing the entire community history.

## 9.2 Proposed Collections

| Collection | Responsibility |
|---|---|
| users | Authentication and account details |
| players | Cricket player profiles |
| teams | Permanent Team A and Team B |
| series | Weekly series |
| matches | Individual match configuration and result |
| innings | Innings state and summary |
| deliveries | Ball-by-ball scoring records |
| statistics | Derived player and team statistics |
| awards | Match, series and all-time awards |
| gallery | Image metadata |
| comments | Match and gallery comments |
| sessions/tokens | Authentication session or refresh-token records, as required |

The final schema and relationships will be documented separately in the Database Design Document.

## 9.3 Data Ownership

Each collection should have a clear owning module.

For example:

- Scoring owns innings and delivery records.
- Players owns player profiles.
- Series owns weekly series.
- Gallery owns image metadata.
- Statistics owns derived statistical records.

Modules should access another module's data through defined service or repository interfaces rather than directly depending on its internal implementation.

## 9.4 Indexing Strategy

Indexes will be added based on query patterns.

Initial candidates:

- Users: unique email.
- Players: team and player identifiers.
- Series: creation date and status.
- Matches: series ID and match status.
- Innings: match ID and innings number.
- Deliveries: innings ID and sequence number.
- Statistics: player ID and statistics period/type.
- Gallery: series ID and creation date.
- Comments: target entity ID and creation date.

Unique constraints should prevent duplicate operation IDs within the appropriate match or innings scope.

## 9.5 Data Consistency

Scoring operations must maintain consistency between delivery records and innings state.

Where multiple documents must be updated together, MongoDB transactions should be considered.

The delivery event should remain the authoritative historical record.

Derived score summaries should be reproducible from the stored delivery history.

---

# 10. Statistics Architecture

## 10.1 Selected Strategy

**Hybrid statistics processing.**

Delivery records are the source of truth, while commonly requested statistics can be stored as derived aggregates.

## 10.2 Statistics Flow

```text
DELIVERY RECORDS
       |
       v
STATISTICS PROCESSOR
       |
       v
CALCULATE PLAYER PERFORMANCE
       |
       v
UPDATE DERIVED AGGREGATES
       |
       v
CAREER STATISTICS
       |
       +------> LEADERBOARDS
       |
       +------> PLAYER COMPARISON
       |
       +------> TEAM COMPARISON
       |
       +------> AWARD CALCULATIONS
```

## 10.3 Statistics Categories

### Batting

- Runs.
- Balls faced.
- Fours.
- Sixes.
- Strike rate.
- Highest score.

### Bowling

- Overs.
- Runs conceded.
- Wickets.
- Economy.
- Best bowling figures.

### Career Records

- Total matches.
- Total runs.
- Total wickets.
- MVP count.
- Orange Caps.
- Purple Caps.
- Match and series awards.

## 10.4 Corrections and Recalculation

If a historical delivery is corrected:

1. Record the correction.
2. Update the authoritative match records.
3. Recalculate the affected innings.
4. Recalculate the affected player's statistics.
5. Refresh affected team and series aggregates.
6. Update affected awards and leaderboards.

The system must not allow derived aggregates to become more authoritative than the original scoring history.

---

# 11. Authentication and Authorization

## 11.1 Authentication Strategy

JWT-based authentication using secure HttpOnly cookies.

### Authentication Flow

```text
USER LOGIN
    |
    v
VERIFY CREDENTIALS
    |
    v
GENERATE TOKENS
    |
    v
SET SECURE COOKIES
    |
    v
ACCESS PROTECTED ROUTES
    |
    v
VALIDATE SESSION/TOKEN
```

## 11.2 Security Measures

- Password hashing using bcrypt.
- Secure HttpOnly cookies.
- Secure and appropriate SameSite settings.
- Refresh-token rotation.
- CSRF protection.
- Login rate limiting.
- Input validation.
- Authorization middleware.
- Secure environment variables.

## 11.3 Authorization Roles

The system will support:

| Role | Responsibility |
|---|---|
| Admin | Community administration and moderation |
| Member | Normal community participation |
| Guest Viewer | View permitted live scores without login |
| Active Scorer | Temporary scoring responsibility for an innings |

The active scorer is a temporary responsibility, not a permanent user role.

Guest access must be limited to explicitly permitted live match information.

---

# 12. Gallery and Image Storage Architecture

## 12.1 Technology

Cloudinary will store and deliver gallery images.

MongoDB will store image metadata.

## 12.2 Upload Strategy

Signed direct uploads.

### Upload Flow

```text
MEMBER SELECTS IMAGE
        |
        v
REACT REQUESTS SIGNATURE
        |
        v
BACKEND CHECKS PERMISSION
        |
        v
BACKEND CREATES SIGNATURE
        |
        v
REACT UPLOADS TO CLOUDINARY
        |
        v
BACKEND VALIDATES UPLOAD RESULT
        |
        v
SAVE IMAGE METADATA IN MONGODB
```

## 12.3 Image Metadata

The gallery record should contain:

- Uploader ID.
- Cloudinary public ID.
- Image URL or delivery identifier.
- Caption.
- Series reference, when applicable.
- Upload timestamp.
- Moderation status.

All community members can upload images.

Admins can moderate or remove inappropriate content.

Because this is a private community, image delivery and authorization must be designed to avoid accidentally exposing private gallery assets publicly.

---

# 13. PDF Scorecard Architecture

The backend will generate official PDF scorecards.

The scorecard should be generated from authoritative match and innings records.

It may include:

- Series information.
- Match information.
- Team details.
- Batting scorecard.
- Bowling scorecard.
- Extras.
- Fall of wickets.
- Match result.
- Awards.

The frontend will request the PDF from the backend and provide a download option.

PDF generation should not modify match records.

---

# 14. Security Architecture

Security will be implemented across frontend, backend, database and external services.

## 14.1 Application Security

- Authentication on protected endpoints.
- Role-based and resource-based authorization.
- Request validation.
- Rate limiting.
- Secure cookie configuration.
- Proper CORS configuration.
- Centralized error handling.
- Avoid exposing internal error details.

## 14.2 Database Security

- Managed database credentials.
- Restricted database access.
- Environment-based secrets.
- Regular backups.
- Appropriate network access restrictions.

## 14.3 File Security

- Validate image formats and file sizes.
- Verify uploader permissions.
- Use signed upload authorization.
- Store only trusted Cloudinary asset references.
- Enforce gallery moderation permissions.

## 14.4 Live Scoring Security

- Verify the authenticated user.
- Verify community membership where required.
- Verify active scorer ownership.
- Validate every scoring operation.
- Prevent duplicate operation processing.
- Verify match and innings status.
- Restrict correction operations to authorized users.

---

# 15. Error Handling and Reliability

## 15.1 Centralized Error Handling

All backend modules should use a consistent error-handling approach.

Errors should be classified into:

- Authentication errors.
- Authorization errors.
- Validation errors.
- Business rule errors.
- Database errors.
- External service errors.
- Unexpected internal errors.

## 15.2 Scoring Failure Handling

If a delivery fails validation:

- Do not save the delivery.
- Return a clear rejection response.
- Do not broadcast an official score update.

If persistence fails:

- Do not broadcast the delivery as confirmed.
- Allow a safe retry using the same operation ID.

If the server saves the delivery but the client loses the confirmation:

- A retry must not create a duplicate.
- The server should return the already-processed result.

## 15.3 Logging

Important events should be logged:

- Authentication failures.
- Scoring operations.
- Scorer handovers.
- Score corrections.
- Match completion.
- Gallery moderation.
- External service failures.

Avoid logging passwords, authentication tokens or other secrets.

---

# 16. Deployment Architecture

## 16.1 Initial Deployment

The application will use separate managed hosting for its frontend, backend and database.

```text
             INTERNET
                 |
                 v
          REACT FRONTEND
                 |
                 v
          NODE.JS BACKEND
             /       \
            v         v
        MONGODB    CLOUDINARY
         ATLAS
```

## 16.2 Deployment Components

| Component | Deployment |
|---|---|
| React frontend | Static frontend hosting |
| Express backend | Node.js application hosting |
| MongoDB | MongoDB Atlas |
| Images | Cloudinary |
| Source control | GitHub |
| CI/CD | GitHub Actions |

## 16.3 Environment Configuration

Separate configuration will be maintained for:

- Development.
- Testing.
- Production.

Secrets must never be committed to the repository.

## 16.4 Scaling Strategy

For the initial 10–30 member community:

- One backend application instance.
- One managed MongoDB deployment.
- Match-specific Socket.IO rooms.
- No Redis initially.

If the backend later runs multiple instances, introduce shared Socket.IO infrastructure such as the Redis adapter, along with appropriate shared session and coordination strategies.

---

# 17. Testing Architecture

Testing is particularly important because cricket scoring contains many custom rules and edge cases.

## 17.1 Unit Testing

Test individual business functions.

Priority areas:

- Scoring calculations.
- Extras.
- Dismissals.
- Bowling quotas.
- Retirement and return.
- Common-player representation.
- Unequal team wicket allowances.
- Last batter solo play.
- Innings completion.

## 17.2 Integration Testing

Test interactions between:

- Services and repositories.
- Matches and innings.
- Scoring and statistics.
- Series and awards.
- Gallery and Cloudinary integration.

## 17.3 API Testing

Test:

- Authentication.
- Authorization.
- Series creation.
- Match setup.
- Scoring commands.
- Score corrections.
- Gallery operations.
- PDF generation.

## 17.4 Socket.IO Testing

Test:

- Joining and leaving match rooms.
- Live score broadcasts.
- Scorer handover.
- Unauthorized scoring attempts.
- Duplicate delivery submissions.
- Disconnection and reconnection.

## 17.5 End-to-End Testing

Test the main user journey:

1. Admin creates a community.
2. Members join.
3. Admin creates a weekly series.
4. Participants are selected.
5. Matches are configured.
6. A member scores the innings.
7. Another member takes over in the next innings.
8. Members view live scores.
9. The match is completed.
10. Statistics and awards are updated.
11. The scorecard is downloaded.

---

# 18. Important Architectural Principles

The following principles must guide implementation.

### 18.1 Single Source of Truth

MongoDB delivery records are the authoritative record of scoring history.

### 18.2 Backend Authority

The backend validates and controls all official scoring operations.

### 18.3 Separation of Concerns

Controllers, services, repositories and domain logic must have distinct responsibilities.

### 18.4 Configurable Cricket Rules

Match-specific rules must be stored and preserved with historical match records.

### 18.5 One Player Identity

A common player must never be duplicated as separate player identities.

### 18.6 Recalculable Statistics

Statistics and awards must be reproducible from authoritative match data.

### 18.7 Controlled Real-Time Communication

Only confirmed backend changes should be broadcast to connected viewers.

### 18.8 Avoid Premature Complexity

Do not introduce microservices, Redis or distributed infrastructure without a demonstrated need.

---

# 19. Implementation Roadmap

The architecture will be implemented incrementally.

| Phase | Development Area |
|---|---|
| 1 | Project setup and infrastructure |
| 2 | Authentication and user management |
| 3 | Teams and player management |
| 4 | Weekly series management |
| 5 | Match configuration and custom rules |
| 6 | Cricket scoring engine |
| 7 | Ball-by-ball scoring APIs |
| 8 | Socket.IO live scoring |
| 9 | Scorecards and PDF generation |
| 10 | Career statistics |
| 11 | Awards and leaderboards |
| 12 | Team and player comparisons |
| 13 | Gallery and comments |
| 14 | Dashboard |
| 15 | Testing, security and deployment |

Each phase should be completed and tested before moving into dependent functionality.

---

# 20. Future Architecture Considerations

The following capabilities are intentionally not part of the initial V1 implementation:

- Player performance trend analytics.
- Shareable scorecard graphics.
- Multiple communities.
- Advanced notifications.
- Offline scoring.

The architecture should avoid blocking these capabilities, but they should not introduce unnecessary complexity into the first release.

---

# 21. Open Technical Decisions

The high-level architecture is approved, but some implementation details will need separate design decisions.

1. Exact MongoDB schemas and document relationships.
2. Detailed API request and response contracts.
3. Exact scoring event payloads.
4. Scoring correction and audit-history model.
5. Precise interpretation of repeated last-batter dismissals.
6. Retired batter re-entry behavior in the scoring interface.
7. Detailed award qualification formulas and tie-breakers.
8. Exact Cloudinary access-control configuration.
9. Refresh-token/session persistence strategy.
10. Deployment provider selection.

These are implementation-level design tasks, not reasons to delay the architecture baseline.

---

# 22. Final Architecture Definition

Turf Rivalry will be developed as a JavaScript-based MERN application using a feature-based modular monolith backend and feature-based React frontend.

The backend will use Express.js, MongoDB and Mongoose, with repositories separating persistence from business logic.

REST APIs will handle application operations, while Socket.IO will provide match-specific live updates.

A dedicated cricket scoring engine will validate and process every delivery. Only one active scorer will be permitted per innings, and the backend will persist and validate scoring operations before broadcasting confirmed results.

Delivery records will remain the authoritative source for match history and statistics. Derived aggregates will improve performance without sacrificing recalculation and correction capabilities.

Authentication will use secure HttpOnly cookies. Cloudinary will handle image storage through signed direct uploads. Automated testing will cover the scoring engine, APIs, real-time communication and complete user workflows.

The initial deployment will use separate frontend and backend hosting, managed MongoDB, and Cloudinary, without unnecessary microservices or Redis infrastructure.

**The architecture is designed to keep Turf Rivalry simple to develop, reliable during live matches, maintainable over time, and ready for future expansion.**

---

**Document Status:** Architecture Baseline v1.0  
**Next Design Document:** Database Design Document (MongoDB Collections, Schemas, Relationships, Indexes and Data Flows)