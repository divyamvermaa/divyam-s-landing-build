import { readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { SECURITY_HEADERS, withSecurityHeaders } from "@/config/security-headers";

import nitroConfig from "../../nitro.config";

function parseHeadersFile() {
  const text = readFileSync(path.resolve(__dirname, "../../public/_headers"), "utf8");
  const lines = text.split("\n").filter((line) => line.trim() && !line.trim().startsWith("#"));
  expect(lines[0]).toBe("/*");
  return Object.fromEntries(
    lines.slice(1).map((line) => {
      const index = line.indexOf(":");
      return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
    }),
  );
}

describe("security headers", () => {
  it("sets the four headers the brief requires", () => {
    expect(SECURITY_HEADERS["X-Frame-Options"]).toBe("DENY");
    expect(SECURITY_HEADERS["X-Content-Type-Options"]).toBe("nosniff");
    expect(SECURITY_HEADERS["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(SECURITY_HEADERS["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
    expect(SECURITY_HEADERS["Content-Security-Policy"]).toContain("default-src 'self'");
  });

  it("allows no third-party script origin", () => {
    const scriptSrc = SECURITY_HEADERS["Content-Security-Policy"]
      .split("; ")
      .find((directive) => directive.startsWith("script-src"));
    expect(scriptSrc).toBe("script-src 'self' 'unsafe-inline'");
  });

  it("keeps public/_headers identical to the server headers", () => {
    expect(parseHeadersFile()).toEqual(SECURITY_HEADERS);
  });

  it("adds the headers to server responses", () => {
    const response = withSecurityHeaders(
      new Response("ok", { headers: { "content-type": "text/plain" } }),
    );
    expect(response.headers.get("X-Frame-Options")).toBe("DENY");
    expect(response.headers.get("content-type")).toBe("text/plain");
  });

  it("sends the same headers on Vercel, where prerendered pages skip the server", () => {
    expect(nitroConfig.vercel.config.routes[0]).toEqual({
      src: "/(.*)",
      headers: SECURITY_HEADERS,
      continue: true,
    });
  });
});
