# TURF RIVALRY
## Product Requirements Document (PRD)

**Version:** 1.0  
**Product Type:** Private Cricket Community Platform  
**Application Type:** Mobile-First Responsive Web Application  
**Technology:** MERN Stack  
**Document Status:** Initial Product Requirements Specification

**Tagline:** Every match tells a story. Every rivalry creates history.

---

# 1. Product Overview

## 1.1 Product Description

Turf Rivalry is a private cricket community platform designed for a group of friends who regularly play tennis-ball cricket matches at a turf.

The platform brings the complete cricket experience into one place, including:

- Permanent team management.
- Player profiles and career statistics.
- Weekly series and match management.
- Custom cricket rules.
- Ball-by-ball live scoring.
- Match scorecards.
- Player and team performance analytics.
- Automatic awards and leaderboards.
- Cricket milestones.
- Match history.
- Community photo gallery.
- Comments and interactions.

Unlike conventional cricket scoring applications, Turf Rivalry focuses on preserving the history of a private cricket community and its ongoing team rivalry.

## 1.2 Product Vision

To create a digital home for a cricket community where every match, player performance, achievement, rivalry and memory is recorded and preserved.

## 1.3 Product Mission

To make organizing, playing, recording and analyzing regular turf cricket matches simple, transparent and enjoyable.

## 1.4 Core Product Philosophy

Turf Rivalry is built around three important principles:

1. **Every player has a history:** Individual performances are preserved throughout their cricket career.
2. **Every match contributes to the rivalry:** Match results and team performances build a permanent record between the two teams.
3. **Every delivery matters:** Ball-by-ball scoring provides the foundation for accurate scorecards, statistics, awards and historical records.

---

# 2. Product Goals

The primary objectives are:

1. Establish a centralized platform for one private cricket community.
2. Maintain two permanent cricket teams and their player identities.
3. Organize weekly cricket sessions as series containing multiple matches.
4. Support the community's actual tennis-ball cricket rules.
5. Provide accurate ball-by-ball live scoring.
6. Maintain permanent player career statistics.
7. Automatically calculate awards and performance leaderboards.
8. Compare team and individual performances.
9. Preserve historical matches, series and achievements.
10. Create a shared gallery for cricket memories.

## 2.1 Target Users

- Cricket community administrators.
- Regular players.
- Members responsible for recording scores.
- Members who follow live matches and historical statistics.

The application should be simple enough for members with different levels of technical knowledge.

---

# 3. Product Scope

## 3.1 Version 1 — Included Features

### Community
- Authentication.
- Single private cricket community.
- Member management.
- Role-based permissions.
- Invitation-based membership workflow.

### Teams and Players
- Exactly two permanent teams.
- Player profiles.
- Permanent team membership.
- Series participation management.
- Common-player functionality.

### Cricket Management
- Weekly series creation.
- Multiple matches per series.
- Match configuration.
- Custom cricket rules.
- Match lifecycle management.

### Scoring
- Ball-by-ball scoring.
- Live score updates.
- Batter and bowler statistics.
- Extras and dismissals.
- Retired batter functionality.
- Last batter playing alone.
- Unequal-team extra wicket allowance.
- Common-player representation.
- Score corrections and audit history.

### Performance
- Match scorecards.
- PDF scorecard export.
- All-time player statistics.
- Automatic awards.
- Orange Cap and Purple Cap.
- Team rivalry comparison.
- Player comparison.
- Milestone records.
- Historical results.

### Community Interaction
- Shared photo gallery.
- Member photo uploads.
- Gallery comments.
- Match-result comments.
- Admin photo moderation.

## 3.2 Version 2 — Future Enhancements

- Advanced player performance trend charts.
- Shareable scorecard graphics.
- Additional advanced analytics.

## 3.3 Explicitly Excluded from Version 1

- Multiple cricket communities.
- Public community discovery.
- Fantasy cricket.
- Player auctions and drafts.
- Community voting.
- Automatic achievement badge systems.
- Separate match-highlights module.
- Complex notification systems.
- Expense and payment management.
- Native Android and iOS applications.
- Live video streaming.

---

# 4. User Roles and Permissions

The application should implement role-based authorization.

## 4.1 Administrator

The administrator manages the community and its cricket activities.

Responsibilities:

- Manage community members.
- Manage the two permanent teams.
- Create and edit player profiles.
- Create weekly series.
- Select series participants.
- Configure matches and cricket rules.
- Manage match lifecycle.
- Moderate gallery content.
- Manage inappropriate comments where required.
- Correct or authorize corrections to historical match records.
- Access community-wide management functionality.

