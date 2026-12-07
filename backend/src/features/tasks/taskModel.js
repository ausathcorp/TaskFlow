import { taskSchema } from './taskSchema'
import { dbConnection } from '#/database.js'

export const Task = dbConnection.model('Task', taskSchema);