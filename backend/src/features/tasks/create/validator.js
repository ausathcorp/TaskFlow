import validateRequest from '#/shared/validators/validate-request.js'
import { body } from 'express-validator'
import { Priority } from '../constants.js'

const { LOW, MEDIUM, HIGH } = Priority;

export default validateRequest([
  body('title').
  exists().
  withMessage('Title is required').
  bail().
  isString().trim().notEmpty().
  withMessage('Title must be a non-empty string'),

  body('description').
  exists().
  withMessage('Description is required').
  bail().
  isString().trim().notEmpty().
  withMessage('Description must be a non-empty string'),

  body('priority').
  exists().
  withMessage('Priority is required').
  bail().
  isIn([LOW, MEDIUM, HIGH]).
  withMessage('Invalid priority type'),

  body('assignedTo').
  exists().
  withMessage('Assign employee ID is required').
  bail().
  isString().trim().notEmpty().
  withMessage('Assign employee must be a user ID string'),

  body('dueDate').
  exists().
  withMessage('Due Date is required').
  bail().
  isISO8601().
  withMessage('Invalid due date format').
  bail().
  isAfter().
  withMessage('Due Date cannot be in the past')
])