## 4.2 Community Member

Every authenticated member can:

- View community information.
- View teams and players.
- View live matches.
- View completed matches and scorecards.
- View player statistics and leaderboards.
- View historical series.
- Upload gallery photographs.
- Comment on match results and gallery photographs.
- Participate in scoring.

## 4.3 Scorer

Scoring is a temporary responsibility, not a permanent account role.

Confirmed requirements:

- Any community member can become the scorer.
- No administrator approval is required for ordinary scoring.
- Scoring responsibility can change between innings.
- When the current scorer goes to bat, another member can take over.
- The application should record which member entered each delivery.

A scorer is responsible for entering accurate ball-by-ball information.

## 4.4 Guest Viewer

Live score information should be accessible without requiring login.

Guest viewers can:

- View an active match.
- Follow live scores.
- View permitted public-facing scorecard information.

Guest viewers cannot:

- Modify scores.
- Upload photographs.
- Comment.
- Access private community management features.

The exact public-access boundary for completed historical information must be finalized before implementation.

## 4.5 Permission Summary

| Feature | Admin | Member | Guest |
|---|---|---|---|
| View live score | Yes | Yes | Yes |
| View statistics | Yes | Yes | Permitted information |
| Create series | Yes | No | No |
| Configure match | Yes | No | No |
| Score innings | Yes | Yes | No |
| Upload photos | Yes | Yes | No |
| Comment | Yes | Yes | No |
| Moderate photos | Yes | No | No |
| Manage members | Yes | No | No |

---

# 5. Community Management

## 5.1 Community Structure

Version 1 supports exactly one private cricket community.

The community contains:

- Community information.
- Administrators.
- Members.
- Two permanent teams.
- Player profiles.
- Weekly series.
- Individual matches.
- Statistics and historical records.
- Shared gallery.

## 5.2 Membership

The application should provide:

- Registration.
- Login.
- Logout.
- Profile management.
- Invitation-based joining.
- Administrator-controlled membership management.

A member should belong to the single community supported by Version 1.

The exact invitation acceptance and administrator approval workflow remains to be finalized.

---

# 6. Team Management

## 6.1 Permanent Teams

The community has exactly two permanent teams:

- Team A.
- Team B.

The administrator can configure team names and team information.

Examples:

- Team A — Avengers.
- Team B — Royals.

## 6.2 Permanent Membership

Every player belongs permanently to one of the two teams.

Requirements:

- Players cannot switch teams as part of ordinary match participation.
- Permanent team membership must remain independent of weekly participation.
- Historical team membership must not be overwritten by match-level selections.

## 6.3 Unequal Team Sizes

The application must support teams with unequal player counts.

Examples:

- Team A: 7 players.
- Team B: 6 players.
- Team A: 8 players.
- Team B: 7 players.

The smaller team receives one additional wicket allowance.

This is an extra wicket allowance, not an additional life or a dismissal reversal.

The scoring engine must account for this rule when determining innings completion.

---

# 7. Player Management

## 7.1 Player Identity

Every player must have one unique cricket identity within the community.

A player identity must be independent of the player's login account.

The platform should support a player profile even when that player does not have an application account.

## 7.2 Player Profile Information

A player profile should include:

- First name.
- Last name.
- Profile photograph.
- Permanent team.
- Playing role, if provided.
- Match participation history.
- Batting statistics.
- Bowling statistics.
- Fielding statistics.
- Awards.
- Milestones.
- Career records.

## 7.3 Career History

Player statistics must accumulate across all completed matches.

Important requirements:

- Statistics must never reset at the beginning of a new series.
- A player's performance must remain recorded even when their team loses.
- A player must retain one career identity across all matches.
- A common player's statistics must not be duplicated.

---

# 8. Weekly Series Management

## 8.1 Definition

A series represents one weekly cricket session containing multiple individual matches.

A series is not a multi-week tournament.

Each weekly session creates a separate series.

Example:

**Series: Weekend Rivalry — Week 01**

- Match 1.
- Match 2.
- Match 3.

The next week's cricket session creates another series.

## 8.2 Series Creation

The administrator should be able to:

1. Create a new series.
2. Enter a series name.
3. Select the session date.
4. Select participating players from Team A.
5. Select participating players from Team B.
6. Configure the number of matches.
7. Save the series.

## 8.3 Participant Selection

Participants are selected once for the entire series.

Business rules:

- Every match inherits the series participant list.
- Players who are not selected cannot participate in that series.
- The participant list should not need to be recreated for each match.
- Permanent team membership must remain unchanged.
- The application must support different numbers of participants from each team.

