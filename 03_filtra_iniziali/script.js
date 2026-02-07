/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];


// Dichiara la funzione qui.
const NamesWithLetter = (arr, letter) =>{

    let newArr = [];

    for(let i = 0; i < arr.length; i++){

        if(arr[i][0].toLowerCase() == letter.toLowerCase()){

            newArr.push(arr[i]);

        }

    }

    if(newArr.length != 0){

        return newArr;
    }else{
        return -1
    }

}

// Invoca la funzione qui e stampa il risultato in console

console.log(NamesWithLetter(names, "a"));


//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]