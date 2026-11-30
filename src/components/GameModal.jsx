export default function GameModal({ status, solution, onClose, onRestart }) {
  const isHelp = status === 'HELP'
  const won = status === 'WON'

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        {isHelp ? (
          <>
            <h2 id="modal-title">How to play</h2>
            <p>Guess the hidden five-letter word in six tries.</p>
            <ul>
              <li>Green: correct letter in the correct place.</li>
              <li>Yellow: correct letter in the wrong place.</li>
              <li>Gray: letter is not in the word.</li>
            </ul>
            <p>Use your physical keyboard or the on-screen keys. Press Enter to submit and Backspace to delete.</p>
            <button className="primary-button" onClick={onClose}>Got it</button>
          </>
        ) : (
          <>
            <h2 id="modal-title">{won ? 'Excellent!' : 'Game over'}</h2>
            <p>{won ? 'You found the word!' : 'The correct word was:'}</p>
            <div className="solution">{solution}</div>
            <button className="primary-button" onClick={onRestart}>Play again</button>
          </>
        )}
      </section>
    </div>
  )
}
