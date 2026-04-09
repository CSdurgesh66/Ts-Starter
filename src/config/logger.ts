import winston from 'winston'
import { getCorrelationId } from '../utils/localstorage/asyncLocalStorage.js';
import DailyRotateFile from 'winston-daily-rotate-file';

const logger = winston.createLogger({
    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.json(),

        // define custom print
        winston.format.printf(({ level, message, timestamp, ...data }) => {

            const output = {
                level,
                message,
                timestamp,
                correlationId: getCorrelationId(),
                data
            }

            return JSON.stringify(output);

        })

    ),

    transports: [
        new winston.transports.Console(),
        new DailyRotateFile({
           filename: "logs/%DATE%-app.log",
            datePattern: 'YYYY-MM-DD-HH',
            maxSize: '20m',
            maxFiles: '14d'
        })
    ]
})


export default logger;