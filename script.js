// // // alert("hello world");
// // // confirm("are you sure you wnat this");
// // // console.log("go to the console");
// // // prompt("what is your name ")



// // let name = "amaka";
// // console.log(name);


// // name = "ebuka";
// // console.log(name)


// // name = "chidera"
// // console.log(name)

// // let randomNum = Math.floor(Math.random() *20) + 1;
// // console.log("Random Number; "+ randomNum);

// // name ="king";
// // console.log(name);




// // // let age = prompt("Enter your age");
// // // let hasID = true;

// // // if (age >=18 && hasID) {
// // //     console.log("Access granted")
// // // }



// // // let score = prompt("enter your score");

// // // if (score >= 90 ) {
// // //         console.log("Grade A");
// // // }


// // // else if  (score >=75)   {

// // //     console.group("Grade B")
// // // }


// // // else if  (score >=50)   {

// // //     console.group("Grade C")
// // // }

// // // else if (score >= 30) {
// // //     console.log("Grade D")
// // // }
// // // else{
// // //     console.log("Fail")
// // // }



// // let loggedIn  = true;
// // let isAdmin  =  true;
                           

// // if(loggedIn)  {
// //     if(isAdmin) {
// //         console.log("Welcome Admin");
// //     }
// //     else{
// //         console.log("Welcome User")
// //     }
// // }

// // else{
// //     console.log("Please log in ")
// // }


// // // let age ="19";
// // // // let message = ( age >= 18 ) ? "Adult" : "Minor";
// // // console.log(typeof age);

// // // let score =50;
// // // (score >= 90) ? ("A")  :(score >= 75) ? ("B")  :(score >= 40) ? ("C")
// // // console.log(score);


// // // (age >= 60) ?  "Old "  :(age >= 18) ? " Adult" 
// // // :"Minor"

// // let firstNumber = 20;
// // let secondNumber = 50;
// // console.log(firstNumber + secondNumber);



// // let productPrice = 5000;
// // let quantity = 4;

// // let totalPrice = productPrice * quantity;
// // console.log(totalPrice);



// // let products = [
// //             "Trouser", 
// //              "Shirt", 
// //              "Wristwatch",
// //              "Bag",
// //              "Shoe"
             

// // ];

// // console.log(products[3]) ;

// // // products.push("Belt");
// // // console.log(products)



// // let isLoggedIn = true;
// // if (isLoggedIn) {
// //     console.log("Welcome to your Dashboard ");
// // }

// // else{
// //     console.log("Please Log in");
// // }


// // console.log(20 < 10);


// // let age = 16;
// // if( age >= 18) {
// //     console.log("You can vote");
// // }

// // else{
// //     console.log("Not Eligible"  )
// // };





// // let fruits = [ "apple", "banana", "cherry"];
// // fruits.push("mango");
// // console.log(fruits);

// // fruits.pop();
// // console.log(fruits);

// // fruits.shift();
// // console.log(fruits);

// // fruits.unshift("avocado", "pear", "groundnut");
// // console.log(fruits);

// // let newFruits = fruits.slice(1,4);
// // console.log(newFruits);

// // let loctech = [ "king", "amaka", "evans", "david", "shiloh"];
// // loctech.splice(2,3, "chijoke", "peace");
// // console.log(loctech);


// // let cars = [ "Toyota", "Honda", "BMW"];
// // console.log(cars[2]);



// // // let person = {
// // //     name: "Alice",
// // //     age: 25,
// // //     country: " Nigeria"
// // // };
// // // console.log(person);


// // let person = {
// //     name:"Alice", age:25 , country:"Nigeria" };


// // person.age = 26;
// // person.country = "benin";
// // person.name = "King";
// // console.log(person);



// // let students = [

// //     {name: "john", age:20},
// //     {name:"Mary", age:22}
// // ];

// // console.log(students[1].name);


// // FOR THE HAMBURGER INTERACTIVITY
// // let burger = document.getElementById("burger");
// // let menu = document.getElementById("menu");

// // burger . addEventListener("click", function () {
// //     menu.classList.toggle("show");
// // });








// // let i = 1;
// // while (i <= 5) {
// //     console.log("Number:", i);
// //     i++;
// // }


// // for(let i = 1  ; i <= 5; i++) {
// //     console.log("Count:", i);
// // }

// // for (let i =1; i <=10; i++) {


// // if(i===5) continue;     //skips 3
// // if(i===10) break;       //stops loop at 5
// // console.log(i);
// // }



// // for(let i = 1; i <= 3; i++)  {
// //     for(let j =1; j <= 2; j++) {
// //         console.log("i=", i, "j=", j);
// //     }
// // }

