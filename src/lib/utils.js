import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Joins class names and resolves conflicts (used by every UI component)
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
