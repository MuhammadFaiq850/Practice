// function getUserCity(user) {
//   return user?.address?.city;
// }

// const user1 = {
//   name: 'Alice',
//   address: { city: 'New York', country: 'USA' }
// };

// const user2 = {
//   name: 'Bob'
// };

// const user3 = null;

// console.log(getUserCity(user1)); // 'New York'
// console.log(getUserCity(user2)); // undefined
// console.log(getUserCity(user3)); // undefined

arr = [17, 21, 23];
str = "";

function printForecast(arr) {
  for (let i = 0; i < arr.length; i++) {
    temp_str = `...${arr[i]}°C in ${i + 1} days`;
    str = str + temp_str;
  }
  console.log(str);
}

printForecast(arr);