There are no substitutes in the current Version 1 rules.

There is no separate attendance-management feature.

## 8.4 Match Count

The administrator can configure the number of matches in a series.

Examples:

- 2 matches.
- 3 matches.
- 4 matches.
- 5 matches.

The number of matches must not be restricted to a fixed format.

## 8.5 Series Results

The series winner is determined by the number of matches won by each team.

Example:

| Result | Team A | Team B |
|---|---:|---:|
| Matches won | 3 | 1 |

Team A wins the series.

An even-numbered series can finish level.

For example, in a four-match series:

- Team A wins two matches.
- Team B wins two matches.

The series is recorded as a draw.

The treatment of tied, abandoned and individual drawn matches must be specified in the series calculation rules.

---

# 9. Match Management and Configuration

## 9.1 Match Creation

Each match belongs to one series.

The administrator should configure:

- Match number.
- Match date.
- Participating teams.
- Match participants inherited from the series.
- Number of overs per innings.
- Bowling quota.
- Toss winner.
- Batting or bowling decision.
- Opening batters.
- Opening bowler.
- Common-player designation.
- Special turf rules.

## 9.2 Overs Configuration

Overs per innings must be customizable.

Examples:

- 6 overs.
- 8 overs.
- 10 overs.
- Other custom values.

The scoring engine must use the configured number of overs.

## 9.3 Bowling Quota Configuration

The application must support custom bowling restrictions.

Examples:

- Six-over match: one bowler can bowl two overs.
- Eight-over match: two bowlers can bowl two overs each.

The administrator must be able to configure the bowling quota for each match.

The scoring engine should prevent a bowler from exceeding the configured limit.

## 9.4 Match Status

Supported match statuses:

- Upcoming.
- Live.
- Paused.
- Completed.
- Abandoned.

The application should support starting, pausing, resuming and completing a match.

## 9.5 Match Configuration Preservation

Each match must preserve its own configuration.

Changing rules for a future match must not modify the historical rules or results of an existing match.

---

# 10. Custom Cricket Rules Engine

The cricket rules engine is one of the most important components of Turf Rivalry.

The application must support the community's actual tennis-ball cricket rules rather than assuming that every match follows standard professional cricket regulations.

## 10.1 Customizable Match Rules

The match configuration should support:

- Overs per innings.
- Number of participating players.
- Bowling quota.
- Extra wicket allowance.
- Common-player designation.
- Special turf rules.
- Custom dismissal behavior.
- Delivery and extras rules.

## 10.2 Special Turf Rules

The application should support special rules such as:

- One-tip-one-hand catches.
- Direct-hit rules.
- Other match-specific dismissal restrictions.

The selected rules must be stored with the match configuration.

## 10.3 Dismissal Types

The application should distinguish between dismissal types.

Initial supported categories:

- Bowled.
- Caught.
- Run-out.
- Stumping.
- Other configured dismissals.

The scoring engine must preserve dismissal details separately rather than treating every wicket as an identical event.

## 10.4 Unequal-Team Extra Wicket Rule

When one team has fewer participating players than the other, the smaller team receives one additional wicket allowance.

Example:

Team A has 7 participants.

Team B has 6 participants.

Team B receives one additional wicket allowance.

This must be implemented as a match-level rule.

## 10.5 Retired Batter Rule

A batter may retire and return later.

Confirmed behavior:

- Retirement does not automatically count as a dismissal.
- The batter's existing runs and balls faced must be preserved.
- The batter may return at any time.
- The batter does not need to wait for another batter to be dismissed.

The application must maintain the player's previous batting record when they return.

## 10.6 Last Batter Playing Alone

The community follows a special last-batter rule.

Confirmed behavior:

- The last batter can continue batting alone.
- A non-striker is not required.
- The batter may continue after a dismissal.
- The innings must not automatically end solely because the final batter has been dismissed.
- The batter can continue until the allotted overs are completed.

The scoring engine must explicitly support an innings with one active batter.

This behavior must override ordinary all-out assumptions.

The precise treatment of repeated dismissals and wicket totals under this rule must be finalized in the detailed scoring specification.

---

# 11. Common Player Management

## 11.1 Definition

A common player is one actual player who can represent either team during a match.

The common player:

- Is an existing player identity.
- Is not an additional player outside the two team rosters.
- Is included in the larger team's player count.
- Also participates for the smaller team.
- Must not be represented as two separate player identities.

## 11.2 Common Player Selection

Common-player selection is decided separately for each match in a series.

Example:

