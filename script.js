
//conditional statements alert and prompt
/*
let age=prompt("Type your age")
if(age>25)
    console.log("You are allowed to this party")
else
    alert("Sorry try again")
*/
//alert("Hows the website")

//let result=prompt("Enter your result")
//console.log(result)
  
/*let userclass = prompt("Enter your class")
if (userclass>10){
    alert("you can access")}
    else{
        alert("you cannot")
}
*/
/*

 //FUNCTION EXPRESSION
 //Example 1
 function here(){
    console.log("All is well")
 }
 here() 

// Example 2
 function multiply(a,b){
    return a*b;
 }
 console.log(multiply(2, 6)); */
// FUNCTION DECLARATION
/*
const greet = function() {
  console.log("Hello!");
};
greet()

const hru=function(){
    console.log("I am fine");
};
hru()
*/
//arrow function
const add = (a, b) => a + b;

console.log(add(5, 2));
 // Q1. What are the two major categories of data types in JavaScript? 
   // Q2. List all primitive data types in JavaScript. 
   // Q3. List three examples of non-primitive data types. 
// ans 1. Primitive and Non Primitive
   // Q3. List three examples of primitive data types. 
    // ans 2. String,Number,Boolean,null,undefined are primitive
   // Q3. List three examples of non-primitive data types. 

    //ans 3. Object, Array,Function are non primitive.
   // 4. What does it mean that JavaScript is a loosely typed language? 
    //ans 4  We dont need to declare type of variable used
    //5.Declare a variable using 'let' and assign your name to it. 
   // ans 5 let myName = "Radhika";
   //q6 doubt
   //q7 Which keyword would you use if the variable value should never change? 
   // ans 7 const
   //q8  Q8. Write an if-else statement to check if a person is eligible to vote (age >= 18).
   //let age = 4;
      // if(age>17){
       // console.log("You can vote")}
       //else{
       // console.log("You cannot vote");}
//Q9. What are conditional statements used for in JavaScript? 
//ans9 conditional statements in javascript are used to make decisions in the Code.like if else, else if ladder
//Q10. Create a function that accepts two numbers and returns their sum.
//ans 10 
  // function addnum(a,b) {
     //  return a+b;}
     //  console.log(add(4,9))

     //  Q11  What is the difference between a function declaration and a function expression? 
    // ans 11 In function expression function is stored in a variable.
 //   12. Write a function that checks if a number is even or odd.// 
 //ans 12 --
 /*
       function checkEvenOdd(num) {
       if (num % 2 == 0) {
       console.log("Even");
       } else {
        console.log("Odd");
  }
}
Q13. What is hoisting in JavaScript? 
Ans: It means calling  a fucntion before function declaration.
Q14. Which keywords are hoisted in JavaScript and how does that affect code behavior? 
ans 14 var
q15 15. Predict the output: 
``` 
console.log(a); 
var a = 5;    undefined
``` 
Q16. Predict the output: 
``` 
console.log(b); 
let b = 10;  no output
       
        Q1 What is an array in JavaScript? 
        An array in JavaScript is used to store multiple values in a single variable.*/





   //Q2: Create a function processNumber that accepts a number and a callback. 
  //The callback should double the number and print it. Call processNumber with 5.
  //ans--   
  // 
       function processNumber(Number,callback){
          callback(Number);
  }
           function print(num){
            console.log(num*2);
           }
          processNumber(5,print);


        Q:  Create an IIFE that takes an array of numbers and a callback function. The callback should print each number doubled.
            ANS---     (function(arr,callback){
                       for(let i=0;i<arr.length;i++){
                           let store=arr[i];
                           callback(store);
                       }
                      })
                  
                       ([1,2,3,4],function(num){
                           console.log(num * 2); 
                       });

          
          


