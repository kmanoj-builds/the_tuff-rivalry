# TURF RIVALRY
## API Design Document

**Version:** 1.0  
**Status:** Initial API Design Baseline  
**API Style:** RESTful  
**API Version:** v1  
**Backend:** Node.js + Express.js  
**Database:** MongoDB + Mongoose  
**Real-Time Communication:** Socket.IO

---

# 1. Introduction

## 1.1 Purpose

This document defines the API architecture and endpoint contracts for Turf Rivalry.

It establishes how the React frontend communicates with the Node.js backend and how backend modules expose their functionality.

It covers:

- API structure and naming conventions.
- HTTP methods and endpoints.
- Request and response formats.
- Authentication and authorization.
- Validation.
- Pagination and filtering.
- Match and innings lifecycle.
- Ball-by-ball scoring.
- Scoring corrections.
- Scorer handover.
- Statistics and awards.
- Gallery and comments.
- PDF scorecard generation.
- Socket.IO events.
- Error handling and security.

## 1.2 API Design Goals

1. Maintain consistent API conventions.
2. Provide clear contracts between frontend and backend.
3. Keep business logic inside backend services.
4. Protect sensitive operations through authorization.
5. Support reliable ball-by-ball scoring.
6. Prevent duplicate scoring submissions.
7. Support real-time match updates.
8. Make API testing and documentation straightforward.
9. Keep APIs extensible for future requirements.

---

# 2. API Architecture

## 2.1 Selected Architecture

Turf Rivalry will use RESTful APIs for normal application operations and Socket.IO for real-time communication.

### REST API Responsibilities

- Authentication.
- User management.
- Player management.
- Team management.
- Series creation.
- Match creation and configuration.
- Innings management.
- Ball-by-ball delivery submission.
- Scoring corrections.
- Scorer handover.
- Statistics retrieval.
- Awards.
- Gallery.
- Comments.
- Dashboard.
- PDF generation.

### Socket.IO Responsibilities

- Live score updates.
- Match status updates.
- Innings state updates.
- Scorer handover notifications.
- Match completion notifications.

The backend remains the authority for all official application data.

## 2.2 Base URL

Development:

`http://localhost:5000/api/v1`

Production:

`https://api.example.com/api/v1`

The production domain will be selected during deployment.

## 2.3 API Versioning

URL-based versioning will be used.

Example:

`/api/v1/players`

Future breaking API changes can be introduced through `/api/v2`.

---

# 3. API Module Structure

| Module | Base Endpoint | Responsibility |
|---|---|---|
| Auth | `/auth` | Authentication and sessions |
| Users | `/users` | Account management |
| Players | `/players` | Cricket player profiles |
| Teams | `/teams` | Permanent teams |
| Series | `/series` | Weekly series |
| Matches | `/matches` | Match management |
| Scoring | `/matches/:matchId/innings` | Innings and deliveries |
| Statistics | `/statistics` | Performance statistics |
| Awards | `/awards` | Awards and caps |
| Gallery | `/gallery` | Photo management |
| Comments | `/comments` | Community comments |
| Dashboard | `/dashboard` | Community dashboard |

---

# 4. Standard API Response Structure

Every API should follow a consistent response format.

## 4.1 Success Response

```json
{
  "success": true,
  "message": "Player fetched successfully",
  "data": {
    "playerId": "PLAYER_ID",
    "firstName": "Manoj",
    "lastName": "K"
  }
}
```

## 4.2 Error Response

```json
{
  "success": false,
  "message": "Player not found",
  "errorCode": "PLAYER_NOT_FOUND"
}
```

## 4.3 Paginated Response

