function contarBs(string){
    let count = 0;
    let char = "B";
    for(let i = 0; i < string.length; i++){
        if(string[i] == char){
            count++
        }
    } 
    return count
}

function countChar(string, char){
    let count = 0;
    for(let i = 0; i < string.length; i++){
        if(string[i] == char){
            count++
        }
    }
    return count
}


console.log(contarBs("BOB"));
console.log(countChar("kakkerlak", "k"));