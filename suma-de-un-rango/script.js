function range(star, end){
    let result = [];
    for(let i = star; i <= end; i++){
        result.push(i)
    }
    return result
}

console.log(range(1,10))