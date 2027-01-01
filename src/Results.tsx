import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, CircleCheck, CircleX, Download, ListChecks, TriangleAlert } from 'lucide-react'
import { downloadCsv } from './csv'
import type { validateBatch } from './domain/batch'
import type { ValidationResult } from './domain/contracts'
import { displayFields, labels, paginate, type Filter } from './presentation'

const icons = { all: ListChecks, valid: CircleCheck, needs_review: TriangleAlert, invalid: CircleX }
const filters: Filter[] = ['all', 'valid', 'needs_review', 'invalid']
const fields = ['Entity', 'Listing', 'State', 'Year', 'Company type']

function ResultRow({ row }: { row: ValidationResult }) {
  const Icon = icons[row.outcome]
  const data = row.metadata
  return <tr>
    <td className="line" data-label="Line">{row.lineNumber}</td>
    <th scope="row">
      <code>{row.normalized}</code>
      {row.original !== row.normalized && <div className="original">Original <code>{row.original}</code></div>}
      {row.issues.map(issue => <p key={issue.code} className={issue.severity}>{issue.message}</p>)}
      {data?.entity === 'company' && <details>
        <summary>CIN breakdown</summary>
        <dl className="breakdown">
          {[
            ['Listing', row.normalized[0]], ['Industry', data.industryCode], ['State', data.state.code],
            ['Year', data.incorporationYear], ['Type', data.classification.code], ['Registration', data.registrationNumber],
          ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </details>}
    </th>
    <td data-label="Status"><span className={`badge ${row.outcome}`}><Icon />{labels[row.outcome]}</span></td>
    {displayFields(row).map((value, index) => <td key={fields[index]} data-label={fields[index]}>{value}</td>)}
  </tr>
}

export function Results({ batch }: { batch: ReturnType<typeof validateBatch> }) {
  const [filter, setFilter] = useState<Filter>('all')
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(25)
  const matching = useMemo(() => filter === 'all' ? batch.results :
    batch.results.filter(row => row.outcome === filter), [batch, filter])
  const { visible, first, last, current, pages } = paginate(matching, page, size)

  return <section aria-labelledby="results-title" className="results">
    <div className="row"><h2 id="results-title">Results</h2>
      <button onClick={() => downloadCsv(batch.results)}><Download /> Export all CSV</button>
    </div>
    <div className="metrics">
      {filters.map(key => {
        const Icon = icons[key]
        return <div key={key} className={`panel metric ${key}`}>
          <span><Icon />{key === 'all' ? 'Total checked' : labels[key]}</span>
          <strong>{(key === 'all' ? batch.summary.total : batch.summary[key]).toLocaleString('en-IN')}</strong>
        </div>
      })}
    </div>
    <div className="panel results-panel">
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter results">
          {filters.map(key => <button key={key} aria-pressed={key === filter}
            onClick={() => { setFilter(key); setPage(1) }}>{labels[key]}</button>)}
        </div>
        <label>Rows per page
          <select value={size} onChange={event => { setSize(Number(event.target.value)); setPage(1) }}>
            {[25, 50, 100].map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      {visible.length ? <table>
        <caption className="sr-only">Identifier format results. MCA verification not performed.</caption>
        <thead><tr>{['Line', 'Identifier', 'Status', ...fields].map(label =>
          <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{visible.map(row => <ResultRow key={row.lineNumber} row={row} />)}</tbody>
      </table> : <p className="empty">No matching results. Choose another filter.</p>}
      <div className="row pagination">
        <span aria-live="polite">{first}–{last} of {matching.length.toLocaleString('en-IN')} matching</span>
        <div className="pager">
          <button aria-label="Previous page" disabled={current === 1} onClick={() => setPage(current - 1)}><ChevronLeft /></button>
          <span>Page {current} of {pages}</span>
          <button aria-label="Next page" disabled={current === pages} onClick={() => setPage(current + 1)}><ChevronRight /></button>
        </div>
      </div>
    </div>
  </section>
}
