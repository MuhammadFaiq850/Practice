// const users = [
//   {
//     id: 1,
//     name: "Ali",
//     age: 22,
//     isActive: true,
//     orders: [
//       { id: 101, amount: 500, status: "completed" },
//       { id: 102, amount: 300, status: "pending" },
//     ],
//   },
//   {
//     id: 2,
//     name: "Sara",
//     age: 25,
//     isActive: false,
//     orders: [{ id: 103, amount: 700, status: "completed" }],
//   },
//   {
//     id: 3,
//     name: "John",
//     age: 30,
//     isActive: true,
//     orders: [],
//   },
// ];

///////////////////////////////////////////Exercise 1///////////////////////////////////////////
// const revenue = users.map((curr)=>curr.orders.filter((ord)=>ord.status==="completed")).flat().reduce((acc, sum)=>sum.amount+acc,0);
// console.log(revenue);

///////////////////////////////////////////Exercise 2///////////////////////////////////////////
// const topCustomer = users.map((curr) => ({
//   name: curr.name,
//   totalSpent: curr.orders
//     .filter((order) => order.status === "completed")
//     .reduce((sum, order) => sum + order.amount, 0),
// })).reduce((max, user)=> user.totalSpent>max.totalSpent?user:max,{"name":null, "totalSpent":0});
// console.log(topCustomer);

///////////////////////////////////////////Exercise 3///////////////////////////////////////////
// users.forEach((user)=>user.totalSpent = user.orders.filter((order) => order.status === "completed")
//     .reduce((sum, order) => sum + order.amount, 0));
// // console.log(users);

///////////////////////////////////////////Exercise 5///////////////////////////////////////////

// const flattened = users.map((curr, i)=>({orderId : curr.orders.map(order=>order.id), userId : curr.id, amount: curr.orders.map(order=>order.amount)}));
// console.log(flattened);

///////////////////////////////////////////Exercise 6///////////////////////////////////////////

// const compTran = users.filter(curr=> curr.isActive == false && curr.orders.some(order=>order.status ==="completed"));
// console.log(compTran)

///////////////////////////////////////////Exercise 7///////////////////////////////////////////

// const lookupMap = new Map( users.map((curr,i,users)=> ([curr.id, {name:curr.name, age:curr.age}])));
// console.log(lookupMap);

///////////////////////////////////////////Exercise 8///////////////////////////////////////////

// const orderStatus = {completed:[],pending:[]};
// users.forEach(curr=> curr.orders.forEach(order=> order.status==="completed"?orderStatus.completed.push(order):orderStatus.pending.push(order)))
// console.log(orderStatus);

///////////////////////////////////////////Exercise 10///////////////////////////////////////////

// const orders = [
//   { id: 101, userId: 1, amount: 500 },
//   { id: 102, userId: 2, amount: 700 }
// ];

// const jointOrders = orders.map((curr)=>)

// const Person = function (firstName, birthYear){
//   this.firstName = firstName;
//   this.birthYear = birthYear;
// }

// Person.prototype.calcAge = function(){console.log( 2037- this.birthYear)};

// const Student = function(firstName, birthYear, course){
//   Person.call(this, firstName, birthYear);
//   this.course = course;
// }

// Student.prototype = Object.create(Person.prototype);

// Student.prototype.introduce = function(){console.log(`My name is ${this.firstName} and I study ${this.course}`)};

// const mike = new Student("Mike", 2020, "Computer Science");
// mike.introduce();

// const getCountryData = function (country) {
//   fetch(`https://restcountries.com/v3.1/name/${country}`)
//     .then((response) => {
//       // console.log(response);
//       return response.json();
//     })
//     .then((data) => {
//       console.log(data[0].borders[0, 1]);
//       // return data;
//     });
// };

// getCountryData('usa');

