# TURF RIVALRY
## Database Design Document

**Version:** 1.0  
**Status:** Initial Database Design Baseline  
**Database:** MongoDB  
**ODM:** Mongoose  
**Application:** Turf Rivalry — Private Cricket Community Platform

---

# 1. Introduction

## 1.1 Purpose

This document defines the database architecture and data model for Turf Rivalry.

It specifies:

- MongoDB collections.
- Document structures and fields.
- Relationships between collections.
- Embedded documents and references.
- Mongoose schema design.
- Indexing strategy.
- Validation rules.
- Data consistency.
- Transaction boundaries.
- Data update and retrieval workflows.

This document will serve as the reference when implementing the database layer.

## 1.2 Database Design Goals

1. Maintain accurate cricket match history.
2. Avoid unnecessary duplication of player identities.
3. Support permanent teams and flexible match participation.
4. Support common players without creating duplicate records.
5. Store individual ball-by-ball scoring events.
6. Preserve scoring correction history.
7. Support permanent player career statistics.
8. Enable historical match and series queries.
9. Maintain reliable relationships between matches, innings and deliveries.
10. Support future application expansion.

## 1.3 Core Database Principle

**Delivery records are the authoritative source of truth for cricket scoring.**

The following information is derived from delivery records:

- Innings totals.
- Batting scorecards.
- Bowling scorecards.
- Player statistics.
- Team statistics.
- Series leaderboards.
- Orange Cap and Purple Cap.
- Statistical awards.

Derived data can be recalculated from authoritative records whenever necessary.

---

# 2. Database Technology

## 2.1 Selected Technology

| Technology | Purpose |
|---|---|
| MongoDB | Primary database |
| Mongoose | ODM and schema management |
| MongoDB Atlas | Managed database hosting |

## 2.2 Database Naming

Development:

`turfrivalry_dev`

Testing:

`turfrivalry_test`

Production:

`turfrivalry_prod`

Each environment should use separate database credentials and configuration.

---

# 3. Collection Overview

The database will contain the following primary collections.

| Collection | Purpose |
|---|---|
| users | Application accounts |
| players | Cricket player identities |
| teams | Permanent cricket teams |
| series | Weekly cricket sessions |
| matches | Individual match configurations |
| innings | Innings information and current state |
| deliveries | Individual ball-by-ball events |
| statistics | Derived performance aggregates |
| awards | Match, series and career awards |
| gallery | Uploaded photo metadata |
| comments | Match and gallery comments |
| sessions | Refresh-token and session management |

Some related information will be stored as embedded subdocuments rather than separate collections.

Examples:

- Match rule configuration.
- Series participant selection.
- Match participant snapshots.
- Common-player configuration.
- Delivery dismissal details.
- Delivery correction audit entries.

---

# 4. Entity Relationship Design

## 4.1 High-Level ER Diagram

```mermaid
erDiagram
    USERS ||--o| PLAYERS : linked_to
    TEAMS ||--o{ PLAYERS : contains
    USERS ||--o{ SESSIONS : owns

    SERIES ||--o{ MATCHES : contains
    MATCHES ||--o{ INNINGS : contains
    INNINGS ||--o{ DELIVERIES : contains

    PLAYERS ||--o{ DELIVERIES : participates
    PLAYERS ||--o{ STATISTICS : owns
    PLAYERS ||--o{ AWARDS : receives

    SERIES ||--o{ AWARDS : recognizes
    MATCHES ||--o{ AWARDS : recognizes

    USERS ||--o{ GALLERY : uploads
    SERIES ||--o{ GALLERY : groups
    USERS ||--o{ COMMENTS : writes
```

The diagram represents conceptual relationships. Not every relationship is a mandatory MongoDB reference, and some relationships are stored as embedded snapshots.

## 4.2 Relationship Summary

| Relationship | Type |
|---|---|
| User → Player | One-to-zero-or-one |
| Team → Player | One-to-many |
| Series → Match | One-to-many |
| Match → Innings | One-to-many |
| Innings → Delivery | One-to-many |
| Player → Statistics | One-to-many |
| Player → Awards | One-to-many |
| User → Gallery | One-to-many |
| User → Comments | One-to-many |

