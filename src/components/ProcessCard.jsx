import './ProcessCard.css'

/**
 * ProcessCard — a compact process step that widens symmetrically
 * (left and right) on hover to reveal its description.
 *
 * Only the compact face (number + title) is visible by default;
 * hovering expands the card sideways over its neighbours.
 *
 * @param {string} number      - Step number, e.g. "01"
 * @param {string} title       - Step title, e.g. "Discovery"
 * @param {string} description - Description revealed on hover
 */
export default function ProcessCard({ number, title, description }) {
  return (
    <div className="process-card-slot">
      <div className="process-card-expand" tabIndex={0}>
        <span className="process-card-accent-bar" aria-hidden="true" />
        <span className="process-card-plus" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </span>
        <div className="process-card-body">
          <span className="process-card-number" aria-hidden="true">{number}</span>
          <h3 className="process-card-title">{title}</h3>
          <span className="process-card-divider" aria-hidden="true" />
          <p className="process-card-desc">{description}</p>
        </div>
      </div>
    </div>
  )
}