| Match | Common player |
|---|---|
| Match 1 | Player X |
| Match 2 | Player Y |
| Match 3 | None |

The administrator or scorer records the selection during match setup.

## 11.3 Common Player Participation

A common player can bat or bowl for either team depending on the innings and the team's requirement.

The system must record which team the player represents for each participation.

For example:

- Player X represents Team A while batting.
- Player X represents Team B while bowling in another innings, if applicable.

The player remains one individual throughout.

## 11.4 Statistical Attribution

Career statistics must be consolidated under the common player's single identity.

Team statistics must be attributed to the team represented during the corresponding participation.

This distinction is essential for accurate player comparison and team rivalry statistics.

---

# 12. Live Ball-by-Ball Scoring

## 12.1 Overview

Live scoring is the core functionality of Turf Rivalry.

The scoring interface should be designed primarily for mobile use, with quick and clear controls.

## 12.2 Scoring Responsibilities

- Any community member can score an innings.
- Scoring is not restricted to administrators.
- Scoring responsibility can change between innings.
- A scorer can hand over when they need to participate as a batter.
- The application records the member responsible for entering each delivery.

## 12.3 Batting Inputs

The scorer must be able to record:

- Dot ball.
- One run.
- Two runs.
- Three runs.
- Four runs.
- Six runs.

## 12.4 Extras

The scoring engine should support:

- Wide.
- No-ball.
- Bye.
- Leg bye.
- Overthrow.
- Other configured extras.

The exact run-allocation and legal-delivery behavior must be defined in the detailed scoring rules.

## 12.5 Wicket Recording

The scorer should be able to:

- Record a wicket.
- Select the dismissed batter.
- Select the dismissal type.
- Record the relevant bowler or fielder where applicable.
- Record the next batter when required.

The scoring engine must account for the match-specific wicket rules.

## 12.6 Automatic Calculations

After each delivery, the application should calculate or update:

### Team information
- Total runs.
- Total wickets.
- Overs.
- Legal deliveries.
- Extras.
- Current run rate.
- Target score.
- Required run rate.

### Batter information
- Runs.
- Balls faced.
- Fours.
- Sixes.
- Strike rate.
- Dismissal status.

### Bowler information
- Overs bowled.
- Legal balls.
- Runs conceded.
- Wickets.
- Economy rate.

### Match information
- Current innings.
- Current batting team.
- Current bowling team.
- Active batter or batters.
- Current bowler.
- Remaining overs.

## 12.7 Live Score Visibility

Live score updates should be delivered to connected viewers without requiring a manual page refresh.

Guest viewers must be able to follow the permitted live match information without logging in.

## 12.8 Scoring Corrections

The application should provide:

- Undo last delivery.
- Edit an incorrect delivery.
- Maintain a correction history.
- Identify the person making the correction.
- Preserve the previous and corrected delivery values.
- Recalculate all dependent match information.

Authorized correction permissions must be enforced.

## 12.9 Duplicate and Concurrent Scoring Protection

The scoring engine must prevent accidental duplicate deliveries and conflicting score updates.

Each delivery operation should have an identifiable unique event reference and a controlled persistence process.

---

# 13. Match Completion and Scorecards

## 13.1 Innings Completion

An innings can finish according to its configured match rules.

The engine must consider:

- Allotted overs.
- Wicket allowance.
- The special last-batter rule.
- Match-specific rules.

## 13.2 Second Innings

After the first innings:

- Display the first innings score.
- Calculate the target.
- Start the second innings.
- Allow a new scorer to take responsibility.

## 13.3 Match Result

The system should determine the result from the recorded innings and match rules.

Possible result categories include:

- Team A win.
- Team B win.
- Draw.
- Tie.
- Abandoned.

The exact result logic for tied and unusual match outcomes must be documented in the scoring specification.

## 13.4 Batting Scorecard

The scorecard should display:

- Player name.
- Runs.
- Balls faced.
- Fours.
- Sixes.
- Strike rate.
- Dismissal information.
- Not-out status where applicable.

## 13.5 Bowling Scorecard

The scorecard should display:

- Bowler name.
- Overs.
- Runs conceded.
- Wickets.
- Economy rate.
- Other applicable bowling figures.

## 13.6 Additional Scorecard Information

- Total score.
- Extras.
- Fall of wickets.
- Partnerships.
- Innings summary.
- Match result.
- Match awards.
- Match configuration summary.

## 13.7 PDF Export

Every completed match should support PDF scorecard export.

The PDF should be readable on mobile devices and desktop computers.

---

# 14. Individual Player Career Statistics

