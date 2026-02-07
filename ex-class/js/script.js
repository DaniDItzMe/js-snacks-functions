const arrayNumbers = [-1, 4, -5, 16, 49, 35, 47, 50]; 

//1
const MaxNumber = (array) =>{

    let maxNumber = array[0];
    for(let i = 0; i < array.length; i++){
        
        if(array[i+1] > maxNumber && i != array.length - 1 ){

            maxNumber = array[i+1]

        }

    }

    return maxNumber;

}

//2
const MinNumber = (array) =>{

    let minNumber = array[0];

    for(let i = 1; i < array.length; i++){

        if(array[i] < minNumber){

            minNumber = array[i];

        }

    }

    return minNumber;

}

//3
const SearchNumber = (array, num) =>{

    let pos = -1;
    for(let i = 0; i < array.length; i++){

        if(array[i] == num){

            pos = i;
            break;

        }

    }

    return pos;

}

//4
const ArraySum = (array) =>{

    let sum = 0;
    for(let i = 0; i < array.length; i++){

        sum += array[i];

    }

    return sum;

}

//5
const InvString = (str) =>{
    
    let invString = "";

    for(let i = str.length - 1; i >= 0; i--){
        
        invString += str[i];

    }

    return [str, invString];

}

//6
const InvArray = (array) =>{
    
    let invArray = [];

    for(let i = array.length - 1; i >= 0; i--){
        
        invArray.push(array[i]); 

    }

    return [array, invArray];

}

//7
const ArrayOccurrences = (array, num) =>{

    let occurrences = -1;
    let c = 0;

    for(let i = 0; i < array.length; i++){

        if(array[i] == num){

            c++;

        }

    }

    if(c > 0){
        occurrences = c;
    }

    return occurrences;

}


console.log(MaxNumber(arrayNumbers));
console.log(MinNumber(arrayNumbers));
console.log(SearchNumber(arrayNumbers, -5));
console.log(ArraySum(arrayNumbers));
console.log(InvString("Hello World!"));
console.log(InvArray(arrayNumbers));
console.log(ArrayOccurrences(arrayNumbers, -5));
