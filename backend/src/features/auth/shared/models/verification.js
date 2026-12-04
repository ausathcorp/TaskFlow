import { verificationSchema } from '../schemas/verification.js'
import { dbConnection } from '#/database.js'

export const Verification = dbConnection.model('Verification', verificationSchema);