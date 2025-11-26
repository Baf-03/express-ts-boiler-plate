/**
 * Custom HTTP Error class for consistent error handling across the application
 */
export class HttpError extends Error {
  code: string;
  statusCode: number;

  constructor(message: string, errorCode: string, statusCode: number) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.code = errorCode;
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }

  // 400 Bad Request errors
  static referenceError(message: string) {
    return new HttpError(message, "reference-error", 400);
  }

  static invalidParameters(message: string) {
    return new HttpError(message, "invalid-parameters", 400);
  }

  static missingParameters(message: string) {
    return new HttpError(message, "missing-parameters", 400);
  }

  static invalidContactNumber() {
    return new HttpError("Invalid Contact Number", "invalid-parameters", 400);
  }

  static validationError(message: string | string[]) {
    const msg = Array.isArray(message) ? message.join(", ") : message;
    return new HttpError(msg, "validation-error", 400);
  }

  // 401 Unauthorized errors
  static invalidCredentials() {
    return new HttpError("Invalid username or password", "invalid-credentials", 401);
  }

  static unAuthorized(msg?: string) {
    return new HttpError(msg || "User is not authorized for this action", "unauthorized", 401);
  }

  static invalidTokens() {
    return new HttpError("Tokens are missing or invalid", "invalid-tokens", 401);
  }

  static googleAPIErr(msg: string) {
    return new HttpError(msg, "google-api-error", 401);
  }

  // 404 Not Found errors
  static notFound(message: string) {
    return new HttpError(message, "not-found", 404);
  }

  // 409 Conflict errors
  static alreadyExists(resource: string) {
    return new HttpError(resource, "already-exists", 409);
  }

  // 500 Internal Server errors
  static databaseError(message = "Database operation failed") {
    return new HttpError(message, "database-error", 500);
  }

  static internalServerError(message: string) {
    return new HttpError(message, "internal-server-error", 500);
  }

  // Custom error
  static customError({ message, errorCode = "custom-error", statusCode = 400 }: { 
    message: string; 
    errorCode?: string; 
    statusCode?: number 
  }) {
    return new HttpError(message, errorCode, statusCode);
  }
}

