//class
class Student {
    readonly studentId: number; //read only property - can only assigned once
             name: string;
             email?: string; // optional property
      static schoolName: string= "Greenwood academy"; //Static property

//constructor
constructor(sid:number, sname: string, semail?: string){
    this.studentId=sid;
    this.name=sname;
    this.email=semail;
}

//methods
displayInfo():void{
    console.log("Student id: ", this.studentId);
    console.log("Student name: ", this.name);
    if(this.email){
        console.log("Student email: ", this.email);
    }else {
        console.log("Student email is not provided");
    }
    console.log("School name: ", Student.schoolName);  //access static property using class name
}

static changeSchoolName(newName:string):void{    //static method
    Student.schoolName = newName;
}
}

//Objects
let student1 = new Student(123, "John");
let student2 = new Student(124, "Scott", "scott@email.com");

student1.displayInfo();
student2.displayInfo();

//change school name
Student.changeSchoolName("Sunrise academy");

//display info after school name change
student1.displayInfo();
student2.displayInfo();