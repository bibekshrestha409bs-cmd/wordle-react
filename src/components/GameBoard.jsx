import Row from './Row.jsx'

export default function GameBoard({ pastGuesses, evaluations, currentGuess }) {
  return (
    <div className="board" role="grid" aria-label="Six rows of five letter tiles">
      {Array.from({ length: 6 }, (_, rowIndex) => {
        const submitted = pastGuesses[rowIndex]
        const isCurrent = rowIndex === pastGuesses.length
        const letters = submitted ? submitted.split('') : isCurrent ? currentGuess.split('') : []
        return (
          <Row
            key={rowIndex}
            letters={letters}
            statuses={submitted ? evaluations[rowIndex] : []}
            isCurrent={isCurrent}
          />
        )
      })}
    </div>
  )
}