## 14.1 Overview

The application must maintain permanent all-time career statistics for every player.

Statistics are calculated from recorded match data.

They must not reset when a new series starts.

## 14.2 Batting Statistics

- Matches played.
- Innings.
- Total runs.
- Highest score.
- Batting average.
- Strike rate.
- Total balls faced.
- Fours.
- Sixes.
- Not-outs.
- Half-centuries.
- Centuries.

## 14.3 Bowling Statistics

- Total overs.
- Total legal deliveries.
- Total wickets.
- Runs conceded.
- Bowling average.
- Economy rate.
- Best bowling figures.
- Five-wicket hauls where applicable.

## 14.4 Fielding Statistics

- Catches.
- Run-outs.
- Stumpings.

## 14.5 Career Achievements

- Match MVP awards.
- Series MVP awards.
- Total MVP awards.
- Orange Cap records.
- Purple Cap records.
- Milestone records.
- Historical performances.

## 14.6 Statistics Integrity

All statistics must be derived from recorded match information.

A scoring correction must update the relevant career statistics.

A player's individual contribution must remain recorded regardless of the team's match result.

---

# 15. Automatic Awards and Leaderboards

## 15.1 Overview

Awards should be calculated automatically using match and series statistics.

Manual administrator selection of award winners is not part of the current product requirement.

## 15.2 Match Awards

The system should calculate:

- Best Batsman.
- Best Bowler.
- Best All-Rounder.
- Match MVP.

## 15.3 Series Awards

- Series MVP.
- Series Orange Cap.
- Series Purple Cap.

## 15.4 All-Time Recognition

- All-time MVP.
- Highest run scorer.
- Leading wicket taker.
- Most MVP awards.
- Highest individual score.
- Best bowling figures.

## 15.5 Orange Cap

The Orange Cap is awarded to the player with the highest number of runs in the relevant series or all-time record period.

## 15.6 Purple Cap

The Purple Cap is awarded to the player with the highest number of wickets in the relevant series or all-time record period.

## 15.7 Milestone Records

The application should preserve milestone records such as:

- Fifties.
- Centuries.
- Most sixes.
- Most fours.
- Hat-tricks.
- Other significant batting and bowling achievements.

These are statistical records, not an automatic achievement badge system.

## 15.8 Award Calculation Requirements

The award engine must support:

- Statistical qualification criteria.
- Consistent calculation formulas.
- Tie-breaking rules.
- Recalculation after match corrections.
- Match-level and series-level scopes.
- Permanent all-time award history.

Exact formulas, minimum qualification thresholds and tie-breaking rules will be defined before implementation.

---

# 16. Team Rivalry Comparison

The application must provide a dedicated comparison between Team A and Team B.

## 16.1 Team Statistics

- Total matches played.
- Matches won.
- Matches lost.
- Draws.
- Ties.
- Win percentage.
- Total runs scored.
- Total wickets taken.
- Highest team score.
- Lowest team score.

## 16.2 Historical Rivalry

Members should be able to explore:

- Head-to-head match results.
- Series wins.
- Historical performance.
- Recent results.
- Overall team records.

The comparison must use permanent team identities rather than temporary match squads.

---

# 17. Player Comparison

Members should be able to compare two players using their recorded career performances.

## 17.1 Comparison Fields

### Batting
- Runs.
- Highest score.
- Average.
- Strike rate.
- Fours.
- Sixes.

### Bowling
- Wickets.
- Bowling average.
- Economy.
- Best bowling figures.

### Achievements
- Match MVP awards.
- Series MVP awards.
- Orange Caps.
- Purple Caps.
- Milestone records.

The comparison should use consistent statistical definitions.

Common-player statistics should be consolidated under the player's single identity.

---

# 18. Historical Match and Series Management

## 18.1 Match History

The application must preserve completed match records.

Members should be able to explore matches by:

- Series.
- Date.
- Team.
- Match result.
- Player participation.

## 18.2 Series History

Each series should maintain:

- Series name.
- Date.
- Participating players.
- Match list.
- Match outcomes.
- Series result.
- Player performances.
- Series awards.

## 18.3 Historical Data Preservation

Completed matches must remain accessible.

Changing future configurations must not modify old match records.

Historical statistics should remain consistent with the delivery records.

---

# 19. Community Gallery and Comments

## 19.1 Gallery Overview

The gallery is a shared place for preserving cricket memories.

All authenticated community members can upload photographs.

## 19.2 Upload Functionality

Members should be able to:

