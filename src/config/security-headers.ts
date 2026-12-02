// Security headers for every response. nitro.config.ts sends them on Vercel, where the
// prerendered pages skip the server; public/_headers carries them for hosts that read
// that file. src/test/security-headers.test.ts keeps all three in step. Adding any third-party script or frame means updating the CSP here.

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

// Strict-Transport-Security is not set here: Vercel already sends it on
// divyamdiagnostics.com (max-age two years).

export function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) headers.set(name, value);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
