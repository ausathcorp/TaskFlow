import { body, param } from 'express-validator'
import validateRequest from '#/shared/validators/validate-request.js'
import taskDataValidators from '../shared/validators/taskDataValidators.js'

export default validateRequest([
  ...taskDataValidators,
  body('reason').
  optional().
  isString().trim().notEmpty().
  withMessage('Update reason must be a non-empty string').
  bail()
]);