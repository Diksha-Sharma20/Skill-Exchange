// STUDENT SKILL EXCHANGE
// JavaScript for skill matching and registration

// Welcome message
function showWelcomeMessage() {
    let welcome = document.getElementById("welcomeMessage");

    if (welcome) {
        welcome.textContent = "Welcome to Student Skill Exchange! Share a skill and learn something new.";
    }
}


// Student skill data
let students = [
    {
        name: "Aditya",
        teach: "Python",
        learn: "HTML"
    },
    {
        name: "Tushar",
        teach: "Public Speaking",
        learn: "JavaScript"
    },
    {
        name: "Karan",
        teach: "Graphic Design",
        learn: "Python"
    },
    {
        name: "Simran",
        teach: "HTML",
        learn: "Graphic Design"
    },
    {
        name: "Rahul",
        teach: "Java",
        learn: "Public Speaking"
    },
    {
        name: "Priya",
        teach: "Excel",
        learn: "Python"
    },
    {
        name: "Arjun",
        teach: "Video Editing",
        learn: "HTML"
    },
    {
        name: "Mehak",
        teach: "JavaScript",
        learn: "Excel"
    },
    {
        name: "Harpreet",
        teach: "Communication",
        learn: "Java"
    },
    {
        name: "Neha",
        teach: "Python",
        learn: "Video Editing"
    }
];


// Skill matching function
function findSkillMatch() {

    let skillInput = document.getElementById("skillInput");
    let result = document.getElementById("matchResult");

    if (!skillInput || !result) {
        return;
    }

    let wantedSkill = skillInput.value.trim().toLowerCase();

    if (wantedSkill === "") {
        result.textContent = "Please enter a skill you want to learn.";
        return;
    }

    let matches = [];

    for (let i = 0; i < students.length; i++) {

        if (students[i].teach.toLowerCase() === wantedSkill) {
            matches.push(students[i]);
        }
    }

    if (matches.length > 0) {

        result.innerHTML = "<strong>Students who can teach " +
            skillInput.value + ":</strong>";

        for (let i = 0; i < matches.length; i++) {

            let student = document.createElement("p");

            student.textContent =
                matches[i].name + " can teach " + matches[i].teach +
                " and wants to learn " + matches[i].learn + ".";

            result.appendChild(student);
        }

    } else {

        result.textContent =
            "No matching student found. Try Python, HTML, Java, Excel or another skill.";
    }
}


// Registration form validation
function validateRegistration(event) {

    event.preventDefault();

    let studentName = document.getElementById("name").value.trim();
    let studentEmail = document.getElementById("email").value.trim();
    let teachSkill = document.getElementById("teach").value.trim();
    let learnSkill = document.getElementById("learn").value.trim();

    let message = document.getElementById("formMessage");

    if (studentName === "" || studentEmail === "" ||
        teachSkill === "" || learnSkill === "") {

        message.textContent = "Please fill all required fields.";
        message.style.color = "red";

        return;
    }

    if (teachSkill.toLowerCase() === learnSkill.toLowerCase()) {

        message.textContent =
            "Please choose different skills for teaching and learning.";

        message.style.color = "red";

        return;
    }

    message.textContent =
        "Registration successful! Welcome to Student Skill Exchange, " +
        studentName + ".";

    message.style.color = "green";
}


// Run JavaScript when page loads
document.addEventListener("DOMContentLoaded", function () {

    showWelcomeMessage();

    let registrationForm = document.getElementById("registrationForm");

    if (registrationForm) {
        registrationForm.addEventListener("submit", validateRegistration);
    }

});

// Get the registration form
const registrationForm = document.getElementById("registrationForm");

// Get the date of birth and age fields
const dob = document.getElementById("dob");
const age = document.getElementById("age");

// Get the message area
const formMessage = document.getElementById("formMessage");


// Function to calculate age
function calculateAge() {

    const birthDate = new Date(dob.value);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
        today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (
            monthDifference === 0 &&
            today.getDate() < birthDate.getDate()
        )
    ) {
        years--;
    }

    if (years >= 0) {
        age.value = years;
    } else {
        age.value = "";
    }
}


// Calculate age when date of birth changes
dob.addEventListener("change", calculateAge);


// Registration form submission
registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    formMessage.textContent =
        "Registration form completed successfully!";

});


// Clear message when form is reset
registrationForm.addEventListener("reset", function() {

    formMessage.textContent = "";

});