```json
{
  "success": true,
  "message": "Players fetched successfully",
  "data": {
    "items": [],
    "pagination": {
      "currentPage": 1,
      "limit": 10,
      "totalItems": 35,
      "totalPages": 4,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

## 4.4 HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 204 | Successful request without response body |
| 400 | Invalid request |
| 401 | Unauthenticated |
| 403 | Forbidden |
| 404 | Resource not found |
| 409 | Conflict |
| 422 | Business rule or semantic validation failure |
| 429 | Rate limit exceeded |
| 500 | Internal server error |
| 502 | External service failure |

---

# 5. Authentication API

Base path:

`/api/v1/auth`

## 5.1 Register

**POST** `/auth/register`

Purpose: Create a new application account.

Request:

```json
{
  "firstName": "Manoj",
  "lastName": "K",
  "emailId": "manoj@example.com",
  "password": "StrongPassword123"
}
```

Response:

```json
{
  "success": true,
  "message": "Account created successfully",
  "data": {
    "userId": "USER_ID",
    "firstName": "Manoj",
    "lastName": "K",
    "emailId": "manoj@example.com",
    "role": "MEMBER"
  }
}
```

The backend must hash the password before storing it.

Registration eligibility and invitation/approval rules must follow the community onboarding policy.

## 5.2 Login

**POST** `/auth/login`

Request:

```json
{
  "emailId": "manoj@example.com",
  "password": "StrongPassword123"
}
```

Response:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "userId": "USER_ID",
      "firstName": "Manoj",
      "lastName": "K",
      "emailId": "manoj@example.com",
      "role": "MEMBER",
      "playerId": "PLAYER_ID"
    }
  }
}
```

Access and refresh tokens are delivered through secure HttpOnly cookies, not returned in the JSON body.

## 5.3 Refresh Session

**POST** `/auth/refresh`

Purpose: Refresh the access token using the refresh-token cookie.

The backend validates the session and rotates the refresh token.

## 5.4 Logout

**POST** `/auth/logout`

Purpose:

- Revoke the current session.
- Invalidate the refresh token.
- Clear authentication cookies.

## 5.5 Current User

**GET** `/auth/me`

Returns the authenticated user's account information and linked player profile, if available.

## 5.6 Session Management

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/auth/sessions` | List active sessions |
| DELETE | `/auth/sessions/:sessionId` | Revoke a session |

These endpoints require authentication and appropriate ownership checks.

---

# 6. User Management API

Base path:

`/api/v1/users`

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/users/me` | Current user profile | Member |
| PATCH | `/users/me` | Update own account details | Member |
| GET | `/users` | List users | Admin |
| GET | `/users/:userId` | Get user details | Admin |
| PATCH | `/users/:userId/status` | Change account status | Admin |
| PATCH | `/users/:userId/role` | Change user role | Admin |

The API must not expose password hashes or authentication secrets.

A user account and a cricket player profile are separate entities.

---

# 7. Player Management API

Base path:

`/api/v1/players`

## 7.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/players` | Create player |
| GET | `/players` | List players |
| GET | `/players/:playerId` | Get player details |
| PATCH | `/players/:playerId` | Update player profile |
| PATCH | `/players/:playerId/status` | Change player status |
| GET | `/players/:playerId/career` | Get career statistics |
| GET | `/players/:playerId/matches` | Get player match history |

## 7.2 Create Player

**POST** `/players`

Request:

```json
{
  "firstName": "Manoj",
  "lastName": "K",
  "teamId": "TEAM_A_ID",
  "displayName": "Manoj"
}
```

Response:

```json
{
  "success": true,
  "message": "Player created successfully",
  "data": {
    "playerId": "PLAYER_ID",
    "firstName": "Manoj",
    "lastName": "K",
    "teamId": "TEAM_A_ID"
  }
}
```

The backend must validate that the selected team exists and that the player does not already have an identity.

## 7.3 Player Listing

**GET** `/players?page=1&limit=10&teamId=TEAM_A_ID`

Supports:

- Pagination.
- Permanent team filtering.
- Active/inactive filtering.
- Display-name sorting.

Players are not allowed to change permanent teams under the current product rules.

---

# 8. Team Management API

Base path:

