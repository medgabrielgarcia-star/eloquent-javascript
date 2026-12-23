function range(star, end, pase = 1){
    let result = [];
    if(pase > 0){
        for (let i = star; i <= end; i += pase){
            result.push(i);
        } 
    } else {
            for(let j = star; j >= end; j += pase){
                result.push(j)
            }
    } return result
}

function sum(array){
    let result = 0;
    for(let i = 0; i < array.length; i++){
        result += array[i];
    }
    return result;
}


console.log(range(1, 10, 2))
console.log(range(5, 2, -1))
console.log(range(1,10))
console.log(sum(range(1, 10)))