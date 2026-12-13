// template literal
let firstname:string = "sujit";
let lastname:string = "lohar";
console.log(`Hello, ${firstname} ${lastname}`);

//Assignment
let productsEcoy: string[] = ["Bedsheet", "Towel", "Pillowcase"];

//Add an element to the end of an array using push.
productsEcoy.push("QuiltCover");
console.log("push o/p: ",productsEcoy);

//Remove the last element from an array using pop
productsEcoy.pop();
console.log("pop o/p: ",productsEcoy);

//Remove the first element from an array using shift.
productsEcoy.shift();
console.log("shift o/p: ",productsEcoy);

//Add elements at the beginning of an array using unshift.
productsEcoy.unshift("Bedsheets");
console.log("unshift o/p: ",productsEcoy);

//Concatenate two arrays using concat.
let arr1 = ["Welcome"];
let arr2 = ["to typescript"];
let arr3 = arr1.concat(arr2);
console.log("concat o/p: ",arr3);

//Extract a subarray using slice
let subarr1 = productsEcoy.slice(0,2);
console.log("slice o/p: ",subarr1);

//Insert and delete elements using splice.
subarr1.splice(1,1, "Pillowcase", "Quiltcover");
console.log("splice o/p: ",subarr1);

//Find the index of a specific element using indexOf
console.log("indexof o/p: ",subarr1.indexOf("Pillowcase"));

//Check if an element exists in an array using includes
console.log("includes o/p: ",subarr1.includes("Quiltcover"));

//Convert an array to a string using toString
let str = subarr1.toString();
console.log("tostring o/p: ",str);

//Iterate through an array using forEach and print each element.
subarr1.forEach((element) => console.log("foreach o/p: ",element));

let num:number[] = [1,2,3,1,4,5];

//Create a new array by doubling the values using map
let arr4 = num.map((element) => (element*2));
console.log(arr4);

//Filter out even numbers from an array using filter.
let evenNUm = num.filter((element) => (element%2 == 0) );
console.log(evenNUm);

//Find the sum of all numbers using reduce.
let sum = num.reduce((total, element) => total + element, 0);
console.log(sum);

//Check if at least one element is even using some
let evennum = num.some((element)=> element%2==0);
console.log(evennum);

//Check if all elements are positive using every.
let positiveNum = num.every((element) => element > 0 );
console.log(positiveNum);

//Remove duplicates from an array using filter and indexOf 
let noDuplicates = num.filter((element, index, array) => {
    return array.indexOf(element) === index;
});
console.log(noDuplicates);

//Reverse an array.
let revArr = num.reverse();
console.log(revArr);

//Find the length of a string.
let str1 = "This is typescript practice";
console.log(str1.length);

//Convert a string to uppercase using toUpperCase
let upperCase = str1.toUpperCase();
console.log("toUppercase o/p: ",upperCase);

//Convert a string to lowercase using toLowerCase.
let lowerCase = str1.toLowerCase();
console.log("toLowerCase o/p: ",lowerCase);

//Get a character at a specific index using charAt()
let getChar = str1.charAt(3);
console.log("charAt o/p: ", getChar);

//Find the position of a word using indexOf()
let getIndex = str1.indexOf("type");
console.log("indexOf type: ",getIndex);

//Check if a string includes a word using includes()
let include = str1.includes("script");
console.log("script includes? ",include);

//Check if a string starts with a specific word using startsWith()
let start = str1.startsWith("This");
console.log("startsWith This? ",start);

//Check if a string ends with a specific word using endsWith()
let ends = str1.endsWith("ice");
console.log("endsWith ice ",ends);

//Replace a word in a sentence using replace()
let replace = str1.replace("typescript", "javascript");
console.log("replace typescript=>javascript ", replace);

//Split a sentence into words using split() and remove leading/trailing spaces using trim()
let split = str1.split(" ");
console.log(str1.trim());
console.log(split);

//What does this return, and what happens to items?
let items = ["pen", "book"]; 
let removed = items.pop();      //items - pen  //removed - book

//What does this return? What is the array afterward?
let items1 = ["a", "b", "c"];
let removed1 = items.splice(1, 1);    //removed  ["b"] //items  ["a", "c"]

//What does this return, and does it change items?
let items2 = [10, 20, 30, 40];
let part2 = items.slice(1, 3);  //items: [10, 20, 30, 40] //part = 20, 30

//What is the result?
["x"].concat(["y", "z"])    //"x","y","z"

//What does this print?
let letters = ["a", "b"];
console.log(letters.toString()); //a,b

//What does this return?
"hello".split("").reverse().join("") //"olleh"

//What does the following return, and what is the value of text afterward?
let text4 = "hi";
text4.toUpperCase();  //"HI"

//What happens in TypeScript here?
let text = "hi";
//text[0] = "H";  //error