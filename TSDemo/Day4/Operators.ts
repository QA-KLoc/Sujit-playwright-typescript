let a:number=10, b:number=20;

//ARITHMATIC OPERATOR
/*
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(b/a);
console.log(b%a);
console.log(a**b);
*/

//ASSIGNMENT OPERATOR
a=5;
b=10;
/*
console.log(a+=b);   //a=a+b -->15
console.log(a-=b);   //a=a-b 15-10-->5
console.log(a*=b);
console.log(a/=b);
console.log(a%=b);
*/

//Relational Operators
//Returns boolean true/false
// > < >= <= == != ===(strict equality)
a=10;
b=20;
/*
console.log(a>b);
console.log(a<b);
console.log(a>=b);
console.log(a<=b);
console.log(a==b);
console.log(a!=b);

let num1:any=10;
let num2:any="10";
console.log(num1==num2);    //true
console.log(num1===num2);   //false
*/

//Logical Operator
//returns true/false (boolean)

let b1:boolean=true;
let b2:boolean=false;

console.log(b1 && b2);   //false
console.log(b1 || b2);   //true
console.log(!b1);  //false

//Combination of logical and relational operators
console.log(20>10 && 10>5);   //true
console.log(10<20 || 5>10);   //true