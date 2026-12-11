import { verifyUserRole } from './service.js'

export default function requireRole(roles){
  return async (req, res, next) => {
    const { user } = req;
    await verifyUserRole(user, roles);
    return next();
  }
}