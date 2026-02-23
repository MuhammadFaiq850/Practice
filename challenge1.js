// const mark_height = 1.69;
// const john_height = 1.95;

// const mark_weight = 78;
// const john_weight = 92;

// function BMICalc(mass, height){
//     let BMI = mass / (height * height);
//     return BMI;
// }

// let mark_BMI = BMICalc(mark_weight, mark_height).toFixed(2);
// let john_BMI = BMICalc(john_weight, john_height).toFixed(2);

// let markHigherBMI = mark_BMI > john_BMI ? true : false;

// if (markHigherBMI){
//     console.log(`Mark's BMI(${mark_BMI}) is higher than John's(${john_BMI})`);
// }
// else{
//     console.log(`John's BMI(${john_BMI}) is higher than Mark's(${mark_BMI})`);
// }

// let bill = 275;
// let tip = (bill>=50 && bill<=300) ? (bill*0.15) : (bill*0.20);
// let total_val = bill + tip;

// console.log(`The bill was ${bill}, the tip was ${tip}, and the total value is ${total_val}`);

arr = [17, 21, 23];
str = "";

function printForecast(arr){
for (let i = 0; i < arr.length; i++) {
    temp_str = `...${arr[i]} in ${i+1} days`;
    str = str + temp_str;
}
}

printForecast(arr);