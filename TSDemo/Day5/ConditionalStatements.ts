//if statement
//check if person is eligible to vote
/*
let age:number= 20;
if(age>=18){
    console.log("you are eligible to vote");
}
*/

//if else statement
//Print number is even or odd
/*
let num:number=11;
if(num%2==0){
    console.log("number is even");
}else{
    console.log("number is odd");
}
*/

//nested if else
//depending upon marks display appropriate grade
/*
let marks:number=50;
if(marks>=90 && marks<=100){
    console.log("Grade A");
}else if(marks>=75 && marks<90){
    console.log("Grade B");
}else if(marks>=60 && marks<75){
    console.log("Grade C");
}else{
    console.log("Grade D");
}
*/

//Switch Statement
//display the result based on the operator
/*
let a3: number = 5, b3: number = 10;
let operator: string = "-";

switch (operator) {
    case "+":
        console.log(a3 + b3);
        break;
    case "-":
        console.log(b3 - a3);
        break;
    default:
        console.log("Invalid operator");
}
*/


//LAB ASSIGNMENT
//1. Check if a character is uppercase
let char:string = "s";
if(char === char.toUpperCase() && char !== char.toLowerCase()){
    console.log("char is uppercase");
}else{
    console.log("char is lowercase");
}

//2. Check if a number is a multiple of 10
let num4:number = 100;
if(num4%10==0){
    console.log("number is multiple of 10");
}else{
    console.log("number is not multiple of 10");
}

//3. Check if a person is a teenager (age between 13 and 19)
let age:number = 115;
if(age>=13 && age<=19){
    console.log("person is teenager");
}else{
    console.log("person is not teenager");
}

//4. Compare two numbers and print the larger one. 
let num5:number = 114, num6:number=20;
if(num5 > num6){
    console.log(`The larger number is ${num5}`);
}else{
    console.log(`The larger number is ${num6}`);
}

//5. Check if a number is positive, negative, or zero. 
let num7:number = -3;
if(num7>0){
    console.log("Number is positive");
}else if(num7<0){
    console.log("Number is negative");
}else{
    console.log("Number is zero");
}

//6. Check if a person is eligible for a senior citizen discount (age >= 60)
let age1:number = 50;
if(age1>=60){
    console.log("Eligible for a senior citizen discount");
}else{
    console.log("Not eligible for a senior citizen discount");
}

//7. Check if a number is positive and even. 
let num8:number = -8;
if(num8>0){
    if(num8 % 2 === 0){
        console.log(`Number ${num8} is positive and even`);
    }
}else{
    console.log("Number is not positive and even");
}

//8. Check if a character is an uppercase vowel. 
let ch:string = 'B';
if(ch>='A' && ch<'Z'){
    if(ch === 'A' || ch === 'E' || ch === 'I' || ch === 'O' || ch === 'U'){
        console.log("charater is an uppercase vowel");
    }else{
    console.log("character is NOT A vowel(CONSONANT)");
}
}else{
    console.log("character is not an uppercase vowel");
}

//9. Find the largest of three numbers. 
let num9:number=900, num10:number=101, num11:number=11;
if(num9>num10 && num9>11){
    console.log(`${num9} is greater`);
}else if(num10>num11){
    console.log(`${num10} is greater`);
}else{
    console.log(`${num11} is greater`);
}

//10. Check if a number is a multiple of both 5 and 10. 
let num12:number = 1008;
if(num12 % 5 == 0){
    if(num12 % 10 == 0){
    console.log(`${num12} is multiple of 5 and 10`);
}else{
    console.log(`${num12} is not multiple of 5`);
}
}else{
    console.log(`${num12} is not multiple of 5 and 10`);

}

//11. Check if a character is a vowel or consonant. 
let ch1:string = 'Z';
if(ch1 === 'a' || ch1 === 'e' || ch1 === 'i' || ch1 === 'o' || ch1 === 'u'){
    console.log(`${ch1} is a vowel`);
}else{
    if(ch1 === 'A' || ch1 === 'E' || ch1 === 'I' || ch1 === 'O' || ch1 === 'U'){
    console.log(`${ch1} is a vowel`);
    }else{
        console.log(`${ch1} is a consonant`);
    }
}

//12. Check if a number is divisible by both 2 and 3.
let num13:number = 1;
if(num13 % 2 === 0){
    if(num13 % 3 === 0){
        console.log(`${num13} is divisible by 2 and 3`);
    }else{
        console.log(`${num13} is divisible by 2`);
    }
}else{
    if(num13 % 3 === 0){
        console.log(`${num13} is not divisible 3`);
    }else{
        console.log(`${num13} is not divisible by 2 and 3`);
    }
}

//13. Print the corresponding month name for a given month number. 
let month:number = 7;
switch(month){
    case 1: console.log("January");
    break;
    case 2: console.log("Feb");
    break;
    case 3: console.log("Mar");
    break;
    case 4: console.log("Apr");
    break;
    case 5: console.log("May");
    break;
    case 6: console.log("Jun");
    break;
    case 7: console.log("Jul");
    break;
    case 8: console.log("Aug");
    break;
    case 9: console.log("Sep");
    break;
    case 10: console.log("Oct");
    break;
    case 11: console.log("Nov");
    break;
    case 12: console.log("Dec");
    break;
    default:
        console.log("Invalid month");
}

//14. Perform basic arithmetic operations based on user input. 
let num14:number = 5, num15:number = 10;
let op:string = "-";
switch(op){
    case '+' : console.log(num14 + num15);
    break;
    case '-' : console.log(num15 - num14);
    break;
    case '/' : console.log(num15 / num14);
    break;
    case '%' : console.log(num15 % num14);
    break;
    default:
        console.log("Invalid operator");
}

//15. Print the season based on the month number. 
let month2: number = 2;
switch (month2) {
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;
    case 3:
    case 4:
    case 5:
        console.log("Spring");
        break;
    case 6:
    case 7:
    case 8:
        console.log("Summer");
        break;
    case 9:
    case 10:
    case 11:
        console.log("Autumn");
        break;
    default:
        console.log("Invalid month");
}