- Upload photographs.
- Add captions.
- Associate photographs with a series where appropriate.
- View uploaded photographs.
- Browse historical photographs.
- View uploader and upload date.

## 19.3 Gallery Organization

The gallery should support grouping photographs by series.

Example:

- Weekend Series — Week 01.
- Weekend Series — Week 02.
- Weekend Series — Week 03.

## 19.4 Comments

Members should be able to comment on:

- Completed match results.
- Gallery photographs.

## 19.5 Moderation

Administrators can:

- Remove inappropriate photographs.
- Moderate gallery content.
- Manage inappropriate comments where required.

## 19.6 Image Storage

Cloudinary will be used for image-file storage and delivery.

MongoDB will store image metadata, including:

- Image URL or delivery reference.
- Cloudinary public ID.
- Caption.
- Uploader.
- Series association.
- Upload timestamp.

The implementation must consider private-community access and prevent unauthorized image access.

Deleting a gallery item should also handle its associated Cloudinary asset appropriately.

## 19.7 Upload Validation

The backend must validate:

- Permitted image types.
- File size.
- Upload authorization.
- Image metadata.
- Ownership and deletion permissions.

---

# 20. Dashboard Requirements

The dashboard is the primary page after a member logs in.

## 20.1 Community Overview

Display:

- Community name.
- Total members.
- Total teams.
- Total matches played.
- Current series.
- Recent results.

## 20.2 Live Match Overview

When a match is active, display:

- Participating teams.
- Current score.
- Overs completed.
- Current innings.
- Match status.
- Link to live match details.

## 20.3 Performance Overview

Display:

- Leading run scorer.
- Leading wicket taker.
- Orange Cap holder.
- Purple Cap holder.
- Recent MVP awards.
- Latest milestones.

## 20.4 Rivalry Overview

Display:

- Team A wins.
- Team B wins.
- Total draws.
- Head-to-head history.

## 20.5 Recent Activity

Display:

- Recently completed matches.
- Latest series results.
- Recently uploaded gallery photographs.
- Recent comments.

---

# 21. Non-Functional Requirements

## 21.1 Responsiveness

The application must follow a mobile-first design approach.

Supported devices:

- Smartphones.
- Tablets.
- Laptops.
- Desktop computers.

The live scoring interface should be optimized for mobile devices because scoring takes place during an actual cricket match.

## 21.2 Performance

- Scoring operations should respond quickly.
- Live score updates should be delivered with low latency.
- Dashboard information should load efficiently.
- Gallery images should be optimized.
- Historical statistics should be queried efficiently.

## 21.3 Security

- Secure authentication.
- Password hashing.
- Authorization checks.
- Input validation.
- Protection against common web vulnerabilities.
- Secure image uploads.
- Private community data protection.
- Secure guest access to permitted live information.

## 21.4 Reliability

- Delivery records must be persisted reliably.
- Duplicate scoring operations must be prevented.
- Scoring corrections must not corrupt historical data.
- Important actions must be auditable.
- Network interruptions must not cause silent score loss.
- Backup and recovery mechanisms should be available.

## 21.5 Data Consistency

The application must maintain consistency between:

- Delivery records.
- Innings totals.
- Match scorecards.
- Player statistics.
- Team statistics.
- Series results.
- Awards and leaderboards.

## 21.6 Usability

- Clear navigation.
- Simple cricket terminology.
- Large scoring controls.
- Minimal steps for common scoring operations.
- Clear validation and error messages.
- Consistent visual design.

---

# 22. Proposed Technology Stack

## 22.1 Frontend

**React.js**

Responsibilities:

- Responsive user interface.
- Dashboard.
- Match management.
- Live scoring interface.
- Player profiles.
- Statistics and comparison pages.
- Gallery.
- Comments.

Supporting technologies:

- JavaScript.
- HTML5.
- CSS3.
- Tailwind CSS.
- React Router.
- Context API or Redux Toolkit, depending on complexity.

## 22.2 Backend

**Node.js + Express.js**

Responsibilities:

- REST API development.
- Authentication.
- Authorization.
- Community management.
- Team and player management.
- Series and match management.
- Cricket scoring engine.
- Statistics calculations.
- Awards calculations.
- Gallery metadata.
- Comment management.

## 22.3 Database

**MongoDB + Mongoose**

Responsibilities:

- Users.
- Community members.
- Teams.
- Players.
- Series.
- Matches.
- Innings.
- Deliveries.
- Statistics.
- Awards.
- Gallery.
- Comments.

## 22.4 Authentication

- JWT-based authentication.
- Secure password hashing.
- Protected routes.
- Role-based authorization.

