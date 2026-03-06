import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Environment helper for Vite
export const env = {
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY as string | undefined,
};