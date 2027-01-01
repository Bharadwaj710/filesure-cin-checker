import { describe, expect, it, vi } from 'vitest'
import { validateIdentifier } from './validate'
import { normalize } from './input'

const check = (input: string) => validateIdentifier(input, { referenceYear: 2027 })
const cin = 'L17110MH1973PLC019786'

describe('CIN', () => {
  it('decodes all six fields without asserting registry existence', () => {
    expect(check(cin)).toMatchObject({
      outcome: 'valid', structurallyValid: true, kind: 'CIN', registryVerification: 'not_performed',
      metadata: {
        entity: 'company', listing: 'listed', industryCode: '17110',
        state: { code: 'MH', label: 'Maharashtra' }, incorporationYear: 1973,
        classification: { code: 'PLC', label: 'Indian non-government public limited company' },
        registrationNumber: '019786',
      },
    })
    expect(check('U17110MH1973PLC019786').metadata).toMatchObject({ listing: 'unlisted' })
  })

  it.each([
    ['PTC', 'Indian non-government private limited company'],
    ['OPC', 'One Person Company'],
    ['GOI', 'Union government company'],
    ['SGC', 'State government company'],
    ['NPL', 'Section 25 company'],
    ['FLC', 'Public limited foreign company incorporated in India'],
    ['FTC', 'Private limited foreign company incorporated in India'],
    ['GAP', 'Guarantee and association public company'],
    ['GAT', 'Guarantee and association private company'],
    ['ULL', 'Unlimited liability public company'],
    ['ULT', 'Unlimited liability private company'],
  ])('recognizes %s', (code, label) => {
    const result = check(`U17110MH1973${code}019786`)
    expect(result).toMatchObject({ outcome: 'valid', metadata: { classification: { code, label } } })
    expect(result.issues.map(issue => issue.code)).toEqual(code === 'NPL' ? ['historical_classification'] : [])
  })

  it.each([
    ['CT', 'Chhattisgarh'], ['UR', 'Uttarakhand'], ['TG', 'Telangana'], ['OR', 'Odisha'],
    ['PY', 'Puducherry'], ['LD', 'Lakshadweep'], ['DD', 'Daman and Diu'],
    ['DN', 'Dadra and Nagar Haveli'], ['JK', 'Jammu and Kashmir'],
  ])('recognizes state %s independently of incorporation year', (code, label) => {
    const result = check(`L17110${code}1973PLC019786`)
    expect(result).toMatchObject({ outcome: 'valid', metadata: { state: { code, label } } })
    expect(result.issues.map(issue => issue.code)).toEqual(['DD', 'DN', 'JK'].includes(code) ? ['historical_state'] : [])
  })

  it.each(['OD', 'ZZ', 'CG', 'UT', 'UK', 'TS', 'LA', 'LH', 'SK', 'DH', 'PN', 'TZ'])('leaves %s unresolved', code => {
    expect(check(`L17110${code}1973PLC019786`)).toMatchObject({
      outcome: 'needs_review', structurallyValid: true, metadata: { state: { code, label: null } },
      issues: [{ code: 'unknown_state', severity: 'warning', rawValue: code }],
    })
  })

  it('reports both unknown fields, retaining their codes', () => {
    expect(check('L17110MH1973XYZ019786')).toMatchObject({
      outcome: 'needs_review', metadata: { classification: { code: 'XYZ', label: null } },
    })
    expect(check('L17110ZZ1973XYZ019786').issues).toMatchObject([
      { code: 'unknown_state', rawValue: 'ZZ' }, { code: 'unknown_classification', rawValue: 'XYZ' },
    ])
  })

  it.each(['1800', '0001', '2027'])('accepts year %s', year => {
    expect(check(`L17110MH${year}PLC019786`).outcome).toBe('valid')
  })

  it.each([['0000', 'zero_year'], ['2028', 'future_year']])('rejects %s without a structural failure', (year, code) => {
    expect(check(`L17110ZZ${year}XYZ019786`)).toMatchObject({
      outcome: 'invalid', structurallyValid: true, metadata: null, issues: [{ code, severity: 'error' }],
    })
  })

  it('uses the India calendar at the year boundary', () => {
    vi.useFakeTimers()
    try {
      vi.setSystemTime(new Date('2026-12-31T18:30:00Z'))
      expect(validateIdentifier('L17110MH2027PLC019786').outcome).toBe('valid')
    } finally {
      vi.useRealTimers()
    }
  })

  it('preserves digit strings without allocation checks', () => {
    expect(check('L99999MH1973PLC000000').metadata).toMatchObject({ industryCode: '99999', registrationNumber: '000000' })
    expect(check('L00001MH1973PLC000001').metadata).toMatchObject({ industryCode: '00001', registrationNumber: '000001' })
  })

  it.each([
    ['L17110MH1973PLC01978', 'invalid_length'],
    ['17110MH1973PLC019786', 'invalid_length'],
    ['L17110MH1973PLC0197860', 'invalid_length'],
    ['X17110MH1973PLC019786', 'invalid_listing'],
    ['LA7110MH1973PLC019786', 'invalid_industry'],
    ['L171101H1973PLC019786', 'invalid_state'],
    ['L17110MHA973PLC019786', 'invalid_year'],
    ['L17110MH19731LC019786', 'invalid_classification'],
    ['L17110MH1973PLC01978A', 'invalid_registration'],
    ['L17110MH1973PLC01978６', 'invalid_registration'],
  ])('diagnoses %s', (input, code) => {
    const result = check(input)
    expect(result).toMatchObject({ kind: 'CIN', outcome: 'invalid', structurallyValid: false, metadata: null })
    expect(result.issues.map(issue => issue.code)).toEqual([code])
  })

  it('detects independent field errors without guessing shifted positions', () => {
    expect(check('L 7110M 1973PLC019786').issues.map(issue => issue.code)).toEqual([
      'internal_whitespace', 'invalid_industry', 'invalid_state',
    ])
    expect(check('L17110 MH1973PLC019786').issues.map(issue => issue.code)).toEqual([
      'internal_whitespace', 'invalid_length',
    ])
  })

  it('preserves original text and normalizes ASCII only', () => {
    const original = '\tl17110mh1973plc019786\t'
    expect(check(original)).toMatchObject({ original, normalized: cin, outcome: 'valid' })
    expect(normalize('ſßａ-１２３４').normalized).toBe('ſßａ-１２３４')
  })
})

