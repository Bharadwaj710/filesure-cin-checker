# Approved validation policy

Use the [evidence tables](DOMAIN_RESEARCH.md). Display “MCA registry verification not performed” throughout. Apply [the specification](SPECIFICATION.md) to all 46 examples below.

1. Split CRLF, LF or CR. Keep exact line text, physical line number and order. Trim outer Unicode whitespace and skip blank lines. Show an empty state for zero entries. Uppercase ASCII letters only. Preserve internal spaces and reject them. Avoid Unicode compatibility folding.
2. Match the entire normalized value. CIN uses `[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}`. LLPIN uses `[A-Z]{3}-[0-9]{4}`. Accept the exact compact equivalent with an explicit “Hyphen added” notice. Never repair other separators. Show normalized text alongside original when changed.
3. Diagnose clear candidates by length first, then report every malformed field by name and position. For ambiguous input give both expected formats. Treat known foreign identifiers as unsupported when independently identified. Avoid guessing from prefixes. A matching shape indicates a candidate family only.
4. Separate structure, plausibility and recognition. Reject year 0000 or later than the current India calendar year using an injectable clock. Use no historical minimum. Keep industry and registration as strings. Check digit counts only. Avoid incomplete NIC lists and speculative cross-field exclusions.
5. Return invalid for structural or year errors, needs_review for unresolved state or classification, and valid otherwise. Show each unresolved field and raw code. Historical labels carry warnings. Present listing and geography as encoded. Withhold metadata on invalid rows. For LLPIN, listing and company classification are not applicable. State and year are not encoded.
6. Retain every duplicate and flag repeats after normalization, including compact LLPIN expansion. Render as plain text. Process large batches in chunks and limit mounted rows. Never silently truncate.

## Acceptance examples

FS-08B clarification. Count Unicode code points for positions and lengths. Preserve ASCII acceptance. Use a recognizable hyphen to isolate malformed LLPIN fields. A short numeric date alone carries insufficient family evidence.

Implementation clarification. After normalization, explicit foreign labels take precedence, followed by canonical LLPINs, CIN candidates, malformed LLPIN candidates and unknown text. A 21-character line needs a numeric industry pattern or recognizable year/type/registration tail to qualify as a CIN candidate. This prevents arbitrary text from receiving company field errors. A missing listing character with all remaining segments intact also qualifies. For LLPINs, a short alphanumeric prefix and separator with numeric evidence can retain the family hint even when the serial has extra punctuation. Hints never confer validity.

Expected outcomes only. A and B are FileSure examples. Mutations are illustrative, without registry claims. Freeze the India year at 2027. Each replacement changes only the indicated field.

| Input | Expected |
|---|---|
| A = L17110MH1973PLC019786 | Valid, listed company, Maharashtra, 1973, public limited, 019786 |
| B = AAA-1234 | Valid LLP, listing and classification not applicable, state and year not encoded |
| A with U | Unlisted |
| A with OPC | One Person Company |
| A with FLC | Public limited foreign company incorporated in India |
| A with NPL | Historical classification notice |
| A with CT | Chhattisgarh |
| A with UR | Uttarakhand |
| A with TG | Telangana despite 1973 |
| A with OR | Odisha |
| A with OD | needs_review, unknown_state OD |
| A with ZZ | needs_review, unknown_state ZZ |
| A with XYZ type | needs_review, unknown_classification XYZ |
| A with DD | Historical territory warning |
| A with 0000 | invalid, structurally valid, zero_year |
| A with 2028 | invalid, structurally valid, future_year |
| A with 2027 | Valid at the reference year |
| A with 1800 | Valid under the policy without a historical minimum |
| A with industry 99999 | Pass digit check, allocation unknown |
| A with serial 000000 | Preserve all zeros |
| A minus last digit | CIN length 20 instead of 21 |
| A plus digit | CIN length 22 |
| A with X at 1 | Listing error |
| A with letter at 2 | Industry error |
| A with digit at 7 | State error |
| A with letter at 9 | Year error |
| A with digit at 13 | Type error |
| A with letter at 21 | Registration error |
| A with spaces at 2 and 8 | Both field errors |
| A with inserted space | Length and internal whitespace |
| lowercase A with outer tabs | Valid, original preserved |
| aaa1234 | Valid after uppercase and hyphen notice |
| AA-1234 | LLPIN prefix length error |
| AAA-123 | LLPIN suffix length error |
| A1A-1234 | Prefix error |
| AAA-12O4 | Numeric suffix error |
| AAA–1234 | Separator error |
| AAA--1234 | Extra separator |
| AAA 1234 | Separator error |
| AAA-１２３４ | Reject non-ASCII digits |
| Empty or whitespace only | Empty state |
| B, blank, aaa1234 on separate lines | Lines 1 and 3, duplicate on 3 |
| A CRLF B CR bad LF A | Four ordered results, unsupported third, duplicate fourth |
| FCRN or FLLPIN label alone | Unsupported |
| HTML script text | Unsupported, inert display |
| 100,000 repeated B lines | 100,000 results, 99,999 repeats, responsive scrolling |

No local check establishes registration, current status, valid code combinations or historical allocation.
