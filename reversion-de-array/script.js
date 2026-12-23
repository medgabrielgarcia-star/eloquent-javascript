function reverseArray(array){
    let result = [];
    for(let item of array){
        result.unshift(item)
    }
    return result;
}

function reverseArrayInPlace(array){
    let start = 0;
    let end = array.length - 1;
    while(start < end){
        let temp = array[start];
        array[start] = array[end];
        array[end] = temp;
        start++;
        end--;
    }
}

let myArray = ["A", "B", "C"];
console.log(reverseArray(myArray));
// → ["C", "B", "A"];
console.log(myArray);
// → ["A", "B", "C"
let arrayValue = [1, 2, 3, 4, 5];
reverseArrayInPlace(arrayValue);
console.log(arrayValue);
// → [5, 4, 3, 2, 1]