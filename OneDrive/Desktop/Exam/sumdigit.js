function sumOfDIgits(b){
    let str= b.toString()
    let sum = 0 

    for(let i=0;i<str.length;i++){
        sum += parseInt(str[i])
    }
    return sum 
}    
let b = 34               
console.log(`Ths sum of number is :${sumOfDIgits(b)}`);