function palindrome(str){
     str = str.toLowerCase()
    
    let revesedStr = str.split('').reverse().join('')
    console.log("reversed str is :",revesedStr);
    

if(str === revesedStr){
    console.log("The string is a palindrome");
    
}
else {
    console.log("The string is not palindrome");
    
}    
}
let str = "neenu"
palindrome(str)   
