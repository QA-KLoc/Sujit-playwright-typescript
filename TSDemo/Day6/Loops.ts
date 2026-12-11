//While loop
//1. Write a program to calculate the sum of the first 10 natural numbers using a while loop. 
/*
let i:number= 1;
let sum:number = 0;
while(i<=10){
    sum= sum+i; 
    i++;
}
console.log(sum);
*/

//2. Write a program to calculate the factorial of a given number using a while loop
/*
let fact:number = 5;
let i:number = 1;
let res1:number = 1;
while(i <= fact){
    res1 = res1 * i;
    i++
}
console.log(res1);
*/

//3. Write a program to reverse a given number using a while loop. 
/*
let numberToReverse1:number = 12345;
let reversedNumber1:number = 0;
while(numberToReverse1 > 0){
    let digit:number = numberToReverse1 % 10; //get last digit
    reversedNumber1 = reversedNumber1 * 10 + digit; //Append last digit
    numberToReverse1 = Math.floor(numberToReverse1 / 10); //Remove last digit
}
console.log("Reversed Number: ", reversedNumber1);
*/

//4. Write a program to check if a given number is a prime number using a while loop.
/*
let prime:number = 5;
while(prime){
    let res:number = 
}
*/

//5. Write a program to find the largest digit in a given number using a while loop. 
/*
let numberToCheck:number = 746282;
let largestDigit:number = 0;
while(numberToCheck > 0){
    let digit: number = numberToCheck % 10; //get last digit
    if(digit > largestDigit){
        largestDigit = digit;  //update the largetDigit
    }
    numberToCheck = Math.floor(numberToCheck / 10); //remove last digit
}
console.log(largestDigit);
*/

//6. Write a program to check if a given number is a palindrome using a while loop. 
/*
let palindromeNumber: number = 1212;
let originalNumber: number = palindromeNumber;
let reversedNumber: number = 0;
while(palindromeNumber > 0){
    let digit: number = palindromeNumber % 10; //get last digit
    reversedNumber = reversedNumber * 10 + digit; // add last digit to reversednumber
    palindromeNumber = Math.floor(palindromeNumber / 10); //remove last digit
}
if(reversedNumber === originalNumber){
    console.log("Number is pallindrome");
}else{
    console.log("Number is not pallindrome");
}
*/


//////   Do-While Loop    //////


// 7. Print numbers from 1 to 10 using a do-while loop
/*
let num3:number = 1;
do{
    console.log(num3);
    num3++;
}while(num3<=10);
*/

// 8. Perform basic arithmetic operations until the user chooses to exit
/*
let userChoice: string;
let num1: number;
let num2: number;
let result: number;
let operation: string;

do {
    // Taking user input (mocked here since TypeScript doesn't support prompt directly)
    num1 = 10; // Example value
    num2 = 5;  // Example value
    operation = "-"; // Example operation (can be "+", "-", "*", "/")

    switch (operation) {
        case "+":
            result = num1 + num2;
            console.log(`${num1} + ${num2} = ${result}`);
            break;
        case "-":
            result = num1 - num2;
            console.log(`${num1} - ${num2} = ${result}`);
            break;
        case "*":
            result = num1 * num2;
            console.log(`${num1} * ${num2} = ${result}`);
            break;
        case "/":
            if (num2 !== 0) {
                result = num1 / num2;
                console.log(`${num1} / ${num2} = ${result}`);
            } else {
                console.log("Division by zero is not allowed.");
            }
            break;
        default:
            console.log("Invalid operation.");
    }

    // Mock user choice (replace with actual input handling in a real app)
    userChoice = "n"; // "y" to continue, "n" to exit

} while (userChoice === "y");
*/


/////////    For Loop   ///////////


// 9. Print Multiples of 5 from 5 to 50
//let num4: number = 5;
/*
for(let num4 = 5; num4 <= 50; num4+=5){
    console.log(num4);
}
*/


// 10. Print Prime Numbers between 1 and 50
/*
for (let num: number = 2; num <= 50; num++) {
    let isPrime: boolean = true;
    for (let j: number = 2; j < num; j++) {
        if (num % j === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        console.log(num);
    }
}
*/


// 11. Print Sum of Even Numbers between 1 and 20
/*
let sumOfEven:number = 0;
for(let num5 = 1; num5 <= 20; num5++){
    if(num5 % 2 == 0){
        sumOfEven = sumOfEven + num5;
    }
}
console.log(sumOfEven);
*/


// 12. Print Sum of Odd Numbers between 1 and 20
/*
let sumOfOdd:number = 0;
for(let num5 = 1; num5 <= 20; num5++){
    if(num5 % 2 != 0){
        sumOfOdd = sumOfOdd + num5;
    }
}
console.log(sumOfOdd);
*/


// 13. Print Table of 7
/*
for(let i= 1; i<=10; i++){
    console.log(`7 x ${i} = ${7*i}`);
}
*/


// 14. Print Numbers Divisible by 3 and 5 from 1 to 100
/*
for(let i = 1; i <= 100 ; i++){
    if(i % 3 == 0 || i % 5 == 0){
        console.log(i);
    }
}
*/


// 15. Count Number of Digits in a Number
/*
let num6 : number = 12345;
let counter : number = 0;
for(let n = num6; n > 0; n = Math.floor(n / 10)){
    counter++;
}
console.log(counter);
*/


//// 16. Find Sum of Digits in a Number
/*
let num7 : number = 12345;
let sumOfDigits : number = 0;
for(let n = num7; n > 0; n = Math.floor(n / 10)){
    sumOfDigits += n % 10;
}
console.log(sumOfDigits);
*/

// 17. Print Multiples of 7 between 1 and 100
/*
for (let i: number = 7; i <= 100; i += 7) {
    console.log(i);
}
*/


// 18. Calculate the sum of all even numbers from 1 to n
/*
let n : number = 50;
let sumOfEven:number = 0;
for(let i = 1; i <= n; i++){
    if(i % 2 == 0){
        sumOfEven += i;
    }
}
console.log(sumOfEven);
*/


//////////    Continue  //////////////


// 19: Print odd numbers from 1 to 20 using a for loop
/*
let n : number = 1;
for(let i = 1; i<= 20; i++){
    if(i % 2 === 0){
        continue;
    }
    console.log(i);
}
*/


// 20: Print numbers from 1 to 30, skipping multiples of 5 using a while loop
/*
let n : number = 1;
while(n<=30){
    if(n % 5 === 0){
        n++;
        continue;
        
    }
    console.log(n);
    n++;
}
*/


//////////  break  //////////////////

// 21: Find and print the first even number between 1 and 10
/*
let firstEvenNum: number;

for (let i: number = 3; i <= 10; i++) {
    if (i % 2 === 0) {
        firstEvenNum = i;
        console.log("First even number:", firstEvenNum);
        break; // Exit loop once the first even number is found
    }
}
*/


// 22: Print numbers from 1 to 30 but stop when a number greater than 15 is found
for(let i = 1; i<=30 ; i++){
    if(i > 15){
        break;
    }
    console.log(i);
}