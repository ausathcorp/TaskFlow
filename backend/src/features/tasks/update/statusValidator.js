import { body } from 'express-validator'
import { Status } from '../constants.js'
import validateRequest from '#/shared/validators/validate-request.js'

const { PENDING, IN_PROGRESS, COMPLETED } = Status;

export default validateRequest([
  body('status').
  exists().
  withMessage('Status is required').
  bail().
  isIn([ PENDING, IN_PROGRESS, COMPLETED ]).
  withMessage('Invalid status type').
  bail()
]);