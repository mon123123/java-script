var obj={
    name:"monali",
    age:"27"
}

var obj2={
   city:"lucknow",
   height:"45",
   ...obj
}
console.log(obj2)

var db=[4,6,8]
function add(a,b,c){
    console.log(a+b+c)
}
add(...db)

function add(...num){
    console.log(num)

}
add(3,4,6,3,78,56)