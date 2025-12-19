import { useState } from 'react'
import CardDisplay from './CardDisplay.jsx'
import Scoreboard from './Scoreboard.jsx'
import GameOverBanner from './GameOverBanner.jsx'
import './App.css'

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameOverBannerState, setGameOverBannerState] = useState(false);
  const [gameOutcome, setGameOutcome] = useState(false);

  function gameOver(wonGame) {
    setScore(0);

    setGameOutcome(wonGame);
    setGameOverBannerState(true);
  }

  function updateScore() {
    let newScore = score;

    if(score == 0) setGameOverBannerState(false);

    newScore++;
    setScore(newScore);

    if(bestScore > score) return;

    setBestScore(newScore);
  }

  return (
    <>
      <div className='game-header'>MEMORY CARD</div>
      <Scoreboard score={score} bestScore={bestScore} />
      <GameOverBanner display={gameOverBannerState} outcome={gameOutcome}/>
      <CardDisplay gameOver={(wonGame) => gameOver(wonGame)} changeScore={() => updateScore()} />
    </>
  )
}

export default App
