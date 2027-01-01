export const ROLES = Object.freeze({
  ADMIN: "ADMIN",
  MEMBER: "MEMBER",
});

export const USER_STATUS = Object.freeze({
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  INACTIVE: "INACTIVE",
});

export const PLAYER_STATUS = Object.freeze({
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
});

export const SERIES_STATUS = Object.freeze({
  PLANNED: "PLANNED",
  ONGOING: "ONGOING",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
});

export const MATCH_STATUS = Object.freeze({
  SCHEDULED: "SCHEDULED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  ABANDONED: "ABANDONED",
});

export const INNINGS_STATUS = Object.freeze({
  NOT_STARTED: "NOT_STARTED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
});

export const BATTER_STATUS = Object.freeze({
  WAITING: "WAITING",
  BATTING: "BATTING",
  RETIRED: "RETIRED",
  OUT: "OUT",
  NOT_OUT: "NOT_OUT",
});

export const DELIVERY_STATUS = Object.freeze({
  ACTIVE: "ACTIVE",
  VOIDED: "VOIDED",
});

export const DISMISSAL_TYPES = Object.freeze({
  BOWLED: "BOWLED",
  CAUGHT: "CAUGHT",
  RUN_OUT: "RUN_OUT",
  STUMPED: "STUMPED",
  HIT_WICKET: "HIT_WICKET",
  RETIRED_OUT: "RETIRED_OUT",
  OTHER: "OTHER",
});

export const COMMENT_TARGETS = Object.freeze({
  MATCH: "MATCH",
  GALLERY: "GALLERY",
});

export const MODERATION_STATUS = Object.freeze({
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REMOVED: "REMOVED",
});
