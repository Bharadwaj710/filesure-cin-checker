import type { ValidationOptions, ValidationResult } from './contracts'
import { currentYear, validateIdentifier } from './validate'

export function* processLines(input: string, options: ValidationOptions = {}) {
  const referenceYear = options.referenceYear ?? currentYear()
  const results: ValidationResult[] = []
  const summary = { total: 0, valid: 0, needs_review: 0, invalid: 0 }
  const seen = new Set<string>()

  let lineNumber = 0
  for (const line of input.split(/\r\n|\r|\n/)) {
    lineNumber++
    if (!line.trim()) continue
    const result = validateIdentifier(line, { referenceYear }, lineNumber)
    if (seen.has(result.normalized)) {
      result.issues.push({ code: 'duplicate', severity: 'info', message: 'This identifier appeared earlier in the batch.' })
    }
    seen.add(result.normalized)
    results.push(result)
    summary[result.outcome]++
    yield results.length
  }
  summary.total = results.length
  return { results, summary }
}

export function validateBatch(input: string, options: ValidationOptions = {}) {
  const lines = processLines(input, options)
  let step = lines.next()
  while (!step.done) step = lines.next()
  return step.value
}
