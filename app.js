

// const user = {
//     name: "Muddassir",
//     greet() {
//         console.log("Hello,", this.name);
//     }
// };

// console.log("Normal method call:");
// user.greet(); 


// console.log("Assign method to variable and call:");
// const looseGreet = user.greet;
// looseGreet(); 


// console.log("Fix context using call:");
// looseGreet.call(user); 


// function calculateTotal(a, b, c) {
//     console.log(`a=${a}, b=${b}, c=${c}`);
//     return a + b + c;
// }

// let result1 = calculateTotal.call(null, 2, 4, 6);
// console.log("Result:", result1);



// let result2 = calculateTotal.apply(null, [1, 3, 5]);
// console.log("Result:", result2);








// const user = {
//     name: "Muddassir",
//     score: 95,
//     showScore(prefix) {
//         console.log(`${prefix} Name: ${this.name}, Score: ${this.score}`);
//     }
// }

// setTimeout(user.showScore, 1000, "WITHOUT bind →");


// const boundShowScore = user.showScore.bind(user);
// setTimeout(boundShowScore, 2000, "WITH bind →");

// const anotherUser = {
//     name: "Ali",
//     score: 88
// };

// const permanentlyBound = user.showScore.bind(user);

// setTimeout(permanentlyBound, 3000, "Still user →");
// setTimeout(permanentlyBound.bind(anotherUser), 4000, "Attempt rebind →");






// function createCounter() {
//     let count = 0; 

//     console.log("Initial count =", count);

//     return function () {
//         count++;
//         console.log("Current count =", count);
//         return count;
//     };
// }

// const counterA = createCounter();

// counterA(); 
// counterA(); 
// counterA(); 





// function createCounter(name) {
//     let count = 0; 

//     return function () {
//         count++;
//         console.log(`${name} count:`, count);
//     };
// }


// const counterA = createCounter("A");
// const counterB = createCounter("B");


// counterA();
// counterA();

// counterB(); 
// counterA(); 

// counterB();
// counterB();





// function Student(name, age) {
    
//     this.name = name;
//     this.age = age;
//     this.scores = [];
// }

// Student.prototype.addScore = function (score) {
//     this.scores.push(score);
// };
  
//   Student.prototype.getAverage = function () {
//     return this.scores.reduce((a, b) => a + b, 0) / this.scores.length;
// };

// const s1 = new Student("Ali", 15);
// const s2 = new Student("Sara", 16);

// s1.addScore(80);
// s1.addScore(90);

// s2.addScore(70);

// console.log(s1.scores); 
// console.log(s2.scores); 




// class ActionBox {
//     constructor(name) {
//       this.name = name;
//     }
  

//     greet() {
//       return `Hello from ${this.name}`;
//     }
  
    
//     runAction(actionFn) {
//       console.log("Running action:");
//       console.log(actionFn());
//     }
  
    
//     getLogger() {
//       return () => `Logger from ${this.name}`;
//     }
//   }
  
  
//   const box = new ActionBox("ES6Class");
  
  
//   const storedMethod = box.greet.bind(box);
//   console.log("Stored Method:", storedMethod());
  
  
//   box.runAction(storedMethod);
  
  
//   const returnedFn = box.getLogger();
//   console.log("Returned Function:", returnedFn());







// class Vehicle {
//     constructor(name) {
//       this.name = name;
//     }
  
//     start() {
//       return `${this.name}: Vehicle is starting`;
//     }
// }

// class Car extends Vehicle {
//     constructor(name, brand) {
//       super(name); 
//       this.brand = brand;
//     }
  
    
//     start() {
//       const parentMessage = super.start(); 
//       return `${parentMessage} → Car brand: ${this.brand}`;
//     }
//   }

//   class Bike extends Vehicle {
//     start() {
//       return `${this.name}: Bike starts with kick`;
//     }
//   }


//   const vehicles = [
//     new Vehicle("Generic Vehicle"),
//     new Car("My Car", "Toyota"),
//     new Bike("My Bike")
//   ];
  
//   vehicles.forEach(v => {
//     console.log(v.start());
//   });









// function normalFunction() {
//   console.log("Inside normal function (sync)");
// }

// setTimeout(() => {
//   console.log("setTimeout callback (async)");
// }, 0);

// normalFunction();

// console.log("After normal function (sync)");

// setTimeout(() => {
//   console.log("Second setTimeout callback (async)");
// }, 0);








// function asyncTask(name, input, delay, callback, level = 0) {
//     setTimeout(() => {
//         const timestamp = new Date().toLocaleTimeString();
//         const output = input + 1; 
//         console.log(
//             `${'  '.repeat(level)}[Level ${level}] ${name} completed at ${timestamp}. Input: ${input}, Output: ${output}`
//         );
//         callback(output);
//     }, delay);
// }


// function startCallbackHell() {
//     asyncTask("Task 1", 0, 1000, (result1) => {
//         asyncTask("Task 2", result1, 1500, (result2) => {
//             asyncTask("Task 3", result2, 1200, (result3) => {
//                 asyncTask("Task 4", result3, 800, (result4) => {
//                     asyncTask("Task 5", result4, 1000, (finalResult) => {
//                         console.log(`Final result after all tasks: ${finalResult}`);
//                     }, 4);
//                 }, 3);
//             }, 2);
//         }, 1);
//     }, 0);
// }


// startCallbackHell();








// function taskStepPromise(message, delay) {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             console.log(message);
//             resolve();
//         }, delay);
//     });
// }

// taskStepPromise("Step 1 complete", 1000)
//     .then(() => taskStepPromise("Step 2 complete", 1000))
//     .then(() => taskStepPromise("Step 3 complete", 1000))
//     .then(() => console.log("All steps done with Promises"))
//     .catch((err) => console.error("Error:", err));