// const lotteryPromise = new Promise(function (resolve, reject) {
//   console.log("Lottery draw is happening");
//   setTimeout(() => {
//     if (Math.random()>=0.5){
//       resolve('You win');
//     }
//     else{
//       reject("You lost Money");
//     }

//   }, 2000);
// })

// lotteryPromise.then(res => console.log(res)).catch(err => console.error(err));

/*                        *****************************************************************************************************                */

// console.log("Start");
// setTimeout(() => console.log("Timer Done"), 2000);
// console.log("End");

// End prints before the Timer Done because End is being printed synchronously and Timer done is printed asynchronously. the callback waits in the callback
// queue until the call stack is empty

/*                        *****************************************************************************************************                */

// function step1(){
//   console.log('Step 1');
//   setTimeout(step2, 1000);
// }

// function step2(){
//   console.log('Step 2');
//   setTimeout(step3, 1000);
// }

// function step3(){
//   console.log('Step 3');
// }

// step1();

/*                        *****************************************************************************************************                */

// const wait = function (seconds) {
//  return new Promise(function (resolve, reject) {
//     setTimeout(() => {resolve("Success!");}, seconds * 1000);

//   });

// };

// wait(2).then((msg) => console.log(`${msg} 2 seconds passed`));

/*                        *****************************************************************************************************                */

// const lotteryPromise = function () {
//   return new Promise((resolve, reject) => {
//     console.log("Finding Lottery")
//     setTimeout(() => {
//       if (Math.random() > 0.5) {
//         resolve("You Win");
//       } else {
//         reject("You Lose");
//       }
//     }, 2000);
//   });
// };

// lotteryPromise().then((x)=>console.log(x)).catch((err)=>console.error(err))

/*                        *****************************************************************************************************                */

// const wait = function (seconds) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve();
//     }, seconds*1000);
//   });
// };

// wait(1)
//   .then(() => {
//     console.log(`1 second passed`);
//     return wait(1);
//   })
//   .then(() => {
//     console.log(`2 seconds passed`);
//     return wait(1);
//   })
//   .then(() => {
//     console.log(`3 seconds passed`);
//     return wait(1);
//   });

/*                        *****************************************************************************************************                */

// function getUserDataPromise(id) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve({ id, name: "User " + id });
//     }, 1000);
//   });
// }

/*                        *****************************************************************************************************                */

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((res) => res.json())
//   .then((data) => console.log(data.map((curr) => curr.name)))
//   .catch((err) => console.log(err));

/*                        *****************************************************************************************************                */

// const UserId = 1;

// fetch(`https://jsonplaceholder.typicode.com/users/${UserId}`)
//   .then((res) => {
//     if (!res.ok) {
//       throw new Error("User Not Found");
//     }
//     return res.json()
//     }
//   )
//   .then((data) => {
//    console.log(data)
//    return fetch(`https://jsonplaceholder.typicode.com/posts?userId=${UserId}`);
//     }
//   )
//   .then((res) => {
//     if (!res.ok) {
//       throw new Error("Nothing posted by this user");
//     }
//     return res.json();
//   })
//   .then((data) => console.log(data.map((curr)=>{return curr.title})))
//   .catch((err) => console.log(err));

/*                        *****************************************************************************************************                */

// const UserId = 1;

// (async function () {
//   try {
//     const res = await fetch(
//       `https://jsonplaceholder.typicode.com/users/${UserId}`,
//     );
//     if (!res.ok) {
//       throw new Error("User Not Found");
//     }

//     const data = await res.json();
//     console.log(data);

//     const posts = await fetch(
//       `https://jsonplaceholder.typicode.com/posts?userId=${UserId}`,
//     );

//     if (!posts.ok) {
//       throw new Error("Nothing posted by this user");
//     }

//     const jposts = (await posts.json()).map((curr)=>curr.title);
//     console.log(jposts);
//   }

//   catch (error) {
//     console.error(error);
//   }
// })();

/*                        *****************************************************************************************************                */

