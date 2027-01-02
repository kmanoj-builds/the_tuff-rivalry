# Turf Rivalry — Project Status

This file is the running project-status tracker for Turf Rivalry. Update it whenever a major feature is completed, changed, or deliberately deferred.

## Product direction

Turf Rivalry is a private, mobile-first cricket community platform for one fixed community of approximately 15–20 friends. The community has two permanent teams and uses invitation-based membership.

## Current status

### Completed

#### Weekly series management

- Admin can create a weekly series with a date and match count.
- Team A and Team B participants are selected separately.
- Match placeholders are generated automatically.
- Unequal participant counts are supported.
- Members can view planned and historical series.
- Participants can be edited before a match starts.

#### Public landing page

- Responsive public landing page implemented.
- Hero, feature, community, rivalry, live-match preview, header, and footer sections are available.
- Public routes include home, login, registration/invite, and guest live-score placeholder.

#### Authentication and membership foundation

- First account becomes the permanent community administrator automatically.
- Admin is logged in automatically after account creation.
- Later accounts require an administrator-generated invitation code.
- Members are logged in automatically after invitation registration.
- Shared login works for admins and members.
- HTTP-only access and refresh cookies are used.
- Refresh-token sessions are rotated and can be listed/revoked.
- Logout and current-user endpoints are implemented.
- Admin-only invitation APIs are implemented.
- Admin dashboard invitation management is implemented:
  - create single-use or reusable codes;
  - configure usage limits and expiry;
  - add notes;
  - list invitations;
  - copy codes;
  - revoke active codes.
- Mobile authenticated navigation menu is implemented.
- MongoDB configuration supports `DB_NAME`.
- User `playerId` uniqueness now applies only to real linked player IDs, allowing multiple users without player profiles.

## Current implementation state

- Backend authentication and invitation modules are the most complete backend area.
- Backend route placeholders exist for users, teams, players, series, matches, scoring, statistics, awards, gallery, comments, and dashboard.
- Scoring domain files exist, but match persistence and the complete scoring workflow are not implemented.
- Teams and player management are not implemented yet.

## Next major feature

### Match configuration

Build this next because it is required by series, match configuration, scoring, statistics, and awards.

Planned scope:

- Configure the two permanent teams.
- Create and edit player profiles.
- Assign each player to exactly one permanent team.
- Support players without application accounts.
- Optionally link a user account to a player profile.
- View team rosters and player details.
- Restrict team/player mutation actions to admins.
- Preserve permanent team membership and historical identity.

## Planned feature sequence

```text
Teams & Players
    ↓
Weekly Series
    ↓
Match Configuration
    ↓
Ball-by-Ball Scoring
    ↓
Live Updates and Scorecards
    ↓
Statistics and Awards
    ↓
Gallery and Community Interaction
```

## Open decisions

- Exact team setup experience and default team names.
- Player profile fields beyond name, photo, role, and permanent team.
- Whether admins may transfer a player between permanent teams after matches exist.
- How user-account linking to an existing player profile should work.
- The remaining cricket-rule details listed in the PRD, database design, and API design documents.

## Verification baseline

- Frontend: `npm run build` passes.
- Backend: `npm test` passes.
- MongoDB Atlas connection must be available in the active `backend/.env` before running the API.

