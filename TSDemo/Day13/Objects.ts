//object - classes
class Person {
    ssn:number;
    firsName:string;
    lastName:string;
    
    constructor(ssn:number,firsName:string, lastName:string){
        this.ssn=ssn;
        this.firsName=firsName;
        this.lastName=lastName;
    }

    getFullName():string{
        return `${this.firsName} ${this.lastName}`;
    }

    getInfo():string{
        return `SSN: ${this.ssn}, Name: ${this.getFullName()}`;
    }
}

let person1=new Person(123, "sujit", "lohar");
console.log(person1.getInfo());