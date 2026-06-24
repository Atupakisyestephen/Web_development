let allStudents = [];
let currentPage = 1;
let rowsPerPage = 15;

// ================= REGISTER STUDENT =================
async function registerStudent() {
    const student = {
        reg_no: document.getElementById("reg_no").value,
        fullname: document.getElementById("fullname").value,
        gender: document.getElementById("gender").value,
        course: document.getElementById("course").value,
        intake: document.getElementById("intake").value,
        year: document.getElementById("year").value,
        phone: document.getElementById("phone").value
    };

    const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    });

    const data = await response.json();
    alert(data.message);

    document.getElementById("registerForm").reset();
}



// ================= LOAD STUDENTS WITH PAGINATION =================
async function loadStudents() {
    const table = document.getElementById("studentsTable");

    try {
        const response = await fetch("http://localhost:3000/students");
        allStudents = await response.json();

        if (allStudents.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="8">No students found</td>
                </tr>
            `;
            return;
        }

        currentPage = 1; // reset to first page
        displayStudents(currentPage);
        setupPagination();

    } catch (error) {
        table.innerHTML = `
            <tr>
                <td colspan="7">Error loading students</td>
            </tr>
        `;
    }
}


// ================= DISPLAY STUDENTS PER PAGE =================
function displayStudents(page) {
    const table = document.getElementById("studentsTable");
    table.innerHTML = "";

    let start = (page - 1) * rowsPerPage;
    let end = start + rowsPerPage;

    let paginatedStudents = allStudents.slice(start, end);

    let rows = "";

    paginatedStudents.forEach(student => {
        rows += `
            <tr>
                <td>${student.reg_no}</td>
                <td>
                    <input type="text" id="name-${student.reg_no}" value="${student.fullname}">
                </td>
                <td>
                    <input type="text" id="gender-${student.reg_no}" value="${student.gender}">
                </td>
                <td>
                    <input type="text" id="course-${student.reg_no}" value="${student.course}">
                </td>
                <td>
                  <input type="text" id="intake-${student.reg_no}" value="${student.intake}">
                </td>
                <td>
                    <input type="text" id="year-${student.reg_no}" value="${student.year}">
                </td>
                <td>
                    <input type="text" id="phone-${student.reg_no}" value="${student.phone}">
                </td>
                <td>
                  <a href="profile.html?reg_no=${student.reg_no}" class="btn-profile">👁 View</a>

                  <button class="action-btn edit-btn" onclick="updateStudent('${student.reg_no}')">💾 Save</button>

                  <button class="action-btn delete-btn" onclick="deleteStudent('${student.reg_no}')">🗑 Delete</button>
                </td>
            </tr>
        `;
    });

    table.innerHTML = rows;
}


// ================= SEARCH STUDENTS =================
function searchStudents() {

    const search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const filteredStudents =
        allStudents.filter(student =>

            student.reg_no
            .toLowerCase()
            .includes(search)

            ||

            student.fullname
            .toLowerCase()
            .includes(search)
        );

    currentPage = 1;

    displayFilteredStudents(filteredStudents);
}


// ================= DISPLAY FILTERED STUDENTS =================
function displayFilteredStudents(students) {

    const table =
        document.getElementById("studentsTable");

    const paginationDiv =
        document.getElementById("pagination");

    if (students.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="8">
                    No students found
                </td>
            </tr>
        `;

        paginationDiv.innerHTML = "";

        return;
    }

    // Pagination calculations
    const start =
        (currentPage - 1) * rowsPerPage;

    const end =
        start + rowsPerPage;

    const paginatedStudents =
        students.slice(start, end);

    let rows = "";

    paginatedStudents.forEach(student => {

        rows += `
            <tr>

                <td>${student.reg_no}</td>

                <td>
                    <input
                        type="text"
                        id="name-${student.reg_no}"
                        value="${student.fullname}"
                    >
                </td>

                <td>
                    <input
                        type="text"
                        id="gender-${student.reg_no}"
                        value="${student.gender}"
                    >
                </td>

                <td>
                    <input
                        type="text"
                        id="course-${student.reg_no}"
                        value="${student.course}"
                    >
                </td>

                <td>
                    <input
                        type="text"
                        id="intake-${student.reg_no}"
                        value="${student.intake}"
                    >
                </td>

                <td>
                    <input
                        type="text"
                        id="year-${student.reg_no}"
                        value="${student.year}"
                    >
                </td>

                <td>
                    <input
                        type="text"
                        id="phone-${student.reg_no}"
                        value="${student.phone}"
                    >
                </td>

                <td>

                    <a
                        href="profile.html?reg_no=${student.reg_no}"
                        class="btn-profile"
                    >
                        👁 View
                    </a>

                    <button
                        class="action-btn edit-btn"
                        onclick="updateStudent('${student.reg_no}')"
                    >
                        💾 Save
                    </button>

                    <button
                        class="action-btn delete-btn"
                        onclick="deleteStudent('${student.reg_no}')"
                    >
                        🗑 Delete
                    </button>

                </td>

            </tr>
        `;
    });

    table.innerHTML = rows;

    setupFilteredPagination(students);
}


// ================= FILTERED PAGINATION =================
function setupFilteredPagination(students) {

    const paginationDiv =
        document.getElementById("pagination");

    paginationDiv.innerHTML = "";

    const totalPages =
        Math.ceil(students.length / rowsPerPage);

    for (let i = 1; i <= totalPages; i++) {

        let btn =
            document.createElement("button");

        btn.innerText = i;

        btn.style.margin = "5px";
        btn.style.padding = "10px 15px";
        btn.style.border = "none";
        btn.style.borderRadius = "6px";
        btn.style.cursor = "pointer";
        btn.style.fontWeight = "bold";

        if (i === currentPage) {

            btn.style.background = "green";
            btn.style.color = "white";

        } else {

            btn.style.background = "#ddd";
            btn.style.color = "black";
        }

        btn.addEventListener("click", function () {

            currentPage = i;

            displayFilteredStudents(students);
        });

        paginationDiv.appendChild(btn);
    }
}


// ================= CREATE PAGE BUTTONS =================
function setupPagination() {
    const paginationDiv = document.getElementById("pagination");
    paginationDiv.innerHTML = "";

    let totalPages = Math.ceil(allStudents.length / rowsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        let btn = document.createElement("button");
        btn.innerText = i;

        btn.style.margin = "5px";
        btn.style.padding = "10px 15px";
        btn.style.border = "none";
        btn.style.borderRadius = "6px";
        btn.style.cursor = "pointer";
        btn.style.fontWeight = "bold";

        if (i === currentPage) {
            btn.style.background = "green";
            btn.style.color = "white";
        } else {
            btn.style.background = "#ddd";
            btn.style.color = "black";
        }

        btn.addEventListener("click", function () {
            currentPage = i;
            displayStudents(currentPage);
            setupPagination();
        });

        paginationDiv.appendChild(btn);
    }
}


// ================= UPDATE STUDENT =================
async function updateStudent(regNo) {

    const updatedStudent = {
        fullname: document.getElementById(`name-${regNo}`).value,
        gender: document.getElementById(`gender-${regNo}`).value,
        course: document.getElementById(`course-${regNo}`).value,
        intake: document.getElementById(`intake-${regNo}`).value,
        year: document.getElementById(`year-${regNo}`).value,
        phone: document.getElementById(`phone-${regNo}`).value
    };

    const response = await fetch(`http://localhost:3000/student/${regNo}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedStudent)
    });

    const data = await response.json();
    alert(data.message);

    loadStudents();
}


// ================= DELETE STUDENT =================
async function deleteStudent(regNo) {

    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
        return;
    }

    const response = await fetch(`http://localhost:3000/student/${regNo}`, {
        method: "DELETE"
    });

    const data = await response.json();
    alert(data.message);

    loadStudents();
}


// ================= FORM SUBMIT =================
document.getElementById("registerForm")?.addEventListener("submit", function (event) {
    event.preventDefault();
    registerStudent();
});


// ================= LOAD STUDENTS ON PAGE LOAD =================
loadStudents();