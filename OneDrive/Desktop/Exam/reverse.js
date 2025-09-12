function reverseString(str){
  let revesedstr = ""
  for(let i=str.length-1; i>=0 ;i-- ){
    revesedstr  += str[i]
  } 
  return revesedstr
}     
console.log(`Revesed the string is :${reverseString("neenu")}`);
