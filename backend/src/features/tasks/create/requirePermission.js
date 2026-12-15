import { verifyRequiredPermissions } from './service.js'

export default function requirePermission(permissions){
  return async(req, res, next) => {
    const { user } = req;
    await verifyRequiredPermissions(user._id, permissions);
    return next();
  }
}