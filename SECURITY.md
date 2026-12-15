# Security

Security is part of the project design, not a final decoration. This document records what was checked before publication and what still depends on the final hosting/domain.

## Reporting a problem

If you find a security issue, please contact Carlos privately at [danielpimentelcd@gmail.com](mailto:danielpimentelcd@gmail.com) instead of publishing details first.

## Repository hygiene

- Never commit passwords, tokens, API keys, private keys or real `.env` files.
- Keep secrets in the hosting/platform secret storage, outside public code and browser bundles.
- `.gitignore` blocks common environment, credential and private-key files.
- Dependency and GitHub Actions updates are proposed through Dependabot for review.
- CI runs the test suite and a production build with read-only repository permissions.

## Pre-publication security review

## Verified in this revision
- The portfolio contains no contact form, validation/honeypot handler, submission endpoint, personal-data storage or user-account/admin feature.
- The five content pages render on direct requests. `/admin` and `/api/contact` return 404 in the running app.
- The language query is parsed with Zod and normalized to Portuguese/English before use; invalid text is not interpreted as markup. Contact URLs are fixed, encoded destinations; external tabs use `noopener noreferrer`.
- Public application/source files were checked for credential patterns and secret usage. No exposed credentials were found. Platform-managed secrets remain in secret storage and are not imported by this portfolio.
- All five locally served pages return Content-Security-Policy, X-Content-Type-Options, Referrer-Policy and Permissions-Policy. Tests also cover header preservation on error responses.
- CSP blocks form submissions, plugin objects and external base URLs. It permits inline scripts/styles and HTTPS scripts for SSR and preview compatibility; it is a baseline policy, not a strict nonce-based CSP or an XSS guarantee.
- The production dependency scan reported no known vulnerabilities in 52 packages. This is a point-in-time advisory check, not a guarantee or a full development-tool audit. No unnecessary dependency upgrade was made.
- Ten tests passed. Browser checks covered separate menu routes, direct loads, history, bilingual metadata, language/theme persistence, contacts and email copying, 390px/360px mobile layouts and reduced motion.

## Hosting and domain boundaries
- The existing preview HTTPS endpoint completed TLS negotiation with normal certificate verification, then returned the platform's expected access gate (401). Its HTTP endpoint returned a 301 to HTTPS. HSTS was observed on that platform response.
- Lovable documents automatic HTTPS/certificates and HTTP-to-HTTPS redirects. TLS termination, platform redirects, platform/static-asset headers and edge protections are hosting-controlled; application headers were verified locally, not on a published deployment.
- No published site or custom domain exists, so live-domain TLS, redirects and the deployed app's complete header policy remain unverified until publication and domain configuration. Do not publish without Carlos's approval.
- No application submission/API endpoints remain to rate-limit. Lovable documents automated abuse protection, not a guaranteed DDoS shield or a user-configurable edge limiter. No ad-hoc rate limiter or destructive load test was introduced.
- WhatsApp and Instagram destinations and link attributes were checked, not message delivery or third-party account availability. Their popups can be blocked by the editor's sandbox; testing from a standalone preview avoids that limitation. No message/email was sent.

The project was published on Vercel at https://carlos-pimentel-portfolio.vercel.app after Carlos approved making the repository public and hosting the site. The production pages, security headers, HSTS, direct contacts and 404 responses for `/admin` and `/api/contact` were verified on the deployed site.
