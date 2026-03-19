import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

// Options passed to swagger-jsdoc to build the OpenAPI specification.
// This matches the swaggerOptions pattern from the course notes.
const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Resource Library API",
            version: "1.0.0",
            description:
                "API for managing educational resources on a learning platform.",
        },
        servers: [
            {
                url: `http://localhost:${process.env.PORT ?? 3000}/api/v1`,
                description: "Local development server",
            },
        ],
    },
    // Tell swagger-jsdoc where to scan for @openapi JSDoc comments
    apis: ["./src/api/v1/routes/*.ts", "./src/app.ts"],
};

/**
 * Generates the OpenAPI spec object from our JSDoc comments
 */
export const generateSwaggerSpec = (): object => {
    return swaggerJsdoc(swaggerOptions);
};

/**
 * Mounts Swagger UI at /api-docs on the Express app
 */
const setupSwagger = (app: Express): void => {
    const specs: object = generateSwaggerSpec();
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
};

export default setupSwagger;