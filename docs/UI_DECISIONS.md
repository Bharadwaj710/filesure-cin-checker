# FS-07 interface decisions

FS-08B supersedes the synchronous checking description below. Checks now yield between slices and display actual counts. Cancel preserves the draft. Editing, clearing and loading a sample invalidate pending work. Export remains synchronous and is available only after completion. See [measurements](AUDIT_RESOLUTION.md).

The [FileSure compliance tool](https://www.filesure.in/tools/compliance-check) and [company profile](https://www.filesure.in/company/filesure-india-private-limited/U62013MH2023PTC411571) informed the focus on identifier entry and company fields. The independent checker uses its own identity, navy headings, teal actions, restrained borders and monospaced identifiers. The header and notice explain local processing and the limits of format checks.

## Interaction and layout

App holds the editable draft separately from the checked batch. Counting nonblank lines is the only per-edit processing. Editing, clearing or loading examples removes old results. Submit calls the existing synchronous service once. Empty submissions focus the input. Unexpected failures retain the draft and show a retry message. Sample data includes synthetic examples.

The format guide sits beside the form on larger screens and follows results on narrow screens. Results uses a semantic table, stacked rows below 1021 px and native disclosure controls for CIN details. Labels, icons and text distinguish outcomes. Focus outlines, native controls, a completion announcement and a live range support keyboard and assistive technology users.

Summary counts come from the full batch. Filters select existing results and pagination mounts 25, 50 or 100 rows. Changes reset the page. The service and export remain synchronous. Large lists can pause the main thread. The interface warns at 10,000 lines. No artificial progress or worker is used.

## Export

Export all CSV serializes the full batch in original order regardless of filter or page. It includes original and normalized values, outcome, structural validity, metadata, issue messages by severity and registry verification. Fields are quoted with doubled internal quotes and CRLF separators. Formula-like text and leading tab or newline characters receive an apostrophe prefix for spreadsheet safety. The browser download uses a UTF-8 BOM and revokes its temporary URL. Registration strings retain zeros in the file. Import numeric-looking columns as text to prevent spreadsheet conversion.

## Verification

Windows headless Chrome with isolated Playwright Core and the local Vite server. [Desktop 1280 px](ui-1280.png) and [mobile 390 px](ui-390.png) show the sample. Measured document width equaled viewport width at 320, 360, 390, 768, 1280 and 1440 px. A 5,000-character malformed entry also fit at 320 px.

Checked empty and whitespace submissions, sample counts, filters, all-invalid and no-match states, disclosure, editing, clearing, keyboard focus, page navigation and size resets. Downloaded all six sample entries with only one matching the filter and all 27 entries from page two. Verified retained registration zeros.

Single-run timings for repeated LLPINs include browser overhead. Clipboard paste took 37 ms for 1,000 rows and 306 ms for 10,000 rows. From check click to the second animation frame took about 37 and 84 ms respectively. Both rendered 25 rows initially and reconciled counts. An earlier automated fill timed out and simulated keyboard insertion stalled at 10,000 rows. The clipboard workflow passed. These measurements do not establish performance on slower devices or at 100,000 rows.

Typecheck and build initially failed on possibly undefined CSV fields. A five-string tuple fixed the issue. Final npm.cmd typecheck, lint, test and build passed with 98 tests. No screen-reader session, physical phone test or forced processing failure was performed.

## Scope

No registry access, authentication, persistence, backend, advertising or deployment. The checker cannot establish current legal status. Unknown mappings require review. Domain rules and application dependencies remain unchanged.
