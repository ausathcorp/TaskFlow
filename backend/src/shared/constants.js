export const Time = ({
    SECOND: 1000,
    MINUTE: 60 * 1000,
    HOUR: 60 * 60 * 1000,
    DAY: 24 * 60 * 60 * 1000,
    WEEK: 7 * 24 * 60 * 60 * 1000,
    MOUNTH: 30 * 24 * 60 * 60 * 1000,
    QUATER_YEAR: 3 * 30 * 24 * 60 * 60 * 1000,
    HALF_YEAR: 6 * 30 * 24 * 60 * 60 * 1000,
    YEAR: 12 * 30 * 24 * 60 * 60 * 1000
});

export const TaskPermission = ({
  ALL: 'task/all',
  CREATE: 'task/create',
  READ: 'task/read',
  UPDATE: 'task/update',
  DELETE: 'task/delete'
});

export const UserStatus = ({
  ACTIVE: 'Active',
  IN_ACTIVE: 'InActive',
  SUSPENDED: 'Suspended',
  DELETED: 'Deleted',
});

export const Role = ({
  ADMIN: 'Admin',
  MANAGER: 'Manager',
  EMPLOYEE: 'Employee'
});
