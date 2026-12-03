const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const dob = document.getElementById("dob").value;

    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("Enter a valid student name");
        return;
    }

    if (!/^\d{10}$/.test(mobile)) {
        alert("Enter a valid 10 digit mobile number");
        return;
    }

    if (!/^[A-Za-z0-9]+$/.test(roll)) {
        alert("Enter a valid roll number");
        return;
    }

    if (dob > new Date().toISOString().split("T")[0]) {
        alert("Date of birth cannot be in the future");
        return;
    }

    const row = document.createElement("tr");

    const values = [
        name, roll, email, department, year, dob
    ];

    values.forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    const actionCell = document.createElement("td");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function() {
        row.remove();
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);

    studentList.appendChild(row);

    alert("Student Registered Successfully!");

    form.reset();
});