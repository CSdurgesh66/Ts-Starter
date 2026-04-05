import { Request, Response } from "express"
import logger from "../config/logger.js"

export const pingController = async (req: Request, res: Response) => {

    logger.info("Ping request received");


    res.status(200).json({
        success: true,
        message: "ping controller here"
    })

}