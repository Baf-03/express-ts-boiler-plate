import { Response } from "express";

interface ApiResponse<T = object> {
  data: T;
  message: string;
  statusCode: number;
}

/**
 * Send standardized API response
 */
export function sendResponse<T = object>(
  res: Response,
  statusCode = 200,
  message = "Success",
  data: T = {} as T
): Response {
  const response: ApiResponse<T> = {
    data,
    message,
    statusCode,
  };
  return res.status(statusCode).json(response);
}

/**
 * Send success response (200)
 */
export function sendSuccess<T = object>(res: Response, data: T, message = "Success"): Response {
  return sendResponse(res, 200, message, data);
}

/**
 * Send created response (201)
 */
export function sendCreated<T = object>(res: Response, data: T, message = "Created successfully"): Response {
  return sendResponse(res, 201, message, data);
}

/**
 * Send no content response (204)
 */
export function sendNoContent(res: Response): Response {
  return res.status(204).send();
}

