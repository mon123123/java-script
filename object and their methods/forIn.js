// for in => iterate over enumerable key
var person = {
  fname : "monali",
  lname : "upadhyay",
  age : 22,
}
// var a = Object.getOwnPropertyDescriptor(person,"lname")// its return descripter of your given key or property
// console.log(a)

// Object.defineProperty(person,"lname",{// we can change or update any descripter
//   value:"Dar",
//   enumerable:false,
//   writable:false
// })
// person.lname="singh"// we can't change it because writable is false
// console.log(person.lname)

// for (const key in person) {
//    console.log(person[key])  
// }

// var a = Object.getOwnPropertyDescriptor(person,"lname")
// console.log(a)

// var a = Object.keys(person)// it return array of keys
// console.log(a)

// var key = Object.values(person)// it return array of values
// console.log(a)


// var key = Object.entries(person)// it return array of array in this contain key value pair
// console.log(a)

// var a = Object.fromEntries(key)// it return array
// console.log(a)

// var a = Object.assign({},person)// copies property from source to target, it create shallow copies
// console.log(a)

// var a = Object.assign({},{a:1,b:2,c:3},person)// copies property from source to target, it create shallow copies
// console.log(a)