---

# 5. Collection Design

# 5.1 Users Collection

## Purpose

Stores application user accounts.

A user represents someone who can authenticate and access the application.

A cricket player can exist without a user account.

## Schema

```javascript
{
  _id: ObjectId,

  firstName: String,
  lastName: String,

  emailId: String,
  password: String,

  role: {
    type: String,
    enum: ["ADMIN", "MEMBER"]
  },

  playerId: ObjectId,

  status: {
    type: String,
    enum: ["ACTIVE", "SUSPENDED", "INACTIVE"]
  },

  createdAt: Date,
  updatedAt: Date
}
```

## Important Fields

| Field | Description |
|---|---|
| firstName | User's first name |
| lastName | User's last name |
| emailId | Unique login email |
| password | bcrypt password hash |
| role | Admin or member |
| playerId | Linked cricket player |
| status | Account status |

## Constraints

- `emailId` must be unique.
- Password must be hashed before storage.
- `playerId` can be null.
- A player must not be linked to multiple user accounts.
- The active scorer is not a permanent user role.

## Indexes

```javascript
{ emailId: 1 } // unique
{ playerId: 1 } // unique, sparse
```

---

# 5.2 Players Collection

## Purpose

Stores permanent cricket identities and profiles.

A player represents one real person in the cricket community, regardless of whether that person has an application account.

## Schema

```javascript
{
  _id: ObjectId,

  firstName: String,
  lastName: String,

  displayName: String,
  profileImage: String,

  teamId: ObjectId,

  linkedUserId: ObjectId,

  status: {
    type: String,
    enum: ["ACTIVE", "INACTIVE"]
  },

  joinedAt: Date,

  createdAt: Date,
  updatedAt: Date
}
```

## Important Design Decisions

- Every player has exactly one permanent team.
- A player can have an optional linked user account.
- A common player is never represented by duplicate player documents.
- Temporary match participation is not stored as permanent team membership.

## Indexes

```javascript
{ teamId: 1 }
{ linkedUserId: 1 } // unique, sparse
{ displayName: 1 }
```

---

# 5.3 Teams Collection

## Purpose

Stores the two permanent teams.

The application will initially support exactly two teams.

## Schema

```javascript
{
  _id: ObjectId,

  name: String,

  shortName: String,

  description: String,

  logoUrl: String,

  isActive: Boolean,

  createdAt: Date,
  updatedAt: Date
}
```

## Constraints

- Only two permanent teams should be created in V1.
- Team identity must remain stable.
- Players cannot change permanent teams under the current product rules.

Team membership is maintained through `players.teamId`.

---

# 5.4 Series Collection

## Purpose

Represents one weekly cricket session containing multiple matches.

A series is not a multi-week competition.

## Schema

```javascript
{
  _id: ObjectId,

  name: String,

  seriesDate: Date,

  participantSelection: [
    {
      playerId: ObjectId,
      permanentTeamId: ObjectId
    }
  ],

  status: {
    type: String,
    enum: ["PLANNED", "ONGOING", "COMPLETED", "CANCELLED"]
  },

  plannedMatchCount: Number,

  createdBy: ObjectId,

  createdAt: Date,
  updatedAt: Date
}
```

## Participant Selection

Players are selected once for the entire series.

The selected participant list is the canonical series selection.

Every match inherits this selection when it is created.

## Important Rules

- Participants must be selected from the existing permanent rosters.
- Unequal team sizes are allowed.
- A player cannot appear more than once in the participant list.
- Players not selected cannot participate in that series.
- A historical series must preserve its original participant selection.

## Indexes

```javascript
{ seriesDate: -1 }
{ status: 1 }
{ createdBy: 1 }
```

---

# 5.5 Matches Collection

## Purpose

Stores individual matches belonging to a weekly series.

Every match has its own configuration, result and common-player designation.

