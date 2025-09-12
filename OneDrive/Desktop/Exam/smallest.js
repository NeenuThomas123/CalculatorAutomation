function smallest(arr){
    let smallest =arr[0]
    for(let i=0;i<arr.length;i++){
        if( arr[i] < smallest)
            smallest= arr[i]
    }
    return smallest
}          
let arr=[34,-78,21]       
console.log(`Smallest number is :${smallest(arr)}`); 
