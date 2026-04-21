/*
  - forEach
  --- method executes a provided function once for each array element.

  Syntax forEach(callBackFunction(Element, Index, Array) { }, thisArg)
  - Element => The current element being processed in the array.
  - Index => The index of the current element being processed in the array.
  - Array - The Current Array

  Note
  - Doesnt Return Anything [Undefined]
  - Break Will Not Break The Loop
*/

// let allList = document.querySelectorAll("ul li")

// allList.forEach(function(ele){
//     ele.onclick = function(){
//         allList.forEach(function(ele){
//                 ele.classList.remove("active")
//             })
//         this.classList.add("active")
// }
// })

// let allDiv = document.querySelectorAll(".content div")

// allDiv.forEach(function(ele){
//     ele.onclick = function(){
//         ele.style.display = 'none'
//     }
// })

/*
  Higher Order Functions Challenges

  You Can Use
  - ,
  - _
  - Space
  - True => 1 => One Time Only In The Code

  You Cannot Use
  - Numbers
  - Letters

  - You Must Use [Filter + Map + Reduce + Your Knowledge]
  - Order Is Not Important
  - All In One Chain

*/

// let myString = "1,2,3,EE,l,z,e,r,o,_,W,e,b,_,S,c,h,o,o,l,2,0,Z";

// let solution = myString.split("").filter(function(ele){
//     return isNaN(parseInt(ele))
// }).map(function(ele){
//     return ele === "_" ? '' : ele
// }).join()

// console.log(solution); // Elzero Web School

/*
  Object
  - Intro and What Is Object
  - Testing Window Object
  - Accessing Object
*/

// let user = {
//     // properties
//     theName : "ahmed" ,
//     theAge : 21 ,
//     // methods
//     sayHello : function(){
//         return 'Hello'
//     },
// }

// console.log(user.theName)
// console.log(user.theAge)
// console.log(user.sayHello())

/*
  Object
  - Dig Deeper
  - Dot Notation vs Bracket Notation
  - Dynamic Property Name
*/

// let myvar = "country"

// let user = {
//     "name is" : "ahmed",
//     country : "egypt",
// }

// console.log(user["name is"])
// console.log(user[myvar])

/*
  Object
  - Nested Object And Trainings
*/

// let user = {
//     name : "ahmed",
//     age : 21,
//     skills : ["html" , "css" , "js"],
//     avalible : true,
//     addresses : {
//         ksa: "Riyadh", 
//         egypt : {
//             one : "cairo",
//             two : "giza",
//         },
//     },
//     checkAv : function(){
//         if (user.avalible === true){
//             return 'free to work'
//         }
//         else {
//             return 'not free'
//         }
//     }
// }
// console.log(user.skills[2])
// console.log(user.addresses.egypt.one)
// console.log(user.checkAv())

/*
  Object
  - Create With New Keyword new Object();
*/

// let user = new Object({
//     age : 21,
// })
// console.log(user)

// user.age = 38;
// console.log(user)

// user.name = "ahmed";
// user.country = "egypt"
// user.skills = ["html" , "css" , "js"]

// console.log(user)

// user.sayHello = function(){
//     return `Hello ${user.name}`
// };

// console.log(user.sayHello())