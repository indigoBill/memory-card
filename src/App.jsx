import { useState } from 'react'
import CardDisplay from './CardDisplay.jsx'
import Scoreboard from './Scoreboard.jsx'
import './App.css'

function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  return (
    <>
      <Scoreboard score={score} bestScore={bestScore} />
      <CardDisplay gameOver={() => {
        if(bestScore < score) {setBestScore(score);}
        setScore(0);

      }} 
      changeScore={() => {
        let newScore = score;
        newScore++;
        setScore(newScore);
      }}
      />
    </>
  )
}

export default App