// async function whereAmI(lat, lng) {
//   try {
//     let location = await fetch(
//       `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
//     );
//     if (!location.ok) {
//       throw new Error("Error fetching location from API");
//     }
//     location = await location.json();
//     console.log(`You are in ${location.city}, ${location.countryName} `);
//   } catch (error) {
//     console.log(error);
//   }
//   finally{
//     console.log('Done');
//   }
// }

// whereAmI(52.508, 13.381);
// whereAmI(19.037, 72.873);
// whereAmI(-33.933, 18.474);

/*                        *****************************************************************************************************                */


// const lat = 52.508;
// const lng = 13.381; 
// const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`;

// async function getJSON(url, errorMsg = "Something went wrong") {
//   try {
//     const res = await fetch(url);
//     if(!res.ok){
//       throw new Error("Error occurred while fetching")
//     }
//     const data = await(res.json());
//     // console.log(data);
//     return data;

//   } catch (error) {
//     console.error(error);
//   }
// }

// // getJSON(url);

// const data = await Promise.all([
//   getJSON(`https://restcountries.com/v3.1/name/pakistan`) ,
//   getJSON(`https://restcountries.com/v3.1/name/usa`),
//   getJSON(`https://restcountries.com/v3.1/name/portugal`)
// ])


// const data = await Promise.all([
//   console.log(getJSON(`https://restcountries.com/v3.1/name/pakistan`).slice().pop()) ,
//   getJSON(`https://restcountries.com/v3.1/name/usa`),
//   getJSON(`https://restcountries.com/v3.1/name/portugal`)
// ])



// 1. Create an array 'events' of the different game events that happened (no duplicates)
// 2. After the game has finished, is was found that the yellow card from minute 64 was unfair. So remove this event from the game events log.
// 3. Print the following string to the console: "An event happened, on average, every 9 minutes" (keep in mind that a game has 90 minutes)
// 4. Loop over the events and log them to the console, marking whether it's in the first half or second half (after 45 min) of the game, like this:
//       [FIRST HALF] 17: ⚽️ GOAL

// GOOD LUCK 😀
// */

// const gameEvents = new Map([
//   [17, '⚽️ GOAL'],
//   [36, '🔁 Substitution'],
//   [47, '⚽️ GOAL'],
//   [61, '🔁 Substitution'],
//   [64, '🔶 Yellow card'],
//   [69, '🔴 Red card'],
//   [70, '🔁 Substitution'],
//   [72, '🔁 Substitution'],
//   [76, '⚽️ GOAL'],
//   [80, '⚽️ GOAL'],
//   [92, '🔶 Yellow card'],
// ]);




// console.log([...new Set(gameEvents.values())]);

// gameEvents.delete(64);
// console.log(gameEvents);

// console.log(`An event happened, on average, every ${Math.ceil(90/([...gameEvents.values()].length))} minutes`);

// for (const [min, event] of gameEvents){
//   min < 45 ? console.log(`[FIRST HALF] ${min}: ${event}`):console.log(`[SECOND HALF] ${min}: ${event}`);
// }


// using array method in javascript i want to check if this array contains "completed or not
// const orders = [
//   { id: 101, amount: 500, status: "completed" },
//   { id: 102, amount: 300, status: "pending" },
// ];


// console.log(orders.some((curr)=>{return curr.status === "completed"}))

// console.log(orders.filter((curr)=>{return curr.status === "completed"}))

// const user = {
//   name: "Ali",
//   address: {
//     city: "Lahore",
//     zip: 54000
//   }
// };

// user.address.country = "Pakistan";
// console.log(user);

// const users = [
//   {name:"Ali"},
//   {name:"Sara"}
// ];

// users.forEach((curr)=>curr.active = true);
// console.log(users);


