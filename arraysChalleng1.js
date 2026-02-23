// // function checkDogs(dogsJulia, dogsKate) {
// //   let dogsJulia_copy = dogsJulia.slice();
// //   dogsJulia_copy.splice(0, 1);
// //   dogsJulia_copy.splice(-2);
// //   console.log(dogsJulia_copy);

// //   const dogs = dogsJulia_copy.concat(dogsKate);
// //   console.log(dogs);

// //   dogs.forEach((cur, i, dogs) =>
// //     cur >= 3
// //       ? console.log(`Dog number ${i} is an adult and is ${cur} years old`)
// //       : console.log(`Dog number ${i} is still a puppy`),
// //   );
// // }

// // checkDogs([3, 5, 2, 12, 7], [4, 1, 15, 8, 3]);

// // function calcAverageHumanAge(ages){
// //     console.log(ages);
// //     const humanAge = ages.map((cur)=>cur <= 2 ? 2*cur : 16 + cur *4).filter(x=>x>=18);
// //     console.log(humanAge);

// //     const avgAge = humanAge.reduce((acc,curr,i)=> (acc+curr),0)/humanAge.length;
// //     console.log(avgAge)

// // }

// // calcAverageHumanAge([5,2,4,1,15,8,3]);

// const dogs = [
//   { weight: 22, curFood: 250, owners: ["Alice", "Bob"] },
//   { weight: 8, curFood: 200, owners: ["Matilda"] },
//   { weight: 13, curFood: 275, owners: ["Sarah", "John"] },
//   { weight: 32, curFood: 340, owners: ["Michael"] },
// ];

// dogs.forEach(
//   (curr, i, dogs) => (dogs[i].recommendedFood = curr.weight ** 0.75 * 28),
// );
// console.log(dogs);

// dogs.forEach((curr, i, dogs) =>
//   dogs[i].owners.includes("Sarah")
//     ? dogs[i].curFood > dogs[i].recommendedFood
//       ? console.log("The dog is eating too much")
//       : console.log("The dog is eating too little")
//     : console.log('')
// );

// //Dog Arrays that eat too much and too litlle
// let ownersEatTooMuch = [];
// let ownersEatTooLittle = [];

// dogs.forEach((cur)=>cur.curFood > cur.recommendedFood ? ownersEatTooMuch.push(...cur.owners) : ownersEatTooLittle.push(...cur.owners));
// console.log(ownersEatTooMuch, ownersEatTooLittle);

// //Printing owners string
// console.log(`${ownersEatTooMuch.join(" and ")}'s dogs eat too much!`);
// console.log(`${ownersEatTooLittle.join(" and ")}'s dogs eat too little!`);

// // Exact Amount
// console.log(dogs.some(dog=> dog.curFood == dog.recommendedFood));

// // Okay Amount
// console.log(dogs.some(dog=> dog.curFood <=1.10*dog.recommendedFood && dog.curFood >= 0.90 *dog.recommendedFood));

// console.log(dogs.filter(dog=>dog.curFood <=1.10*dog.recommendedFood && dog.curFood >= 0.90 *dog.recommendedFood));

// // const breeds = [
// //   {
// //     breed: 'German Shepherd',
// //     averageWeight: 32,
// //     activities: ['fetch', 'swimming'],
// //   },
// //   {
// //     breed: 'Dalmatian',
// //     averageWeight: 24,
// //     activities: ['running', 'fetch', 'agility'],
// //   },
// //   {
// //     breed: 'Labrador',
// //     averageWeight: 28,
// //     activities: ['swimming', 'fetch'],
// //   },
// //   {
// //     breed: 'Beagle',
// //     averageWeight: 12,
// //     activities: ['digging', 'fetch'],
// //   },
// //   {
// //     breed: 'Husky',
// //     averageWeight: 26,
// //     activities: ['running', 'agility', 'swimming'],
// //   },
// //   {
// //     breed: 'Bulldog',
// //     averageWeight: 36,
// //     activities: ['sleeping'],
// //   },
// //   {
// //     breed: 'Poodle',
// //     averageWeight: 18,
// //     activities: ['agility', 'fetch'],
// //   },
// // ];


const student = {
  name: "Sara",
  rollNo: 101,
  marks: 85
};

for (const [key, value] of Object.entries(student)){
  console.log(`${key}: ${value}`);
}

function countProperties(obj){

  console.log(Object.keys(obj).length);


}

countProperties(student);

const salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
};

console.log(Object.values(salaries).reduce((acc,sum)=>acc+sum,0));

const numbers = {
  a: 10,
  b: 25,
  c: 5,
  d: 40
};

console.log(Object.values(numbers).sort((a,b)=>b-a)[0]);

function hasProperty(obj, key){

  console.log(Object.keys(obj).includes(key));
}

hasProperty({name:"Ali"}, "name");


const user = {
  name: "Ali",
  address: {
    city: "Lahore",
    zip: 54000
  }
};

const {address:{city}} = user;
console.log(city);

const arrObj = Object.fromEntries([["name","Ali"], ["age",22]]);
console.log(arrObj);


// const users = {
//   user1: {age: 20},
//   user2: {age: 30},
//   user3: {age: 40}
// };


// let sum = 0;
// for (const [user, {age}] of Object.entries(users)){
//   sum += age;
// }
// console.log(sum);

// const users = [
//   {name:"Ali"},
//   {name:"Sara"}
// ];

// users.forEach((curr, i, users)=>curr.active=true);
// console.log(users);


const users = [
  {name:"Ali", age:22},
  {name:"Sara", age:25},
  {name:"John", age:30}
];

users.forEach(curr => curr.name=="Sara"? console.log(curr): null);


console.log(...users.filter(user => user.name == "Sara"));