// // let fruits = ["apple", "banana", "cherry"];
// // for(let i= 0; i < fruits.length; i++) {
// //     console.log(fruits[i]);
    
// // }


// // let student = {name:"John", age:20, grade:"A"};
// // for(let key in student) {
// //     console.log(key +":" + student[key]);
// // }






// function cooking(){
//    let x =4;
//    let y = 7;
//    let sum = x + y;
//    console.log(sum);

// }

// cooking();


// // function greet(name ,age) {
// //     console.log("Hello " + name + "_"  + age  )
// // // }

// // greet("king", 18);


// // function add(a,b){
// //     return a + b;
// // }

// // let result = add(5,10);
// // console.log(result);  


// // // THE VARIABLE OUTSIDE THE LOGIC IS CALLED A GLOBL VARIABLE WHILE THE ONE INSIDE IS LOCAL VARIABLE
// // let globalVar = "i'm global";
// // function testScope() {
// //     let localVar = "I'm local";
// //     console.log(globalVar);
// //     console.log(localVar);
// // }

// // testScope();


// // function outer() {
// //     function inner() {
// //         console.log("i'm inside the outer function!");
// //     }
// //     inner();
// // }

// // outer();



// // // function greet () {
// // //     console.log("you are welcome");
    
// // // }

// // // const greet = () => {
// // //     console.log("Hello")
// // // }



// const add =(a,b) => a + b;
// console.log(add(4,6));


// function countdown(n) {
//     if(n <=0) return;
//     console.log(n);
//     countdown(n-1);
// }

// countdown(5)


// let person   = {
//     name:"Alice",
//     greet:function(){
//         console.log("Hi, i'm "  + person.name);
//     }
// };
// person.greet();




// const fruits = ["Apple", "Banana", "Cherry"];
// fruits.forEach(function (item){
//     console.log(item);
// });

// // THE ARROW FORMAT FOR THE ABOVE 
// const fruitss = ["mango", "guava", "melon"];
// fruitss.forEach((item) => {
//     console.log(item);
// });


// // FIND METHOD
// const nums = [3,5,7,20,10,30,40];
// const result = nums.find((nums) => nums > 30 );
// console.log(result);

// // THE MA P METHOD
// const digits = [4,6,8,9];
// const final = digits.map((king) => king *2 );
// console.log(final);

// // THE SOME () AND EVERY () METHOD
// const scores = [30, 45, 56, 78,89,92];
// console.log(scores.some((score) => score > 95));
// console.log(scores.every((score) => score <= 30));

// // THE REDUCE METHOD
// const numbers = [10,20,30,40];
// const total = numbers.reduce((acc,num) => acc + num, 0);
// console.log(total);


// // THE FILTER() METHOD
// const ages = [12,18,25,16,30];
// const adults = ages.filter(age => age >= 18);
// console.log(adults);



// let purchaseAmount = 120000;
// let discount = 0;

// if (purchaseAmount > 100000){
//     discount = 0.2;
// }

// else if (purchaseAmount >= 50000 ) {
//     discount = 0.1;
// }

// else if (purchaseAmount >= 20000) {
//     discount = 0.05;
// }

// else {
//     discount = 0;
// }

// let discountAmount =  purchaseAmount * discount ;

// let finalAmount = purchaseAmount - discountAmount;

// console.log( "original Amount =" + purchaseAmount);

// console.log( "discount ="  + discountAmount );
// console.log( "final amount =" + finalAmount);


// // Number 2

// let accountBalance = 150000;
// let withdrawalAmount = 5000;

// if (
//     withdrawalAmount > accountBalance || 
//     withdrawalAmount < 1000 ||
//     withdrawalAmount % 500 !== 0
// ) 

// {
//    if (withdrawalAmount < accountBalance) {
//     console.log("Insuffient balance!");
//    }
//    else if (withdrawalAmount < 1000) {
//     console.log("Minimum withdrawal is N1,000");
//    }

//    else {
//     console.log("Withdrawal must be in multiples of N500");
//    }

// }

// else {
//     accountBalance = accountBalance - withdrawalAmount;

//     console.log("Withdrawal successfull!");
//     console.log("Withdrawn amount  = N"  + withdrawalAmount);
//     console.log("Remaining balance = N"  + accountBalance);
    
// }


// // Number 3

// let  jambScore = 220;
// let olevelCredits = 6;
// let mathematics = true;
// let english = true;

// if (
//     jambScore >= 180 &&
//     olevelCredits >= 5 &&
//     mathematics === true &&
//     english === true
// ) {
//     console.log("Congratulations! You qualify for admission. ");
    
// }
// else{
//     console.log("Sorry, you do not qualify for admission ");


// if (jambScore < 180) {
//     console.log("Reason: Your JAMB score is below 180.");
// }

