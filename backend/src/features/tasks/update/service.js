import { Task } from '../taskModel.js'

export async function updateTask(taskId, payload) {
  const { title, description, dueDate, priority, assignedTo, reason = 'None' } = payload;
  const filter = { _id: taskId };
  const updates = {
    $set: {
      title,
      description,
      priority,
      dueDate,
      assignedTo,
      reason
    }
  };
  
  const task = await Task.findOneAndUpdate(filter, updates, {
    lean: true,
    returnDocument: 'after'
  });

  return task;
}