## Schema

```javascript
{
  _id: ObjectId,

  seriesId: ObjectId,

  matchNumber: Number,

  participantSnapshot: [
    {
      playerId: ObjectId,
      permanentTeamId: ObjectId
    }
  ],

  teamAId: ObjectId,
  teamBId: ObjectId,

  rules: {
    oversPerInnings: Number,

    playersPerTeam: Number,

    bowlingQuota: {
      maxOversPerBowler: Number,
      customRules: [
        {
          oversAllowed: Number,
          bowlerCount: Number
        }
      ]
    },

    smallerTeamExtraWicket: Boolean,

    lastBatterSoloPlay: Boolean,

    retirementAllowed: Boolean,

    customTurfRules: [
      {
        ruleType: String,
        enabled: Boolean,
        description: String
      }
    ]
  },

  commonPlayer: {
    playerId: ObjectId,
    designationConfirmed: Boolean
  },

  status: {
    type: String,
    enum: [
      "SCHEDULED",
      "IN_PROGRESS",
      "COMPLETED",
      "ABANDONED"
    ]
  },

  result: {
    winnerTeamId: ObjectId,
    resultType: String,
    margin: Number,
    summary: String
  },

  startedAt: Date,
  completedAt: Date,

  createdBy: ObjectId,

  createdAt: Date,
  updatedAt: Date
}
```

## Participant Snapshot

The `participantSnapshot` field preserves the player selection at the time of match creation.

This prevents later series changes from altering historical match participation.

## Common Player

The common-player designation is stored per match.

It is not a permanent player attribute.

The actual team represented by the common player during an innings is stored in the relevant innings participation records.

## Match Rules

Rules must be preserved with the match.

Changing the configuration of a future match must not silently change historical matches.

## Indexes

```javascript
{ seriesId: 1, matchNumber: 1 } // unique
{ status: 1 }
{ completedAt: -1 }
```

---

# 5.6 Innings Collection

## Purpose

Stores innings-level information and the current authoritative summary.

Each innings belongs to one match.

## Schema

```javascript
{
  _id: ObjectId,

  matchId: ObjectId,

  inningsNumber: Number,

  battingTeamId: ObjectId,
  bowlingTeamId: ObjectId,

  status: {
    type: String,
    enum: ["NOT_STARTED", "IN_PROGRESS", "COMPLETED"]
  },

  battingParticipation: [
    {
      playerId: ObjectId,
      representedTeamId: ObjectId,

      status: {
        type: String,
        enum: [
          "WAITING",
          "BATTING",
          "RETIRED",
          "OUT",
          "NOT_OUT"
        ]
      },

      battingOrder: Number,
      hasReturned: Boolean
    }
  ],

  bowlingParticipation: [
    {
      playerId: ObjectId,
      representedTeamId: ObjectId
    }
  ],

  activeScorerId: ObjectId,

  currentBatters: {
    strikerId: ObjectId,
    nonStrikerId: ObjectId
  },

  currentBowlerId: ObjectId,

  totalRuns: Number,
  totalWickets: Number,

  legalBalls: Number,

  totalExtras: Number,

  extraBreakdown: {
    wides: Number,
    noBalls: Number,
    byes: Number,
    legByes: Number,
    otherExtras: Number
  },

  wicketAllowance: Number,

  lastDeliverySequence: Number,

  version: Number,

  startedAt: Date,
  completedAt: Date,

  createdAt: Date,
  updatedAt: Date
}
```

## Important Design Decisions

### Innings-specific Team Representation

A common player can represent different teams in different innings.

Therefore, `representedTeamId` belongs to the innings participation record rather than the permanent Player document.

### One Active Scorer

Only one user can be the active scorer for an innings.

`activeScorerId` identifies that user.

A scorer handover updates this field through a controlled atomic operation.

### One Batter Without a Non-Striker

`currentBatters.nonStrikerId` can be null.

When the last remaining batter continues alone, the system must support one active batter.

