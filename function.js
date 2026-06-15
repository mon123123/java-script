// functions Declaretion
function add(a,b){
    return a+b;
}
  console.log(add(10,20));

  // function expression
  const multiply = function(a,b){
    console.log("a multiply by b",a*b);
  }
  multiply(40,50);

  // Arrow function
  const devide = (a,b)=>{
    console.log("a devided by b",a/b);
  }
  devide(10,5);

  // if you have only one or single statement you don't need to curly braces this is called fad arrow function
  const devides = (a,b)=>a/b;
  console.log(devides(5,2));

  // callback function
   function greet(a,b ) {
     console.log("the number is : ",a);
     b();// this is called callback funtion 
   }
   function hello(){
    console.log("hello programmer");
   }
   greet(20,hello);

   // anonymus function
   // this function hasn't name
   // it's also called immediate invoked function because it call immeedialy because it has no name 
   (function (){
       console.log("this this anonymus function"); 
   })();
  // higher order function
  // in higher order function recieve another function argument this is called higher order function
   function greet(a){
    console.log(a);
   }
   greet(function(){
       console.log("higher order function");
   });