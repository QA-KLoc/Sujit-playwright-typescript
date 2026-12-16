//Parent class
class Car{
    name:string;
    color:string;
    model:string;

    constructor(name:string, color:string, model:string){
        this.name=name;
        this.color=color;
        this.model=model;
    }

    getCarDetails(){
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}`);
    }

    start(){
        console.log("Car start");
    }

    stop(){
        console.log("Car stop");
    }
}


//Child class
class Honda extends Car{
    year: number;

    constructor(name:string, color:string, model:string, year:number){
        super(name, color, model);
        this.year=year;
    }

    start(){
        console.log("Honda start");
    }

    getHondaInfo(){
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, Year: ${this.year}`);
    }
}


//Child class
class Maruti extends Car{
    year:number;

    constructor(name:string, color:string, model:string, year:number){
        super(name, color, model);
        this.year=year;
    }

    start(){
        console.log("Maruti start");
    }

    getMarutiInfo(){
        console.log(`Name: ${this.name}, Color: ${this.color}, Model: ${this.model}, Year: ${this.year}`);
    }
}


//Usage
//Honda object creation
let honda = new Honda("Honda", "Red", "Honda City", 2020);

console.log(honda.name);
console.log(honda.color);
console.log(honda.model);
console.log(honda.year);

honda.start();   //method overrided - child class
honda.getCarDetails(); //Parent class
honda.getHondaInfo();  //Child class
honda.stop();  //Parent class

//Create Maruti object
let maruti = new Maruti("Maruti", "Blue", "Swift", 2024);
maruti.start();  //child class
maruti.getCarDetails();  //parent class
maruti.getMarutiInfo();  //child class
maruti.stop();  //parent class

//Parent class variable is holding child class object
let car:Car = new Honda("Honda", "Red", "Honda City", 2024);
car.getCarDetails();  //parent class accessible
//car.getMarutiInfo();  //Not accessible coz present in child