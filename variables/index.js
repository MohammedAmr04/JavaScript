// A variable is a “named storage” for data.
// We can use variables to store goodies, visitors, and other data.

{
  let message; // Declare a variable named 'message'
  message = "Hello, World!"; // Assign a string value to the variable
  console.log(message); // Output: Hello, World!
}
// We can also declare and assign a variable in one line.
let numberOfVisitors = 5; // Declare and assign a variable
console.log(numberOfVisitors); // Output: 5

// We can also declare multiple variables in one line.
{
  let user = "John",
    age = 25,
    message = "Hello";
  console.log(user); // Output: John
  console.log(age); // Output: 25
  console.log(message); // Output: Hello
}
// In older scripts, you may also find another keyword: var instead of let:

{
  var oldVariable = "I am old school!";
  console.log(oldVariable); // Output: I am old school!
  // The var keyword is almost the same as let.
  // It also declares a variable but in a slightly different, “old-school” way.
}

// However, it's recommended to use let (or const) in modern JavaScript for better block scoping.
{
  const pi = 3.14; // Declare a constant variable
  console.log(pi); // Output: 3.14
}

// variable naming rules and conventions
// There are two limitations on variable names in JavaScript:

// The name must contain only letters, digits, or the symbols $ and _.
// The first character must not be a digit.
{
  let userName;
  let test123;
}
// When the name contains multiple words, camelCase is commonly used.
// That is: words go one after another, each word except first starting with a capital letter: myVeryLongName.

{
  let myVeryLongName = "Camel Case Example";
  console.log(myVeryLongName); // Output: Camel Case Example
}

// Examples of incorrect variable names:
// let 1stUser; // Error: cannot start with a digit
// let user-name; // Error: hyphen is not allowed
// let let; // Error: 'let' is a reserved keyword

// Non-Latin letters are allowed, but not recommended
// It is possible to use any language, including Cyrillic letters,
//     Chinese logograms and so on, like this:

let имя = "...";
let 我 = "...";
// Technically, there is no error here.Such names are allowed,
// but there is an international convention to use English in variable names.
// Even if we’re writing a small script, it may have a long life ahead.
// People from other countries may need to read it sometime.

// Uppercase constants
// There is a widespread practice to use constants as aliases for difficult-to-remember values that are known before execution.

// Such constants are named using capital letters and underscores.

// For instance, let’s make constants for colors in so-called “web” (hexadecimal) format:

{
  const COLOR_RED = "#F00";
  const COLOR_GREEN = "#0F0";
  const COLOR_BLUE = "#00F";
  const COLOR_ORANGE = "#FF7F00";

  // ...when we need to pick a color
  let color = COLOR_ORANGE;
  alert(color); // #FF7F00
}

// Name things right
// Talking about variables, there’s one more extremely important thing.

// A variable name should have a clean, obvious meaning, describing the data that it stores.

// Variable naming is one of the most important and complex skills in programming. A glance at variable names can reveal which code was written by a beginner versus an experienced developer.

// In a real project, most of the time is spent modifying and extending an existing code base rather than writing something completely separate from scratch. When we return to some code after doing something else for a while, it’s much easier to find information that is well-labelled. Or, in other words, when the variables have good names.

// Please spend time thinking about the right name for a variable before declaring it. Doing so will repay you handsomely.

// Some good-to-follow rules are:

// Use human-readable names like userName or shoppingCart.
// Stay away from abbreviations or short names like a, b, and c, unless you know what you’re doing.
// Make names maximally descriptive and concise.
// Examples of bad names are data and value.
// Such names say nothing. It’s only okay to use them if the context of the code makes it exceptionally obvious which data or value the variable is referencing.
// Agree on terms within your team and in your mind.
// If a site visitor is called a “user” then we should name related variables currentUser or newUser instead of currentVisitor or newManInTown.
