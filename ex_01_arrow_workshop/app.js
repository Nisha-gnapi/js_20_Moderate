// ===============================
// ORIGINAL FUNCTIONS
// ===============================

function double(n) {
  return n * 2;
}

function greet(name) {
  return "Hello " + name;
}

function sum(a, b, c) {
  return a + b + c;
}

function square(n) {
  let result = n * n;
  console.log(result);
  return result;
}

function getUser() {
  return {
    name: "Vivaan",
    age: 28
  };
}

function isEven(n) {
  return n % 2 === 0;
}

function log(a, b, c) {
  console.log(a, b, c);
}

function noop() {}


// ===============================
// ARROW FUNCTIONS
// ===============================

// implicit return because only one expression exists
const doubleArrow = n => n * 2;

// template literal with implicit return
const greetArrow = name => `Hello ${name}`;

// multiple parameters need parentheses
const sumArrow = (a, b, c) => a + b + c;

// explicit return because multiple statements exist
const squareArrow = n => {
  let result = n * n;
  console.log(result);
  return result;
};

// object literal must be wrapped in parentheses
const getUserArrow = () => ({
  name: "Advika",
  age: 25
});

// boolean expression directly returned
const isEvenArrow = n => n % 2 === 0;

// explicit body because console.log is an action
const logArrow = (a, b, c) => {
  console.log(a, b, c);
};

// empty arrow function
const noopArrow = () => {};


// ===============================
// ARRAY OF ORIGINAL FUNCTIONS
// ===============================

const originalFunctions = [
  () => double(5),
  () => greet("Maya"),
  () => sum(10, 20, 30),
  () => square(4),
  () => getUser(),
  () => isEven(12),
  () => log("Vivaan", "Myra", "Aby"),
  () => noop()
];


// ===============================
// ARRAY OF ARROW FUNCTIONS
// ===============================

const arrowFunctions = [
  () => doubleArrow(5),
  () => greetArrow("Advika"),
  () => sumArrow(10, 20, 30),
  () => squareArrow(4),
  () => getUserArrow(),
  () => isEvenArrow(12),
  () => logArrow("Vivaan", "Myra", "Aby"),
  () => noopArrow()
];


// ===============================
// EXECUTE ORIGINAL FUNCTIONS
// ===============================

console.log("===== ORIGINAL FUNCTIONS =====");

originalFunctions.map(fn => {
  console.log(fn());
});


// ===============================
// EXECUTE ARROW FUNCTIONS
// ===============================

console.log("===== ARROW FUNCTIONS =====");

arrowFunctions.map(fn => {
  console.log(fn());
});


// ===============================
// HIGHER-ORDER FUNCTION
// ===============================

// arrow function returning another arrow function
const makeMultiplier = factor => n => factor * n;


// ===============================
// FUNCTION CALLS
// ===============================

console.log(makeMultiplier(3)(10)); // 30
console.log(makeMultiplier(5)(7));  // 35