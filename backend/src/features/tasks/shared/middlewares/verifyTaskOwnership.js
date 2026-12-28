import { verifyTaskOwner } from '../services.js'

export default function verifyTaskOwnership(options={ excludeRoles: [] }){
  return async(req, res, next) => {
    let userId = req.user._id;
    let taskId = req.params.id;
    await verifyTaskOwner(userId, taskId, options.excludeRoles);
    return next();
  }
}