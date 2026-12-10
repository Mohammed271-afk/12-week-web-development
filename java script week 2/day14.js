// let buton = document.getElementById("startButton");
// let messages= document.getElementById("result");
// let buton = document.getElementById("myButton")
// buton.addEventListener("click",function(event){
//     console.log(event.target);
//     // messages.textContent="Welcome to Day 14!";
// let count=0;
// let incr =document.getElementById("increase");
// let rest = document.getElementById("reset");
// let display = document.getElementById("count");
// incr.style.backgroundColor="red";
// rest.style.backgroundColor="lightgreen";
//  incr.addEventListener("click",function(){
// count++;
// display.textContent=count;
// });
// rest.addEventListener("click",function(){
// count=0;
//  display.textContent=count;
//  });
// let button =document.getElementById("but");
// let message = document.getElementById("title");
// button.addEventListener("click",function(){
//     message.textContent="i am becoming a web developer!";
// })
// // message.innerHTML="<b>hello</b>";
let count=0;
let message=document.getElementById("par");
let display=document.getElementById("count");
let inc = document.getElementById("increase");
let res = document.getElementById("reset");
let changes =document.getElementById("change");
document.body.style.backgroundColor="lightyellow";

changes.addEventListener("click",function(){
message.textContent=("i am ready for day 15!");
});

inc.addEventListener("click",function(){
    count++;
    display.textContent=count;
});
res.addEventListener("click",function(){
    count=0;
        display.textContent=count;
});