If that batter is dismissed, the innings ends according to the agreed rule.

### Version

The `version` field supports concurrency control.

Each accepted scoring operation advances the innings version.

## Indexes

```javascript
{ matchId: 1, inningsNumber: 1 } // unique
{ status: 1 }
{ matchId: 1, status: 1 }
```

---

# 5.7 Deliveries Collection

## Purpose

Stores individual ball-by-ball scoring records.

This is the most important collection in the entire application.

Every accepted scoring event creates one authoritative delivery record.

## Schema

```javascript
{
  _id: ObjectId,

  matchId: ObjectId,
  inningsId: ObjectId,

  deliverySequence: Number,

  overNumber: Number,
  ballNumber: Number,

  battingTeamId: ObjectId,
  bowlingTeamId: ObjectId,

  batterId: ObjectId,
  nonStrikerId: ObjectId,
  bowlerId: ObjectId,

  batterRepresentedTeamId: ObjectId,
  bowlerRepresentedTeamId: ObjectId,

  runs: {
    batterRuns: Number,
    extras: Number,
    totalRuns: Number
  },

  extras: {
    wide: Number,
    noBall: Number,
    bye: Number,
    legBye: Number,
    other: Number
  },

  isLegalDelivery: Boolean,

  dismissal: {
    isWicket: Boolean,
    dismissalType: String,
    dismissedPlayerId: ObjectId,
    fielderId: ObjectId
  },

  scoredBy: ObjectId,

  operationId: String,

  status: {
    type: String,
    enum: ["ACTIVE", "VOIDED"]
  },

  createdAt: Date,
  updatedAt: Date
}
```

The exact cricket event fields will be refined during scoring-engine implementation.

## Delivery Sequence

Every delivery receives a unique, sequential number within its innings.

Example:

| Sequence | Over | Ball | Event |
|---:|---:|---:|---|
| 1 | 1 | 1 | Normal delivery |
| 2 | 1 | 2 | Wide |
| 3 | 1 | 2 | Normal delivery |
| 4 | 1 | 3 | No-ball |

The displayed over and ball information is separate from the unique sequence.

A wide or no-ball can create a delivery record without advancing the legal-ball count.

## Idempotency

`operationId` uniquely identifies the scoring command.

If a scorer retries a command after losing network connectivity, the backend must detect the existing operation rather than creating a duplicate delivery.

## Dismissal Information

Dismissal details are stored as an embedded subdocument.

Possible dismissal types include:

- BOWLED
- CAUGHT
- RUN_OUT
- STUMPED
- HIT_WICKET
- RETIRED_OUT
- OTHER

The exact allowed types and their rules will be defined in the scoring engine.

Retirement without dismissal must not automatically create a wicket.

## Corrections

Correction audit history will be maintained separately as described in the audit section.

## Indexes

```javascript
{ inningsId: 1, deliverySequence: 1 } // unique

{ matchId: 1, inningsId: 1 }

{ operationId: 1 } // unique within innings scope
```

The actual uniqueness constraint for operations should be implemented using a compound index on the relevant scope, such as `{ inningsId: 1, operationId: 1 }`.

---

# 6. Supporting Collections

# 6.1 Statistics Collection

## Purpose

Stores derived player and team statistics.

Statistics are calculated from authoritative delivery records and match outcomes.

## Schema

```javascript
{
  _id: ObjectId,

  entityType: {
    type: String,
    enum: ["PLAYER", "TEAM"]
  },

  entityId: ObjectId,

  scope: {
    type: String,
    enum: ["CAREER", "SERIES", "MATCH"]
  },

  scopeId: ObjectId,

  batting: {
    matches: Number,
    innings: Number,
    runs: Number,
    ballsFaced: Number,
    fours: Number,
    sixes: Number,
    highestScore: Number,
    notOuts: Number
  },

  bowling: {
    innings: Number,
    legalBalls: Number,
    runsConceded: Number,
    wickets: Number,
    bestFigures: String
  },

  fielding: {
    catches: Number,
    runOuts: Number,
    stumpings: Number
  },

  updatedAt: Date,
  calculationVersion: Number
}
```

