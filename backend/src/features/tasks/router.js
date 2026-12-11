import express from "express";
import { authenticate } from '#/features/auth/index.js'
import taskErrorMiddleware from './taskErrorMiddleware.js'
import * as create from './create/index.js'
import requireRole from './create/requireRole.js'
import { Role } from './constants.js'

const tasksRouter = express.Router();

tasksRouter.use(authenticate());

//Create Task endpoint
tasksRouter.post(
  '/',
  requireRole([Role.ADMIN, Role.MANAGER]),
  create.validator,
  create.middleware,
  create.controller,
)

tasksRouter.use(taskErrorMiddleware);
export default tasksRouter;