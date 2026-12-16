class Parent{
    public name:string;  //accessible anywhere
    protected age:number;  //accessible within class and subclass
    private ssn:number;  //accessible only in the class

    constructor(name:string, age:number, ssn:number){
        this.name=name;
        this.age=age;
        this.ssn=ssn;
    }

    displayInfo(){
        console.log(`Name: ${this.name}, Age: ${this.age}, SSN: ${this.ssn}`);
    }
}

class Child extends Parent{
    private employeeId:number;

    constructor(name:string, age:number, ssn:number, employeeId:number){
        super(name, age, ssn);
        this.employeeId=employeeId;
    }

    public showEmployeeDetails(){
        console.log(this.name);
        console.log(this.age);
        //console.log(this.ssn); //error - private not accessible
        console.log(this.employeeId);
    }
}

let emp = new Child("John", 30, 222, 101);
emp.displayInfo();    //Name: John, Age: 30, SSN: 222
emp.showEmployeeDetails();   //John 30 101

console.log(emp.name);  //John
//console.log(emp.age);  //not accessible as age is protected
//console.log(emp.ssn);  //not accessible as ssn is private
//console.log(emp.employeeId);  //not accessible as employeeId is private