`/api/v1/teams`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/teams` | Get both teams |
| GET | `/teams/:teamId` | Get team details |
| GET | `/teams/:teamId/players` | Get permanent team roster |
| GET | `/teams/:teamId/statistics` | Get team statistics |

Team creation and deletion will be restricted to initial community setup and administrative operations.

The V1 product must maintain exactly two permanent teams.

---

# 9. Series Management API

Base path:

`/api/v1/series`

## 9.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/series` | Create weekly series |
| GET | `/series` | List series |
| GET | `/series/:seriesId` | Get series details |
| PATCH | `/series/:seriesId` | Update eligible series information |
| PATCH | `/series/:seriesId/participants` | Update participant selection before locking |
| GET | `/series/:seriesId/matches` | Get series matches |
| GET | `/series/:seriesId/summary` | Get series summary |

## 9.2 Create Series

**POST** `/series`

Request:

```json
{
  "name": "Weekend Cricket Series",
  "seriesDate": "2027-01-02",
  "plannedMatchCount": 3,
  "participantSelection": [
    {
      "playerId": "PLAYER_A",
      "permanentTeamId": "TEAM_A"
    },
    {
      "playerId": "PLAYER_B",
      "permanentTeamId": "TEAM_B"
    }
  ]
}
```

Response:

```json
{
  "success": true,
  "message": "Series created successfully",
  "data": {
    "seriesId": "SERIES_ID",
    "name": "Weekend Cricket Series",
    "plannedMatchCount": 3,
    "status": "PLANNED"
  }
}
```

## 9.3 Participant Selection

The participant list is selected once for the series.

Every match inherits this list.

Participant changes must be controlled and should not silently modify already-created historical match snapshots.

---

# 10. Match Management API

Base path:

`/api/v1/matches`

## 10.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/matches` | Create match |
| GET | `/matches` | List matches |
| GET | `/matches/:matchId` | Get match details |
| PATCH | `/matches/:matchId` | Update eligible match configuration |
| POST | `/matches/:matchId/innings` | Initialize innings |
| POST | `/matches/:matchId/start` | Start match |
| POST | `/matches/:matchId/complete` | Complete match |
| POST | `/matches/:matchId/abandon` | Abandon match |
| GET | `/matches/:matchId/scorecard` | Get match scorecard |
| GET | `/matches/:matchId/pdf` | Download PDF scorecard |

## 10.2 Create Match

**POST** `/matches`

Request:

```json
{
  "seriesId": "SERIES_ID",
  "matchNumber": 1,
  "rules": {
    "oversPerInnings": 6,
    "playersPerTeam": 7,
    "smallerTeamExtraWicket": true,
    "lastBatterSoloPlay": true,
    "retirementAllowed": true,
    "bowlingQuota": {
      "maxOversPerBowler": 2
    }
  }
}
```

The backend should:

1. Validate the series.
2. Retrieve selected series participants.
3. Create the participant snapshot.
4. Validate the match rules.
5. Create the match.
6. Set the initial status to SCHEDULED.

## 10.3 Initialize Innings

**POST** `/matches/:matchId/innings`

Request:

```json
{
  "inningsNumber": 1,
  "battingTeamId": "TEAM_A_ID",
  "bowlingTeamId": "TEAM_B_ID",
  "battingParticipation": [
    {
      "playerId": "PLAYER_A",
      "representedTeamId": "TEAM_A_ID"
    }
  ],
  "bowlingParticipation": [
    {
      "playerId": "PLAYER_B",
      "representedTeamId": "TEAM_B_ID"
    }
  ]
}
```

The backend validates:

- Match status.
- Team participation.
- Player eligibility.
- Common-player designation.
- Team representation.
- Innings order.

## 10.4 Start Match

**POST** `/matches/:matchId/start`

This operation starts the configured match after the required setup is complete.

It must not allow an invalid or incomplete match configuration to enter live scoring.

## 10.5 Complete Match

**POST** `/matches/:matchId/complete`

The backend verifies that the required innings have been completed and that the result is valid.

The system then:

- Calculates the match result.
- Finalizes scorecards.
- Updates relevant derived statistics.
- Determines match awards according to the award workflow.
- Broadcasts match completion.

