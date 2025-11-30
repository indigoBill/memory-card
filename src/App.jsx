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

  function updateBothScores() {
    if(bestScore < score) {
      setBestScore(score);
    }
    
    setScore(0);
  }

  function gameOver(wonGame) {
    updateBothScores();

    setGameOutcome(wonGame);
    setGameOverBannerState(true);
  }

  function updateScore() {
    let newScore = score;

    newScore++;
    setScore(newScore);
  }

  return (
    <>
      <Scoreboard score={score} bestScore={bestScore} />
      <CardDisplay gameOver={(wonGame) => gameOver(wonGame)} changeScore={() => updateScore()} />
      <GameOverBanner display={gameOverBannerState} outcome={gameOutcome}/>
    </>
  )
}

export default App
