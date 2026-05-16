export const API_CONFIG = Object.freeze({
  PREFIX: 'api',
  DEFAULT_VERSION: '1',
  VERSIONS: ['1', '2'],
  DOCS_PATH: 'docs',
} as const);

export const API_PREFIX = API_CONFIG.PREFIX;
export const DEFAULT_VERSION = API_CONFIG.DEFAULT_VERSION;
export const API_VERSIONS = API_CONFIG.VERSIONS;
