import { available, formatRwf, ledger } from './money'

/**
 * The illustrative To spend breakdown. It renders at its final figures; when
 * it scrolls into view, reveal.ts counts down from the recorded balances, a
 * part at a time. The rows are the accessible version of the figure.
 */
export default function ToSpendLedger() {
  return <figure className="bx-ledger" data-reveal data-ledger>
    <figcaption className="example-label">Illustrative example · Not a personal calculation</figcaption>
    <div className="bx-ledger-figure">
      <span className="bx-ledger-label" data-ledger-label>Estimated available to spend</span>
      <span className="bx-ledger-amount" aria-hidden="true"><small>RWF</small> <span data-ledger-amount>{available.toLocaleString('en-US')}</span></span>
    </div>
    <div className="bx-bar" aria-hidden="true">
      {ledger.parts.map(part => <i key={part.id} className={`seg seg-${part.id}`} data-ledger-part />)}
      <i className="seg seg-available" data-ledger-part />
    </div>
    <dl className="bx-rows">
      <div className="bx-row is-recorded"><dt>Recorded balances <span>Bank, MoMo and cash</span></dt><dd>{formatRwf(ledger.recorded)}</dd></div>
      {ledger.parts.map(part => <div key={part.id} className={`bx-row row-${part.id}`} data-ledger-row>
        <dt>{part.label} <span>{part.detail}</span></dt><dd><span aria-hidden="true">− </span><span className="sr-only">minus </span>{formatRwf(part.amount)}</dd>
      </div>)}
      <div className="bx-row is-total" data-ledger-row><dt>Estimated available to spend</dt><dd>{formatRwf(available)}</dd></div>
    </dl>
  </figure>
}
