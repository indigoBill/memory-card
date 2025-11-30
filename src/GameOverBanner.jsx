function GameOverBanner({display, outcome}) {
    if(display) {
        if(outcome){
            return (
                <div>AYY YOU WIN, TWINNNN!! KEEP IT UP FRIEND!!!</div>
            )
        }
        return (
            <div>YOU LOSE! BOOOO!!! TOMATO! TOMATO!!</div>
        )
    }else{
        return;
    }
}

export default GameOverBanner;