// SSR and the editor preview need inline scripts/styles and HTTPS tooling.
// This is a baseline policy, not a nonce-based strict CSP. Do not block editor framing.
export const securityHeaders = {
 'X-Content-Type-Options': 'nosniff',
 'Referrer-Policy': 'strict-origin-when-cross-origin',
 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
 'Content-Security-Policy': [
  "default-src 'self'",
  "script-src 'self' https: 'unsafe-inline'",
  "style-src 'self' https://fonts.googleapis.com 'unsafe-inline'",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' https: data:",
  "connect-src 'self' https: ws: wss:",
  "media-src 'self' https: blob:",
  "worker-src 'self' blob:",
  "frame-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
 ].join('; '),
};
export function secureResponse(response: Response) {
 const headers = new Headers(response.headers);
 for (const [name, value] of Object.entries(securityHeaders)) headers.set(name, value);
 return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
