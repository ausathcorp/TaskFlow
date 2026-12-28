import { body, param } from 'express-validator'
import validateRequest from '#/shared/validators/validate-request.js'
import taskDataValidators from '../shared/validators/taskDataValidators.js'

export default validateRequest([
  param('id').
  exists().
  withMessage('Task ID is required')
  .bail().
  isString().trim().notEmpty().
  withMessage('Task ID must be a non-empty string').
  bail(),

  body('reason').
  optional().
  isString().trim().notEmpty().
  withMessage('Update reason must be a non-empty string').
  bail(),

  ...taskDataValidators
]);