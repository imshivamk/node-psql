import { type NextFunction, type Request, type Response } from "express";

export const errorHandler = (
    err: any,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const statusCode = err.statusCode ?? 500;
    console.error(`[Error] ${err.message}`);
    res.status(statusCode).json({
        status: 'error',
        statusCode,
        message: err.message || "Internal server error",
    });

}