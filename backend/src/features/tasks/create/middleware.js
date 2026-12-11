import { verifyEmployee } from './service.js'

export default async function createMiddleware(req, res, next){
  const { assignedTo: employeeId } = req.body;
  const employee = await verifyEmployee(employeeId);
  return next();
};