let prices: number[] = [100, 250, 80, 400];

//Use map() to create a new array with each price increased by 10%.
let mapResult = prices.map((element) => element+element*0.1 );
console.log("After 10%: ", mapResult);

//Use filter() to create a new array containing prices over 200
let filteredArray = prices.filter((element) => element > 200);
console.log("Prices over 200: ", filteredArray);

//Use reduce() to calculate the total of all prices.
let totalPrice = prices.reduce((total, element) => total+element, 0);
console.log("Total price: ", totalPrice);

//Check whether some prices are over 300
let somePrices = prices.some((element) => element > 300);
console.log("prices over 300? ", somePrices);

//Check whether every price is over 50.
let everyPrice = prices.every((element) => element > 50);
console.log("Price over 50? ", everyPrice);