function Scoreboard ({score, bestScore}) {
    // const [score, setScore] = useState(0);
    // const [bestScore, setBestScore] = useState(0);

    return (
        <div className="scoreboard">
            <div>{score}</div>
            <div>{bestScore}</div>

        </div>
    )
}

export default Scoreboard;