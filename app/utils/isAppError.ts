import type { AppError } from "~/types";

export const isAppError = (err: unknown): err is AppError => {
  if (err === null || typeof err !== "object") return false;
  const obj = err as Record<string, unknown>;
  return typeof obj.message === "string" && ("code" in obj || "status" in obj);
};

export default isAppError;
