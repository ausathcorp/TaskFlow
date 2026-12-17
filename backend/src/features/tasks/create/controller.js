import { createTask } from './service.js'
import { matchedData } from 'express-validator'

export default async function createController(req, res) {
  const taskData = matchedData(req);
  const { user } = req;
  const task = await createTask(user, taskData);
  return res.status(201).json({
    success: true,
    message: 'Task created',
    task
  });
}