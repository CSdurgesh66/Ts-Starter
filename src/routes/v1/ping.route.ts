import express from 'express';
import { pingController } from '../../controller/ping.controller.js';
import { validateRequestBody } from '../../validators/index.js';
import { pingSchema } from '../../validators/ping.validator.js';


const pingRouter = express.Router();


pingRouter.get('/ping/:id', pingController);
pingRouter.get('/ping', validateRequestBody(pingSchema), pingController);


export default pingRouter;