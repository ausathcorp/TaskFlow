import { getUserById } from '#/features/auth/index.js'
import TaskError from '../taskError.js'
import { Task } from '../taskModel.js'
import { UserStatus } from '#/shared/constants.js'

export async function verifyEmployee(employeeId){
  const employee = await getUserById(employeeId, { status: 1 }, { lean: true });
  console.log({ verifiedEmployee: employee })
  if(!employee)
    throw new TaskError(404, 'Invalid Employee ID')
  if(employee.status !== UserStatus.ACTIVE)
    throw new TaskError(401, `Employee account is ${employee.status}`);
  return employee;
}

export async function createTask(user, taskData){
  console.log({ taskData })
  const task = await Task.create({
    ...taskData,
    createdBy: user._id
  });
  console.log({ createdTask: task._doc})
  return task._doc;
}

export async function verifyUserRole(userId, roles){
  const user = await getUserById(userId, { role: 1 }, { lean: true });
  console.log({ verifiedUserRole: user })
  if(!roles.includes(user.role))
    throw new TaskError(403, 'Access Forbidden');
  return user;
}

export async function verifyRequiredPermissions(userId, requiredPermissions){
  const user = await getUserById(userId, { permissions: 1 }, { lean: true });
  for(let permission of requiredPermissions){
    if(user.permissions.includes(permission))
      return true;
  }
  throw new TaskError(403, 'Require task permissions');
}