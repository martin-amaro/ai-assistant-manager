import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { Assistant } from "./types/assistant";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}




