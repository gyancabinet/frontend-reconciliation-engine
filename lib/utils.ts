import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  const units = ["KB", "MB", "GB"]
  let value = bytes / 1024
  let unitIndex = 0
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024
    unitIndex += 1
  }
  return `${value.toFixed(1)} ${units[unitIndex]}`
}

export function truncateFileName(name: string, maxLength = 18) {
  if (name.length <= maxLength) return name
  const dotIndex = name.lastIndexOf(".")
  const hasExtension = dotIndex > 0 && dotIndex < name.length - 1
  const extension = hasExtension ? name.slice(dotIndex) : ""
  const base = hasExtension ? name.slice(0, dotIndex) : name
  const keep = Math.max(maxLength - extension.length - 1, 3)
  return `${base.slice(0, keep)}…${extension}`
}

export function truncateMiddle(value: string, maxLength = 16) {
  if (value.length <= maxLength) return value
  const keep = Math.floor((maxLength - 1) / 2)
  return `${value.slice(0, keep)}…${value.slice(value.length - keep)}`
}
