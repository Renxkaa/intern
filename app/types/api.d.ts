export interface AppError {
  message: string
  code?: string
  status?: number
  details?: unknown
}

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  params?: Record<string, string | number | boolean>
  body?: unknown
  headers?: Record<string, string>
}

export interface QueryParams {
  search?: string
  sort?: string
  [key: string]: unknown
}

export {};