## Important Decisions

- Career statistics are never reset.
- Series and match statistics can be calculated for specific scopes.
- Statistics are derived and rebuildable.
- Team statistics should use the represented team for common-player contributions.
- Player statistics should consolidate all performances under one player identity.

## Indexes

```javascript
{
  entityType: 1,
  entityId: 1,
  scope: 1,
  scopeId: 1
} // unique
```

The statistics schema can evolve as new metrics are introduced.

---

# 6.2 Awards Collection

## Purpose

Stores official award results.

## Schema

```javascript
{
  _id: ObjectId,

  awardType: String,

  scope: {
    type: String,
    enum: ["MATCH", "SERIES", "CAREER"]
  },

  scopeId: ObjectId,

  recipientPlayerId: ObjectId,

  representedTeamId: ObjectId,

  selectionMethod: {
    type: String,
    enum: ["AUTOMATIC", "ADMIN_SELECTED"]
  },

  metricSnapshot: {
    runs: Number,
    wickets: Number,
    strikeRate: Number,
    economy: Number
  },

  awardedAt: Date,

  createdBy: ObjectId,

  createdAt: Date
}
```

## Award Types

Examples:

- BEST_BATSMAN
- BEST_BOWLER
- BEST_ALL_ROUNDER
- MATCH_MVP
- SERIES_MVP
- CAREER_MVP
- ORANGE_CAP
- PURPLE_CAP

Additional milestone records can be represented through award types or a dedicated milestone model if their requirements grow.

## Important Rules

- Statistical awards are determined from recorded performance.
- Subjective awards are selected by an authorized admin.
- Award records preserve the result at the time of recognition.
- Award calculations can be repeated after authorized score corrections.

## Indexes

```javascript
{ scope: 1, scopeId: 1 }
{ recipientPlayerId: 1, awardType: 1 }
```

---

# 6.3 Gallery Collection

## Purpose

Stores image metadata.

Image files themselves are stored in Cloudinary.

## Schema

```javascript
{
  _id: ObjectId,

  uploaderId: ObjectId,

  cloudinaryPublicId: String,

  secureUrl: String,

  caption: String,

  seriesId: ObjectId,

  moderationStatus: {
    type: String,
    enum: ["PENDING", "APPROVED", "REMOVED"]
  },

  moderatedBy: ObjectId,
  moderatedAt: Date,

  createdAt: Date,
  updatedAt: Date
}
```

## Rules

- Any authorized community member can upload images.
- Admins can moderate gallery entries.
- Image metadata remains separate from the actual binary file.
- Deleting an image should coordinate database removal with Cloudinary asset deletion.
- Gallery access must follow the private-community access policy.

## Indexes

```javascript
{ seriesId: 1, createdAt: -1 }
{ uploaderId: 1, createdAt: -1 }
{ moderationStatus: 1, createdAt: -1 }
```

---

# 6.4 Comments Collection

## Purpose

Stores comments associated with match results and gallery photos.

## Schema

```javascript
{
  _id: ObjectId,

  authorId: ObjectId,

  targetType: {
    type: String,
    enum: ["MATCH", "GALLERY"]
  },

  targetId: ObjectId,

  content: String,

  status: {
    type: String,
    enum: ["ACTIVE", "HIDDEN", "DELETED"]
  },

  createdAt: Date,
  updatedAt: Date
}
```

## Polymorphic Reference

`targetType` determines whether `targetId` refers to a Match or Gallery document.

This allows both comment types to share one collection.

## Indexes

```javascript
{ targetType: 1, targetId: 1, createdAt: -1 }
{ authorId: 1, createdAt: -1 }
```

---

# 6.5 Sessions Collection

## Purpose

Stores refresh-token/session information.

## Schema

```javascript
{
  _id: ObjectId,

  userId: ObjectId,

  refreshTokenHash: String,

  expiresAt: Date,

  revokedAt: Date,

  createdAt: Date,

  lastUsedAt: Date
}
```

