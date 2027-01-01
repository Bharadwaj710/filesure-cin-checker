export interface ValidationOptions {
  referenceYear?: number
}

export type IssueCode =
  | 'unsupported_identifier' | 'invalid_length' | 'internal_whitespace'
  | 'invalid_listing' | 'invalid_industry' | 'invalid_state'
  | 'invalid_year' | 'zero_year' | 'future_year' | 'invalid_classification'
  | 'invalid_registration' | 'invalid_prefix' | 'invalid_separator' | 'invalid_serial'
  | 'unknown_state' | 'unknown_classification' | 'historical_state' | 'historical_classification'
  | 'trimmed' | 'uppercased' | 'hyphen_added' | 'duplicate'

export interface ValidationIssue {
  code: IssueCode
  severity: 'error' | 'warning' | 'info'
  message: string
  rawValue?: string
}

interface CompanyMetadata {
  entity: 'company'
  listing: 'listed' | 'unlisted'
  industryCode: string
  state: { code: string; label: string | null }
  incorporationYear: number
  classification: { code: string; label: string | null }
  registrationNumber: string
}

interface LLPMetadata {
  entity: 'LLP'
  listing: 'not_applicable'
  classification: 'not_applicable'
  state: 'not_encoded'
  incorporationYear: 'not_encoded'
}

interface ResultBase {
  original: string
  normalized: string
  lineNumber: number
  registryVerification: 'not_performed'
  issues: ValidationIssue[]
}

export type ValidationResult = ResultBase & (
  | {
      outcome: 'invalid'
      structurallyValid: boolean
      kind: 'CIN' | 'LLPIN' | 'unknown'
      metadata: null
    }
  | {
      outcome: 'valid' | 'needs_review'
      structurallyValid: true
      kind: 'CIN'
      metadata: CompanyMetadata
    }
  | {
      outcome: 'valid'
      structurallyValid: true
      kind: 'LLPIN'
      metadata: LLPMetadata
    }
)
