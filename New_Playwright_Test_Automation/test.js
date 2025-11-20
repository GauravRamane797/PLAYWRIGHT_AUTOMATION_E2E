 // Functions is Javascript
 //  Q1 What is function declaration?
 function square(num){
     return num **2
 }
//  *******************************

 const { reverse } = require("dns")

 // Q2 - What is function expression ? annonymous function ?
 const square = function(num){
         return num **2
     }
//  *******************************

 // Q3 - What are first class functions?
 // Functions can be treated as a variable, can be passed to another function, can be used, manipulated and returned from function just the way variable can do.
 function square(num){
     return num * num;
 }

 function displaySquare(fn){
     console.log("Square is " + fn(5));
 }

 displaySquare(square)
//  *******************************

 // Q4 - What is IIFE?
 // Immediately Invoked Function Expression
 (function square(num){
     return num **2
 })(5)
 (function square(num){
     console.log(num **2)
 })(5)
//  *******************************

//  Q5 - IIFE - O/P Based Question?
 (function(x){
     return (function(y){
         console.log(x);
     })(2);
 })(1);
 // answer is => 1// 2 is not used

// Closure: The ability of a function to access variables and functions that are lexically out of its scope are called closures
// *******************************

//  Q6 - Function Scope

// *******************************

//  Q7 - Function Scope - O/P Based Question
 for (let i = 0; i < 5; i++){
     setTimeout(function (){ 
         console.log(i);
     }, i * 1000);
 }

 for (var i = 0; i < 5; i++){
     setTimeout(function (){
         console.log(i);
     }, i * 1000);
 }
//  *******************************

//  Q8 - Function Hoisting
//  Function hoisting is a JavaScript behavior where function declarations are moved to the top of their containing scope during the compilation phase, before the code is executed. This allows you to call functions before they appear to be defined in your code.
//  Function declaration are hoisted
//  Function expressions are not hoisted
// 
//  This works fine due to hoisting
 calculateArea(5, 10); // Output: 50

 function calculateArea(width, height) {
   console.log(width * height);
 }

//  Works - function declaration is hoisted
 func1(); // Output: "Function 1"

//  Error - function expression is not hoisted
 func2(); // TypeError: func2 is not a function

 function func1() {
   console.log("Function 1");
 }

 var func2 = function() {
   console.log("Function 2");
 };

//  Best Practices
//  Declare functions before using them: Even though hoisting allows you to call functions before their declarations, it's better for code readability to declare functions before calling them.
//  Be aware of function expression limitations: Remember that function expressions aren't hoisted like function declarations.
//  Use let and const instead of var: They provide more predictable scoping behavior and help avoid issues related to hoisting.
//  Understand the temporal dead zone: Variables declared with let and const exist in a temporal dead zone from the start of the scope until the declaration is reached.
//  Function hoisting is a fundamental JavaScript concept that affects how your code behaves during execution. Understanding it helps prevent unexpected errors and write more maintainable code.
//  *******************************

//  Q9 - Function Hoisting - O/P Based question
//  *******************************

//  Q10 - Params vs Arguments
 function square(num){ // Params
     console.log(num * num);
 }

 square(5) // Arguments

 function multi(...num){ //rest operator
     console.log(num[0] * num[1]);
 }

 var arr = [5, 6];
 multi(...arr) // Spread 
 console.log(...arr) // => 5 6

 function test(){
     console.log(...arguments)
 }

 test(1,2,3)
//  *******************************

 // Q11 - Params vs Arguments - O/P Basd Questions
//  ### *Parameters vs Arguments*

//  | Feature         | Parameters | Arguments |
//  |---------------|------------|------------|
//  | *Definition* | Variables defined in a function signature | Values passed to a function when calling it |
//  | *Scope* | Exists only inside the function | Exists outside the function and passed into it |
//  | *Binding* | Acts as a placeholder for expected values | Assigns actual values to parameters |
//  | *Example* | def add(a, b): | add(5, 10) |
//  | *Number Flexibility* | Can be optional or required | Must match function requirements |

