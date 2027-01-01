import type { IssueCode, ValidationIssue, ValidationOptions, ValidationResult } from './contracts'
import { classify, normalize } from './input'
import { classifications, states } from './reference'

export function currentYear(): number {
  return Number(new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', year: 'numeric' }).format(new Date()))
}

export function validateIdentifier(
  original: string,
  options: ValidationOptions = {},
  lineNumber = 1,
): ValidationResult {
  const { normalized, issues: notices } = normalize(original)
  const kind = classify(normalized)
  const issues: ValidationIssue[] = []
  const base = { original, normalized, lineNumber, registryVerification: 'not_performed' as const }

  function error(code: IssueCode, message: string) {
    issues.push({ code, severity: 'error', message })
  }

  function invalid(structurallyValid = false): ValidationResult {
    return { ...base, kind, outcome: 'invalid', structurallyValid, metadata: null, issues: [...issues, ...notices] }
  }

  if (/\s/.test(normalized)) error('internal_whitespace', 'Remove whitespace inside the identifier.')
  if (kind === 'unknown') {
    error('unsupported_identifier', 'Enter a 21-character CIN or an LLPIN such as AAA-1234.')
    return invalid()
  }

  const expected = kind === 'CIN' ? 21 : 8
  const characters = [...normalized]
  if (characters.length !== expected) {
    error('invalid_length', `${kind} requires ${expected} characters. Found ${characters.length}.`)
  }

  if (kind === 'LLPIN') {
    const parts = /^([\s\S]{1,5}?)(-+)([\s\S]*)$/u.exec(normalized)
      ?? /^([A-Z0-9]*)([^A-Z0-9]+)([\s\S]*)$/.exec(normalized)
    const prefix = parts ? parts[1] : characters.slice(0, 3).join('')
    const serial = parts ? parts[3] : characters.slice(3).join('')
    if (!prefix || !/^[A-Z]{3}$/.test(prefix)) {
      error('invalid_prefix', 'The LLPIN prefix must contain exactly three ASCII letters.')
    }
    if (parts?.[2] !== '-' || [...(prefix ?? '')].length !== 3) {
      error('invalid_separator', 'Use a single hyphen at position 4.')
    }
    if (!serial || !/^[0-9]{4}$/.test(serial)) {
      error('invalid_serial', 'The LLPIN serial must contain exactly four ASCII digits.')
    }
    if (issues.length) return invalid()
    return {
      ...base, kind, outcome: 'valid', structurallyValid: true, issues: notices,
      metadata: {
        entity: 'LLP', listing: 'not_applicable', classification: 'not_applicable',
        state: 'not_encoded', incorporationYear: 'not_encoded',
      },
    }
  }

  if (characters.length !== expected) return invalid()
  const listing = characters[0]
  const industryCode = characters.slice(1, 6).join('')
  const stateCode = characters.slice(6, 8).join('')
  const year = characters.slice(8, 12).join('')
  const typeCode = characters.slice(12, 15).join('')
  const registrationNumber = characters.slice(15).join('')

  if (listing !== 'L' && listing !== 'U') error('invalid_listing', 'Position 1 must be L (listed) or U (unlisted).')
  if (!/^[0-9]{5}$/.test(industryCode)) error('invalid_industry', 'Industry code at positions 2–6 requires five ASCII digits.')
  if (!/^[A-Z]{2}$/.test(stateCode)) error('invalid_state', 'State code at positions 7–8 requires two ASCII letters.')
  if (!/^[0-9]{4}$/.test(year)) error('invalid_year', 'Incorporation year at positions 9–12 requires four ASCII digits.')
  if (!/^[A-Z]{3}$/.test(typeCode)) error('invalid_classification', 'Company classification at positions 13–15 requires three ASCII letters.')
  if (!/^[0-9]{6}$/.test(registrationNumber)) error('invalid_registration', 'Registration number at positions 16–21 requires six ASCII digits.')
  if (issues.length) return invalid()

  const incorporationYear = Number(year)
  const referenceYear = options.referenceYear ?? currentYear()
  if (!incorporationYear) error('zero_year', 'Incorporation year cannot be 0000.')
  if (incorporationYear > referenceYear) error('future_year', `Incorporation year cannot exceed ${referenceYear}.`)
  if (issues.length) return invalid(true)

  const state = states[stateCode]
  const classification = classifications[typeCode]
  if (!state) {
    issues.push({ code: 'unknown_state', severity: 'warning', rawValue: stateCode, message: `Unrecognized state code ${stateCode}.` })
  } else if (state.historical) {
    issues.push({ code: 'historical_state', severity: 'warning', message: `State code ${stateCode} has a historical label. Check the current jurisdiction.` })
  }
  if (!classification) {
    issues.push({ code: 'unknown_classification', severity: 'warning', rawValue: typeCode, message: `Unrecognized company classification ${typeCode}.` })
  } else if (classification.historical) {
    issues.push({ code: 'historical_classification', severity: 'warning', message: `Classification ${typeCode} uses historical terminology.` })
  }
  return {
    ...base, kind, outcome: state && classification ? 'valid' : 'needs_review',
    structurallyValid: true, issues: [...issues, ...notices],
    metadata: {
      entity: 'company', listing: listing === 'L' ? 'listed' : 'unlisted',
      industryCode, registrationNumber, incorporationYear,
      state: { code: stateCode, label: state?.label ?? null },
      classification: { code: typeCode, label: classification?.label ?? null },
    },
  }
}
