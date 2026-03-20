import express, { Express, Request, Response } from "express";
import dotenv from "dotenv";

// Load environment variables BEFORE importing anything that reads process.env
dotenv.config();

import { helmetConfig } from "../config/helmetConfig";
import { corsConfig } from "../config/corsConfig";
import setupSwagger from "../config/swaggerConfig";
import resourceRoutes from "./api/v1/routes/resourceRoutes";
import { HTTP_STATUS } from "./constants/httpConstants";

const app: Express = express();

// Apply Helmet security headers — must come before routes
app.use(helmetConfig);

// Apply CORS — controls which frontends can call this API
app.use(corsConfig);

// Parse incoming JSON request bodies
app.use(express.json());

// Mount Swagger UI at /api-docs
setupSwagger(app);

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Health check
 *     description: Returns the current health status of the API server
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: API is running normally
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: OK
 *                 uptime:
 *                   type: number
 *                   example: 45.123
 *                 timestamp:
 *                   type: string
 *                   example: "2025-02-20T10:30:00.000Z"
 *                 version:
 *                   type: string
 *                   example: 1.0.0
 */
app.get("/api/v1/health", (_req: Request, res: Response): void => {
    res.status(HTTP_STATUS.OK).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

// Mount resource routes under /api/v1
app.use("/api/v1", resourceRoutes);

export default app;