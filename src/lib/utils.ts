import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toImageSrc(
  src: string | object | null | undefined,
): string | undefined {
  if (src == null) return undefined;

  // If it's already a string, return it as-is (could be a URL or a path)
  if (typeof src === "string") {
    const trimmed = src.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }

  // If it's an object, try to extract a usable URL string from known keys
  if (typeof src === "object" && !Array.isArray(src)) {
    const obj = src as Record<string, unknown>;
    for (const key of ["url", "signedUrl", "path", "src", "href"]) {
      const value = obj[key];
      if (typeof value === "string" && value.trim().length > 0) {
        return value.trim();
      }
    }
    return undefined;
  }

  return undefined;
}
