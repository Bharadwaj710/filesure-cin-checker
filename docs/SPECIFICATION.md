# FileSure CIN Checker

The [assignment requirements](REQUIREMENTS.md), [evidence](DOMAIN_RESEARCH.md) and [acceptance matrix](VALIDATION_POLICY.md) govern implementation. Check pasted identifiers locally and return one result per nonblank line. Every view must distinguish format checks from MCA verification.

## Input and classification

Split CRLF as one break and also accept LF and CR. Preserve original line text and one-based physical line numbers. Trim outer whitespace, skip empty lines and uppercase ASCII lowercase letters only. Preserve punctuation, internal spaces and Unicode lookalikes for diagnosis. Show normalized text when changed.

| Family | Canonical full string | Positions |
|---|---|---|
| CIN | `[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}` | Listing 1, industry 2–6, state 7–8, year 9–12, classification 13–15, ROC registration 16–21 |
| LLPIN | `[A-Z]{3}-[0-9]{4}` | Prefix 1–3, ASCII hyphen 4, serial 5–8 |

Expand exactly three ASCII letters followed by four digits to canonical LLPIN with hyphen_added. A malformed candidate can have a family hint without a successful verdict. Prefer canonical matches, then CIN-length candidates or L/U followed by a numeric industry segment. Diagnose short LLP-like entries with a leading letter group and trailing digits, including malformed separators. Use unknown for ambiguous text and unsupported identifiers. Explicit foreign labels receive unsupported_identifier. Avoid inferring foreign status from a prefix.

## Result and precedence

Use [shared contracts](../src/domain/contracts.ts). Each result includes original, normalized, lineNumber, kind, outcome, structurallyValid, metadata, issues and registryVerification set to not_performed. Each issue carries a stable code, severity and readable message. Include rawValue for unknown codes.

1. Errors take precedence. Report invalid_length with actual and expected lengths, internal_whitespace where present and field-specific invalid_* issues for reliable positions. For LLPIN report prefix, separator and serial defects independently where identifiable. Never shift fields to guess missing characters. Structural failure means invalid and structurallyValid false.
2. A canonical CIN with zero_year or future_year is invalid and structurallyValid true. Use an injected referenceYear or the current India calendar year captured once per batch. No historical floor. Invalid rows carry null metadata.
3. With passing structure and year, unknown_state or unknown_classification warnings yield needs_review. Keep the raw token and null label. Show both warnings if needed. Historical warnings on recognized labels retain valid. All other passing entries are valid. Preserve industry and registration strings without allocation checks.
4. Informational trimmed, uppercased, hyphen_added and duplicate notices never change outcomes. Order issues by error, warning, info and then field position within severity. Keep all applicable notices.

LLPIN metadata identifies an LLP. Listing and classification are not_applicable. State and incorporation year are not_encoded.

## Batch and presentation

Keep order and duplicates, marking repeats by normalized value. Count all rows separately by outcome. Empty or cleared input shows guidance and removes stale results. Show processing progress for long batches and prevent older work from replacing newer results. Chunk work and bound rendered rows without dropping entries.

Use readable text labels alongside color, keyboard-accessible controls and safe plain-text rendering. Check 360 px and 1280 px layouts for overflow, readable errors and access to every result. Show original, normalized value, line number, verdict, issues and available metadata.

## Verification

Retain every prior matrix row. Field errors and unsupported inputs mean invalid. Passing examples mean valid unless a mapping remains unresolved. The 2027 fixture is an injected test value only. Test simultaneous unknown codes, invalid-year precedence, physical line numbers, normalized duplicates and all disputed aliases. Check 1,000 and 100,000 rows for counts, responsiveness and ordering. Record device and timings. Verify anonymous deployment separately. No local check establishes existence, current status or valid historical combinations.
