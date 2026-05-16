export * from './api.constants';

export const PAGINATION_LIMIT = 20;
export const MAX_PAGINATION_LIMIT = 100;

export const MESSAGES = Object.freeze({
  SUCCESS: 'OK',
  CREATED: 'Created successfully.',
  UPDATED: 'Updated successfully.',
  DELETED: 'Deleted successfully.',
  AUTH_FAILED: 'Authentication failed.',
  AUTH_REQUIRED: 'Authentication is required.',
  FORBIDDEN: 'Insufficient role permissions.',
  POLL_NOT_FOUND: 'Poll not found.',
  POLL_CREATION_FAILED: 'Poll creation failed.',
  USER_CREATION_FAILED: 'User creation failed.',
} as const);

export type MessageKey = keyof typeof MESSAGES;
