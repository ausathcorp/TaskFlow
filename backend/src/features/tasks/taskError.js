class TaskError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.name = "TaskError";
    this.statusCode = statusCode;
  }
}

export default TaskError;
