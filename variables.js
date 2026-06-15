// in var we can redeclear and reassign the value

var m = "monali";
var age = 22;
console.log(m);
console.log(age);
console.log("name is :"+m,"age is :",age);
var m = "upadhyay";
console.log(m,"-------------");

// in let we can reassign the value but we can't redeclear the variable

let m = "monali";
let age = 22;
console.log("name is :",m,"age is :",age);
m="upadhyay";
let m = 22;//this is gives error

// in const we cat't reassign the value and also can't redeclear the value

const m = "monali";
const age = 22;
console.log("name is :",m,"age is :",age);
m = "upahdyay";// this is gives error