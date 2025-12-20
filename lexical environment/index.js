console.log("this is lexical environment example");

// In JavaScript, every running function, code block {...},
// and the script as a whole have an internal (hidden)
// associated object known as the Lexical Environment.

// the Lexical Environment object consists of two parts:

// Environment Record – an object that stores all local variables as its properties (and some other information like the value of this).
// A reference to the outer lexical environment, the one associated with the outer code.
// A “variable” is just a property of the special internal object, Environment Record.
// “To get or change a variable” means “to get or change a property of that object”.

let phrase = "Hello"; // global lexical environment = { phrase: "Hello", outer: null }

// On the picture above, the rectangle means Environment Record (variable store) and the arrow means the outer reference.
// The global Lexical Environment has no outer reference, that’s why the arrow points to null.
{
  //local lexical environment = { , outer: null }
  let phrase; // local lexical environment = { phrase: undefined , outer: null }
  phrase = "World"; // local lexical environment = { phrase: "World" , outer: null }
  phrase = "Hello World"; // local lexical environment = { phrase: "Hello World" , outer: null }
  console.log(phrase); // Hello World
}

// “Lexical Environment” is a specification object:
// it only exists “theoretically” in the language specification to describe how things work.
//  We can’t get this object in our code and manipulate it directly.

// JavaScript engines also may optimize it,
// discard variables that are unused to save memory and perform other internal tricks,
// as long as the visible behavior remains as described.

// A function is also a value, like a variable.
// So, when a function is created, it gets a reference to the Lexical Environment
// where it was created in order to access outer variables later when it is called.

{
  // lexical environment  => { name: uninitialized,displayName:function , outer: Global Lexical Environment }
  let name = "Mozilla"; // name is a local variable created by makeFunc
  // lexical environment  => { name: "Mozilla", displayName:function , outer: Global Lexical Environment }
  displayName("Hello"); // Hello Mozilla

  function displayName(greet) {
    // displayName() is the inner function, a closure
    // lexical environment  => { greet: uninitialized , outer → Block Lexical Environment (where name = "Mozilla") }
    console.log(`${greet} ${name}`); // use variable declared in the parent function
    // lexical environment  => { greet: "Hello" , outer → Block Lexical Environment (where name = "Mozilla") }
    // lexical environment  => { greet: "Hello" , outer: name: "mozilla"}
  }
}
