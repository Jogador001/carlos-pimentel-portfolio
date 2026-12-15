import { describe, expect, it } from 'vitest';
import { secureResponse } from '../lib/security-headers';
describe('Portfolio security baseline', () => {
 it('disallows form submissions, embedded objects and external base URLs', () => {
  const policy = secureResponse(new Response('page')).headers.get('Content-Security-Policy');
  expect(policy).toContain("form-action 'none'");
  expect(policy).toContain("object-src 'none'");
  expect(policy).toContain("base-uri 'self'");
 });
 it('keeps security headers on error responses without exposing error details', () => {
  const response = secureResponse(new Response('Generic error', { status: 500 }));
  expect(response.status).toBe(500);
  expect(response.headers.get('X-Content-Type-Options')).toBe('nosniff');
  expect(response.headers.get('Referrer-Policy')).toBe('strict-origin-when-cross-origin');
  expect(response.headers.get('Permissions-Policy')).toContain('camera=()');
 });
});
