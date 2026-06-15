//  var person = {
//   fname : "monali",
//   lname : "upadhyay",
//   age : 22,
//   isMarried : false,
//   city : {
//     name:"lucknow",
//     location:"south",
//     area:221660,
//     places:{
//         places1:"indra nagar",
//         place2:"gomti nagar"
//     }
//   },
//   skills:["html","css","js"],
//   saymyname:function(){
//     // console.log("monali upadhyay")
//     console.log(this.fname,"", this.lname)
//   },
//   saymyage:()=>{
//       console.log(this.age)
//   }
//   }
// person.saymyage()
// person.saymyname()

var random = "ggg"
var person = {
  fname : "monali",
  lname : "upadhyay",
  age : 22,
  random:random
  }
//   console.log(person)

Object.defineProperties(person,"lname",{
  enumerable:false
})

//   var person2 = Object.assign({},{a:1,b:2,c:3},person)// copies property from source to target, it create shallow copies
// console.log(person2)

// Object.freeze(person)// we can't change at all
// person.fname="manoj";
// person.hello="hello";
// delete person.fname;
// console.log(person)

// Object.seal(person)// we can update anything but can't add or remove
// person.hello="hello";
// person.fname = "manoj";
// delete person.fname;
// console.log(person)

// var a = Object.hasOwn(person,"sd")// check if a property exists directly on the object
// console.log(a)


// var a = person.hasOwnProperty("sd")
// console.log(a)

var a = Object.getOwnPropertyNames(person)
console.log(a)

