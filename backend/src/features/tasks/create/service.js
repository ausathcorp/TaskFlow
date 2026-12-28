import { Task } from '../taskModel.js'

export async function createTask(user, taskData){
  console.log({ taskData })
  const task = await Task.create({
    ...taskData,
    createdBy: user._id
  });
  return task._doc;
}