// if(mathematics === false){
//     console.log("Reason: Mathematics credit is required.");
// }

// if(english === false ){
//     console.log("Reason: English credit is required. ");
// }
// }


// // Number 4

// let attendanceDays = 12;
// let dailySalary = 5000;
// let fullMonthlySalary = 20 * dailySalary;

// let salary = attendanceDays * dailySalary;
// let deduction = 0;

// if(attendanceDays  >= 15 && attendanceDays <= 19) {
//     console.log("Warning: Your attendance is below 20 days.");
// }

// else{
//     deduction = salary * 0.1;
//     salary = salary - deduction;
//     console.log("10% salary deduction applied.");
// }

// console.log('Attendance days =' + attendanceDays);
// console.log("Deduction = N" + deduction);
// console.log("Final salary = N" + salary );

// // Number 5

// let age = 16;
// let movieRating = "R";
// let accompaiedByAdult = false;

// let ticketPrice = 0;

// if( age < 5) {
//     ticketPrice = 0;
// }
//  else if (age < 12) {
//     ticketPrice = 2500;
//  }

//  else if ( age >= 60) {
//     ticketPrice = 3000;
//  }

//  else {
//     ticketPrice = 5000;
//  }

//  if (movieRating === "R" && age < 18 && accompaiedByAdult === false) {
//     console.log("Booking rejected. You must be accompanied by an adult.");
//  }
//  else {
//     console.log("Movie booking successful.");
//     console.log("Ticket price = N" + ticketPrice);
//  }


// //  Number 6
// // let cart = ["Rice," "Beans", "Milk", "Bread"];
// // cart.push("Sugar", "Eggs");
// // cart.pop();
// // cart.shift();
// // cart.unshift("Garri", "Yam");
// // console.log("Final shopping cart:");
// // console.log(cart);

// // Number 7

// let students = [
//     "John", "Mary", "Peter", "Grace", "David", "Sarah"
// ];

// for (let student of students) {
//     console.log(student);
// }

// students.splice(students.indexOf("Peter"),1);

// students.push("Micheal");

// console.log("Is Grace present?" + 
//     students.includes("Grace")
// );

// console.log("Total students = " + students.length);

// console.log(students);


// // Number 8
// let patients = ["Patients A ", "Patient B", "Patient C "];

// patients.push("Patient D", "Patients E" );
// patients.shift();

// patients.unshift("Emergency Patient");

// console.log("Updated patient queue:");
// console.log(patients);

// console.log("Next patient =" + patients[0]);

// // Number 9

// let employees = [
//     "King",
//     "Charles",
//     "David ",
//     "John ",
//     "Peter",
//     "Daniel",
// ];

// let newDepartment = employees.slice(2,6);

// console.log("New department :");
// console.log(newDepartment);

// console.log("Original employment:  ");
// console.log (employees);

// employees.splice(2,2, "Sarah", "Micheal");

// console.log("Updated employee list:");
// console.log(employees);


// // Number 10
// let orders = [
//     "Jollof Rice",
//     "Fried Rice",
//     "Chicken",
//     "Pizza",
//     "Burger"
// ];

// let chickenIndex = orders.indexOf("Chicken");

// orders.splice(chickenIndex, 1, "Fish ", "Turkey");
// orders.splice(-2, 2);
// orders.unshift("Shawarma");

// console.log("Updated restaurant orders: ");
// console.log(orders);




let balance = 150000;
let withdrawalAmount = 5000;

// if(withdrawalAmount > balance || balance || withdrawalAmount < 1000 || withdrawalAmount % 500 !== 0)
// {
//     console.log("invalid withdrawal ");
// } else {
//     balance = balance - withdrawalAmount
// }

// if(withdrawalAmount > balance){
//     console.log("Insufficient  funds");
// }

// else if(withdrawalAmount > balance){
//     console.log("Insufficient funds ");
// }

// else if (withdrawalAmount < balance)
// else if (withdrawalAmount % 500 !== 0)




     function greet(name = "Guest") {
        console.log("Welcome," + name );
     }

     greet();
     greet("Charles");

     const nums = [4,8,12];
     console.log(Math.max(...nums ));

     const user = {name: "John", age:25};
     const job = {role: "Developer"};
     const profile = {...user, ...job};
     console.log(profile);

     function sum(...nums){
        return nums.reduce((acc,val)=> acc + val, 0);
     }

     console.log(sum(1,2,3,4,5));


     const colors = ["red,", "green", "blue"];
     const[ first, second , third] = colors;
     console.log(first, third);

     function display({name, age}) {
        console.log(`$ {name} is ${age} years old`);
     }

     display({name:"John", age:30});