---

# 11. Scoring API

Base path:

`/api/v1/matches/:matchId/innings`

This is the most critical API module.

## 11.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/matches/:matchId/innings` | Get match innings |
| GET | `/matches/:matchId/innings/:inningsId` | Get innings details |
| GET | `/matches/:matchId/innings/:inningsId/deliveries` | Get delivery history |
| POST | `/matches/:matchId/innings/:inningsId/deliveries` | Submit delivery |
| PATCH | `/matches/:matchId/innings/:inningsId/deliveries/:deliveryId/correction` | Correct delivery |
| PATCH | `/matches/:matchId/innings/:inningsId/scorer` | Handover scorer |
| POST | `/matches/:matchId/innings/:inningsId/retire` | Record batter retirement |
| POST | `/matches/:matchId/innings/:inningsId/return` | Return retired batter |

## 11.2 Submit Delivery

**POST** `/matches/:matchId/innings/:inningsId/deliveries`

Request:

```json
{
  "operationId": "unique-client-generated-id",
  "expectedVersion": 12,

  "batterId": "BATTER_ID",
  "nonStrikerId": "NON_STRIKER_ID",
  "bowlerId": "BOWLER_ID",

  "runs": {
    "batterRuns": 4,
    "extras": 0,
    "totalRuns": 4
  },

  "extras": {
    "wide": 0,
    "noBall": 0,
    "bye": 0,
    "legBye": 0,
    "other": 0
  },

  "dismissal": {
    "isWicket": false,
    "dismissalType": null,
    "dismissedPlayerId": null,
    "fielderId": null
  }
}
```

The backend derives or validates the team representation and official delivery details. The client must not be trusted to calculate the official innings totals.

Response:

```json
{
  "success": true,
  "message": "Delivery recorded successfully",
  "data": {
    "deliveryId": "DELIVERY_ID",
    "deliverySequence": 13,
    "totalRuns": 4,
    "isLegalDelivery": true,
    "inningsVersion": 13
  }
}
```

## 11.3 Scoring Validation

The backend verifies:

1. User is authenticated.
2. User belongs to the community.
3. User is the active scorer.
4. Match is in progress.
5. Innings is active.
6. Operation ID has not already been processed.
7. Expected version is current.
8. Batter and bowler are eligible.
9. Delivery follows configured cricket rules.
10. Dismissal information is valid.

If validation fails, the operation must not be persisted as an accepted delivery.

## 11.4 Duplicate Submission

If the same operation ID is submitted again, the backend must return the original processing result rather than creating another delivery.

A retry with a different payload under an already-used operation ID must be rejected as an idempotency conflict.

## 11.5 Delivery History

**GET** `/matches/:matchId/innings/:inningsId/deliveries?page=1&limit=20`

Returns delivery records in sequence order.

The endpoint should support retrieving a full delivery history for scorecard reconstruction and administrative review.

---

# 12. Scoring Correction API

**PATCH** `/matches/:matchId/innings/:inningsId/deliveries/:deliveryId/correction`

Purpose: Correct an existing scoring record.

Request:

```json
{
  "expectedVersion": 13,
  "reason": "Incorrect run entry",
  "correctedDelivery": {
    "runs": {
      "batterRuns": 2,
      "extras": 0,
      "totalRuns": 2
    },
    "extras": {
      "wide": 0,
      "noBall": 0,
      "bye": 0,
      "legBye": 0,
      "other": 0
    }
  }
}
```

Response:

```json
{
  "success": true,
  "message": "Delivery corrected successfully",
  "data": {
    "deliveryId": "DELIVERY_ID",
    "inningsVersion": 14,
    "statisticsRecalculation": "COMPLETED"
  }
}
```

The backend must:

- Check correction permission.
- Preserve the previous delivery value.
- Record the correction reason.
- Update the authoritative delivery.
- Recalculate affected innings state.
- Recalculate affected statistics and awards.
- Broadcast the updated result.

