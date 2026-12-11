let productsEcoy: string[] = ["Bedsheet", "Towel", "Pillowcase"];

//Add "Blanket" to the end.
productsEcoy.push("Blanket");
console.log("Array after adding blanket: ",productsEcoy);

//Remove the first item and save it in a variable.
let removedElement: string | undefined = productsEcoy.shift();
console.log("Removed element: ", removedElement);
console.log("Array after removing first element: ", productsEcoy);

//Check whether "Towel" is still in the array.
console.log(productsEcoy.includes("Towel"));

//Make a new array containing the first two items, without changing productsEcoy.
let newArray: string[] = productsEcoy.slice(0,2);
console.log("New array: ", newArray);


console.log("Available array: ",productsEcoy);
//Remove "Pillowcase" from productsEcoy.
let removePillowcase: string[] = productsEcoy.splice(1,1);
console.log("Array after removing pillowcase: ",productsEcoy);