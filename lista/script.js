function arrayToList(array){
    let lista = null; 
    let final = array.length - 1;
    for(let i = final; i >= 0; i--){
        lista = {
            value: array[i],
            rest: lista,
        }
    }
    return lista
}

function listToArray(list){
    let array = [];
    let actual = list;

    while(actual){
        array.push(actual.value);
        actual = actual.rest;
    }

    return array;
}

function prepend(value, list){
    let result = {value: value, rest: list} ;
    return result
}

function nth(list, position){
    let actual = list;
    let contador = 0;

    while(actual && contador < position){
        actual = actual.rest;
        contador++;
    }

    if(actual === null){
        return undefined;
    }

    return actual.value;
}

console.log(arrayToList([10, 20]));
// → {value: 10, rest: {value: 20, rest: null}}

console.log(listToArray(arrayToList([10, 20, 30])));
// → [10, 20, 30]

console.log(prepend(10, prepend(20, null)));
// → {value: 10, rest: {value: 20, rest: null}}

console.log(nth(arrayToList([10, 20, 30]), 1));
// → 20