// 1-The function sayHi uses an external variable name.
//  When the function runs, which value is it going to use?
{
  let name = "John";

  function sayHi() {
    console.log("Hi, " + name);
  }

  name = "Pete";

  sayHi(); // what will it show: "John" or "Pete"?
  // answer: "hi pete"
}

// 2-The function makeWorker below makes another function and returns it.
//  That new function can be called from somewhere else.
//Will it have access to the outer variables from its creation place, or the invocation place, or both?

{
  function makeWorker() {
    let name = "Pete";

    return function () {
      console.log(name);
    };
  }

  let name = "John";

  // create a function
  let work = makeWorker();

  // call it
  work(); // what will it show?
  // answer: "Pete"
}
//Here we make two counters: counter and counter2 using the same makeCounter function.

// Are they independent? What is the second counter going to show? 0,1 or 2,3 or something else?

function makeCounter() {
  let count = 0;

  return function () {
    return count++;
  };
}

let counter = makeCounter();
let counter2 = makeCounter();

alert(counter()); // 0
alert(counter()); // 1

alert(counter2()); // ?
alert(counter2()); // ?

// answer 0 , 1

//Here a counter object is made with the help of the constructor function.

// Will it work? What will it show?

{
  function Counter() {
    let count = 0;

    this.up = function () {
      return ++count;
    };
    this.down = function () {
      return --count;
    };
  }

  let counter = new Counter();

  alert(counter.up()); // ?
  alert(counter.up()); // ?
  alert(counter.down()); // ?

  // answer 1 , 2 , 1
}

//Look at the code. What will be the result of the call at the last line?

{
  let phrase = "Hello";

  if (true) {
    let user = "John";

    function sayHi() {
      alert(`${phrase}, ${user}`);
    }
  }

  sayHi();
  // The result is an error
  // explain:
  //The function sayHi is declared inside the if, so it only lives inside it. There is no sayHi outside.
}

//Write function sum that works like this: sum(a)(b) = a+b.

// Yes, exactly this way, using double parentheses (not a mistype).

{
  function sum(a) {
    return function (b) {
      return a + b;
    };
  }
  sum(1)(2); // 3
  sum(5)(-1); // 4
}

// What will be the result of this code?

{
  let x = 1;

  function func() {
    console.log(x); //  ReferenceError: Cannot access 'x' before initialization

    let x = 2;
  }

  func();
  // the result is error
  //     In this example we can observe the peculiar difference between a “non-existing” and “uninitialized” variable.

  // As you may have read in the article Variable scope, closure, a variable starts in the “uninitialized” state from the moment when the execution enters a code block (or a function). And it stays uninitalized until the corresponding let statement.

  // In other words, a variable technically exists, but can’t be used before let.

  // The code above demonstrates it.
  // the local variable x is known to the engine from the beginning of the function,
  // but "uninitialized" (unusable) until let ("dead zone")
  // hence the error
  // This zone of temporary unusability of a variable (from the beginning of the code block till let) is sometimes called the “dead zone”.
}

/* .. your code for inBetween and inArray */
let arr = [1, 2, 3, 4, 5, 6, 7];
function inBetween(valueOne, valueTwo) {
  return function (item) {
    return item >= valueOne && item <= valueTwo;
  };
}
function inArray(array) {
  return function (item) {
    return array.includes(item);
  };
}
alert(arr.filter(inBetween(3, 6))); // 3,4,5,6
alert(arr.filter(inArray([1, 2, 10]))); // 1,2

// We’ve got an array of objects to sort:

{
  let users = [
    { name: "John", age: 20, surname: "Johnson" },
    { name: "Pete", age: 18, surname: "Peterson" },
    { name: "Ann", age: 19, surname: "Hathaway" },
  ];
  function byField(field) {
    return function (a, b) {
      return a[field] > b[field] ? 1 : -1;
    };
  }
  // now sort by name
  users.sort(byField("name"));
  console.log(users);
  // now sort by age
  users.sort(byField("age"));
  console.log(users);
}

function makeArmy() {
  let shooters = [];

  let i = 0;
  while (i < 10) {
    let shooter = function () {
      // create a shooter function,
      alert(i); // that should show its number
    };
    shooters.push(shooter); // and add it to the array
    i++;
  }

  // ...and return the array of shooters
  return shooters;
}

let army = makeArmy();

// all shooters show 10 instead of their numbers 0, 1, 2, 3...
army[0](); // 10 from the shooter number 0
army[1](); // 10 from the shooter number 1
army[2](); // 10 ...and so on.
