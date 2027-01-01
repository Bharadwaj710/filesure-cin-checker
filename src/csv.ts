import type { ValidationResult } from './domain/contracts'
import { displayFields } from './presentation'

const headings = [
  'Line', 'Original identifier', 'Normalized identifier', 'Status', 'Structurally valid',
  'Entity', 'Listing', 'State code', 'State', 'Incorporation year', 'Company type code',
  'Company type', 'Industry code', 'Registration number', 'Errors', 'Warnings', 'Notices',
  'Registry verification',
]

function cell(value: string | number | boolean) {
  const text = String(value)
  const unsafe = /^[\s\p{Cc}\p{Cf}]*[=+\-@＝＋－＠]/u.test(text) || /^[\t\r\n]/.test(text)
  return '"' + (unsafe ? "'" : '') + text.replaceAll('"', '""') + '"'
}

export function serializeCsv(results: ValidationResult[]) {
  const rows = results.map(row => {
    const company = row.metadata?.entity === 'company' ? row.metadata : null
    const [entity, listing, state, year, type] = displayFields(row)
    const messages = (severity: 'error' | 'warning' | 'info') =>
      row.issues.filter(issue => issue.severity === severity).map(issue => issue.message).join(' | ')
    return [
      row.lineNumber, row.original, row.normalized, row.outcome, row.structurallyValid,
      entity, listing, company?.state.code ?? '', state, year, company?.classification.code ?? '',
      type, company?.industryCode ?? '', company?.registrationNumber ?? '',
      messages('error'), messages('warning'), messages('info'), row.registryVerification,
    ]
  })
  return [headings, ...rows].map(row => row.map(cell).join(',')).join('\r\n') + '\r\n'
}

export function downloadCsv(results: ValidationResult[]) {
  const blob = new Blob(['\uFEFF', serializeCsv(results)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'cin-check-results.csv'
  try {
    link.click()
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
}
