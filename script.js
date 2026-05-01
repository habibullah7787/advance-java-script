//

// let name = undefined;
// if (name) {
//     console.log(name);
// }else{
//    //
//     console.warn("the password was wrong")
// }
//
var box1 = document.getElementById("box");

// function yellow() {
//     box1.style.backgroundColor = "yellow";
// }

// function blue() {
//     box1.style.backgroundColor = "blue";
// }

// function orange() {
//     box1.style.backgroundColor = "orange";
// }

// var x = 12;
// var x = 14;
// x = 32;
// console.log(x);
// let name = "maidagul"
// // name = "katagul"
// console.log(name)
// const pi = 3.14;
// console.log(pi);
// console.log(x);
// var x = 5;
// let greet = "welcome to scope lecture";

// function greets() {
//     var msg = "hello,"
//     console.log(msg,greet);
// }
// greets();
// console.log(greet);
// if (true) {
//     let x = 12;
//     console.log(x);
// }
// let outer = "i am outer"
// function inner() {
//     console.log(outer);
// }
// for(var i = 0; i < 5; i++){
//     setTimeout(() => console.log(i), 5000);
// }

// for(let j = 0; j < 5; j++){
//     setTimeout(() => console.log(j), 5000);
// }
// const stds = ["abbas","hamid","hilal"]
// stds.push("ahmad");
// console.log(stds);
// let str1 = "hello";
// let str2 = "world";
// let str3 = `message: ${str1} ${str2}have are you`;
// // console.log(str3.toUpperCase());
// // console.log(str3.length);
// console.log(str3.includes("have are you"));
// let x = 12;
// let y = 14.5;
// let z = 2e3;
// console.log(Math.sqrt(x));
// console.log(Math.random());
// let gender = false;
// // let gender = true;
// if(gender ==true) {
//     console.log("male");
// }else {
//     console.log("female");
// }
// let x = 100;
// let y = 50;
// console.log(x > y);
// let id1 = Symbol("id");
// let id2 = Symbol("id");
// console.log(id1 == id2);

// let x = BigInt("900719925474099111")
// console.log(x);

// console.log(76856576656456565656456456456n);

// let laptop = {
//     // key : value
//     model: "hp 5431",
//     color: "silver",
//     battery: "100000",
//     resolation: "4k",
//     storage: {
//         ram: "16GB",
//         storageDrive: "512GB",
//     },
//     dispaly: {
//         share: "8GB",
//         dedicate: "2GB"
//     }
// };
// console.log(laptop.color);
// console.log(laptop.storage.ram);
// console.log(laptop.battery);

// let data = ["apple","banana","car","habib","420","etc.."];
// console.log(data[5]);
// console.log(data.length);
// // data.push("windows");
// // console.log(data);
// // data.pop();
// // console.log(data);
// data.unshift("ABASS");
// data.shift()
// console.log(data);

// const picture = document.getElementById('picture');
// const title = document.getElementById('title');
// const content = document.getElementById('content');

// const info = [
//     {
//         title: "picture",
//         content: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem amet unde eius rerum voluptas accusantium debitis harum itaque beatae maiores illum facilis adipisci nobis, eos eum fugit minima tempore exercitationem!",
//         picture: "https://images.pexels.com/photos/36120995/pexels-photo-36120995/free-photo-of-eleganter-reiher-inmitten-einer-farbenprachtigen-blumenlandschaft.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
//     }
// ];

// title.textContent = info[0]["title"];
// content.textContent = info[0]["content"];
// picture.src = info[0]["picture"];

// let x = 3;
// let y = 2;
// y++;// 2 + 1
// ++y;//1 + 2
// x--;
// console.log(x + y);
// let x = 12;
// x += 2;// x = x + 2;
// x -= 2;
// x /= 2;
// x *= 2;
// x *= 4;
// console.log(x);
// let x = 5;
// let y = '5';
// // console.log(x == y);
// // console.log(x === y);
// // console.log(x != y);
// // console.log(x !== y);

// // console.log(x > y);
// console.log(x < y);
// console.log(x >= y);
// console.log(x <= y);
// let x = 12;
// let y = 14;

// console.log(x < y && y > 110);
// console.log(x < y || y > 110);
// let x = 1;
// console.log(!x);
// let age = 18;
// if (age === 18){
//     console.log("access granted");
// }else{
//     console.log("you are not aloud");
// }
// console.log(age === 18 ? "access granted":"your teeneger");

