import helmet from "helmet";
import { RequestHandler } from "express";

/**
 * Helmet configuration for our JSON API.
 *
 * Helmet sets security-related HTTP headers to protect the API.
 * Since this is a JSON API and not a browser app, some headers
 * designed for HTML content are disabled or adjusted.
 */
export const helmetConfig: RequestHandler = helmet({
    // Disable Content-Security-Policy because this API returns JSON, not HTML.
    // CSP is designed to prevent XSS attacks in browser-rendered pages that
    // load scripts, styles, and images. Our API only returns JSON so CSP
    // adds no security benefit and could interfere with API clients.
    contentSecurityPolicy: false,

    // HSTS forces clients to only use HTTPS.
    // Turned off in development so we can test over plain HTTP locally.
    // In production this should be on to protect data in transit.
    hsts: process.env.NODE_ENV === "production"
        ? {
              maxAge: 31536000,        // 1 year in seconds
              includeSubDomains: true, // Apply to all subdomains too
              preload: true,           // Allow inclusion in browser preload lists
          }
        : false,

    // Prevent other sites from embedding our responses inside an iframe.
    // "deny" means no framing is allowed at all, which stops clickjacking.
    frameguard: { action: "deny" },

    // Remove the X-Powered-By: Express header Express adds by default.
    // Hiding our tech stack means attackers have less info to work with.
    hidePoweredBy: true,

    // Prevent browsers from MIME-sniffing our responses.
    // Without this a browser might misinterpret a JSON response as something
    // else, which can lead to unexpected and unsafe behavior.
    noSniff: true,
});