// Security headers for every response. public/_headers carries the same values for
// prerendered pages served as static assets; src/test/security-headers.test.ts keeps
// the two in step. Adding any third-party script or frame means updating the CSP here.

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  // TanStack Start inlines its hydration and JSON-LD scripts.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  // The Google Maps embed in section 12 is the only frame.
  "frame-src https://www.google.com https://maps.google.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

export const SECURITY_HEADERS: Record<string, string> = {
  "Content-Security-Policy": CONTENT_SECURITY_POLICY,
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

// Add once divyamdiagnostics.com resolves over HTTPS (here and in public/_headers):
// "Strict-Transport-Security": "max-age=31536000"

export function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
