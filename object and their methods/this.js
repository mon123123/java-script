var person = {
  fname : "monali",
  lname : "upadhyay",
  age : 22,
 saymyage:function(){
    console.log(this.age)
 }

}
person.saymyage()
// console.log(this)
var person2={
    name:"situ",
    age:23,
    saymyage:person.saymyage
}
person2.saymyage()