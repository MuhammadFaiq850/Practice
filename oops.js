// const Car = function(make, speed){

//     this.make = make;
//     this.speed = speed;
// };

// Car.prototype.accelerate = function(){
//     console.log(`${this.speed+10}`);
// }

// Car.prototype.brake = function(){
//     console.log(`${this.speed-5}`);
// }

// const car1 = new Car("BMW", 120);
// car1.accelerate();

// const car2 = new Car("Mercedes", 95);
// car2.brake();


// class CarCl {
//         constructor(make, speed){
//             this.make = make;
//             this.speed = speed;
//         }

//         accelerate() {
//             this.speed += 10;
//             console.log(`${this.make} going at ${this.speed}`);
//         }

//         brake() {
//             speed -= 5;
//             console.log(`${this.make} going at ${this.speed}`);
//         }

//         get speedUS(){
//             return this.speed/1.6;
//         }

//         set speedUS(speed){
//             this.speed = speed*1.6;
//         }
// }

// const car1 = new CarCl("Ford", 120);
// car1.accelerate();

// console.log(car1.speedUS);

// car1.speedUS = 140;
// console.log(car1.speed);



// const Car = function(make, speed){

//     this.make = make;
//     this.speed = speed;
// };

// Car.prototype.accelerate = function(){
//     console.log(`${this.speed+10}`);
// }

// Car.prototype.brake = function(){
//     console.log(`${this.speed-5}`);
// }


// const EV = function(make, speed, charge){
//     Car.call(this, make, speed);
//     this.charge = charge;
// }

// EV.prototype = Object.create(Car.prototype);

// EV.prototype.chargebattery = function(chargeTo){
//     this.charge = chargeTo;
// }

// EV.prototype.accelerate = function(){
//     this.speed += 20;
//     this.charge -= 1 ;
//     console.log(`${this.make} going at ${this.speed}km/h, with charge of ${this.charge}% `);
// }

// const tesla = new EV("Tesla", 120, 23);


// tesla.accelerate();
// tesla.brake();
// tesla.chargebattery(90);
// console.log(tesla.charge);
// tesla.accelerate();


class CarCl {

    constructor(make, speed){
        this.make = make;
        this.speed = speed;
    };

    accelerate(){
        console.log(`${this.speed+10}`);
    }

    brake (){
    console.log(`${this.speed-5}`);
    return this;
    }

}

class EVCl extends CarCl {

    #charge;

    constructor(make, speed, charge){
        super(make, speed);
        this.#charge = charge;
    }

    accelerate(){
        this.speed += 20;
        this.#charge -= 1 ;
        console.log(`${this.make} going at ${this.speed}km/h, with charge of ${this.#charge}% `);
        return this;
    }

    chargebattery(chargeTo){
    this.#charge = chargeTo;
    return this;
    }


}

const rivian = new EVCl("Rivian", 120, 23);

rivian
  .accelerate()
  .accelerate()
  .accelerate()
  .brake()
  .chargebattery(50)
  .accelerate();

