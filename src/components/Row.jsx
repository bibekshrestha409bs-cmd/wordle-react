import Tile from './Tile.jsx'

export default function Row({ letters, statuses, isCurrent }) {
  return (
    <div className={`board-row${isCurrent && letters.length ? ' current-row' : ''}`} role="row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={letters[index] || ''}
          status={statuses[index] || ''}
          filled={Boolean(letters[index])}
        />
      ))}
    </div>
  )
}
