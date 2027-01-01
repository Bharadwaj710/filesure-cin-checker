import { useMemo, useRef, useState } from 'react'
import { ArrowRight, ClipboardList, FileScan, Info, LockKeyhole, RotateCcw, ShieldCheck } from 'lucide-react'
import { validateBatch } from './domain/batch'
import { checkBatch } from './checkBatch'
import { Results } from './Results'

const sample = [
  'L17110MH1973PLC019786',
  'U62013MH2023PTC411571',
  'AAA-1234',
  'U62013ZZ2023PTC411571',
  'AAA-12X4',
  'abc0007',
].join('\n')

const guide = [
  ['L', 'Listing'], ['17110', 'Industry'], ['MH', 'State'],
  ['1973', 'Year'], ['PLC', 'Company type'], ['019786', 'Registration'],
]

function FormatGuide() {
  return <aside className="panel guide" aria-labelledby="guide-title">
    <h2 id="guide-title"><Info /> Format guide</h2>
    <h3>CIN <span>21 characters</span></h3>
    <p>Corporate Identity Number for a company</p>
    <dl className="segments">
      {guide.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <h3>LLPIN <span>8 characters</span></h3>
    <p>Limited Liability Partnership Identification Number</p>
    <div className="llp-example"><code>AAA-1234</code> <span>3 letters, a hyphen and 4 digits</span></div>
    <p>LLPINs do not encode state or incorporation year.</p>
  </aside>
}

export default function App() {
  const [draft, setDraft] = useState('')
  const [batch, setBatch] = useState<ReturnType<typeof validateBatch> | null>(null)
  const [message, setMessage] = useState('')
  const [sampleLoaded, setSampleLoaded] = useState(false)
  const input = useRef<HTMLTextAreaElement>(null)
  const active = useRef<AbortController | null>(null)
  const [processed, setProcessed] = useState<number | null>(null)
  const count = useMemo(() => draft.split(/\r\n|\n|\r/).filter(line => line.trim()).length, [draft])

  function cancel() {
    active.current?.abort()
    active.current = null
    setProcessed(null)
    setMessage('Check cancelled. Your input is still available.')
  }

  function edit(value: string, isSample = false) {
    cancel()
    setDraft(value)
    setSampleLoaded(isSample)
    setBatch(null)
    setMessage('')
  }

  async function check() {
    if (active.current) return
    if (!count) {
      setMessage('Enter at least one CIN or LLPIN to check.')
      input.current?.focus()
      return
    }
    const run = new AbortController()
    active.current = run
    setBatch(null)
    setMessage('')
    setProcessed(0)
    try {
      const result = await checkBatch(draft, run.signal, setProcessed)
      if (active.current === run) setBatch(result)
    } catch {
      if (active.current !== run) return
      setBatch(null)
      setMessage('Unable to complete the check. Try again or split the list into smaller batches.')
    } finally {
      if (active.current === run) {
        active.current = null
        setProcessed(null)
      }
    }
  }

  return <>
    <header><div className="wrap header-inner">
      <div className="brand"><span><FileScan /></span>CIN Checker</div>
      <div className="privacy"><LockKeyhole /> <span>Processed locally</span></div>
    </div></header>
    <main className="wrap">
      <h1>Check CINs and LLPINs</h1>
      <p className="intro">Check identifier formats and see what each number encodes.</p>
      <div className="workspace">
        <form className="panel entry" onSubmit={event => { event.preventDefault(); check() }}>
          <div className="row">
            <label htmlFor="identifiers">Identifiers</label>
            <button type="button" className="link" onClick={() => { edit(sample, true); input.current?.focus() }}>
              <ClipboardList /> Load sample
            </button>
          </div>
          <p id="instructions">Paste one CIN or LLPIN per line.</p>
          <textarea id="identifiers" ref={input} value={draft} onChange={event => edit(event.target.value)}
            aria-describedby="instructions count" spellCheck={false} autoCapitalize="off" autoComplete="off"
            placeholder={'L17110MH1973PLC019786\nU62013MH2023PTC411571\nAAA-1234'} />
          <div className="row input-meta">
            <span id="count">{count.toLocaleString('en-IN')} {count === 1 ? 'identifier' : 'identifiers'}</span>
            {sampleLoaded && <span>Examples only, including synthetic entries</span>}
            {processed !== null && <span role="status">Checked {processed} of {count}</span>}
          </div>
          {message && <p role="alert">{message}</p>}
          <div className="actions">
            <button type="button" disabled={!draft} onClick={() => { edit(''); input.current?.focus() }}>
              <RotateCcw /> Clear
            </button>
            {processed === null
              ? <button className="primary" type="submit">Check identifiers <ArrowRight /></button>
              : <button className="primary" type="button" onClick={cancel}>Cancel check</button>}
          </div>
        </form>
        <FormatGuide />
        <div className="notice"><ShieldCheck /><p><strong>Format checks only.</strong> This tool does not verify MCA records, registration or current company status.</p></div>
        <div role="status" className="sr-only">{batch && `Checked ${batch.summary.total}. ${batch.summary.valid} valid format, ${batch.summary.needs_review} need review, ${batch.summary.invalid} invalid.`}</div>
        {batch && <Results batch={batch} />}
      </div>
    </main>
    <footer className="wrap">CIN Checker · Independent assessment submission</footer>
  </>
}
