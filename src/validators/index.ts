import { Request, Response, NextFunction } from "express";
import { ZodTypeAny } from "zod";
import logger from "../config/logger.js";


export const validateRequestBody = (schema: ZodTypeAny) => {
    return async (req: Request, res: Response, next: NextFunction) => {

        try {

            logger.info("validating request body");
            await schema.parseAsync(req.body);

            logger.info("request body is valid");

            next();

        } catch (error) {
            logger.error("request body is invalid");
            res.status(400).json({
                success: false,
                message: "invalid request body",
                error: error

            })

        }

    }
}