import { useState, useEffect } from 'react'
import './CardDisplay.css'

function CardDisplay({gameOver, changeScore}) {
    const [dragonBallCharacters, setDragonBallCharacters] = useState([]);
    const [clickedCards, setClickedCards] = useState([]);
    const copyOfClickedCards = [...clickedCards];

    useEffect(() => {
        fetch('https://digi-api.com/api/v1/digimon?pageSize=12', {
            mode : 'cors',
            method : 'GET',
            headers: {'Content-Type':'application/json'}
        })
        .then(response => response.json())
        .then(json => {      
            const selectCharacterInfo = [];
            let index = 0;

            while(index <= 11){
                selectCharacterInfo.push(json.content[index]);
                index++;
            }
            setDragonBallCharacters(selectCharacterInfo);
        })
        .catch(error => console.error(error));
    },[]);

    function storeClickedCard(cardId) {
        copyOfClickedCards.push(cardId);
        setClickedCards(copyOfClickedCards);
    }

    function shuffleCards() {
        const copyOfDragonBallCharacters = [...dragonBallCharacters];
        let index = copyOfDragonBallCharacters.length;
        let randNum;
        let tempValue;

        while(--index > 0) {
            randNum = Math.floor(Math.random() * (index + 1));
            tempValue = copyOfDragonBallCharacters[randNum];
            copyOfDragonBallCharacters[randNum] = copyOfDragonBallCharacters[index];
            copyOfDragonBallCharacters[index] = tempValue;
        }

        setDragonBallCharacters(copyOfDragonBallCharacters);
    }

    function checkClickedCards(cardId) {
        if(copyOfClickedCards.indexOf(cardId) != copyOfClickedCards.lastIndexOf(cardId)) {
            console.log('YOU LOSE! BOOOO!!! TOMATO! TOMATO!!');
            setClickedCards([]);
            gameOver(false);

        }else{
            changeScore();

            if(copyOfClickedCards.length == dragonBallCharacters.length) {
                console.log('AYY YOU WIN, TWINNNN!! KEEP IT UP FRIEND!!!');
                setClickedCards([]);
                gameOver(true);
            }

        }
    }

    return (

        <div className='card-display'>
            {dragonBallCharacters.map((character) => (
                <div className='card' key={character.id} onClick={() => {
                    shuffleCards();
                    storeClickedCard(character.id);
                    checkClickedCards(character.id);
                }}>                    
                    <img src={character.image} alt={`Image of ${character.name}`} />
                    <p>{character.name}</p>
                </div>
            ))}
        </div>
        
        
    )
}
export default CardDisplay;

