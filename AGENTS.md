# Turf Rivalry — Agent Context

## Project overview

Turf Rivalry is a private, mobile-first tennis-ball cricket community platform. Its purpose is to preserve the history of one cricket community: two permanent teams, weekly series, configurable matches, ball-by-ball scoring, live score updates, career statistics, awards, rivalry history, gallery photos, and comments.

The product tagline is: “Every match tells a story. Every rivalry creates history.”

Version 1 is intentionally scoped to a single private community. It does not include multiple communities, fantasy cricket, auctions, native mobile apps, live video, payments, or complex notifications.

## Repository layout

- `docs/PRD.md` — product requirements, business rules, roles, roadmap, and open decisions.
- `docs/SYSTEM_DESIGN.md` — architecture, module boundaries, real-time design, security, and testing strategy.
- `docs/DATABASE_DESIGN.md` — MongoDB collections, ownership, indexes, scoring state, corrections, and statistics strategy.
- `docs/API_DESIGN.md` — REST and Socket.IO contracts, response/error formats, validation, and workflows.
- `docs/project.md` — current implementation status, completed major features, next feature, and open decisions.
- `frontend/` — React + Vite client, Redux Toolkit, feature-oriented UI structure.
- `backend/` — Node.js + Express modular monolith, MongoDB/Mongoose, Socket.IO, and domain scoring code.

## Current implementation status

Use `docs/project.md` as the project-status source of truth. Update it whenever a major feature is completed or the planned feature sequence changes.

The public landing page is implemented in `frontend/src/features/home/`. It is composed from reusable sections for the header, hero, live-match preview, platform features, community pillars, captains/rivalry content, and footer.

The frontend also contains an application shell, dashboard placeholder, route setup, reusable UI components, API/socket service foundations, and an authentication feature area.

Authentication is partially implemented and should be treated as an area for deliberate review before extending it:

- first-admin setup and setup-status endpoint;
- invitation-based member registration;
- email/password login;
- access and refresh tokens stored through HTTP-only auth cookies;
- refresh-token session rotation and session listing/revocation;
- logout and current-user endpoints;
- admin invitation creation, listing, and revocation;
- frontend login, register, setup pages, auth slice, protected route, and auth API helpers.

The backend has route placeholders for users, teams, players, series, matches, scoring, statistics, awards, gallery, comments, and dashboard. The scoring module already contains domain-oriented rule and engine files, but the full persistence/API workflow is not yet implemented.

## Core domain rules to preserve

- There is exactly one private community in V1.
- There are exactly two permanent teams.
- A player’s permanent identity/team membership is separate from weekly participation.
- A series represents one weekly session and contains a configurable number of matches.
- Match configuration is historical data and must not be changed by future rules.
- Ball-by-ball delivery records are the source of truth for scorecards and statistics.
- The smaller participating team may receive one extra wicket allowance.
- A common player remains one player identity but can represent either team in a match; player statistics stay consolidated while team attribution follows participation.
- A retired batter may return without losing their accumulated innings record.
- The last batter may continue alone under the community’s special rule.
- Any authenticated member may score; scorer responsibility can change between innings.
- Guests may view permitted live-score information but cannot score, comment, upload, or manage the community.
- Statistics must be recalculable and corrections/audit history must be preserved.

## Technical conventions

- Keep backend code modular: routes handle HTTP wiring, controllers adapt requests/responses, services contain application logic, repositories isolate persistence, models define MongoDB schemas, and validators protect input boundaries.
- Keep cricket rules in domain code rather than scattering them through routes or UI components.
- Prefer backend-authoritative calculations for scoring, match state, permissions, and statistics.
- Use the shared `ApiResponse`, `ApiError`, async handler, validation middleware, authentication middleware, and authorization middleware patterns already present.
- Keep frontend code feature-oriented and mobile-first. Reuse existing UI primitives and keep API access in service/API modules.
- Do not expose passwords, refresh-token hashes, or other secrets in responses or logs.
- Preserve unrelated user changes in the working tree. Before changing overlapping files, inspect the existing diff.

## Verification commands

From `frontend/`:

```bash
npm run build
```

From `backend/`:

```bash
npm test
npm start
```

The backend health endpoint is `GET /api/v1/health`; the development server defaults to port 5000 and Vite defaults to port 5173.

## Important open decisions

Before treating auth as final, clarify the intended onboarding workflow: whether public registration is always invitation-only, whether the first-admin setup page is exposed only during an empty deployment, how invitation acceptance/approval should work, whether login should be allowed for every active account immediately, and the exact boundary between guest live-score access and private historical data. Also confirm cookie/CORS/CSRF behavior for the deployment environment and whether “remember me” should change refresh-session lifetime.

When implementing later modules, resolve the remaining cricket-rule details in the PRD/API/database documents first, especially tied/abandoned match handling, exact extra run/legal-ball behavior, repeated dismissals under solo play, and correction/statistics recalculation semantics.

