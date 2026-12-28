import { verifyTaskId } from '../services.js'

export default function verifyTaskExists(options=null) {
  return async(req, res, next) => {
    const { id } = req.params;
    await verifyTaskId(id);
    return next();
  }
}