// let gender = false;
// gender = gender ? "male":"female";
// console.log(gender);

// let user = null;
// result = user ?? "guest";
// console.log(result);

// let score = 0;
// console.log(score ?? 100);

// let user = {
//     profile: {
//         name: "ali"
//     }
// };
// console.log(user.profile?.name);
/*
if
if else
if else if
switch
*/

// let code = 99;
// if (code == 93) console.log("afghanistan");
// if (code <= 98)
// {
//     console.log("iran");
// }else{
//     console.log("nothing");
// }
// let num = 100;

// if (num == 100) {
//     console.log("equal");
// }else if(num >= 100) {
//     console.log("greater");
// }else if (num < 100) {
//     console.log("lower");
// }else {
//     console.log("nothing");
// }

// let age = 19;

// switch(age) {
//     case 17:
//         console.log("minor");
//         break;
//     case 18:
//         console.log("young");
//         break;
//     default:
//         console.log("not match");
// }

// let day = 11;

// switch(day) {
//     case 0:
//         console.log("saturday");
//         break;
//     case 1:
//         console.log("sunday");
//         break;
//     case 2:
//         console.log("monday");
//         break;
//     case 3:
//         console.log("tuesday");
//         break;
//     case 4:
//         console.log("wednesday");
//         break;
//     case 5:
//         console.log("thursday");
//         break;
//     default:
//         console.log("friday");
//         break;
// }

// for (initialize; Condition; increment) 

// for (let x = 1; x < 10; x++){
//     console.log(x);
// }

// for(let x = 10; x >= 0; x--){
//     console.log(x);
// }

// for(let x = 1; x < 5; x++){
//     for (let j = 1; j < 5; j++) {
//         console.log(j,'*',x,j*x);
//     }
//     // console.log("\n");
// }
// let x = 1;

// while(x <= 10) {
//     console.log(x);
//     x++;
// }
// let x = 1;

// do{
//     console.log(x);
//     x++;
// }while(x < 10);


//scope&execution//
// 

//fuinction functionname(parameter) {
//code
//}   example

// function greet() {
//     return "welcome to function"
// }
// //call function
// console.log(greet());

// let greet = function() {
//     console.log("good afternon");
// }
// greet();

//expretion
// add(4,1);
// function add(x,y) {
//     console.log(x + y);
// }

// name();
// let name = function() {
//     console.log("ahmad");
// }

//parameter
// function greet(name) {
//     // return "hello"+name;
//     name = name ?? "no name";
//     return `hello ${name}`;    
// }
// console.log(greet("hamid"));
// console.log(greet());
// console.log(greet("habibullah"));

// function greet(name ,iname) {
//     // return "hello"+name;
//     name = name ?? "no name","no sir name";
//     return `hello ${name} ${iname}`;    
// }
// console.log(greet("hamid","sadat"));
// console.log(greet());
// console.log(greet("habibullah","habibi"));


// //regular function
// function sum() {
//     let total = 0;
//     for(let i = 0; i < arguments.length; i++) {
//         total += arguments[i];
//     }
//     return total;
// }
// console.log(sum(1,2,3,4,5));

// //IIFE function
// (
//     function (name) {
//         console.log("good afternon", name);
        
//     }
// )("habibullah");

// function calc(num1,num2) {
//     return num1 + num2;
// }
// const total = calc(100,10);
// console.log(total);

// let txt = "i love js";

// console.log(txt.indexOf('love'));
// console.log(txt.includes('js'));
// console.log(txt.endsWith('p'));

// console.log(txt.replace('love','like'));
// console.log(txt.replaceAll('a','e'));

// et names = "ali,habibullah,shadab";
// let name = names.split(',')
// console.log(name);

// let name = "ali";
// let msg = `hello ${name}`;
// console.log(msg);

// //tamplate letral
// let city = "konduz";
// let msg = `my fevrite place ${city}`;
// console.log(msg);

// //string method
// let x = "     java script   "
// console.log(x.length);
// console.log(x.toUpperCase());
// console.log(x.toLowerCase());
// console.log(x.trim());
// console.log(x.trimEnd());
// console.log(x.trimStart());

// //search method
// let x = "javascript learning centar";
// console.log(x.length);
// let count = 0;
// for(let i = 0; i < x.length; i++) {
//     if (x[i] === 'a') count++;
//     // console.log(x[i]);
// }
// console.log(count);

