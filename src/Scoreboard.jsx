import { useState } from 'react'

function Scoreboard ({score, bestScore}) {
    // const [score, setScore] = useState(0);
    // const [bestScore, setBestScore] = useState(0);

    return (
        <>
            <div>{score}</div>
            <div>{bestScore}</div>

        </>
    )
}

export default Scoreboard;