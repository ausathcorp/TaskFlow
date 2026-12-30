import { updateTaskStatus } from './service.js'

export default async function statusController(req, res) {
  const taskId = req.params.id;
  const { status } = req.body;
  const updatedTask = await updateTaskStatus(taskId, status);
  return res.status(200).json({
    success: true,
    message: 'status updated!',
    updatedTask
  });
}