describe('LLPIN and unsupported input', () => {
  it('returns unavailable metadata explicitly', () => {
    expect(check('AAA-1234')).toMatchObject({
      outcome: 'valid', kind: 'LLPIN', structurallyValid: true, registryVerification: 'not_performed',
      metadata: { entity: 'LLP', listing: 'not_applicable', classification: 'not_applicable', state: 'not_encoded', incorporationYear: 'not_encoded' },
    })
  })

  it('expands only compact ASCII LLPINs', () => {
    expect(check('aaa1234')).toMatchObject({
      normalized: 'AAA-1234', outcome: 'valid', issues: [{ code: 'uppercased' }, { code: 'hyphen_added', severity: 'info' }],
    })
    expect(check(' uaa0001 ').normalized).toBe('UAA-0001')
    expect(check('aaa-0000').normalized).toBe('AAA-0000')
  })

  it.each([
    ['AA-1234', 'invalid_prefix'], ['AAAA-1234', 'invalid_prefix'], ['AAA-123', 'invalid_serial'],
    ['AAA-12345', 'invalid_serial'], ['A1A-1234', 'invalid_prefix'], ['AAA-12O4', 'invalid_serial'],
    ['AAA–1234', 'invalid_separator'], ['AAA--1234', 'invalid_separator'], ['AAA 1234', 'internal_whitespace'],
    ['AAA-１２３４', 'invalid_serial'], ['AA-A1234', 'invalid_separator'], ['AAA/1234', 'invalid_separator'],
    ['AAA12345', 'invalid_separator'], ['AAA-12 34', 'internal_whitespace'], ['AAA-1234!', 'invalid_serial'],
  ])('rejects %s', (input, code) => {
    const result = check(input)
    expect(result).toMatchObject({ outcome: 'invalid', kind: 'LLPIN', metadata: null, structurallyValid: false })
    expect(result.issues.map(issue => issue.code)).toContain(code)
  })

  it.each(['FCRN', 'FLLPIN', 'FLLPIN-1234', 'F12345', 'ABCDEFGHIJKLMNOPQRSTU'])('does not infer a family for %s', input => {
    expect(check(input)).toMatchObject({ kind: 'unknown', outcome: 'invalid', issues: [{ code: 'unsupported_identifier' }] })
  })

  it.each(['bad', '<script>alert(1)</script>'])('prioritizes unsupported text over normalization notices for %s', input => {
    expect(check(input)).toMatchObject({
      original: input, kind: 'unknown', outcome: 'invalid',
      issues: [{ code: 'unsupported_identifier', severity: 'error' }, { code: 'uppercased', severity: 'info' }],
    })
  })
})
