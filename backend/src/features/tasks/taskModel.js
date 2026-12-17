import { taskSchema } from './taskSchema.js'
import { dbConnection } from '#/database.js'

export const Task = dbConnection.model('Task', taskSchema);