import { useCallback, useEffect, useMemo, useState } from 'react'
import GameBoard from './components/GameBoard.jsx'
import Keyboard from './components/Keyboard.jsx'
import GameModal from './components/GameModal.jsx'
import './App.css'

const WORDS = ['REACT', 'PLANT', 'BRAIN', 'LIGHT', 'CRANE', 'STONE', 'MANGO', 'WORLD', 'CHAIR', 'GRAPE']

function chooseWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)]
}

// Evaluate duplicate letters correctly: exact matches are assigned first,
// then remaining letters are marked present only while the answer has a count left.
export function evaluateGuess(guess, answer) {
  const result = Array(5).fill('absent')
  const remaining = answer.split('')
  const letters = guess.split('')

  letters.forEach((letter, index) => {
    if (letter === answer[index]) {
      result[index] = 'correct'
      remaining[index] = null
      letters[index] = null
    }
  })

  letters.forEach((letter, index) => {
    if (letter === null) return
    const foundAt = remaining.indexOf(letter)
    if (foundAt !== -1) {
      result[index] = 'present'
      remaining[foundAt] = null
    }
  })

  return result
}

export default function App() {
  const [solutionWord, setSolutionWord] = useState(chooseWord)
  const [currentGuess, setCurrentGuess] = useState('')
  const [pastGuesses, setPastGuesses] = useState([])
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS')
  const [message, setMessage] = useState('')
  const [showHelp, setShowHelp] = useState(false)

  const evaluations = useMemo(
    () => pastGuesses.map((guess) => evaluateGuess(guess, solutionWord)),
    [pastGuesses, solutionWord],
  )

  const keyStatuses = useMemo(() => {
    const priority = { absent: 1, present: 2, correct: 3 }
    const statuses = {}
    pastGuesses.forEach((guess, rowIndex) => {
      guess.split('').forEach((letter, colIndex) => {
        const next = evaluations[rowIndex][colIndex]
        if (!statuses[letter] || priority[next] > priority[statuses[letter]]) {
          statuses[letter] = next
        }
      })
    })
    return statuses
  }, [pastGuesses, evaluations])

  const showMessage = useCallback((text) => {
    setMessage(text)
    window.setTimeout(() => setMessage(''), 1800)
  }, [])

  const submitGuess = useCallback(() => {
    if (gameStatus !== 'IN_PROGRESS') return
    if (currentGuess.length !== 5) {
      showMessage('Not enough letters')
      return
    }

    const nextGuesses = [...pastGuesses, currentGuess]
    setPastGuesses(nextGuesses)
    setCurrentGuess('')

    if (currentGuess === solutionWord) {
      setGameStatus('WON')
    } else if (nextGuesses.length === 6) {
      setGameStatus('LOST')
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord, showMessage])

  const handleInput = useCallback((key) => {
    if (gameStatus !== 'IN_PROGRESS') return

    if (key === 'ENTER') {
      submitGuess()
    } else if (key === 'BACKSPACE') {
      setCurrentGuess((guess) => guess.slice(0, -1))
    } else if (/^[A-Z]$/.test(key)) {
      setCurrentGuess((guess) => (guess.length < 5 ? guess + key : guess))
    }
  }, [gameStatus, submitGuess])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (event.key === 'Enter') handleInput('ENTER')
      else if (event.key === 'Backspace') handleInput('BACKSPACE')
      else if (/^[a-zA-Z]$/.test(event.key)) handleInput(event.key.toUpperCase())
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleInput])

  const restartGame = () => {
    setSolutionWord(chooseWord())
    setCurrentGuess('')
    setPastGuesses([])
    setGameStatus('IN_PROGRESS')
    setMessage('')
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="icon-button" aria-label="How to play" onClick={() => setShowHelp(true)}>?</button>
        <h1>WORDLE</h1>
        <button className="new-game-button" onClick={restartGame}>New game</button>
      </header>

      <section className="game-area" aria-label="Wordle game">
        <div className="message-slot" aria-live="polite">{message}</div>
        <GameBoard
          pastGuesses={pastGuesses}
          evaluations={evaluations}
          currentGuess={currentGuess}
        />
        <Keyboard onKey={handleInput} keyStatuses={keyStatuses} />
      </section>

      {(gameStatus !== 'IN_PROGRESS' || showHelp) && (
        <GameModal
          status={showHelp ? 'HELP' : gameStatus}
          solution={solutionWord}
          onClose={() => setShowHelp(false)}
          onRestart={restartGame}
        />
      )}
      <footer>Built with React · A Wordle-inspired project</footer>
    </main>
  )
}