Corrections to historical completed matches must be restricted to authorized administrators.

---

# 13. Scorer Handover API

**PATCH** `/matches/:matchId/innings/:inningsId/scorer`

Request:

```json
{
  "newScorerUserId": "NEW_SCORER_USER_ID",
  "expectedVersion": 14
}
```

Response:

```json
{
  "success": true,
  "message": "Scorer changed successfully",
  "data": {
    "activeScorerId": "NEW_SCORER_USER_ID"
  }
}
```

The backend must perform an atomic handover.

The previous scorer must lose scoring permission when the new scorer becomes active.

An audit record should identify the old scorer, new scorer, authorizing user and handover timestamp.

The handover is not a permanent user role change.

---

# 14. Retirement and Return APIs

## 14.1 Retire Batter

**POST** `/matches/:matchId/innings/:inningsId/retire`

Request:

```json
{
  "playerId": "PLAYER_ID",
  "retirementType": "RETIRED_HURT",
  "reason": "Player needs a break"
}
```

The backend preserves the player's existing batting statistics and updates participation status.

## 14.2 Return Retired Batter

**POST** `/matches/:matchId/innings/:inningsId/return`

Request:

```json
{
  "returningPlayerId": "PLAYER_ID",
  "replacePlayerId": "CURRENT_BATTER_ID"
}
```

The backend validates that:

- The player previously retired.
- The player is eligible to return.
- The selected replacement is currently active.
- The innings remains in progress.

The returning player retains their original runs and balls faced.

---

# 15. Statistics API

Base path:

`/api/v1/statistics`

## 15.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/statistics/players/:playerId/career` | Career statistics |
| GET | `/statistics/players/:playerId/series/:seriesId` | Series statistics |
| GET | `/statistics/players/:playerId/matches/:matchId` | Match statistics |
| GET | `/statistics/leaderboards` | Community leaderboards |
| GET | `/statistics/teams/comparison` | Team rivalry comparison |
| GET | `/statistics/players/comparison` | Player comparison |

## 15.2 Leaderboards

Example:

`GET /statistics/leaderboards?category=RUNS&scope=CAREER&page=1&limit=10`

Possible categories:

- RUNS
- WICKETS
- SIXES
- FOURS
- STRIKE_RATE
- ECONOMY
- MVP_COUNT

## 15.3 Team Comparison

**GET** `/statistics/teams/comparison`

Returns:

- Matches played.
- Matches won.
- Matches lost.
- Drawn matches.
- Total runs.
- Total wickets.
- Other relevant rivalry metrics.

## 15.4 Player Comparison

**GET** `/statistics/players/comparison?playerIds=ID1,ID2`

Returns comparable career statistics for the selected players.

The backend should validate the number of players and ensure they belong to the community.

---

# 16. Awards API

Base path:

`/api/v1/awards`

## 16.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/awards` | List awards |
| GET | `/awards/matches/:matchId` | Match awards |
| GET | `/awards/series/:seriesId` | Series awards |
| GET | `/awards/career` | All-time awards and caps |
| POST | `/awards` | Create admin-selected award |
| PATCH | `/awards/:awardId` | Correct an award |

## 16.2 Award Creation

Admin-selected awards can be submitted through an authorized endpoint.

Automatic statistical awards should be calculated by the backend, not selected by the frontend.

The API must preserve the distinction between automatic and admin-selected awards.

---

# 17. Gallery API

Base path:

`/api/v1/gallery`

## 17.1 Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/gallery/upload-signature` | Generate signed upload authorization |
| POST | `/gallery/confirm-upload` | Confirm uploaded image and save metadata |
| GET | `/gallery` | List gallery images |
| GET | `/gallery/:imageId` | Get image details |
| PATCH | `/gallery/:imageId` | Update caption |
| DELETE | `/gallery/:imageId` | Delete image |
| PATCH | `/gallery/:imageId/moderation` | Moderate image |

## 17.2 Upload Signature

**POST** `/gallery/upload-signature`

