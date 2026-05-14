// 5. write a function that receives 3 numbers args and return the big number
function biggestOfThree(a,b,c){
    if(a>b && a>c){
        console.log("a is greatest")
    }
    else if(b>a && b>c){
        console.log("b is greatest")
    }
    else{
        console.log("c is greatest")
        
    }
}
let result=biggestOfThree(10,40,83)
console.log(result)