export const UserRole = Object.freeze({
  USER: 'USER',
  ADMIN: 'ADMIN',
  SUPER_ADMIN: 'SUPER_ADMIN',
} as const);

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const PollStatus = Object.freeze({
  OPEN: 'OPEN',
  CLOSED: 'CLOSED',
  CANCELLED: 'CANCELLED',
} as const);

export type PollStatus = (typeof PollStatus)[keyof typeof PollStatus];

export const BookingStatus = Object.freeze({
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const);

export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus];

export const OAuthProvider = Object.freeze({
  GOOGLE: 'GOOGLE',
  ZALO: 'ZALO',
} as const);

export type OAuthProvider = (typeof OAuthProvider)[keyof typeof OAuthProvider];

export const USER_ROLE_VALUES = Object.freeze([
  UserRole.USER,
  UserRole.ADMIN,
  UserRole.SUPER_ADMIN,
] as const);

export const POLL_STATUS_VALUES = Object.freeze([
  PollStatus.OPEN,
  PollStatus.CLOSED,
  PollStatus.CANCELLED,
] as const);

export const BOOKING_STATUS_VALUES = Object.freeze([
  BookingStatus.PENDING,
  BookingStatus.CONFIRMED,
  BookingStatus.CANCELLED,
] as const);

export const OAUTH_PROVIDER_VALUES = Object.freeze([
  OAuthProvider.GOOGLE,
  OAuthProvider.ZALO,
] as const);
