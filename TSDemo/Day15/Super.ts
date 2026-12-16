class Parent{
    num:number=10;

    constructor(){
        console.log("This is parent class constructor");
    }
    display(){
        console.log("This is display() method from parent class");
    }
}


class Child extends Parent{
    num:number=20;
    constructor(){
        super();  //this will call parent class constructor
        console.log("This is child class constructor");
    }
    show(){
        //console.log(super.num); //parents num is not accessible
        console.log(this.num);
        console.log("this is show method from the child class");
    }

    //override method
    display(){
        super.display();  //this will invoke parent class method
        console.log("this is display method from child class");
    }
}

let c1 = new Child();
//c1.display();