//  ### *Example in Python*
//  python
//  # Parameters: 'a' and 'b'
//  def add(a, b):
//      return a + b

//  # Arguments: 5 and 10
//  result = add(5, 10)
//  print(result)  # Output: 15
 

//  In summary:
//  - *Parameters* = Defined when creating the function.
//  - *Arguments* = Passed when calling the function.
 const fn = (a, x, y, ...numbers) => {
     console.log(x, y, numbers)
 }
 fn(5, 3, 4, 7, 8, 9) // Answer is => 3 4 [ 7, 8, 9 ]
//  *******************************

 // Q12 - Callback function 
 // Callback function is a function passed into another function as an argument, 
 // which is then invoked inside the outer function to complete some kind of routine or action
 function greeting(name){
     alert("Hello "+ name);
 }

 function processUserInput(callback){
     var name = prompt('Please enter your name');
     callback(name);
 }

 processUserInput(greeting);
 // example:setTimeout, Map, filter, reduce, event listeners 
//  *******************************

 // Q13 - Arrow functions

 const fullname = (fname, lname) => fname + " " + lname
 // OR 
 const fullname1 = (fname, lname) => {
     return fname + " " + lname
 }
//  *******************************

 // Q13 - Arrow function vs Regular function 
 // 1. syntax
 // 2. Implicit "return" keyword
 // 3. Arguments
 function fn(){
     console.log(arguments)
 }
 fn(1, 3, 2); // output is => [Arguments] { '0': 1, '1': 3, '2': 2 }
 // but we cannot use below:
 let fn1 = () => console.log(arguments)
 fn1(1, 3, 2)
 // In arrow function we can not have this arguments keyword
 // 4. "this" keyword
 let user = {
     username : "Gaurav Ramane",
     va1: () => {
         console.log("Subscribe to " + this.username)
     },
     va2(){
         console.log("Subscribe to " + this.username)
     }
 }

 user.va1() // Subscribe to undefined
 user.va2() // Subscribe to Gaurav Ramane
//  *******************************

 // Closure : closure gives access to an outer function's scope from an inner function.
 // lexical scope : Scope refers to current context of the code. i.e variable declared inside scope is not available outside is a lexical scope
 // block scope : 

 // //global scope
 // function local(){
 //     // local scope
 //     console.log();
 // }

 function makeFunc(){
     let name = "MOzilla";
     function displayName(){
         console.log(name);
     }
     return displayName;
 }

 var myFunc = makeFunc()
 myFunc()


 let name = "VaibhaV"
 console.log(name.split(""))
 console.log(name.split("").reverse())
 console.log(name.split("").reverse().join(""))

//  *******************************
//  2. Given an integer, find the nearest palindrome to that number.
 //   Eg1. I/P : 115 O/P : 111
 //   Eg2. I/P : 117 O/P : 121
 function isPalindrome(n){
     numStr = n.toString()
     reverseStr = numStr.split("").reverse().join("")
     return numStr === reverseStr
 }

 function nearestPalindrome(num){
     if (num <=0 )return "Number should be greater than 0";

     if(isPalindrome(num)){
         console.log(`Given number is a palindrome ${num}`)
         return num
     }
     lower = num - 1;
     higher = num + 1;
     while(true){
         if(isPalindrome(lower)){
             console.log(`Nearest palindrome is ${lower}`)
             return lower
         }
         if(isPalindrome(higher)){
             console.log(`Nearest palindrome is ${lower}`)
             return higher
         }
         lower--;
         higher++;
     }
 }


 nearestPalindrome(121)

 // *******************************
 // Count the occurrence of each character in a string using a simple loop, forEach()
 const str1 = 'hello world';
 const charCount = {};

 str1.split('').forEach(char => {
     charCount[char] = (charCount[char] || 0) + 1;
     console.log(charCount)
 });

 console.log(charCount);
 // Output: { h: 1, e: 1, l: 3, o: 2, ' ': 1, w: 1, r: 1, d: 1 }

 let stud = {
     name:"VaibhaV",
     subject: "Test"
 }
 console.log(stud)
 stud.lastName = "Arde"
 console.log(stud)
 let input = "abcd"
 stud[input] = "38"
 console.log(stud)
 console.log(stud[input])
 // *******************************
