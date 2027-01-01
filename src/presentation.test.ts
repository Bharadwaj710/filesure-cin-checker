import { expect, it } from 'vitest'
import { validateBatch } from './domain/batch'
import { displayFields, paginate } from './presentation'
import { serializeCsv } from './csv'

const results = validateBatch('L17110MH1973PLC019786\nabc0007\nU62013ZZ2023PTC411571\nAAA-12X4', { referenceYear: 2027 }).results

it('clamps pagination and preserves the physical order of filtered rows', () => {
  const rows = Array.from({ length: 51 }, (_, index) => ({ ...results[0]!, lineNumber: index * 2 + 1 }))
  const last = paginate(rows, 10, 25)
  expect(last).toMatchObject({ first: 51, last: 51, current: 3, pages: 3 })
  expect(last.visible[0]?.lineNumber).toBe(101)
  expect(paginate(rows, 0, 50)).toMatchObject({ first: 1, last: 50, current: 1, pages: 2 })
  expect(paginate([], 2, 25)).toMatchObject({ first: 0, last: 0, current: 1, visible: [] })
})

it('distinguishes missing, unavailable and unknown fields', () => {
  expect(displayFields(results[1]!)).toEqual(['LLP', 'Not applicable', 'Not encoded', 'Not encoded', 'Not applicable'])
  expect(displayFields(results[2]!)[2]).toBe('Unknown (ZZ)')
  expect(displayFields(results[3]!)).toEqual(['—', '—', '—', '—', '—'])
})

it('exports every outcome, physical line, notices and leading zeros', () => {
  const csv = serializeCsv(results)
  expect(csv.split('\r\n')).toHaveLength(6)
  expect(csv).toContain('"17110","019786"')
  expect(csv).toContain('"abc0007","ABC-0007","valid","true"')
  expect(csv).toContain('"needs_review","true"')
  expect(csv).toContain('"ZZ","Unknown (ZZ)"')
  expect(csv).toContain('"invalid","false"')
  expect(csv).toContain('Added the LLPIN hyphen.')
  expect(csv).toContain('Unrecognized state code ZZ.')
  expect(csv).toContain('The LLPIN serial must contain exactly four ASCII digits.')
  expect(csv.match(/"not_performed"/g)).toHaveLength(4)
})

it('quotes embedded separators, double quotes and line breaks', () => {
  const csv = serializeCsv([{ ...results[3]!, original: 'a,"b"\r\nc' }])
  expect(csv).toContain('"a,""b""\r\nc"')
})

it.each(['=1+1', '+1', '-3', '@SUM(A1)', '  =cmd', '\tfoo', '\u200b+42', '＝1'])('escapes formula trigger %j', value => {
  const csv = serializeCsv(validateBatch(value).results)
  expect(csv).toContain('"\'' + value + '"')
  expect(csv).not.toContain(',"' + value + '"')
})
