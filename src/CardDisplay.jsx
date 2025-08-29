import { useState, useEffect } from 'react'
import './CardDisplay.css'

function CardDisplay() {
    //CALL EXTERNAL API
    const [devilFruits, setDevilFruits] = useState([]);

    useEffect(() => {
        fetch('https://api.api-onepiece.com/v2/fruits/en', {
            mode: "cors",
          })
        .then(response => response.json())
        .then(json => {
            
            const requiredIDs = [0, 5, 8, 20, 22, 24, 26, 32, 34, 46, 81, 91];
            const devilFruitsInfo = [];

            requiredIDs.forEach((idValue) => {
                devilFruitsInfo.push(json[idValue]);
            });
            
            //STORE EACH OBJECT IN AN ARRAY
            setDevilFruits(devilFruitsInfo);
        })
        .catch(error => console.error(error));

    }, []);

    //REACT TO USER INTERACTION

    return (
        
        <div className='test'>
            {devilFruits.map((devilFruit) => (
                <div key={devilFruit.id}>
                    <img src={`${devilFruit.filename}`} alt={`Image of the ${devilFruit.name}`} />
                </div>
            ))}
        </div>
        
    )
}

export default CardDisplay;