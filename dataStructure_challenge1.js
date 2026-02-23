// const game = {
//   team1: 'Bayern Munich',
//   team2: 'Borrussia Dortmund',
//   players: [
//     [
//       'Neuer',
//       'Pavard',
//       'Martinez',
//       'Alaba',
//       'Davies',
//       'Kimmich',
//       'Goretzka',
//       'Coman',
//       'Muller',
//       'Gnarby',
//       'Lewandowski',
//     ],
//     [
//       'Burki',
//       'Schulz',
//       'Hummels',
//       'Akanji',
//       'Hakimi',
//       'Weigl',
//       'Witsel',
//       'Hazard',
//       'Brandt',
//       'Sancho',
//       'Gotze',
//     ],
//   ],
//   score: '4:0',
//   scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
//   date: 'Nov 9th, 2037',
//   odds: {
//     team1: 1.33,
//     x: 3.25,
//     team2: 6.5,
//   },
// };

// const {players:[players1, players2]} = game;

// // const [players1, players2] = game.players;
// // console.log(players1);

// const [gk, ...fieldPlayers] = players1;

// const allPlayers = [...players1, ...players2];

// const players1Final = [...allPlayers, "Thiago", "Coutinho", "Perisic"];

// const {team1, x:draw, team2} = game.odds;

// // console.log(team1, draw, team2);

// function printGoals(...players){
//     console.log(players);
//     console.log(`${palyers.length} goals were scored`);
// }

// team1 < team2 && console.log("Team1 is more likely to win");
// team2 < team1 && console.log("Team2 is more likely to win");

// for (const [i, plr] of game.scored.entries()){
//     console.log(`Goal ${i+1}: ${plr} `);
// }

// const odd_list = Object.values(game.odds);
// let avg_odd = 0;

// for (const odd of odd_list){
//     avg_odd += odd;
// }
// avg_odd /= odd_list.length;

// console.log(`The average odd is ${avg_odd}`);

// for (const)

// function camelCase(string){
//     const x = string.trim().toLowerCase().split("_");
//     out = ""
//     for (let i=0; i<x.length-1; i++){
//         out += x[i] + x[i+1][0].toUpperCase() + x[i+1].slice(1);
//     }
//     console.log(out);
// }

// // camelCase("   first_name");

// function stringSep(...strings){
//     console.log(strings);
//     for( let i=0; i<strings.length; i++){
//         camelCase(strings[i]);
//     }

// }

// stringSep("underscore_case", " first_name", "Some_Variable", " calculate_AGE", "delayed_departure");

const orders = [
  { id: 101, amount: 500, status: "completed" },
  { id: 102, amount: 300, status: "pending" },
];

console.log(orders.some(order => order.status === "completed"))