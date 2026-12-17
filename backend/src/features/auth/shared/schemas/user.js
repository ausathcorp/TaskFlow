import { Schema } from "mongoose";
import { capitalize } from "../utils/formats.js";
import { Gender } from "../utils/constants.js";
import { UserStatus, Role, TaskPermission as Task } from "#/shared/constants.js";

const { ACTIVE, IN_ACTIVE, SUSPENDED, DELETED } = UserStatus;
const { ADMIN, MANAGER, EMPLOYEE } = Role;

const profileSchema = new Schema(
  {
    firstName: {
      type: String,
      set: (name) => capitalize(name),
    },
    lastName: {
      type: String,
      set: (name) => capitalize(name),
    },
    contact: String,
    gender: {
      type: String,
      set: (v) => capitalize(v),
      enums: [Gender.MALE, Gender.FEMALE],
    },
    dateOfBirth: Date,
    address: String,
  },
  { _id: false },
);

export const userSchema = new Schema(
  {
    avatar: String,
    username: {
      type: String,
      minLength: 5,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      required: true,
      index: true,
      enums: [ADMIN, MANAGER, EMPLOYEE],
      default: () => EMPLOYEE,
    },
    status: {
      type: String,
      enums: [
        ACTIVE, 
        IN_ACTIVE, 
        DELETED, 
        SUSPENDED],
      default: () => IN_ACTIVE,
    },
    emailVerified: {
      type: Boolean,
      default: () => false,
    },
    googleId: {
      type: String,
      unique: true,
      select: false,
    },
    enable2fa: {
      type: Boolean,
      default: () => false,
    },
    profile: profileSchema,
  },
  { 
    timestamps: true,
  discriminatorKey: 'role'},
);

export const employeeSchema = new Schema({
  permissions: {
    type: String,
    default: () => [ 
      Task.READ,
      Task.UPDATE
    ]
  }
});

export const managerSchema = new Schema({
  permissions: {
    type: [String],
    default: () => [ 
      Task.CREATE, 
      Task.READ, 
      Task.UPDATE,
      Task.DELETE
    ]
  }
});

export const adminSchema = new Schema({
  permissions: {
    type: [String],
    default: () => [ Task.ALL ]
  }
});