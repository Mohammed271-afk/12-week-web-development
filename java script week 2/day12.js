const student ={
   name :"Mohammed",
   age :22
 }; 

 const studentxt = JSON.stringify(student);
 console.log(studentxt);


const student = {
    name: "Mohammed",
    age: 22
};

 const message = document.querySelecter("#title");
  message.textContent =" i am trying my best";
  console.log(message.Content)  ; 

// JSON practice
const studentText = JSON.stringify(student);
console.log(studentText);

const studentParsed = JSON.parse(studentText);
console.log(studentParsed.name);
console.log(studentParsed.age);

// DOM practice
const info = document.querySelector("#info");
info.textContent = "I am learning JavaScript";

const title = document.querySelector("#title");
title.textContent = "DOM Practice";

const heading = document.querySelector(".student");
heading.textContent = "My name is Mohammed";

const paragraph = document.querySelector(".course");
paragraph.textContent = "I am learning Web Development";

const skills = document.querySelectorAll(".skill");
skills.forEach(function(skill) {
    skill.textContent += " — I am improving!";
});
console.log(info.textContent);
console.log(title.textContent);
console.log(heading.textContent);
console.log(paragraph.textContent);
