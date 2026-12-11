/* 
1) Primitive data types(Built-in) - stores single value
Number
String
Boolean
Null
Undefined
Any
Union Type
Void

2) Non primitive data types(Objects) - stores group of data
Array
Function
Class
Interface
Touple etc...
*/

//1. NUMBER TYPE
//Represents both integers and floating-point numbers
/*
let age:number = 31;
let price = 25.25;
let big = 32452.232;

console.log("Age: ",age);
console.log("Price: ",price);
console.log("Big: ",big);
*/

//2. STRING TYPE
//Represents textual data
/*
1. SingleQuote
2. DoubleQuote
3. Backtick(` `)
*/
/*
let firstName:string = "sujit";
let lastName:string = "lohar";

let greeting:string = `Hello ${firstName} ${lastName}`;
console.log(greeting);
*/

//3. Boolean TYPE
//Represents true/false values
/*
let isStudent:boolean = true;
let hasJob:boolean = false;
console.log("is sttudent?", isStudent);
console.log("has job?", hasJob);
*/

//4. NUll and Undefined
//Special types for absence of value
/*
let emptyValue:null = null;
let notAssigned:undefined = undefined;
console.log(emptyValue); //null
console.log(notAssigned); //undefined

let price:number;
console.log(price); //undefined
*/

//5. Any type
//loses typescript benefits
/*
let value:any= "welcome";
value=100;
value=true;
console.log(value);   //true
*/

//6. UNION TYPE - Combine multiple types
/*
let id: number | string | boolean;
id="abcd";
console.log(id);

id=1234;
console.log(id);

id=true;
console.log(id);
*/

//7. VOID TYPE
// Used for functions that don't return anything
/*
function show():void    //optional to write void
{
    console.log("welcome");
}
show();
*/
/*
function sum(x:number, y:number):number
{
    return(x+y);
}
let res:number=sum(10,20);
console.log(res);
*/

//task
/*
let productName1: string = "Bamboo Bedsheet";
let productPrice1: number = 2499;
let isAvailable1: boolean = true;
let discount: number | null = null;

console.log(productName1, productPrice1, isAvailable1, discount);

discount = 15;

let dis:number= productPrice1 * (discount / 100);
let res:number = productPrice1-dis;
console.log(res);
*/
//OR
let productPrice1: number = 2499;
let discount: number | null = null;

discount=15;
if (discount !== null) {
    let discountAmount: number = productPrice1 * (discount / 100);
    let finalPrice: number = productPrice1 - discountAmount;

    console.log(finalPrice);
} else {
    console.log("No discount applied");
}