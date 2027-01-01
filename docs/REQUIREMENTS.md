# FileSure CIN Checker

Source — FileSure CIN checker assessment PDF, pp. 1–3. The project owner sets engineering constraints and approves each phase.

## Mandatory behavior

- Accept pasted CINs and LLPINs together, one per line. Show a validity verdict and specific reasons for each invalid entry.
- Report company or LLP, listing status, state, incorporation year and company type where determinable. Explain unavailable fields. Use the PDF examples `L17110MH1973PLC019786` and `AAA-1234` as research fixtures.
- Make the page clear on first use without instructions for CAs, lawyers and business owners. Support phones and laptops, empty input, malformed entries and long lists.

## Engineering constraints

Proposed stack is React, Vite, TypeScript, Tailwind CSS and Vitest. Keep deterministic client-side domain logic independent of UI. Require evidence and approval before adding a backend, database or authentication. Label structural checks explicitly. Never infer MCA record existence or current status from syntax alone.

## Proposed acceptance checks

- Compare both examples and historical fixtures with sourced expectations. Test each supported rule with a failing case and verify the error identifies the offending component.
- Paste mixed valid and malformed entries with duplicates and CRLF line endings. Verify one result per entry in order, preserving duplicates. Test blank lines against the approved policy.
- Clear the input and check for a helpful empty state without stale results. Repeat identical input and compare outputs.
- Exercise 1,000 entries as a provisional stress case. Check counts, order, responsiveness and absence of crashes. Record device and elapsed time.
- Check 360 px and 1280 px widths for readable results, keyboard access, clear contrast and no page-wide horizontal overflow. Verify anonymous access to the deployed page.

## Open research questions

- Which official sources establish CIN and LLPIN formats, segment meanings and effective dates? Which historical state, industry and company codes remain valid? How should unknown codes affect verdicts?
- What metadata does an LLPIN encode? Which fields are unavailable or inapplicable? Can CIN fields establish present listing status or state after changes?
- Does FileSure expect record existence checks? How should structural validity, unknown codes and unverified records be distinguished?
- Which normalization is permitted for whitespace, case, separators, Unicode lookalikes and blank lines? How should ambiguous identifiers and partially decodable failures appear?

## Optional after mandatory checks

Copy results, download CSV or filter errors with separate approval.

## Submission

Deadline shown in PDF is Friday 1 January at 11:59 pm India time. Budget about three hours. Scoring weights are AI steering 35, architecture 20, functionality 20, presentation 15 and design 10.

1. Public live URL on a free host, accessible without login.
2. Public GitHub repository with all code pushed.
3. Every full, unedited AI conversation exported as Markdown in `ai-chats/`. Use native editor exports or a browser export extension for ChatGPT or Claude.ai and include share links for those web chats. Open each export and verify complete user messages. Preserve original history.
4. Screen and camera video, about five minutes and at most ten. Demonstrate use, trace one input through the system, explain failure checks and trade-offs, and show genuine AI steering, an error and its correction. Speak naturally without a script.

Missing chats or video prevent review. Verify access to all four items before submission.
