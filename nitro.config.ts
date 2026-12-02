import { SECURITY_HEADERS } from "./src/config/security-headers";

// Vercel serves the prerendered pages (/, /privacy, /contact) straight from its file
// store, so they never pass through src/server.ts and Vercel ignores public/_headers.
// This adds the same headers to every response in Vercel's own routing config.
// "continue" lets routing carry on to the file or the server after the headers are set.
export default {
  vercel: {
    config: {
      routes: [{ src: "/(.*)", headers: SECURITY_HEADERS, continue: true }],
    },
  },
};