//  create an object from two arrays using forEach()
 const keys = ['name', 'age', 'city'];
 const values = ['Vaibhav', 30, 'Pune'];

 const obj1 = {};
 keys.forEach((key, index) => {
   obj1[key] = values[index];
 });

 console.log(obj1);
 // Output: { name: 'Vaibhav', age: 30, city: 'Pune' }


 // // *******************************
 // // difference between **for...in** and **for...of** with examples.

 // ---

 // ### **⿡ for...in**
 // - *Use case: Iterates over **keys (properties)* of an object or *indexes* of an array.
 // - *Works with*: Objects and Arrays.
 // - *Returns*: Property names (keys) or indexes (for arrays).

 // #### *Example with Object*
 // javascript
 const obj = { name: 'Vaibhav', age: 30, city: 'Pune' };

 for (const key in obj) {
   console.log(`${key}: ${obj[key]}`);
 }
 // // Output:
 // // name: Vaibhav
 // // age: 30
 // // city: Pune
 // 

 // #### *Example with Array*
 // javascript
 const arr = ['a', 'b', 'c'];

 for (const index in arr) {
   console.log(`Index: ${index}, Value: ${arr[index]}`);
 }
 // // Output:
 // // Index: 0, Value: a
 // // Index: 1, Value: b
 // // Index: 2, Value: c
 // 

 // ---

 // ### **⿢ for...of**
 // - *Use case: Iterates over **values* of an iterable (like arrays, strings, Maps, Sets, etc.).
 // - *Works with*: Arrays, Strings, Maps, Sets, etc.
 // - *Returns: The **value* directly (not the index or key).

 // #### *Example with Array*
 // javascript
 const arr = ['a', 'b', 'c'];

 for (const value of arr) {
   console.log(value);
 }
 // // Output:
 // // a
 // // b
 // // c
 // 

 // #### *Example with String*
 // javascript
 const str2 = 'hello';

 for (const char of str2) {
   console.log(char);
 }
 // // Output:
 // // h
 // // e
 // // l
 // // l
 // // o
 // 

 // ---

 // ### 🔥 *Key Differences*
 // | *Feature*      | **for...in**                  | **for...of**                 |
 // |-----------------|---------------------------------|---------------------------------|
 // | *Iterates*     | Keys (indexes)                 | Values                         |
 // | *Works on*     | Objects, Arrays, Strings       | Arrays, Strings, Maps, Sets    |
 // | *Return*       | Property names or indexes     | Values from iterables           |
 // | *Use case*     | Loop over object properties    | Loop over array or string values|
 // | *Example*      | for (let key in obj) {}     | for (let val of arr) {}      |

 // ---

 // ### *When to use what?*
 // - Use **for...in** to iterate over *keys of objects*.
 // - Use **for...of** to iterate over *values of arrays, strings, or iterables*.

 // // *******************************
 // To get the character with the maximum consecutive occurrence and its count from a string
 const str3 = 'aaabbccccddeeeaa';

 let maxChar = '';
 let maxCount = 0;

 let currentChar = '';
 let currentCount = 0;

 for (let i = 0; i < str3.length; i++) {
   if (str3[i] === currentChar) {
     currentCount++;
   } else {
     currentChar = str3[i];
     currentCount = 1;
   }
   if (currentCount > maxCount) {
     maxCount = currentCount;
     maxChar = currentChar;
   }
 }

 console.log(`Character: '${maxChar}', Count: ${maxCount}`);
 // Output: Character: 'c', Count: 4


 // // *******************************
 // find duplicate characters in a string using indexOf()
 const str = "aabccbddee";
 const duplicates = [];

 for (let i = 0; i < str.length; i++) {
   const char = str[i];

   // Check if the character appears again after the current position
   if (str.indexOf(char, i + 1) !== -1 && !duplicates.includes(char)) {
     duplicates.push(char);
   }
 }

 console.log(duplicates); // Output: [ 'a', 'b', 'c', 'd', 'e' ]


// // // *******************************