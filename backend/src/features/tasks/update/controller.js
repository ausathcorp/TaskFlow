import { matchedData } from 'express-validator'
import { updateTask } from './service.js'

export default async function controller(req, res){
  const taskId = req.params.id;
  const payload = matchedData(req);
  const updatedTask = await updateTask(taskId, payload);
  return res.status(200).json({
    success: true,
    message: 'Task updated',
    updatedTask
  });
}