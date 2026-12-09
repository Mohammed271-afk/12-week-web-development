const student = {
    name : "mohammed",
    age : 21
};
const studentText = JSON.stringify(student);
console.log(studentText);

const studentparse =JSON.parse(studentText);
console.log(studentparse);
console.log(student.name);
console.log(student.age);

//dom practice 2
const title = document.querySelector('#title');
info.textContent="am i really doing well";

const info =document.querySelector("#info");
info.textContent="see your progress";

const lang = document.querySelector(".Lang");
lang.textContent = "javascript & Python";

const skill =document.querySelector(".skill");
skill.forEach(function(skill){
    skill.textContent += "improving";
});
console.log(info.textContent);
console.log(title.textContent);
console.log(lang.textContent);
console.log(skill.textContent);
