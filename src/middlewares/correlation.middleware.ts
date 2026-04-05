import { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from 'uuid';
import { asyncLocalStroge } from "../utils/localstorage/asyncLocalStorage.js";


export const attachCorrelationId = (req: Request, res: Response, next: NextFunction) => {

    const correlationId = uuidv4();

    req.headers['x-correlation-id'] = correlationId;

    asyncLocalStroge.run({ correlationId: correlationId }, () => {
        next();
    })

}