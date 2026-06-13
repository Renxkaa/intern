import type { AppError } from "~/types";

export const useErrorHandler = () => {
  const handleError = async <T = never>(err: unknown): Promise<T> => {
    if (err && typeof err === "object" && "message" in err) {
      throw err;
    }
    throw new Error("Unknown error occurred");
  };

  const silentError = (err: unknown): AppError => {
    if (err && typeof err === "object" && "message" in err) {
      return err as AppError;
    }
    return { message: "Unknown error occurred" };
  };

  return { handleError, silentError };
};

export default useErrorHandler;
