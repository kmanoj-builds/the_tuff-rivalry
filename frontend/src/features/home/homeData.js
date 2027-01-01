import {
  Activity,
  BarChart3,
  CalendarDays,
  Camera,
  History,
  Lock,
  Shield,
  Swords,
  Trophy,
  Users,
} from "lucide-react";

/**
 * Preview match data displayed in the hero live score card until
 * Phase 4/5 wires up the real /api/v1/matches live endpoint & Socket.IO.
 */
export const PREVIEW_LIVE_MATCH = {
  seriesLabel: "SERIES 14 • MATCH 2",
  formatLabel: "10 OVERS • TURF A",
  statusLabel: "LIVE • 1ST INNINGS",
  battingTeam: {
    key: "A",
    initials: "DV",
    name: "Dravid Vishwa XI",
    status: "Batting • 1st Innings",
    score: "114/3",
    overs: "8.4 Overs",
    runRate: "CRR 13.15",
  },
  bowlingTeam: {
    key: "B",
    initials: "KK",
    name: "Kishore XI",
    status: "Bowling • Yet to bat",
    score: "—",
  },
  thisOver: ["1", "4", "0", "6", "2"],
  isPreview: true,
};

export const COMMUNITY_PILLARS = [
  {
    icon: CalendarDays,
    title: "Weekly cricket sessions",
    description:
      "Consistent floodlit turf matchdays organized as weekly series.",
  },
  {
    icon: Swords,
    title: "Two permanent rival teams",
    description:
      "A fierce, ongoing head-to-head battle for series supremacy.",
  },
  {
    icon: Activity,
    title: "Live scoring",
    description: "Real-time ball-by-ball updates straight from the pitch.",
  },
  {
    icon: BarChart3,
    title: "Player statistics",
    description:
      "Permanent batting, bowling, and fielding career analytics.",
  },
  {
    icon: History,
    title: "Historical match records",
    description:
      "Every scorecard, rule snapshot, and series result preserved.",
  },
  {
    icon: Trophy,
    title: "Awards and achievements",
    description: "Automatic MVP, Orange Cap, and Purple Cap recognition.",
  },
  {
    icon: Camera,
    title: "Community memories",
    description: "Shared matchday photo gallery organized by weekly series.",
  },
];

export const CAPTAINS = [
  {
    key: "A",
    label: "TEAM A",
    initials: "DV",
    name: "Dravid Vishwa",
    role: "Captain • Permanent Roster",
    accentText: "text-team-a-light",
    accentBorder: "border-team-a/40",
    accentBg: "bg-team-a/10",
    barColor: "bg-team-a",
    swatchLabel: "Emerald",
    description:
      "Leading Team A in every weekly turf series with discipline, aggressive starts, and relentless bowling rotations.",
  },
  {
    key: "B",
    label: "TEAM B",
    initials: "KK",
    name: "Kishore",
    role: "Captain • Permanent Roster",
    accentText: "text-team-b-light",
    accentBorder: "border-team-b/40",
    accentBg: "bg-team-b/10",
    barColor: "bg-team-b",
    swatchLabel: "Orange",
    description:
      "Commanding Team B under the lights with sharp field placements, clutch chases, and fearless power hitting.",
  },
];

export const PLATFORM_FEATURES = [
  {
    icon: Activity,
    title: "Live ball-by-ball scoring",
    description:
      "Custom tennis-ball rules built in: extra wicket allowance, retired batters, common players, and last-batter solo play.",
  },
  {
    icon: BarChart3,
    title: "Player career statistics",
    description:
      "One permanent player identity across every series. Career runs, wickets, strike rate, economy, and milestones never reset.",
  },
  {
    icon: CalendarDays,
    title: "Weekly series",
    description:
      "Select participants once per session and spin up multiple matches with preserved rule snapshots and automatic winners.",
  },
  {
    icon: Users,
    title: "Team rivalry",
    description:
      "Head-to-head match history, win percentages, series wins, and side-by-side player comparisons for bragging rights.",
  },
  {
    icon: Trophy,
    title: "Awards and caps",
    description:
      "Automatic Best Batsman, Best Bowler, MVP, Orange Cap, and Purple Cap awards calculated from authoritative delivery data.",
  },
  {
    icon: Camera,
    title: "Community gallery",
    description:
      "Upload matchday photographs grouped by series, drop comments on results and photos, and preserve every moment.",
  },
];

export const PRIVACY_NOTE = {
  icon: Lock,
  badge: "INVITE ONLY",
  shieldIcon: Shield,
  text: "Full rosters, scorecards, career statistics, and the community gallery are private to verified members. Only active live scores are viewable by guests.",
};
