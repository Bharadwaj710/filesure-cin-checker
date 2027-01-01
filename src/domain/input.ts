import type { ValidationIssue, ValidationResult } from './contracts'

export function normalize(original: string) {
  const issues: ValidationIssue[] = []
  const trimmed = original.trim()
  if (original !== trimmed) {
    issues.push({ code: 'trimmed', severity: 'info', message: 'Removed surrounding whitespace.' })
  }
  let normalized = trimmed.replace(/[a-z]/g, letter => letter.toUpperCase())
  if (normalized !== trimmed) {
    issues.push({ code: 'uppercased', severity: 'info', message: 'Converted ASCII letters to uppercase.' })
  }
  if (/^[A-Z]{3}[0-9]{4}$/.test(normalized)) {
    normalized = normalized.slice(0, 3) + '-' + normalized.slice(3)
    issues.push({ code: 'hyphen_added', severity: 'info', message: 'Added the LLPIN hyphen.' })
  }
  return { original, normalized, issues }
}

export function classify(value: string): ValidationResult['kind'] {
  if (/^(?:FLLPIN|FCRN)\b/.test(value)) return 'unknown'
  if (/^[A-Z]{3}-[0-9]{4}$/.test(value)) return 'LLPIN'
  if (/^[LU][0-9]{5}/.test(value) || /^.[0-9]{5}[A-Z]{2}/u.test(value)) return 'CIN'
  if (value.length === 20 && /^[0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(value)) return 'CIN'
  // Require evidence beyond length for an invalid listing prefix.
  if (value.length >= 21 && [...value].length === 21 && (/^.[0-9]{5}/u.test(value) || /[0-9]{4}[A-Z]{3}[0-9]{6}$/.test(value))) {
    return 'CIN'
  }
  if (/^[A-Z]{3}-[\s\S]{4}$/u.test(value)) return 'LLPIN'
  const prefix = /^[A-Z0-9]{1,5}(?=[^A-Z0-9])/.exec(value)?.[0]
  if (prefix && /[A-Z]/.test(prefix) && value.length <= 24 &&
      [...value].length <= 12 && /[0-9０-９]/.test(value)) {
    return 'LLPIN'
  }
  if (/^[A-Z]{2,5}[0-9]+$/.test(value)) return 'LLPIN'
  return 'unknown'
}