The implementation should use secure token storage and appropriate expiration and refresh strategies.

## 22.5 Real-Time Communication

**Socket.IO**

Responsibilities:

- Live score broadcasting.
- Match status updates.
- Innings transitions.
- Connected viewer updates.

## 22.6 Image Storage

**Cloudinary**

Responsibilities:

- Gallery image uploads.
- Image optimization.
- Image delivery.
- Asset deletion.

## 22.7 Testing and Development

- Postman for API testing.
- Git for version control.
- GitHub for source-code management.
- Unit and integration testing.

## 22.8 Deployment

The frontend, backend and database should be deployed using suitable hosting services.

The exact hosting providers will be selected during technical architecture planning.

---

# 23. High-Level Data Model

The following entities form the initial data model.

| Entity | Purpose |
|---|---|
| User | Application login accounts |
| Community | The private cricket community |
| Membership | Community-user membership and permissions |
| Player | Permanent cricket identity |
| Team | The two permanent teams |
| TeamMembership | Permanent player-team association |
| Series | Weekly cricket session |
| SeriesParticipant | Players selected for the series |
| Match | Individual match |
| MatchConfiguration | Match-specific cricket rules |
| MatchCommonPlayer | Common-player designation for a match |
| Innings | Individual innings |
| InningsParticipant | Player's team representation in an innings |
| Delivery | Individual ball-by-ball event |
| BatterParticipation | Batting participation and innings figures |
| BowlerParticipation | Bowling participation and innings figures |
| Dismissal | Dismissal information |
| Award | Calculated match, series and all-time awards |
| Milestone | Recorded player achievements |
| GalleryItem | Photograph metadata |
| Comment | Match-result and gallery comments |

This is an initial conceptual entity inventory, not the final MongoDB schema.

The detailed schema, references, indexes, validation and embedded-document decisions will be made during database design.

---

# 24. Core Architectural Principles

## 24.1 Delivery Records as the Source of Truth

Every delivery must be stored as an individual scoring event.

The system should derive:

- Innings totals.
- Batter statistics.
- Bowler statistics.
- Extras.
- Wickets.
- Scorecards.
- Career statistics.
- Team statistics.
- Awards.

The application must not depend solely on manually maintained aggregate statistics.

## 24.2 Recalculation

When a delivery is corrected:

1. Validate the correction.
2. Update the delivery record.
3. Recalculate affected innings data.
4. Recalculate affected scorecards.
5. Update player statistics.
6. Update team statistics.
7. Recalculate awards and leaderboards.
8. Preserve the correction history.

## 24.3 Permanent Player Identity

A player must have one permanent identity.

Common-player participation must not create duplicate player records.

## 24.4 Team Membership vs Participation

The system must distinguish:

- Permanent team membership.
- Series participation.
- Match participation.
- Team represented during an innings.

These are separate concepts and must not be mixed.

## 24.5 Historical Configuration Preservation

Every match must retain its original rules and configuration.

Future changes must not affect historical matches.

## 24.6 Auditability

Important operations should retain information about:

- The user who performed the action.
- The action performed.
- The affected record.
- The timestamp.
- Previous and updated values where appropriate.

---

# 25. Functional Acceptance Criteria

Version 1 should be considered functionally complete when the following scenarios work correctly.

## Community

- An administrator can manage the private community.
- Members can authenticate.
- Guests can view permitted live scores.

## Teams and Players

- Exactly two permanent teams can be maintained.
- Player profiles can be created and managed.
- Permanent team membership is preserved.
- Career records remain associated with one player identity.

## Series

- An administrator can create a weekly series.
- Participants can be selected once for the series.
- Multiple matches can be created under the series.
- All matches inherit the series participant list.

## Match Configuration

- Overs can be customized.
- Bowling quotas can be configured.
- Special rules can be recorded.
- Common players can be selected separately for each match.
- Historical configurations are preserved.

## Scoring

- Any community member can score.
- The scorer can change between innings.
- Ball-by-ball scoring works.
- Extras and dismissals are recorded.
- Retired batters can return at any time.
- The last batter can continue alone under the community rule.
- The smaller team receives its additional wicket allowance.
- Common players can represent either team.
- Score corrections update dependent statistics.
- Live viewers receive updates.

## Results and Performance

- Completed matches generate scorecards.
- Scorecards can be exported to PDF.
- Player career statistics update correctly.
- Awards are automatically calculated.
- Orange Cap and Purple Cap records are maintained.
- Team and player comparisons are available.
- Historical series results are preserved.

## Gallery

