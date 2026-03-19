import cors from "cors";
import { RequestHandler } from "express";

// Read the allowed origins from the environment variable and split by comma.
// This means we never hardcode allowed origins in the code — just update .env.
const allowedOrigins: string[] = process.env.ALLOWED_ORIGINS?.split(",") ?? [];

/**
 * CORS (Cross-Origin Resource Sharing) configuration.
 *
 * Browsers block cross-origin requests by default (same-origin policy).
 * CORS lets us explicitly say which frontend origins are allowed to call
 * this API.
 */
export const corsConfig: RequestHandler = cors({
    // Only allow requests from origins in our environment variable.
    // Any domain not on this list gets blocked by the browser.
    // This prevents unauthorized third-party sites from calling our API.
    origin: allowedOrigins,

    // Allow only the HTTP methods we actually use for CRUD.
    methods: ["GET", "POST", "PUT", "DELETE"],

    // Allow these headers in incoming requests.
    // Content-Type is needed so clients can send JSON request bodies.
    // Authorization is included for future authentication support.
    allowedHeaders: ["Content-Type", "Authorization"],

    // Cache the preflight OPTIONS response for 10 minutes (600 seconds).
    // Browsers send a preflight request before cross-origin calls to check
    // if CORS allows it. Caching this avoids an extra round trip every time.
    maxAge: 600,
});