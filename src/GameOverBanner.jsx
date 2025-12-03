function GameOverBanner({display, outcome}) {
    let outcomeText;

    if(outcome) {
        outcomeText = 'AYY YOU WIN, TWINNNN!! KEEP IT UP FRIEND!!!';
    }else {
        outcomeText = 'YOU LOSE! BOOOO!!! TOMATO! TOMATO!!';
    }

    if(display) {
        return (
            <>
                <div>{outcomeText}</div>
            </>
        )
    }else{
        return;
    }
}

export default GameOverBanner;