const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get the information entered by the user
    const studentName = document.getElementById("studentName").value.trim();
    const schoolName = document.getElementById("schoolName").value.trim();
    const course = document.getElementById("course").value.trim();

    const formMessage = document.getElementById("formMessage");
    const cardResult = document.getElementById("cardResult");

    // Check if all fields are filled
    if (studentName === "" || schoolName === "" || course === "") {
        formMessage.textContent = "Please fill in all fields!";
        cardResult.hidden = true;
        return;
    }

    // Display the information on the student card
    document.getElementById("cardStudentName").textContent = studentName;
    document.getElementById("cardSchoolName").textContent = schoolName;
    document.getElementById("cardCourse").textContent = course;

    // Display the card and remove the error message
    formMessage.textContent = "";
    cardResult.hidden = false;
});