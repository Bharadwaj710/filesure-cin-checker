import type { ValidationResult } from './domain/contracts'

export type Filter = 'all' | ValidationResult['outcome']

export const labels = {
  all: 'All results',
  valid: 'Valid format',
  needs_review: 'Needs review',
  invalid: 'Invalid',
}

export function paginate(rows: ValidationResult[], page: number, size: number) {
  const pages = Math.max(1, Math.ceil(rows.length / size))
  const current = Math.max(1, Math.min(page, pages))
  const start = (current - 1) * size
  const visible = rows.slice(start, start + size)
  return { visible, current, pages, first: visible.length ? start + 1 : 0, last: start + visible.length }
}

export function displayFields(row: ValidationResult): [string, string, string, string, string] {
  const data = row.metadata
  if (!data) return ['—', '—', '—', '—', '—']
  if (data.entity === 'LLP') return ['LLP', 'Not applicable', 'Not encoded', 'Not encoded', 'Not applicable']
  return [
    'Company', data.listing === 'listed' ? 'Listed' : 'Unlisted',
    data.state.label ?? `Unknown (${data.state.code})`,
    String(data.incorporationYear),
    data.classification.label ?? `Unknown (${data.classification.code})`,
  ]
}