- All members can upload photographs.
- Gallery content can be associated with series.
- Members can comment.
- Administrators can moderate inappropriate content.

---

# 26. Development Roadmap

Development should follow a dependency-aware sequence.

## Phase 1 — Product and Design Planning

- Finalize PRD.
- Finalize remaining business rules.
- Define user journeys.
- Define role permissions.
- Create application sitemap.
- Establish design system.
- Create responsive wireframes and prototypes.

## Phase 2 — Backend Foundation

- Initialize Node.js and Express.js.
- Configure MongoDB and Mongoose.
- Implement authentication.
- Implement community membership.
- Implement role-based authorization.
- Create team and player modules.

## Phase 3 — Series and Match Management

- Implement series creation.
- Implement series participant selection.
- Implement match creation.
- Implement match configuration.
- Implement custom rules storage.
- Implement common-player representation.

## Phase 4 — Cricket Scoring Engine

- Implement innings management.
- Implement delivery recording.
- Implement extras and dismissal handling.
- Implement batting and bowling calculations.
- Implement special cricket rules.
- Implement scoring corrections.
- Implement audit history.
- Test all scoring edge cases.

This is the most important development phase.

## Phase 5 — Real-Time Scoring

- Integrate Socket.IO.
- Broadcast live score updates.
- Handle scorer changes.
- Handle multiple connected viewers.
- Implement reconnection and duplicate-operation protection.

## Phase 6 — Statistics and Awards

- Implement player career statistics.
- Implement team statistics.
- Implement series calculations.
- Implement automatic awards.
- Implement caps and leaderboards.
- Implement milestones.
- Implement comparison modules.

## Phase 7 — Frontend Application

- Implement responsive layout.
- Build dashboard.
- Build team and player pages.
- Build series and match pages.
- Build live scoring interface.
- Build scorecards.
- Build statistics and comparison pages.

## Phase 8 — Gallery and Community Interaction

- Integrate Cloudinary.
- Implement gallery uploads.
- Implement gallery browsing.
- Implement comments.
- Implement moderation.

## Phase 9 — Testing and Deployment

- Unit testing.
- API testing.
- Scoring-engine testing.
- Integration testing.
- Real-time testing.
- Permission testing.
- Mobile responsiveness testing.
- Production deployment.

---

# 27. Open Decisions Before Implementation

The following details should be finalized during the detailed technical and scoring specification.

| Topic | Decision still required |
|---|---|
| Membership | Invitation-only versus invitation plus administrator approval |
| Player accounts | How player profiles are linked to registered users |
| Scoring permissions | Exact permissions for correcting deliveries and reopening matches |
| Last-batter rule | Whether repeated dismissals can continue indefinitely and how wicket totals are represented |
| Retired batter | Exact lineup behavior when a batter returns while another batter is still active |
| Extras | Exact run allocation and legal-delivery behavior for each extra |
| Dismissals | Exact eligibility and run-allocation behavior for each dismissal type |
| Common player | Exact representation and batting/bowling eligibility validation |
| Match result | Exact handling of ties, draws and abandoned matches |
| Series result | Exact treatment of tied and abandoned matches |
| Awards | Qualification thresholds, formulas and tie-breakers |
| Historical corrections | Which completed matches can be reopened and by whom |
| Gallery privacy | Exact authenticated and signed image-delivery policy |

These decisions must be finalized before implementing the affected functionality. They must not be silently replaced with standard cricket assumptions.

---

# 28. Product Success Criteria

Turf Rivalry will be successful when:

1. The community can manage its two permanent teams.
2. Administrators can organize weekly series.
3. Players can participate in multiple matches within a series without repeatedly selecting participants.
4. The scoring engine accurately follows the community's special cricket rules.
5. Members can record and follow live scores.
6. Match scorecards are generated accurately.
7. Player career statistics are preserved.
8. Awards and leaderboards are calculated consistently.
9. Team rivalry history is maintained.
10. Members can compare individual and team performances.
11. The gallery preserves community cricket memories.
12. Historical match and series records remain accessible and reliable.

---

# 29. Final Product Definition

Turf Rivalry is a private, mobile-first cricket community platform built around two permanent teams and their ongoing rivalry.

It transforms weekly tennis-ball cricket sessions into structured series, records every delivery, preserves every player's career statistics, calculates awards, compares team performances and maintains a shared history of matches and memories.

Its central purpose is not simply to display a cricket score.

It is to preserve the story of the cricket community.

**TURF RIVALRY — Every match tells a story. Every rivalry creates history.**

---

**End of Product Requirements Document — Version 1.0**