// //search method
// let txt = "I love javascript";
// console.log(txt.indexOf('love'));
// console.log(txt.includes('like'));
// console.log(txt.startsWith('i'));
// console.log(txt.endsWith('t'));

// //raplace
// console.log(txt.replace('javascript','python'));
// console.log(txt.replaceAll('love javascript','like python'));

// //split join
// let names = "habibullah,ali,javad";
// let name = names.split(',');
// console.log(name);
// //join
// let names = ["java","python","php"];
// console.log(names.join(`\n`));

// let num = 12.567;
// console.log(num.toFixed(2));
// console.log(Math.round(num));
// console.log(Math.max(1,2,3,4,5,6,7,8,9,0));

// // date
// let date = new Date();
// date.setFullYear(2026);
// console.log(date.toDateString());



// console.log(date.getFullYear());
// console.log(date.getFullYear());
// console.log(date.getDate());
// console.log(date.toTimeString());

// //arrays are use multiple value in one variable
// let names = ["ali","habibullah","shadab"];
// names.push("ahmad");
// console.log(names);
// names.pop();
// // console.log(names);
// // // console.log(names.length);
// // for(let i = 0; i < names.length; i++) {
// //     console.log(names[i]);
// // }
// names.unshift("ABASS");
// names.shift();
// for(let name of names) {
//     console.log(name);
// }
  
//map(transform array) filter (filter array) reduce (reduce array to single value)
// let programs =["html","css","javascript"];

// const ul = document.createElement("ul");

// document.body.prepend(ul);
// // document.body.appependChild(ul);
// // programs.map(item => {
// //     const li = document.createElement("li");
// //     li.textContent = item;
// //     ul.appendChild(li);
// // });

// // programs.filter(item => {
// //     const li = document.createElement("li");
// //     li.textContent = item;
// //     ul.appendChild(li);
// // });

// let nums = [1,2,3,4,5];
// let sum = nums.reduce((acc, n) => acc + n, 0);
// console.log(sum);

// let nums = [1,2,3,4,5,6,7,8,9];
// // nums.forEach((digit) => console.log(digit));

// // let number = nums.find(n => n > 5);
// // let number = nums.findIndex(n => n > 5);
// // console.log(number);

// // nums.reverse();
// console.log(nums.sort());

// //spread operator
// let names = ["ali","habibullah","shadab"];
// let newNames = [...names,"ahmad"];
// console.log(newNames);

// //rest operator
// function sum(...numbers) {
//     return numbers.reduce((a,b) => a + b, 0);
// }
// console.log(sum(1,2,3,4,5,6,7,8,9));

// //objects
// let user = {
//     name: "ali",
//     age: 25,
//     city: "kabul",
//     country: "afghanistan",
//     adress: function() {
//         return this.country + " " + this.city;
//     }
// }
// console.log(user.name);
// console.log(user.age);
// console.log(user.adress());

// function person(name, age) {
//     this.name = name;
//     this.age = age;
// }
// let p1 = new person("ali", 25);
// let p2 = new person("mohammed", 20);
// console.log(p1);
// console.log(p2);

// let a = {x:1};
// let b = {y:2};
// let c = Object.assign({}, a, b);
// console.log(c);

// let entries = [["name","ali"],["age",25]];
// let obj = Object.fromEntries(entries);
// console.log(obj);
// console.log(entries);

// const p1 = document.querySelectorAll(".p1")[1];
// p1.style.color = "blue";

// function showp(index) {
//   let p = document.querySelectorAll(".p1"); 
  
//   for(let i = 0; i< p.length; i++) {
//     p[i].style.display = "none";
//   }
//   p[index].style.display = "block";
// }

// //object.keys/values/entries
// let user = {name: "ali", age: 25, city: "kabul"};
// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(Object.entries(user));
// let {name, age, city} = user;//extracting values from object
// console.log(name);
// console.log(city);

// //getters and setters
// let user = {
//     firstName: "ali",
//     lastName: "ahmad",
//     get fullName() {
//         return this.firstName + " " + this.lastName;
//     },
//     set fullName(name) {
//         const parts = name.split(" ");
//         this.firstName = parts[0];
//         this.lastName = parts[1];
//     }
// };
// console.log(user.fullName);
// user.fullName = "hamid sadat";
// console.log(user.firstName);
// console.log(user.lastName);
// console.log(user.fullName);

