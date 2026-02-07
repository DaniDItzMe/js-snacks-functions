/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito. 
Il saluto deve essere :
buongiorno se è mattina (fino alle 13), 
buon pomeriggio se è pomeriggio (fino alle 17) 
e buonasera se è sera (oltre le 17)
*/

const name = 'Mario';


// Dichiara la funzione qui.
function SayHi(name){

    let hour = new Date().getHours();
    // hour.setHours(18, 0, 0, 0);
    // hour = hour.getHours();
    // console.log(hour);
    
    

    if(hour >= 6 && hour < 13){

        return "Buongiorno " + name;

    }else if(hour >= 13 && hour < 17){

        return "Buon pomeriggio " + name;

    } else{

        return "Buonasera " + name;

    }
    

}

// Invoca la funzione qui e stampa il risultato in console
console.log(SayHi(name));



//Risultato atteso se si passa 'Mario' alle 18: // Buonasera Mario.