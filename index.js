// Array of student names
const students = [
    "Praise",
    "David",
    "Gabriel",
    "Joel",
    "Emmanuel"
];

// Object of my information
const me = {
    name: "TY",
    age: 20,
    course: "Computer Science"
};

// DOM elements
const heading = document.getElementById("heading");
const studentList = document.getElementById("studentList");
const info = document.getElementById("myInfo");
const backgroundButton = document.getElementById("change-background-btn");
const addStudentButton = document.getElementById("changeBtn");

// Updating the header title
heading.textContent = "Week 3 JavaScript Practice";

// Display all students
function displayStudents() {
    studentList.innerHTML = "";

    for (let i = 0; i < students.length; i++) {
        const li = document.createElement("li");
        li.textContent = students[i];
        studentList.appendChild(li);
    }
}

displayStudents();

// Display my information
info.innerHTML = `
    <h3>My Information</h3>
    <p><strong>Name:</strong> ${me.name}</p>
    <p><strong>Age:</strong> ${me.age}</p>
    <p><strong>Course:</strong> ${me.course}</p>
`;

// Change background color and heading
const backgroundColors = ["red", "blue", "green", "whitesmoke"];
let colorIndex = 0;

backgroundButton.addEventListener("click", function () {
    document.body.style.backgroundColor = backgroundColors[colorIndex];
    colorIndex = (colorIndex + 1) % backgroundColors.length;
    heading.textContent = "Ty is the GREATEST!";
});

// Add a new student
addStudentButton.addEventListener("click", function () {
    const newStudent = prompt("Enter a student name:");

    if (newStudent && newStudent.trim() !== "") {
        students.push(newStudent.trim());
        displayStudents();
    }
});
