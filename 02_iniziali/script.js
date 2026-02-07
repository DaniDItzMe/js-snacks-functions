/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];


// Dichiara la funzione qui.
function Initials(arr){

    let newArr = [];
    for(let i = 0; i < arr.length; i++){

        newArr.push(arr[i][0]);

    }

    return newArr

}

// Invoca la funzione qui e stampa il risultato in console
console.log(Initials(names));


//Risultato atteso: ["A", "L", "M", "A", "G", "A"]