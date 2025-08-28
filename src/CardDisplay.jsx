import { useState, useEffect } from 'react'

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
            
            setDevilFruits(devilFruitsInfo);
        })
        .catch(error => console.error(error));

    }, []);

    console.log(devilFruits);

    //STORE EACH NAME/IMAGE PAIR OBJECT IN AN ARRAY
    //REACT TO USER INTERACTION
}

export default CardDisplay;