## Rules

- Store a hash of the refresh token, not the raw token.
- Support refresh-token rotation.
- Revoked sessions must not be accepted.
- Expired sessions should be removed using a TTL index.

## Indexes

```javascript
{ userId: 1 }
{ expiresAt: 1 } // TTL
```

---

# 7. Database Relationships and Data Ownership

Each module should own its primary collection.

| Module | Owned collections |
|---|---|
| Auth | users, sessions |
| Players | players |
| Teams | teams |
| Series | series |
| Matches | matches |
| Scoring | innings, deliveries |
| Statistics | statistics |
| Awards | awards |
| Gallery | gallery |
| Comments | comments |

Modules should communicate through defined service interfaces.

A module should not casually modify another module's documents through direct database queries.

For example, the Awards module should request statistics through the Statistics module rather than implementing its own unrelated player-statistics calculation.

---

# 8. Embedding vs Referencing Strategy

MongoDB supports both embedded documents and references.

Turf Rivalry will use both, depending on the data's access pattern and lifecycle.

## 8.1 Embed These

| Data | Reason |
|---|---|
| Match rules | Belongs to one match and must preserve historical configuration |
| Participant snapshots | Small, fixed match-level record |
| Dismissal information | Part of one delivery |
| Extras breakdown | Part of one delivery |
| Correction audit entries | Belong to the corrected delivery |
| Small custom-rule definitions | Match-specific configuration |

## 8.2 Reference These

| Data | Reason |
|---|---|
| User → Player | Separate account and cricket identity |
| Player → Team | Permanent relationship |
| Series → Match | Match history grows over time |
| Match → Innings | Separate match lifecycle |
| Innings → Deliveries | Delivery history grows over time |
| Player → Statistics | Statistics have separate update/query patterns |
| User → Gallery | Gallery can grow over time |
| User → Comments | Comments can grow over time |

The main rule is to avoid unbounded arrays inside MongoDB documents.

---

# 9. Scoring Correction and Audit Architecture

## 9.1 Correction History

Scoring corrections must preserve historical accountability.

A delivery document will include an embedded correction history:

```javascript
correctionHistory: [
  {
    correctedBy: ObjectId,

    previousValue: {
      runs: {
        batterRuns: Number,
        extras: Number,
        totalRuns: Number
      },

      extras: {
        wide: Number,
        noBall: Number,
        bye: Number,
        legBye: Number,
        other: Number
      },

      dismissal: Object
    },

    newValue: Object,

    reason: String,

    correctedAt: Date
  }
]
```

This allows the application to identify:

- What was originally entered.
- What was changed.
- Who made the correction.
- Why the correction happened.
- When it happened.

## 9.2 Correction Workflow

```text
ADMIN OR AUTHORIZED SCORER
          |
          v
REQUEST CORRECTION
          |
          v
VALIDATE PERMISSION
          |
          v
PRESERVE PREVIOUS VALUE
          |
          v
UPDATE DELIVERY
          |
          v
RECALCULATE INNINGS
          |
          v
RECALCULATE STATISTICS
          |
          v
RECALCULATE AFFECTED AWARDS
          |
          v
BROADCAST UPDATED SCORE
```

Corrections should be restricted to authorized users and should require a reason.

For very large or long-running histories, audit records can later be moved into a dedicated collection.

---

# 10. Scoring Transaction Architecture

A single accepted delivery can affect multiple records:

1. Insert a delivery.
2. Update innings totals.
3. Advance the innings version.
4. Update derived statistics or schedule their recalculation.

These operations must not leave the database in a partially updated state.

## 10.1 Transaction Strategy

Use MongoDB transactions for operations that require atomic updates across multiple documents.

The authoritative delivery insertion and innings summary update should be part of one transaction.

A unique operation ID and expected innings version protect against duplicate or stale submissions.

## 10.2 Scoring Operation

