//1--object destructuring and mdification--------//


const person1 = {
    name:'john',
    age:13,
   
}
person1.name = "jane"


console.log("The first person details is :",person1);

const person2={
    name:"john",
    age:13,
}
person2.age = 32

console.log("The second person detail is :",person2);



// // 2------merging and sorting arrays 
function ascendingOrder(){
const arr1 = [2,5,1,7,9]
const arr2 = [3,4,6,8,9]

const newArray = [...arr1,...arr2]
console.log(newArray);

let output = []
 let largest = newArray[0]
 for(let i=0;i<newArray[i].length;i++){
    if(largest >newArray[i]){
     largest= newArray[i]
    }
  return output.push(largest.unshift(newArray[i]))
   
 }

return output
}
console.log(ascendingOrder())


// //3---smallest positive book id

function missisngId(bookids){
    const sum =  bookids.length* (bookids.length+1)/2 
    
    const originalSum = bookids.reduce((a,b=> a+ b))

    return sum - originalSum
}

const bookids = [3,4,2,7,1]
console.log(missisngId(bookids));


//4---- //non repeating characters in string 
function nonRepeating(str){
    
    let uniqueChar =[]
    for(let i=0;i<=str.length;i++){
        if(!uniqueChar.includes(str[i])){
          uniqueChar.push(str[i]) 
        
        }
    }
     return uniqueChar
}
let str = "google"
console.log(nonRepeating(str));

//5---constructing an object from a nested Array

const objArr=[
    'name',
    "Jon Doe",
    [
        "address",
        [
            "permanent",
            ['country','India'],
            ['state','kerala'],
            ['pin','888222']
        ],
        [
            'temporary',
            ['country','India'],
            ['state','tamilnadu'],
            ['pin','3112223']
        ],
    ],
    ['primaryLanguange','malayalam']
]


  let mappedData = objArr.map((data)=>{
   return ( data.name)
  })  
            
           
        
   

//     console.log("the data is :",mappedData);



    




