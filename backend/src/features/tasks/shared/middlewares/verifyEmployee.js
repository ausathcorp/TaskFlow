import { verifyUserIsActive } from '../services.js'
import { Role } from '#/shared/constants.js'

export default function verifyEmployee(options=null){
  return async(req, res, next) => {
    const { assignedTo: employeeId } = req.body;
    const employee = await verifyUserIsActive(employeeId, Role.EMPLOYEE);
    return next();
  }
};