import type { QueryParams, RequestOptions } from "~/types";
import useErrorHandler from "~/composables/useErrorHandler";

/**
 * Convert QueryParams -> Record<string,string>
 * - filters out null / undefined / empty-string
 * - returns undefined when no keys remain
 */
export const buildQuery = (params?: QueryParams): Record<string, string> | undefined => {
  if (!params) return undefined;

  const query: Record<string, string> = {};

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      query[key] = String(value);
    }
  }

  return Object.keys(query).length > 0 ? query : undefined;
};

export const useBaseRepository = () => {
  const { handleError } = useErrorHandler();

  const request = async <T = unknown>(url: string, options?: RequestOptions): Promise<T> => {
    try {
      return await $fetch<T>(url, {
        method: options?.method ?? "GET",
        params: options?.params,
        body: options?.body,
        headers: options?.headers,
      });
    }
    catch (err) {
      return await handleError(err);
    }
  };

  const get = <T = unknown>(url: string, params?: QueryParams) => request<T>(url, { method: "GET", params: buildQuery(params) });

  const post = <T = unknown>(url: string, body?: unknown) => request<T>(url, { method: "POST", body });

  const put = <T = unknown>(url: string, body?: unknown) => request<T>(url, { method: "PUT", body });

  const del = <T = unknown>(url: string) => request<T>(url, { method: "DELETE" });

  return { request, get, post, put, del };
};

export default buildQuery;
