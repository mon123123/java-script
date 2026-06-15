// some advanced method of array in java script
// map()=> this is a looping method it is not affect original array

// method 1

var arr = [2,6,8,4]
var arr1 = arr.map(function(item,index){
    return item*2
})
console.log(arr1)

// method 2

var arr1 = arr.map((x,i)=>{
    return x*2
})
console.log(arr1)

// method 3

var arr1 = arr.map(x=>x>2)
console.log(arr1)

// FILTER()

var arr = [3,6,8,3,8]
var arr1 = arr.filter((item,index)=>{
    return item>5
})
console.log(arr1)
console.log(arr)

// reduce()

var arr =[2,7,9,5,1,8]
var sum = arr.reduce(function(total,item,index){// java script automatic assign value of total if we perform multipication it 1 assign and for addition it assign 0 by default
    return total *= item
})
console.log(sum)

//sort

var arr = [3,7,9,10]
arr.sort((a,b)=>{
    return a-b
})
console.log(arr)

// find

var arr = [4,7,9,2,1]
var a = arr.find((item,index)=>{
    return item%2==0
})
console.log(a)

//findIndex()

var arr = [3,6,9,3,6]
var a = arr.findIndex((item)=>{
    return item >5
})
console.log(a)

// some()

var arr = [3,7,8,5,9]
var a = arr.some((item)=>{
    return item>7
})
console.log(a)

// every()  return true if condition true for every item

var arr = [3,6,21,9]
var a = arr.every((item)=>{
    return item%3==0
})
console.log(a)

// reverse()

var arr = [3,7,9,4]
var a = arr.reverse()
console.log(a)

// join()

var arr = [2,6,9,10]
var str = arr.join("-")
var arr1 = str.split("-")
console.log(arr1)

// Concat()

var arr1 = [3,6,5]
var arr2 =[1,4,6]
var arr3 =[7,9,8]
var arr4 = arr1.concat(arr2,arr3)
console.log(arr4)

// flat()

var arr =[
    [3,[4,[7,[8,[9,[10]]]]]],[[[[[[[[[[6]]]]]]]]]]
]
var arr2 = arr.flat(Infinity)
console.log(arr2)