const users = [
  {
    id: 1,
    name: "Ali",
    age: 22,
    isActive: true,
    orders: [
      { id: 101, amount: 500, status: "completed" },
      { id: 102, amount: 300, status: "pending" }
    ]
  },
  {
    id: 2,
    name: "Sara",
    age: 25,
    isActive: false,
    orders: [
      { id: 103, amount: 700, status: "completed" }
    ]
  },
  {
    id: 3,
    name: "John",
    age: 30,
    isActive: true,
    orders: []
  }
];


// const x = users.flatMap((curr)=>curr.orders.filter(order=> order.status ==="completed")).reduce((acc, sum)=> acc + sum.amount, 0);
// console.log(x);

// const x = users.flatMap((curr)=>curr.orders.filter(order=> order.status ==="completed"))
// const x = users.map((curr)=>curr.orders.filter(order=> order.status ==="completed"));
// console.log(x);

// users.forEach((curr)=> curr.totalSpent = curr.orders.reduce((acc,curr)=>curr.status ==="completed"?acc+curr.amount:acc+0,0));
// console.log(users);


// const x= users.filter((curr)=> curr.isActive && curr.orders.some((order)=>order.status==="completed"));
// console.log(...x);

// const x= users.flatMap((curr)=> curr.orders);
// console.log(x);

// const x= users.map((curr)=>{return {OrderId: curr., userId: curr.id, amount:curr.orders.amount}});
// console.log(x);


// const x= users.map((curr)=>curr.orders.flatMap((order)=>{return {OrderId: order.id, userId: curr.id, amount:order.amount}})).flat();
// console.log(x);


// function outer(){
//   let x = 0;
//   return function inside(){
//     x++;
//     console.log(x);
//   }
// }

// const y = outer();
// y();
// y();

// let arr = [1,2,3,4,5];
// console.log( arr.filter(x=>x%2==0));

// class Person{
//   constructor(name, age){
//     this.name = name;
//     this.age = age;
//   }

//   greet(){
//     console.log(`Hello my name is ${this.name}`);
//   }
// }


// class Student extends Person{
//   constructor(name, age, course){
//     super(name, age);
//     this.course = course;
//   }
// }

// const Faiq = new Student("Faiq", 23);
// Faiq.greet();

//  function Person(name, age){
//     this.name = name;
//     this.age = age;
//   }

//   Person.prototype.greet = function (){
//     console.log(`Hello my name is ${this.name}`);
//   }

//   function Student(name, age, course){
//     Person.call (this, name, age );
//     this.course = course;

//   }
//   Student.prototype = Object.create(Person.prototype);

//   const Faiq = new Student("Faiq", 23);
// Faiq.greet();


// function reverseWords(str) {
//   let x =[];
//   let arr = str.split(" ")
//   for (let i=arr.length; i > 0; i--){
//     x.push(arr[i-1]);

//   }
//   console.log(x);
//   let new_str = x.join(" ");
//   console.log(new_str);
// }

// reverseWords("I love JavaScript");


// function removeDuplicates(arr) {
//   let x = [...new Set(arr)];
//   console.log(x);
// }

// removeDuplicates([1,2,2,3,4,4,5]);

// obj = {"a":1,"b":2,"c":3 };

// obj.d = 4;
// obj["e"]=5;

// console.log(obj["d"]);
// console.log(obj);


// function wait(num){
//  return new Promise((resolve, reject)=>{
//     setTimeout(() => {
//       resolve("Done!")
//     }, num*1000);
//   })
// }

// wait(1).then(x=>{console.log(`1 second has passed ${x}`); return wait(1)}).then(y=>console.log(`2 second has passed ${y}`))


function countOccurrences(arr) {
  return arr.reduce((acc, curr) => {
    acc[curr] = (acc[curr] || 0) + 1;
    return acc;
  }, {});
}

console.log(countOccurrences(["a","b","a","c","b","a"]));

// function getMaxKey(obj) {
//   return Object.entries(obj).reduce((max, current) => {
//     return current[1] > max[1] ? current : max;
//   })[0];
// }

// console.log(getMaxKey(obj));
