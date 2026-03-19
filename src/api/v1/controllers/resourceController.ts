import { Request, Response, NextFunction } from "express";
import * as resourceService from "../services/resourceService";
import { Resource } from "../services/resourceService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

/**
 * GET /api/v1/resources
 * Returns all resources with a count
 */
export const getAllResources = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const resources: Resource[] = resourceService.getAllResources();
        res.status(HTTP_STATUS.OK).json({
            message: "Resources retrieved",
            count: resources.length,
            data: resources,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * GET /api/v1/resources/:id
 * Returns a single resource by ID, 404 if not found
 */
export const getResourceById = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = parseInt(req.params.id as string);
        const resource: Resource | null = resourceService.getResourceById(id);

        if (!resource) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Resource not found",
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json({
            message: "Resource retrieved",
            data: resource,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * POST /api/v1/resources
 * Creates a new resource, requires title, type, and url
 */
export const createResource = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const { title, type, url, description } = req.body as {
            title?: string;
            type?: string;
            url?: string;
            description?: string;
        };

        if (!title) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Missing required field: title",
            });
            return;
        }

        if (!type) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Missing required field: type",
            });
            return;
        }

        if (!url) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Missing required field: url",
            });
            return;
        }

        const newResource: Resource = resourceService.createResource({
            title,
            type,
            url,
            description: description ?? "",
        });

        res.status(HTTP_STATUS.CREATED).json({
            message: "Resource created",
            data: newResource,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * PUT /api/v1/resources/:id
 * Updates an existing resource, 404 if not found
 */
export const updateResource = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = parseInt(req.params.id as string);
        const updated: Resource | null = resourceService.updateResource(
            id,
            req.body as Partial<Omit<Resource, "id" | "createdAt">>
        );

        if (!updated) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Resource not found",
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json({
            message: "Resource updated",
            data: updated,
        });
    } catch (error: unknown) {
        next(error);
    }
};

/**
 * DELETE /api/v1/resources/:id
 * Deletes a resource, 404 if not found
 */
export const deleteResource = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const id: number = parseInt(req.params.id as string);
        const deleted: boolean = resourceService.deleteResource(id);

        if (!deleted) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Resource not found",
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json({ message: "Resource deleted" });
    } catch (error: unknown) {
        next(error);
    }
};