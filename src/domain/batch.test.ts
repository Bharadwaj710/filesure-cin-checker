import { expect, it } from 'vitest'
import { validateBatch } from './batch'

const a = 'L17110MH1973PLC019786'
const b = 'AAA-1234'
const batch = (input: string) => validateBatch(input, { referenceYear: 2027 })

it.each(['', ' \t\r\n  \n\r'])('skips empty lines in %j', input => {
  expect(batch(input)).toEqual({ results: [], summary: { total: 0, valid: 0, needs_review: 0, invalid: 0 } })
})

it('retains physical line numbers and normalized duplicates', () => {
  const { results } = batch('AAA-1234\n\n aaa1234 ')
  expect(results).toMatchObject([
    { original: b, lineNumber: 1, issues: [] },
    { original: ' aaa1234 ', lineNumber: 3, normalized: b, issues: [
      { code: 'trimmed' }, { code: 'uppercased' }, { code: 'hyphen_added' }, { code: 'duplicate' },
    ] },
  ])
})

it('preserves mixed line endings and order', () => {
  const { results, summary } = batch(`${a}\r\n${b}\rbad\n${a}`)
  expect(results.map(row => row.original)).toEqual([a, b, 'bad', a])
  expect(results[3]?.issues).toMatchObject([{ code: 'duplicate' }])
  expect(summary).toEqual({ total: 4, valid: 3, needs_review: 0, invalid: 1 })
})

it('counts each outcome once and repeats deterministically', () => {
  const text = `\n${a}\nL17110ZZ1973XYZ019786\rbad\r\nbad`
  const result = batch(text)
  expect(result.summary).toEqual({ total: 4, valid: 1, needs_review: 1, invalid: 2 })
  expect(result.results.map(row => row.lineNumber)).toEqual([2, 3, 4, 5])
  expect(batch(text)).toEqual(result)
})

it.each([1000, 100000])('preserves all %i repeated entries', count => {
  const { results, summary } = batch((b + '\n').repeat(count))
  expect(summary).toEqual({ total: count, valid: count, needs_review: 0, invalid: 0 })
  expect(results).toHaveLength(count)
  expect(results.filter(row => row.issues.some(issue => issue.code === 'duplicate'))).toHaveLength(count - 1)
  expect(results.at(-1)?.lineNumber).toBe(count)
})

it('isolates a very long malformed line', () => {
  const input = 'X'.repeat(250000)
  const { results } = batch(input + '\n' + b)
  expect(results[0]?.original).toBe(input)
  expect(results.map(row => row.outcome)).toEqual(['invalid', 'valid'])
})
