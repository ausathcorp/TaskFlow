import { userSchema, employeeSchema, managerSchema, adminSchema } from '../schemas/user.js'
import { dbConnection } from '#/database.js'
import { Role } from '../utils/constants.js'

export const User = dbConnection.model('User', userSchema);
export const Employee = User.discriminator(Role.EMPLOYEE, employeeSchema);
export const Manager = User.discriminator(Role.MANAGER, employeeSchema);
export const Admin = User.discriminator(Role.ADMIN, employeeSchema);