```text
BEGIN TRANSACTION
       |
       v
VERIFY INNINGS VERSION
       |
       v
CHECK OPERATION ID
       |
       v
INSERT DELIVERY
       |
       v
UPDATE INNINGS SUMMARY
       |
       v
INCREMENT VERSION
       |
       v
COMMIT TRANSACTION
       |
       v
BROADCAST CONFIRMED EVENT
```

Never broadcast an official scoring update before the database transaction succeeds.

## 10.3 Statistics Update

Statistics are derived data.

They may be updated within the transaction for a simple implementation or processed after the authoritative scoring transaction using a reliable recalculation mechanism.

For V1, the important requirement is that a failed aggregate update must not silently lose the need to rebuild the aggregate.

An outbox or durable recalculation job can be introduced if asynchronous processing is used.

---

# 11. Innings State and Batter Participation

## 11.1 Batter States

A player participating in an innings can have states such as:

- WAITING
- BATTING
- RETIRED
- OUT
- NOT_OUT

The actual state transitions must be validated by the scoring engine.

## 11.2 Retirement and Return

When a batter retires:

1. Record the retirement event.
2. Preserve existing batting statistics.
3. Update participation status.
4. Allow the scorer to select the returning batter.
5. Select which current batter is replaced.
6. Update the active batter references.
7. Preserve the original player identity and batting history.

Retirement without dismissal does not increment wickets.

## 11.3 Last Batter Solo Play

The innings model allows:

```javascript
currentBatters: {
  strikerId: ObjectId,
  nonStrikerId: null
}
```

When the last active batter is dismissed, the innings is completed.

The system must not require a non-striker for the final batter to continue batting.

---

# 12. Common Player Data Model

A common player must remain a single Player document.

Example:

```text
Player X
  |
  +-- Permanent Team: Team A
  |
  +-- Match 1
  |      |
  |      +-- Common Player: Yes
  |      +-- Innings 1 Representation: Team A
  |      +-- Innings 2 Representation: Team B
  |
  +-- Match 2
         |
         +-- Common Player: Yes
         +-- Innings Representation: Team A
```

Career statistics are consolidated under Player X.

Team statistics attribute contributions according to the team represented in each participation.

The system must validate that the player is eligible under the match's common-player configuration.

---

# 13. Important Database Validation Rules

Validation should exist at multiple levels:

- Request validation.
- Service/business validation.
- Mongoose schema validation.
- MongoDB indexes and constraints where appropriate.

## 13.1 User Validation

- Email must be valid.
- Email must be unique.
- Password must be securely hashed.
- Role must be recognized.

## 13.2 Player Validation

- A player must belong to one permanent team.
- A linked user must be unique.
- A player cannot be duplicated in a team roster.

## 13.3 Series Validation

- Series participants must be valid players.
- Players must belong to the community's two permanent teams.
- A player must not be selected twice.

## 13.4 Match Validation

- Match must reference a valid series.
- Match participants must belong to the series participant selection.
- Team A and Team B must be different.
- Overs and player counts must be valid.
- Match configuration must be preserved.

## 13.5 Delivery Validation

- Delivery must reference a valid innings and match.
- Sequence must be unique within its innings.
- Scorer must be the active scorer.
- Operation ID must be unique within its innings.
- Runs and extras must satisfy the scoring rules.
- Dismissal information must be valid.
- A completed innings cannot accept normal new deliveries.

---

# 14. Indexing Strategy

Indexes should be based on actual application query patterns.

## Initial Index Plan

| Collection | Index |
|---|---|
| users | emailId, unique |
| users | playerId, unique sparse |
| players | teamId |
| teams | name, unique |
| series | seriesDate |
| matches | seriesId + matchNumber, unique |
| matches | status |
| innings | matchId + inningsNumber, unique |
| deliveries | inningsId + deliverySequence, unique |
| deliveries | inningsId + operationId, unique |
| statistics | entityType + entityId + scope + scopeId, unique |
| awards | scope + scopeId |
| gallery | seriesId + createdAt |
| comments | targetType + targetId + createdAt |
| sessions | expiresAt, TTL |

