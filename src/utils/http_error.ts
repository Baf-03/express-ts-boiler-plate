class HttpError extends Error {
  code: string;
  statusCode: number;

  constructor(message: any, errorCode: string, statusCode: number) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.message = message;
    this.code = errorCode;
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }

  static referenceError(message: string) {
    return new HttpError(message, "reference-error", 400);
  }

  static notFound(message: string) {
    return new HttpError(message, "not-found", 404);
  }

  static invalidParameters(message: string) {
    return new HttpError(message, "invalid-parameters", 400);
  }

  static missingParameters(message: string) {
    return new HttpError(message, "missing-parameters", 400);
  }

  static invalidContactNumber() {
    return HttpError.invalidParameters("Invalid Contact Number");
  }

  static invalidCredentials() {
    return new HttpError(
      "Invalid username or password",
      "invalid-credentials",
      401
    );
  }

  static unAuthorized(msg?:String) {
    return new HttpError(
      msg||"User is not authorized for this action",
      "unauthorized",
      401
    );
  }

  static invalidTokens() {
    return new HttpError(
      "Tokens are missing or invalid",
      "invalid-tokens",
      401
    );
  }

  static googleAPIErr(msg: string) {
    return new HttpError(msg, "google-api-error", 401);
  }

  static alreadyExists(resource: string) {
    return new HttpError(`${resource}`, "already-exists", 409);
  }

  static databaseError(message: string = "Database operation failed") {
    return new HttpError(message, "database-error", 500);
  }

  static validationError(message: string | string[]) {
    return new HttpError(message, "validation-error", 400);
  }

  static internalServerError(message: string) {
    return new HttpError(message, "internal-server-error", 500);
  }

  static customError({message, errorCode = "custom-error", statusCode = 400}:{message:string,errorCode?:string,statusCode?:number}) {
    return new HttpError(message, errorCode, statusCode);
  }
}

export { HttpError };
