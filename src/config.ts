// Base URL of the probe backend (marci/exposed) reachable through Cloudflare.
// Override at build time with NEXT_PUBLIC_API_BASE.
export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE || 'https://api-ckb-global-maps.execkb.com';

// Must match `basePath` in next.config.js.
export const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH || '/ckb-global-map';
