function areaRectangle(l,b){
    if(l<=0 || b<=0){
        return `Invalid input`
    }
    else{
          return l*b
    }

  
}  
console.log(`Area of a rectangle is:${areaRectangle(-12,5)}`);
