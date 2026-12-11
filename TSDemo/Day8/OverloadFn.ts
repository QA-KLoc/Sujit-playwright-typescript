/*
function sum(...num:number[]):number{ //rest parameters
    let res:number = 0;
    for(let i=0; i<num.length; i++){
        if(num[i] % 2 == 0){
            res = res + num[i];
        }
    }
    return res;
}

console.log(sum(2,3,4,5,6));
*/

/*
function sum(num:number[]):number{
    let res:number = 0;
    for(let i=0; i<num.length; i++){
        if(num[i] % 2 == 0){
            res = res + num[i];
        }
    }
    return res;
}

console.log(sum([2,3,4,5,6]));  //accepting the array without rest parameters
*/


//Write a TypeScript function called countAvailable that takes an array of booleans and returns how many values are true.
/*
function countAvailable(bool:boolean[]):number{
    let count:number = 0;
    for(let i=0; i<bool.length; i++){
        if(bool[i] === true){
            count++;
        }
    }
    return count;
}


console.log(countAvailable([true, false, true, true]));
*/

//function that accepts an array of product prices and returns the highest price.
function findHighestPrice(productPrice:number[]):number{
    let highestPrice: number = productPrice[0];
    for(let i=1; i<productPrice.length; i++){
        if(productPrice[i] > highestPrice){
            highestPrice = productPrice[i];
        }
    }
    return highestPrice;
}


console.log(findHighestPrice([2499, 799, 3200, 1500]));