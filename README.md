# FileSure CIN and LLPIN Checker

Check Indian company and limited liability partnership identifiers in batches. Paste one per line or load the sample, then select **Check identifiers**.

**Live demo** · [https://filesure-cin-checker-phi.vercel.app/](https://filesure-cin-checker-phi.vercel.app/)

## What the checker reports

- **CIN** — Checks 21 characters and decodes listing, industry, state, incorporation year, company classification and registration number. Year zero and years beyond the current calendar year in India fail.
- **LLPIN** — Checks three ASCII letters, a hyphen and four digits. Compact input such as `aaa1234` becomes `AAA-1234` with notices. LLPINs encode neither state nor year. Listing and company classification are inapplicable.
- **Results** — Each nonblank line retains its original number and text. Repeats are flagged. Filter by verdict, page through results, expand CIN details or export the full batch as CSV. Import numeric codes as text to preserve leading zeros.

**Valid format** means the local checks passed. Unknown state or classification codes trigger **Needs review**. Malformed fields and implausible years trigger **Invalid** with reasons. The checker performs no MCA registry lookup. Encoded details cannot establish registration or current legal status.

## Processing and privacy

React and TypeScript handle the interface. Vite builds the static site, Tailwind CSS styles it, Lucide supplies icons and Vitest runs the tests.

[App](src/App.tsx) passes the draft to a [cancellable scheduler](src/checkBatch.ts). The shared [batch engine](src/domain/batch.ts) preserves order, tracks duplicates and counts verdicts. [Validation](src/domain/validate.ts) normalizes input, checks fields and consults local dictionaries. Completed results feed the paginated view and CSV export.

The app processes pasted identifiers in browser memory without sending them to a backend or saving them in app storage. Export creates a local file. Spreadsheet interpretation varies by application.

## Run locally

Use Node.js 24 with npm. Vite 8.4.6 requires Node ^20.19.0 or >=22.12.0.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For verification run:

```sh
npm test
npm run lint
npm run typecheck
npm run build
```

Release preparation on Windows with Node 24.12.0 passed all 126 tests across six files, lint, typecheck and production build.

## Deployment

For Vercel use the Vite preset, repository root (`.`), Node 24.x, `npm ci`, `npm run build` and output directory `dist`. No environment variables are required. Vite uses the default root base path `/`.

## Evidence and limitations

The [domain research](docs/DOMAIN_RESEARCH.md) documents the government ASI 2015–16 manual, MCA records and the 2009 LLP list. Some geographic labels are provisional or historical. Disputed aliases remain unresolved. See the [validation policy](docs/VALIDATION_POLICY.md) and [architecture](docs/ARCHITECTURE.md).

At 100,000 rows, input, progress, cancellation and CSV export can visibly pause. The [audit and performance measurements](docs/AUDIT_RESOLUTION.md) describe the browser tests and limitations. See also the local preview [desktop](docs/ui-1280.png) and [mobile](docs/ui-390.png) examples, and the verified [production desktop](docs/production-desktop.png), [production mobile empty](docs/production-mobile-empty.png) and [production mobile results](docs/production-mobile-results.png) captures from [the live site](https://filesure-cin-checker-phi.vercel.app/).
