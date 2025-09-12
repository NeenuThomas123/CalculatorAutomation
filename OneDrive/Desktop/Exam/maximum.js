function maximum(arr){
    let largest = arr[0]
    for(let i=0;i<arr.length;i++){
        if(largest < arr[i]){
            largest = arr[i]
        }   
    }
    return largest
}
let arr = [3,6,1,8,3,7]
console.log(`The maximum number of array is : ${maximum(arr)}`);