// let user = {};
// // Object.defineProperty(user, "name",{
// //   value: "ali",
// //   writable: false,
// //   enumerable: true,
// //   configurable: false
// // });
// let person = {
//   name: "ahmad"
// };

// Object.defineProperties(user, {
//   name:{
//   value: "ali",
//   writable: false,
//   enumerable: true,
//   configurable: false
//   },
//   age:{
//     value: 20,
//     writable: false,
//     enumerable: true,
//     configurable: false
//   }
// });

// user.name = "habibullah";
// person.name = "ali reza";
// console.log(person);

// console.log(user);

// let person = {
//  name: "ahmad"
//  };
// //  Object.freeze(person);
// // Object.seal(person);
//   person.name = "ali reza";
//   console.log(person);

// function person(name) {
//   this.name = name;
// }

// person.prototype.sayHello = function() {
//   console.log("Hello " + this.name);
// };
// let p1 = new person("ali");
// p1.sayHello();

// const div1 =document.createElement("div");
// div1.textContent = "hello world";
// document.body.appendChild(div1);

// let showbtn = document.createElement("button");
// showbtn.innerText = "show text";
// document.body.appendChild(showbtn);

// let para = document.createElement("p");
// para.innerText = "lorem ipsum dolor sit amet consectetur adipisicing elit. Rem amet unde eius rerum voluptas accusantium debitis harum itaque beatae maiores illum facilis adipisci nobis, eos eum fugit minima tempore exercitationem!";
// showbtn.addEventListener("click", function() {
//   document.body.appendChild(para);
// });

// let removebtn = document.createElement("button");
// removebtn.innerText = "x";
// document.body.appendChild(removebtn);

// const div = document.createElement('div');
// const btn1 = document.createElement('button');
// btn1.textContent = "show text";

// div.style.width = "200px";
// div.style.height = "200px";
// div.style.backgroundColor = "black";

// document.body.appendChild(btn1);
// document.body.appendChild(div);

// function greet() {
//   alart(`clicked`);
// }

// btn1.addEventListener('click', () => {
//   if(div.classList.toggle(`active`)) {
//     div.remove.toggle(`active`);
//   }
// });

// // dom = document object model
// const div = document.createElement("div");
// div.textContent = "hello world";
// div.style.height = "100px";
// div.style.width = "100px";
// div.style.backgroundColor = "black";
// div.style.color = "yellow";

// document.body.appendChild(div);

// const ul = document.querySelector("ul");
// const third = document.getElementById("third");
// const sec = document.getElementById("secend");
// const li = document.createElement("li");
// li.textContent = "drinks";
// // ul.appendChild(li);
// // ul.prepend(li);
// ul.insertBefore(li, sec);
// // li.remove(third);
// document.querySelector("ul").remove();

// const task = document.getElementById('task');
// const btn = document.getElementById('addbtn');

// // btn.addEventListener('click', (e) => {
// //     console.log(e.type);
    
// //     const li = document.createElement('li');
// //     li.innerHTML = prompt("enter value: ");
// //     task.appendChild(li);
// // });    

// //event listener
// function greet() {
//     alert('ok');
// }
// btn.addEventListener('click', greet);
// btn.removeEventListener('click', greet);

// const outer = document.getElementById('outer');
// const inner = document.getElementById('inner');

// // document.getElementById('outer').addEventListener('click', () => console.log('outer'));
// document.getElementById('outer').addEventListener('click', () => outer.style.backgroundColor = "red", outer.style.height = "500px");
// // document.getElementById('inner').addEventListener('click', () => console.log('inner'));
// document.getElementById('inner').addEventListener('click', () => inner.textContent = "switch on");

// document.querySelector("#list").addEventListener("click", (e) => {
//     if (e.target.tagName === "LI") {
//         console.log("clicked:", e.target.textContent);
//     }
// });

//dom manipulation(advanced)

const link = document.querySelector('a');
link.textContent = "fanaven";
console.log(link.getAttribute("href"));

// link.getAttribute("href");
link.setAttribute('href', "https://fanaven.com");
link.setAttribute('target', "_blank");
link.removeAttribute('title');

link.classList.add('links');
link.classList.add('active');
// link.classList.remove('links');
link.classList.toggle('links');

const active = document.querySelector('.active');
active.style.backgroundColor = "red";
active.style.borderRadius = "5px 10px";


