import express from "express";
import { authenticate } from '#/features/auth/index.js'
import taskErrorMiddleware from './taskErrorMiddleware.js'
import * as create from './create/index.js'
import * as update from './update/index.js'
import requireRole from './shared/middlewares/requireRole.js'
import requirePermission from './shared/middlewares/requirePermission.js'
import verifyEmployee from './shared/middlewares/verifyEmployee.js'
import verifyTaskExists from './shared/middlewares/verifyTaskExists.js'
import verifyTaskOwnership from './shared/middlewares/verifyTaskOwnership.js'
import { Role, TaskPermission as Task } from '#/shared/constants.js'
import { taskIdValidator } from './shared/validators/taskDataValidators.js'

const tasksRouter = express.Router();

tasksRouter.use(authenticate());

//Create Task endpoint
tasksRouter.post(
  '/',
  requireRole([Role.ADMIN, Role.MANAGER]),
  requirePermission([Task.ALL, Task.CREATE]),
  create.validator,
  verifyEmployee(),
  create.controller,
);

//Update Task endpoint
tasksRouter.patch(
  "/:id",
  taskIdValidator,
  update.validator,
  requireRole([Role.ADMIN, Role.MANAGER]),
  requirePermission([Task.ALL, Task.UPDATE]),
  verifyTaskExists(),
  verifyEmployee(),
  verifyTaskOwnership({ excludeRoles: [Role.EMPLOYEE] }),
  update.controller
);

//Jpdate Task Status endpoint
tasksRouter.patch(
  '/:id/status',
  taskIdValidator,
  update.statusValidator,
  requireRole([ Role.ADMIN, Role.EMPLOYEE ]),
  requirePermission([ Task.ALL, Task.UPDATE ]),
  verifyTaskExists(),
  verifyTaskOwnership({ excludeRoles: [ Role.MANAGER ]}),
  update.statusController
);

tasksRouter.use(taskErrorMiddleware);
export default tasksRouter;