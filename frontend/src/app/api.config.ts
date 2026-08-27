export const API_URL: string =
  (typeof window !== 'undefined' && (window as any).API_URL) ||
  'http://localhost:7777/api';
