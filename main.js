let student = {
  name: "Азамат",
  age: 20,
  group: "ПИ-1-23",
  favoriteSubject: "Программирование"
};
let jsonStudent = JSON.stringify(student);
console.log(jsonStudent);

const parsedStudent = JSON.parse(jsonStudent);
console.log(parsedStudent);

let input = document.getElementById("nameInput");
let saveBtn = document.getElementById("saveBtn");
let result = document.getElementById("result");


let savedName = localStorage.getItem("name");

if (savedName) {
    result.textContent = savedName;
    input.value = savedName;
}

saveBtn.addEventListener("click", () => {
    const name = input.value;

    localStorage.setItem("name", name);

    result.textContent = name;
});