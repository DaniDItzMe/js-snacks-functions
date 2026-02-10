/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';


// Dichiara la funzione qui.
const VocalsInWord = (str) =>{

    const vocals = "aeiou";
    let c = 0;
    for(let i = 0; i < str.length; i++){

        for(let j = 0; j< vocals.length; j++){

            if(word[i] == vocals[j]){

                c++;

            }
            
        }

    }

    return c;
}

// Invoca la funzione qui e stampa il risultato in console
console.log(VocalsInWord(word.toLowerCase()));



//Risultato atteso se si passa 'javascript': 3 (a, a, i)