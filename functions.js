let greet=function(){//anonymous function
  console.log("hello i am anonymous function")
}
greet()
let expression=function(a,b){//function expression
   return a+b
}
console.log(expression(4,10))
function movies(){//named function declaration
  console.log("movie name is ma inti bangaram")
}
movies()
let a=(function(){
  console.log('hello guys i am immediate invoked function expression')
})();
let b=()=>{//arrow function
  console.log("hi guys iam arrow function")
}
b()
function *movie_details(){//generator function
  yield "peddi"
  yield "ma inti bangaram"
  yield "naga bandam"
  yield "lenin"
  yield "irumudi"
}
m1=movie_details()
console.log(m1.next().value)
console.log(m1.next().value)
console.log(m1.next().value)
m2=movie_details()
console.log(m2.next().value)
function resturant(item,price){//constructor function
  this.item=item
  this.price=price
}
let food=new resturant('biryani',200)
console.log(food)
function trisha(){//callback function
  return "hello vijay "
}
function vijay(girlfriend){
  console.log("after 5 min.........")
  console.log(girlfriend())
}
vijay(trisha)
