# Architecture

FS-08B update. React now renders the checker. The synchronous batch API and asynchronous UI consume the same line generator. Browser scheduling and cancellation live outside the domain. CSV export consumes completed results. Earlier scaffold notes below describe the initial design.

React presents input, progress, results and accessible feedback. Vite builds the static client. Tailwind uses its Vite plugin and CSS import. The current entry point renders a placeholder.

Future dependency direction is React → batch service → pure TypeScript validators → reference data and shared contracts. Keep browser APIs, rendering and clocks outside field checks. Pass a reference year into the domain. Store state and ownership labels with evidence and historical flags in small typed tables. Preserve ambiguous tokens for review.

The batch service will split lines, normalize, track duplicates and aggregate ordered results. The UI can schedule chunks and cancel stale work. Optional CSV export requires separate approval. It would consume results directly, quote fields, preserve leading zeros and protect spreadsheet users from formula injection. Browser download belongs in presentation.

Vitest covers pure domain rules and batch behavior independently of React. Check layout, keyboard interaction and long lists in a browser. The current smoke test checks only the runner.

Deploy the Vite dist directory to a public static host after approval. Configure the base path for the selected host. Local deterministic checks require no server, database, authentication or runtime registry requests. Pasted data stays in the browser.
