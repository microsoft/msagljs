/** Diagnostic console output (timings, recoverable routing failures) is off by default. */
let enabled = false

export function setDebugLogging(value: boolean) {
  enabled = value
}

export function isDebugLoggingEnabled(): boolean {
  return enabled
}

export function debugLog(...args: any[]) {
  if (enabled) console.log(...args)
}

export function debugTime(label: string) {
  if (enabled) console.time(label)
}

export function debugTimeEnd(label: string) {
  if (enabled) console.timeEnd(label)
}
