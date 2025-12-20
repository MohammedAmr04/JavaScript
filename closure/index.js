console.log("This is the closure/index.js file.");
// JavaScript is a very function-oriented language.
//  It gives us a lot of freedom.
//  A function can be created at any moment, passed as an argument to another function, and then called from a totally different place of code later.

// We already know that a function can access variables outside of it (“outer” variables).

// But what happens if outer variables change since a function is created?
// Will the function get newer values or the old ones?

// And what if a function is passed along as an argument and called from another place of code, will it get access to outer variables at the new place?

//Code blocks (create a new {...} block) do not create a new function scope.
// So if a variable is declared in a code block using let or const, it is not accessible outside of it.

{
  // do some job with local variables that should not be seen outside

  let message = "Hello"; // only visible in this block

  console.log(message); // Hello
}

// console.log(message); // Error: message is not defined

// We can use this to isolate a piece of code that does its own task, with variables that only belong to it:

{
  // show message
  let message = "Hello";
  console.log(message);
}

{
  // show another message
  let message = "Goodbye";
  console.log(message);
}
// Please note, without separate blocks there would be an error,
// if we use let with the existing variable name:

// show message
// let message = "Hello";
// alert(message);

// show another message
// let message = "Goodbye"; // Error: variable already declared
// alert(message);

// For if, for, while and so on, variables declared in {...} are also only visible inside:

if (true) {
  let phrase = "Hello!";

  alert(phrase); // Hello!
}

// alert(phrase); // Error, no such variable!

// Nested functions
// A function can be created inside another function.
// Such functions are called nested (inner) functions,
//  while the outer function is sometimes called the enclosing function.
// We can use it to organize our code, like this:
function sayHiBye(firstName, lastName) {
  // helper nested function to use below
  function getFullName() {
    return firstName + " " + lastName;
  }

  console.log("Hello, " + getFullName());
  alert("Bye, " + getFullName());
}
// Here the nested function getFullName() is made for convenience.
// It can access the outer variables and so can return the full name.
// Nested functions are quite common in JavaScript.
sayHiBye("John", "Smith");

// Closure
// What’s much more interesting, a nested function can be returned:
// either as a property of a new object or as a result by itself.
// It can then be used somewhere else.
//  No matter where, it still has access to the same outer variables

function makeCounter() {
  let count = 0;

  return function () {
    return count++;
  };
}

let counter = makeCounter();
let counter2 = makeCounter();

console.log(counter()); // 0
console.log(counter()); // 1
console.log(counter()); // 2

console.log(counter2()); // 0
