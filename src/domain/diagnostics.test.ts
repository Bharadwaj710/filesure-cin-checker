import { expect, it } from 'vitest'
import { validateIdentifier } from './validate'

it.each([
  ['AAA-１２３４', ['invalid_serial']],
  ['AéA-1234', ['invalid_prefix']],
  ['A😀A-1234', ['invalid_prefix']],
  ['AAA-12A4', ['invalid_serial']],
  ['AAAA-1234', ['invalid_length', 'invalid_prefix', 'invalid_separator']],
  ['AAA-12345', ['invalid_length', 'invalid_serial']],
  ['AAA--1234', ['invalid_length', 'invalid_separator']],
  ['AAA_1234', ['invalid_separator']],
  ['AAA-1234', []],
  ['aaa1234', ['uppercased', 'hyphen_added']],
  ['AAA-ABCD', ['invalid_serial']],
  ['AAA-\0' + '1234', ['invalid_length', 'invalid_serial']],
] as const)('isolates LLPIN fields in %s', (input, codes) => {
  const row = validateIdentifier(input)
  expect(row.kind).toBe('LLPIN')
  expect(row.issues.map(issue => issue.code)).toEqual(codes)
  expect(row.issues.map(issue => issue.severity)).toEqual(codes.map(code =>
    code.startsWith('invalid_') ? 'error' : 'info'))
  expect(row.outcome).toBe(codes.some(code => code.startsWith('invalid_')) ? 'invalid' : 'valid')
})

it.each(['2027-01-01', '123-45678901234567890', '123-4567', 'ABC-12345678901234567'])('avoids guessing %s', input => {
  expect(validateIdentifier(input)).toMatchObject({ kind: 'unknown', issues: [{ code: 'unsupported_identifier' }] })
})

it.each([
  [0, 'invalid_listing'], [1, 'invalid_industry'], [6, 'invalid_state'],
  [8, 'invalid_year'], [12, 'invalid_classification'], [20, 'invalid_registration'],
] as const)('counts emoji once at CIN offset %i', (offset, code) => {
  const cin = 'L17110MH1973PLC019786'
  const row = validateIdentifier(cin.slice(0, offset) + '😀' + cin.slice(offset + 1))
  expect(row.issues.map(issue => issue.code)).toEqual([code])
})

it('counts an appended emoji once', () => {
  expect(validateIdentifier('L17110MH1973PLC019786😀').issues[0]?.message).toContain('Found 22')
})
