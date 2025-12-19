function GameOverBanner({display, outcome}) {
    let outcomeText;

    if(outcome) {
        outcomeText = 'YOU WIN!';
    }else {
        outcomeText = 'YOU LOSE!';
    }

    if(display) {
        return (
            <div className="gameOver-banner">{outcomeText}</div>
        )
    }else{
        return (
            <div className="gameOver-banner"></div>
        )
    }
}

export default GameOverBanner;