class Calci{
    //constructor overloading
    constructor();  //default constructor
    constructor(a?:number, b?:number);  //parameterized constructor

    constructor(a?:number, b?:number){
        if(a!==undefined && b!==undefined){
            console.log("Sum of a&b: ", (a+b));
        }else{
            console.log("default constructor is called...");
        }
    }

//method overloading
add(a:number, b:number):number;
add(a:number, b:number, c?:number):number;

add(a:number, b:number, c?:number):number{
    if(c!==undefined){
        return a+b+c;
    }
    return a+b;
}
}

//constructor overloading o/p
//creating objects
let calci1 = new Calci();
let calci2 = new Calci(2,3);

//method overloading o/p
console.log("Adding 2 numbers: ", calci1.add(10,20));
console.log("Adding 3 numbers: ", calci1.add(10,20,30));