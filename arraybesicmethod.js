// besic methods of array
// length

var arr = [1,3,5,7,8]
console.log("length of array: ",arr.length);

// indexOf

console.log(arr.indexOf(3))

// includest

console.log(arr.includes(5))

// push

arr.push("ram",67)
console.log(arr)

// pop

console.log(arr.pop())
console.log(arr)

// shift

console.log(arr.shift())
console.log(arr)

// unshift

var c = arr.unshift("a","b","c")
console.log(c)
console.log(arr)

// splice => insert or delete from any place

var arr1 = [2,7,9,0,7]
arr1.splice(1,2,"monali","upadhyay")
console.log(arr1)

// only delete
arr1.splice(1,1)
console.log(arr1)

// slice => this not change in original array
var arr2 = [2,7,4,8,9]
var arr3 = arr2.slice(2)
console.log(arr3)
