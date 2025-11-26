// Note: express.d.ts is a declaration file that augments global Express types
// It's automatically included by TypeScript and should NOT be re-exported here

// Common API types
export interface ApiResponse<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}
