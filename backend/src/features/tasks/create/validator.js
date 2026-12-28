import validateRequest from '#/shared/validators/validate-request.js'
import taskDataValidators from '../shared/validators/taskDataValidators.js'

export default validateRequest([
  ...taskDataValidators
]);