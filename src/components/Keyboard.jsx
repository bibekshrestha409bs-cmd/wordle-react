const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']

export default function Keyboard({ onKey, keyStatuses }) {
  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEY_ROWS.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {rowIndex === 2 && (
            <button className="key wide" onClick={() => onKey('ENTER')}>Enter</button>
          )}
          {row.split('').map((letter) => (
            <button
              key={letter}
              className={`key ${keyStatuses[letter] || ''}`}
              onClick={() => onKey(letter)}
              aria-label={letter}
            >
              {letter}
            </button>
          ))}
          {rowIndex === 2 && (
            <button className="key wide backspace" onClick={() => onKey('BACKSPACE')} aria-label="Backspace">
              ⌫
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
