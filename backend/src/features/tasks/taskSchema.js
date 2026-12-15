import { Schema } from 'mongoose'
import { Status, Priority } from './constants.js'
import { Time } from '#/shared/constants.js'
import { capitalize } from './helpers.js'

const { LOW, MEDIUM, HIGH } = Priority;
const { PENDING, IN_PROGRESS, COMPLETED, OVERDUE } = Status;

export const taskSchema = new Schema({
  title: {
    type: String,
    set: (t) => capitalize(t),
    required: true
  },
  description: {
    type: String,
    set: (d) => d.trim(),
    required: true
  },
  priority: {
    type: String,
    enums: [LOW, MEDIUM, HIGH],
    default: () => MEDIUM
  },
  status: {
    type: String,
    enums: [PENDING, IN_PROGRESS, COMPLETED, OVERDUE],
    default: () => PENDING
  },
  assignedTo: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  dueDate: {
    type: Date,
    default: () => Date.now() + (2 * Time.DAY)
  }
}, { timestamps: true });