Request:

```json
{
  "fileName": "cricket-match.jpg",
  "contentType": "image/jpeg",
  "fileSize": 2500000
}
```

Response:

```json
{
  "success": true,
  "message": "Upload authorization created",
  "data": {
    "uploadUrl": "CLOUDINARY_UPLOAD_URL",
    "signature": "SIGNED_VALUE",
    "timestamp": 1800000000,
    "publicId": "gallery/IMAGE_ID"
  }
}
```

The backend validates:

- User authorization.
- Allowed image format.
- Maximum file size.
- Upload destination.
- Cloudinary signature parameters.

## 17.3 Confirm Upload

**POST** `/gallery/confirm-upload`

Request:

```json
{
  "publicId": "gallery/IMAGE_ID",
  "secureUrl": "https://example.com/image.jpg",
  "caption": "Weekend cricket session",
  "seriesId": "SERIES_ID"
}
```

The backend verifies that the uploaded asset belongs to the authorized upload operation before saving metadata.

The client-provided URL or public ID must not be trusted by itself.

---

# 18. Comments API

Base path:

`/api/v1/comments`

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/comments` | Create comment |
| GET | `/comments` | Get comments |
| PATCH | `/comments/:commentId` | Edit own comment |
| DELETE | `/comments/:commentId` | Delete own comment |
| PATCH | `/comments/:commentId/moderation` | Moderate comment |

## Create Comment

**POST** `/comments`

Request:

```json
{
  "targetType": "MATCH",
  "targetId": "MATCH_ID",
  "content": "Great match today!"
}
```

`targetType` can be:

- MATCH
- GALLERY

The backend validates target existence and user permissions.

---

# 19. Dashboard API

Base path:

`/api/v1/dashboard`

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/dashboard/overview` | Community overview |
| GET | `/dashboard/recent-matches` | Recent matches |
| GET | `/dashboard/current-series` | Current series |
| GET | `/dashboard/leaderboards` | Leaderboard summary |
| GET | `/dashboard/recent-awards` | Recent award winners |

Dashboard APIs should aggregate data through the appropriate backend services.

The frontend should not need to make many unrelated requests to assemble a basic dashboard.

---

# 20. PDF Scorecard API

**GET** `/api/v1/matches/:matchId/pdf`

Purpose: Generate and download an official match scorecard.

The backend retrieves authoritative match and innings information, generates the PDF and returns it as a downloadable file.

Expected response:

- HTTP 200.
- `Content-Type: application/pdf`.
- Appropriate `Content-Disposition` header.

PDF generation must not modify match records.

---

# 21. Socket.IO API Design

Socket.IO is responsible for real-time notifications and live match updates.

It is not the primary delivery submission mechanism.

## 21.1 Connection

Authenticated users connect using the application's authentication mechanism.

Public live-score viewers may connect through a restricted guest-access flow.

## 21.2 Room Structure

Each match has a dedicated room.

Example:

`match:MATCH_ID`

Users viewing that match subscribe to its room.

## 21.3 Client-to-Server Events

| Event | Purpose |
|---|---|
| `match:join` | Join a match room |
| `match:leave` | Leave a match room |

Scoring submission and scorer handover remain REST operations.

## 21.4 Server-to-Client Events

| Event | Purpose |
|---|---|
| `scoring:confirmed` | New delivery accepted |
| `scoring:corrected` | Delivery correction applied |
| `innings:updated` | Innings summary changed |
| `scorer:changed` | Active scorer changed |
| `match:started` | Match started |
| `match:completed` | Match completed |
| `match:abandoned` | Match abandoned |

## 21.5 Example Scoring Event

```json
{
  "event": "scoring:confirmed",
  "data": {
    "matchId": "MATCH_ID",
    "inningsId": "INNINGS_ID",
    "deliveryId": "DELIVERY_ID",
    "deliverySequence": 13,
    "totalRuns": 4,
    "totalWickets": 2,
    "legalBalls": 10,
    "inningsVersion": 13
  }
}
```

