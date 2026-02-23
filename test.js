//Closure

// function outer(){
//     let count = 0;
//    return function inner(){
//         count = count +1;
//         console.log(count);
//     }
// }

// const close = outer();
// close();
// close();

// console.dir(close);
// console.dir(outer)

//Constructor Function

// const Person = function(name, age){

//     this.name = name;
//     this.age = age;

// }

// Person.prototype.greet = function() {
//     console.log(`Hello! My name is ${this.name}`);
// };

// const Faiq = new Person("Faiq", 23);
// console.log(Faiq);
// Faiq.greet();

//Class

// class Person {
//     constructor(name, age){
//         this.name = name;
//         this.age = age;
//     }

//     greet(){
//         console.log(`Hello! my name is ${this.name}`);
//     }
    

// }

//  const Faiq = new Person("Faiq", 23);
//  Faiq.greet();

// Lookup Via Prototype in Classes

// class Person {
//     constructor(name, age){
//         this.name = name;
//         this.age = age;
//     }

//     greet(){
//         console.log(`Hello! my name is ${this.name}`);
//     }
// }

// class Student extends Person{
//     constructor(name, age, course){
//         super(name, age);
//         this.course = course;
//     }

//     subject(){
//         console.log(`I study ${this.course}`);
//     }
// }

//  const Faiq = new Student("Faiq", 23, "English");
//  Faiq.greet();
//  Faiq.subject();

// Lookup Via Prototype using Constructor Function

// const Person = function(name, age){

//     this.name = name;
//     this.age = age;

// }

// Person.prototype.greet = function() {
//     console.log(`Hello! My name is ${this.name}`);
// };

// const Student = function(name, age, course){
//     Person.call(this, name, age);
//     this.course = course;
// }

// Student.prototype = Object.create(Person.prototype);

// Student.prototype.subject = function() {
//     console.log(`I study ${this.course}`);
// };



//  const Faiq = new Student("Faiq", 23, "English");
//  Faiq.greet();
//  Faiq.subject();


function maxkey(obj) {
    Object.entries(obj).reduce((max, curr)=>{return curr[1]>max[1]?curr:max},{})[0];
    
}

j = {"a":1,"b":2,"c":3 };

console.log(maxkey(j));;