Indexes must be reviewed using MongoDB query profiling as the application grows.

---

# 15. Important Data Retrieval Workflows

## 15.1 Player Profile

```text
PLAYER ID
   |
   v
FETCH PLAYER
   |
   v
FETCH PERMANENT TEAM
   |
   v
FETCH CAREER STATISTICS
   |
   v
FETCH PLAYER AWARDS
   |
   v
RETURN PLAYER PROFILE
```

## 15.2 Match Scorecard

```text
MATCH ID
   |
   v
FETCH MATCH
   |
   v
FETCH INNINGS
   |
   v
FETCH DELIVERIES
   |
   v
CALCULATE SCORECARD
   |
   v
RETURN SCORECARD
```

For performance, frequently requested scorecard components can use maintained innings summaries and derived statistics, while delivery records remain available for full reconstruction.

## 15.3 Series Results

```text
SERIES ID
   |
   v
FETCH SERIES
   |
   v
FETCH MATCHES
   |
   v
FETCH MATCH RESULTS
   |
   v
CALCULATE SERIES WINNER
   |
   v
FETCH SERIES AWARDS
   |
   v
RETURN SERIES SUMMARY
```

---

# 16. Database Backup and Recovery

MongoDB Atlas backups should be configured according to the selected deployment plan.

Important requirements:

- Regular automated backups.
- Secure database credentials.
- Separate development and production databases.
- Tested restoration procedures.
- No production secrets in source control.
- Retention policy appropriate for permanent cricket history.

Because Turf Rivalry is a historical record system, data recovery is particularly important.

---

# 17. Future Database Considerations

The following features are not required for the initial V1 database implementation:

- Player trend analytics.
- Shareable scorecard graphics.
- Multiple communities.
- Offline scoring queues.
- Advanced notification history.

The database should avoid design choices that prevent future expansion, but these features should not introduce unnecessary collections or complexity now.

---

# 18. Final Collection Summary

| Collection | Primary responsibility | Data type |
|---|---|---|
| users | Accounts | Original |
| players | Cricket identities | Original |
| teams | Permanent teams | Original |
| series | Weekly sessions | Original |
| matches | Match configurations | Original |
| innings | Innings state and summary | Original + derived summary |
| deliveries | Scoring events | Authoritative |
| statistics | Performance aggregates | Derived |
| awards | Award records | Recognition records |
| gallery | Photo metadata | Original metadata |
| comments | Community discussion | Original |
| sessions | Authentication sessions | Security |

---

# 19. Final Database Design Principles

1. One person has one permanent Player identity.
2. User accounts and cricket profiles are separate entities.
3. Team membership is permanent.
4. Series participation is temporary.
5. Match participant snapshots preserve historical accuracy.
6. Common-player representation is match/innings-specific.
7. Innings and deliveries are separate collections.
8. Deliveries are the authoritative scoring history.
9. Every delivery has a unique sequence and idempotency identifier.
10. Scoring corrections preserve audit history.
11. Statistics are derived and rebuildable.
12. Awards preserve their scope and recipient.
13. Gallery images live in Cloudinary; metadata lives in MongoDB.
14. Comments support both match and gallery targets.
15. Multi-document scoring updates require appropriate transaction handling.

---

# 20. Final Definition

Turf Rivalry will use MongoDB as its primary database, with a reference-oriented data model supported by embedded subdocuments for bounded, match-specific information.

The database will maintain separate collections for users, players, teams, series, matches, innings, deliveries, statistics, awards, gallery, comments and sessions.

The scoring model will prioritize reliable delivery history, unique operation IDs, innings versioning and correction audit records.

Historical participation and match rules will be preserved through snapshots. Player career statistics will remain consolidated across all matches, while team-level attribution will respect common-player representation.

The database is designed to support accurate scoring, permanent career records, flexible tennis-ball cricket rules and the long-term history of the Turf Rivalry community.

**Document Status:** Database Design Baseline v1.0  
**Next Document:** API Design Document