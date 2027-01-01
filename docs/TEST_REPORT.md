# FS-05 and FS-06 verification

FS-08B supersedes these historical counts. See [resolution](AUDIT_RESOLUTION.md) for 126 passing tests, browser evidence and remaining limitations.

Windows, Node 24.12.0, Vitest 4.1.12. No dependency changes.

| Command | Result |
|---|---|
| npm.cmd run typecheck | Passed |
| npm.cmd run lint | Passed |
| npm.cmd test | 86 passed across three files |
| npm.cmd run build | Passed, including TypeScript |

The suite covers all 46 acceptance rows, with related cases grouped. It includes 77 identifier tests, eight batch tests and one scaffold smoke test. Coverage includes field errors, reference labels, unresolved aliases, normalization, year boundaries, issue precedence, unsupported input, duplicate handling and deterministic counts. The 1,000 and 100,000 row cases check retention and repeat counts. A 250,000-character malformed line leaves the next entry intact. Final Vitest duration was 2.76 seconds including startup.

## Failures and fixes

The first run passed 81 of 85 tests. The LLPIN classifier lost the family hint for AAA-12 34 and AAA-1234! because it required an entirely alphanumeric suffix. It now preserves the candidate hint and reports the malformed serial or whitespace. Both failing examples remain regression tests.

Two unsupported-text assertions omitted the uppercase notice. The corrected tests require both the unsupported error and the subsequent informational notice. Added a separate regression case for a CIN missing its listing character.

## Limits

No coverage provider was installed. No coverage percentage is claimed. The build compiles the placeholder entry point and typechecks the domain. Browser rendering, responsiveness, deployment and registry existence remain unverified. The batch service is synchronous. UI scheduling for large inputs requires separate work. Family hints can misclassify ambiguous malformed text. Geographic recognition is bounded by documented evidence. No NIC allocation or foreign identifier registry checks are performed.
