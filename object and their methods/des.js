 var person = {
  fname : "monali",
  lname : "upadhyay",
  age : 22,
  skills:["html","css","js"],
  saymyname:function(){
    // console.log("monali upadhyay")
    console.log(this.fname,"", this.lname)
  },
  saymyage:()=>{
      console.log(this.age)
  }
  }

  var{fname,age}=person
  console.log(fname)
  console.log(age)