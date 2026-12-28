import { getUserById } from '#/features/auth/index.js'
import TaskError from '../taskError.js'
import { UserStatus, Role } from '#/shared/constants.js'
import { Task } from '../taskModel.js'

export async function verifyUserIsActive(userId, role){
  const query = {
    _id: userId,
    role
  };
  const user = await getUserById(query, { status: 1 }, { lean: true });
  if(!user)
    throw new TaskError(404, 'Invalid Employee ID')
  if(user.status !== UserStatus.ACTIVE)
    throw new TaskError(401, `Employee account is ${user.status}`);
  return user;
}

export async function verifyUserRole(userId, roles){
  const user = await getUserById(userId, { role: 1 }, { lean: true });
  if(!roles.includes(user.role))
    throw new TaskError(403, 'Role is restricted');
  return user;
}

export async function verifyRequiredPermissions(userId, requiredPermissions){
  const user = await getUserById(userId, { permissions: 1 }, { lean: true });
  for(let permission of requiredPermissions){
    if(user.permissions.includes(permission)){
      return true;
    }
  }
  throw new TaskError(403, 'Require task permissions');
}

export async function verifyTaskId(_id) {
  const task = await Task.exists({ _id });
  if(!task)
    throw new TaskError(404, 'Invalid task ID');
  return true
}

export async function verifyTaskOwner(userId, taskId, excludeRoles=[]){
  const user = await getUserById(userId, { role: 1 }, {lean: true});
  
  if(excludeRoles.includes(user.role))
    throw new TaskError(401, 'User role is restricted');

  if(user.role === Role.ADMIN)
    return true;
  
  const task = await Task.findById(taskId, { 
    createdBy: 1, 
    assignedTo: 1
  }, {lean: true});
  
  let isTaskEmployee = task.assignedTo.equals(userId);
  let isTaskManager = task.createdBy.equals(userId);
  
  if(isTaskManager || isTaskEmployee)
    return true;

  throw new TaskError(403, 'Require task permissions');
}