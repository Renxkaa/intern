import type { AppError } from "~/types";

/**
 * แปลง error ทุกรูปแบบให้เป็น AppError
 * รองรับ: FetchError (ofetch), native Error, unknown
 */
export const normalizeError = (raw: unknown): AppError => {
  // null / undefined
  if (raw === null || raw === undefined) {
    return { message: "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ", code: "UNKNOWN" };
  }

  // string
  if (typeof raw === "string") {
    return { message: raw, code: "UNKNOWN" };
  }

  // FetchError / Object (ofetch, Nuxt $fetch)
  // native Error
  if (raw instanceof Error) {
    const errorWithCode = raw as Error & { code?: string };
    return {
      message: raw.message || "เกิดข้อผิดพลาด",
      code: errorWithCode.code ?? "UNKNOWN",
    };
  }

  // FetchError / Object (ofetch, Nuxt $fetch)
  if (raw && typeof raw === "object") {
    const obj = raw as Record<string, unknown>;
    const response = obj.response as Record<string, unknown> | undefined;
    const data = obj.data as Record<string, unknown> | undefined;
    const err = obj.error as Record<string, unknown> | undefined;

    const status = (obj.status as number) ?? (obj.statusCode as number) ?? (response?.status as number);

    const message = data?.message
      ?? (response?._data as Record<string, unknown> | undefined)?.message
      ?? (response?.data as Record<string, unknown> | undefined)?.message
      ?? (obj.message as string)
      ?? err?.message
      ?? JSON.stringify(obj);

    const code = typeof obj.code === "string" ? obj.code : status ? `HTTP_${status}` : "UNKNOWN";

    const result: AppError = { message: String(message), code };
    if (typeof status === "number") {
      result.status = status;
    }
    return result;
  }

  // native Error
  if (raw instanceof Error) {
    const errorWithCode = raw as Error & { code?: string };
    return {
      message: raw.message || "เกิดข้อผิดพลาด",
      code: errorWithCode.code ?? "UNKNOWN",
    };
  }

  // fallback (boolean, number, etc.)
  return { message: "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ", code: "UNKNOWN" };
};

export default normalizeError;
