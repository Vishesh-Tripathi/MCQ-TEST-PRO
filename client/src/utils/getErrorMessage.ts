import { isAxiosError } from "axios";

export function getErrorMessage(err: unknown, fallback = "Something went wrong. Please try again."): string {
  if (isAxiosError(err)) {
    return (err.response?.data as { message?: string } | undefined)?.message || fallback;
  }
  if (err instanceof Error) return err.message;
  return fallback;
}