The backend emits this event only after the scoring transaction succeeds.

## 21.6 Reconnection

When a viewer reconnects:

1. Rejoin the appropriate match room.
2. Fetch the latest innings snapshot through REST.
3. Compare its version with the last observed version.
4. Resume live updates.

This prevents the frontend from depending on events it may have missed while disconnected.

---

# 22. Request Validation

## 22.1 Selected Library

Zod will validate API request data.

Validation should be applied to:

- Request bodies.
- Query parameters.
- Route parameters.
- Relevant uploaded file metadata.

## 22.2 Validation Layers

1. Request schema validation.
2. Authentication validation.
3. Authorization validation.
4. Business-rule validation.
5. Database constraints.

Request validation does not replace business validation.

For example, a valid `playerId` format does not prove that the player is eligible to participate in a particular match.

## 22.3 Example Validation

A delivery request must validate:

- Required identifiers.
- Non-negative integer run values.
- Valid extras structure.
- Valid dismissal structure.
- Unique operation ID.
- Expected innings version.

The scoring engine then validates the cricket-specific rules.

---

# 23. Error Handling

## 23.1 Centralized Error Middleware

All application errors should pass through centralized Express error middleware.

Controllers should not independently invent response formats.

## 23.2 Error Codes

Examples:

| Error Code | Meaning |
|---|---|
| INVALID_REQUEST | Invalid request data |
| UNAUTHORIZED | Authentication required |
| FORBIDDEN | Insufficient permission |
| USER_NOT_FOUND | User not found |
| PLAYER_NOT_FOUND | Player not found |
| SERIES_NOT_FOUND | Series not found |
| MATCH_NOT_FOUND | Match not found |
| INNINGS_NOT_FOUND | Innings not found |
| MATCH_NOT_IN_PROGRESS | Match cannot accept scoring |
| INNINGS_COMPLETED | Innings already completed |
| NOT_ACTIVE_SCORER | User is not the active scorer |
| DUPLICATE_OPERATION | Operation ID already processed |
| IDEMPOTENCY_CONFLICT | Same operation ID used with different data |
| VERSION_CONFLICT | Innings state is stale |
| INVALID_DELIVERY | Delivery violates scoring rules |
| INVALID_DISMISSAL | Invalid dismissal |
| INVALID_PLAYER_PARTICIPATION | Player is not eligible |
| INVALID_SCORER_HANDOVER | Scorer handover is invalid |
| CLOUDINARY_UPLOAD_FAILED | Image upload failed |
| INTERNAL_SERVER_ERROR | Unexpected backend error |

---

# 24. API Security

## 24.1 Authentication

- JWT access token.
- Refresh token.
- Secure HttpOnly cookies.
- Refresh-token rotation.
- Session revocation.

## 24.2 CSRF

State-changing requests authenticated through cookies must use appropriate CSRF protection.

## 24.3 CORS

Only authorized frontend origins should be allowed.

Credentialed requests must use explicit allowed origins, not wildcard origins.

## 24.4 Rate Limiting

Rate limiting should be applied particularly to:

- Login.
- Registration.
- Refresh.
- Password-related endpoints, if introduced.
- Comment submission.
- Image upload authorization.
- Other sensitive administrative actions.

## 24.5 Request Security

- Secure HTTP headers.
- Request size limits.
- Input validation.
- Safe error responses.
- Protection against NoSQL injection.
- No direct acceptance of arbitrary MongoDB query objects.
- No secrets in application logs.

## 24.6 Public Live Score Access

Guest viewers may access permitted live score information without logging in.

Guest access must not grant permission to:

- Submit deliveries.
- Correct scores.
- Change scorer assignments.
- Modify match configuration.
- Access private user information.
- Upload or moderate gallery content.

---

# 25. Logging and Monitoring

The backend should use structured logging.

Important logged events:

- Authentication attempts.
- Authorization failures.
- Delivery submissions.
- Scoring corrections.
- Scorer handovers.
- Match completion.
- Gallery moderation.
- External service errors.
- Database transaction failures.

