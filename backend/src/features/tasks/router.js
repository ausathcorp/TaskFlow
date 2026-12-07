import express from "express";
import { authenticate } from '#/features/auth/index.js'
import taskErrorMiddleware from './taskErrorMiddleware.js'

const tasksRouter = express.Router();

tasksRouter.use(authenticate);



tasksRouter.use(taskErrorMiddleware);
export default tasksRouter;