import { useState, useEffect } from 'react'
import './CardDisplay.css'

function CardDisplay() {
    const [dragonBallCharacters, setDragonBallCharacters] = useState([]);
    const [clickedCards, setClickedCards] = useState([]);

    //CALL EXTERNAL API
    useEffect(() => {
        fetch('https://dragonball-api.com/api/characters?limit=12', {
            mode : 'cors',
            method : 'GET',
            headers: {'Content-Type':'application/json'}
        })
        .then(response => response.json())
        .then(json => {      
            const selectCharacterInfo = [];
            let index = 0;

            while(index <= 11){
                selectCharacterInfo.push(json.items[index]);
                index++;
            }
            
            setDragonBallCharacters(selectCharacterInfo);
        })
        .catch(error => console.error(error));
    },[]);

    function storeClickedCard(cardId) {
        const copyOfClickedCards = [...clickedCards];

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

    //REACT TO USER INTERACTION
    return (
        <div className='card-display'>
            {dragonBallCharacters.map((character) => (
                <div className='card' key={character.id} onClick={() => {
                    storeClickedCard(character.id);
                    shuffleCards();
                }}>                    
                    <img src={character.image} alt={`Image of ${character.name}`} />
                    <p>{character.name}</p>
                </div>
            ))}
        </div>
    )
}
export default CardDisplay;