Logs should include useful request and resource identifiers without recording passwords, tokens or sensitive personal information.

A request ID should be available to correlate errors across API requests and relevant Socket.IO events.

---

# 26. API Documentation and Testing

## 26.1 OpenAPI / Swagger

OpenAPI will document:

- Endpoint paths.
- HTTP methods.
- Request schemas.
- Response schemas.
- Authentication requirements.
- Error responses.
- Query parameters.
- Examples.

Swagger UI will provide an interactive way to inspect the API.

## 26.2 Postman

Postman collections will cover:

- Authentication.
- User management.
- Player and team operations.
- Series creation.
- Match setup.
- Innings initialization.
- Scoring.
- Corrections.
- Statistics.
- Awards.
- Gallery.
- Comments.

Automated tests should cover the critical workflows.

---

# 27. API Implementation Structure

The API contracts will map to the feature-based backend architecture.

Example:

```text
modules/
│
├── players/
│   ├── player.routes.js
│   ├── player.controller.js
│   ├── player.service.js
│   ├── player.repository.js
│   └── player.validation.js
│
├── matches/
│   ├── match.routes.js
│   ├── match.controller.js
│   ├── match.service.js
│   ├── match.repository.js
│   └── match.validation.js
│
└── scoring/
    ├── scoring.routes.js
    ├── scoring.controller.js
    ├── scoring.service.js
    ├── scoring.repository.js
    ├── scoring.validation.js
    └── domain/
        ├── scoring.engine.js
        └── scoring.rules.js
```

The exact file organization can evolve, but API controllers must remain separate from scoring business logic.

---

# 28. Important API Workflows

## 28.1 Weekly Series Creation

1. Admin requests series creation.
2. Backend validates selected players.
3. Backend verifies permanent team membership.
4. Series is stored.
5. Admin creates individual matches.
6. Each match receives its own participant snapshot.

## 28.2 Match Initialization

1. Create match.
2. Configure custom rules.
3. Initialize innings.
4. Configure batting and bowling participation.
5. Confirm common-player representation.
6. Assign active scorer.
7. Start match.

## 28.3 Live Scoring

1. Scorer opens the active match.
2. React submits a delivery using REST.
3. Backend validates authentication and scorer ownership.
4. Scoring engine validates the delivery.
5. Database transaction persists the delivery and innings update.
6. Backend returns confirmation.
7. Socket.IO broadcasts the confirmed update.
8. Viewers update their live score interface.

## 28.4 Match Completion

1. Final innings reaches completion.
2. Backend validates match state.
3. Match result is calculated.
4. Scorecard is finalized.
5. Statistics and awards are updated.
6. Completion event is broadcast.
7. PDF scorecard becomes available.

---

# 29. Open API Design Details

The following details will be finalized during implementation:

1. Exact registration invitation and approval workflow.
2. Final cricket delivery payload for every dismissal and extras combination.
3. Exact scoring correction permissions.
4. Detailed statistical award tie-breakers.
5. Public guest access mechanism for live scores.
6. Cloudinary upload restrictions and delivery authorization.
7. Exact API pagination defaults and maximum limits.

These details do not change the selected API architecture.

---

# 30. Final API Design Definition

Turf Rivalry will use versioned REST APIs with standardized JSON responses, Zod request validation, centralized error handling, and secure JWT authentication through HttpOnly cookies.

REST endpoints will manage application data and scoring operations. Socket.IO will distribute only confirmed live match updates.

Scoring operations will use unique operation IDs and innings version checks to prevent duplicate or stale submissions. Corrections and scorer handovers will have dedicated endpoints and authorization rules.

The API will follow the feature-based modular backend structure and use OpenAPI/Swagger and Postman for documentation and testing.

The design prioritizes reliable scoring, predictable frontend integration, secure community access and maintainability.

**Document Status:** API Design Baseline v1.0  
**Next Design Area:** Cricket Scoring Engine — Detailed Domain Design