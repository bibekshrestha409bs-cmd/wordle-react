export default function Tile({ letter, status, filled }) {
  return (
    <div
      className={`tile ${status} ${filled ? 'filled' : ''}`}
      role="gridcell"
      aria-label={letter ? `${letter} ${status || 'entered'}` : 'Empty'}
    >
      {letter}
    </div>
  )
}
