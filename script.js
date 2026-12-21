
/* =========================================
   STUDENT RECORD EXPLORER
   JavaScript Experiment Lab
   ========================================= */


/* 1. ARRAY - Store student records */

let students = [
    {
        id: 1,
        name: "Asha",
        subject: "Computer Science",
        mark: 92
    },
    {
        id: 2,
        name: "Ravi",
        subject: "Mathematics",
        mark: 84
    },
    {
        id: 3,
        name: "Priya",
        subject: "Physics",
        mark: 76
    }
];

let nextId = 4;


/* 2. OBJECT - Student records are objects */


/* 3. FUNCTION - Calculate grade */

function getGrade(mark) {

    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";

    return "Needs practice";
}


/* 4. FUNCTION - Calculate average */

function calculateAverage() {

    if (students.length === 0) return 0;

    const total = students.reduce(
        (sum, student) => sum + student.mark,
        0
    );

    return (total / students.length).toFixed(2);
}


/* 5. FUNCTION - Find highest mark */

function findHighestMark() {

    if (students.length === 0) return 0;

    return Math.max(
        ...students.map(student => student.mark)
    );
}


/* 6. FUNCTION - Display student records */

function displayStudents(list = students) {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    if (list.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6">No student records found.</td>
            </tr>
        `;

        return;
    }

    list.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.subject,
            student.mark,
            getGrade(student.mark)
        ];

        values.forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {

            deleteStudent(student.id);

        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });

}


/* 7. FUNCTION - Update summary */

function updateSummary() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("averageMark").textContent =
        calculateAverage();

    document.getElementById("highestMark").textContent =
        findHighestMark();

}


/* 8. FUNCTION - Refresh application */

function refreshApp() {

    displayStudents();

    updateSummary();

}


/* 9. FUNCTION - Add new student */

document.getElementById("studentForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const nameInput =
            document.getElementById("studentName");

        const subjectInput =
            document.getElementById("studentSubject");

        const markInput =
            document.getElementById("studentMark");

        const name = nameInput.value.trim();

        const subject = subjectInput.value.trim();

        const markText = markInput.value.trim();

        const mark = Number(markText);

        if (!name || !subject || markText === "") {

            alert("Please fill all fields.");

            return;

        }

        if (!Number.isFinite(mark) || mark < 0 || mark > 100) {

            alert("Enter a valid mark between 0 and 100.");

            return;

        }

        const newStudent = {

            id: nextId++,

            name: name,

            subject: subject,

            mark: mark

        };

        students.push(newStudent);

        this.reset();

        refreshApp();

        alert("Student added successfully!");

    });


/* 10. FUNCTION - Search student records
   STRING METHODS: trim(), toLowerCase(), includes()
*/

document.getElementById("searchInput")
    .addEventListener("input", function() {

        const searchText = this.value.trim().toLowerCase();

        const filteredStudents = students.filter(student => {

            return (
                student.name.toLowerCase().includes(searchText) ||
                student.subject.toLowerCase().includes(searchText)
            );

        });

        displayStudents(filteredStudents);

    });


/* 11. FUNCTION - Delete student */

function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(student => student.id !== id);

    refreshApp();

}


/* 12. FILE HANDLING - Export JSON */

document.getElementById("exportBtn")
    .addEventListener("click", function() {

        const jsonText = JSON.stringify(students, null, 2);

        const blob = new Blob(
            [jsonText],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = "student-records.json";

        link.click();

        URL.revokeObjectURL(url);

    });


/* 13. FILE HANDLING - Import JSON */

document.getElementById("importFile")
    .addEventListener("change", async function() {

        const file = this.files[0];

        if (!file) return;

        try {

            const text = await file.text();

            const records = JSON.parse(text);

            if (!Array.isArray(records)) {

                throw new Error("Invalid JSON structure.");

            }

            const validRecords = records.every(student => {

                return (
                    student !== null &&
                    typeof student === "object" &&
                    !Array.isArray(student) &&
                    Number.isSafeInteger(student.id) &&
                    student.id > 0 &&
                    typeof student.name === "string" &&
                    student.name.trim() !== "" &&
                    typeof student.subject === "string" &&
                    student.subject.trim() !== "" &&
                    typeof student.mark === "number" &&
                    Number.isFinite(student.mark) &&
                    student.mark >= 0 &&
                    student.mark <= 100
                );

            });

            if (!validRecords) {

                throw new Error("Invalid student records.");

            }

            const ids = records.map(student => student.id);

            if (new Set(ids).size !== ids.length) {

                throw new Error("Duplicate student IDs found.");

            }

            students = records.map(student => ({
                id: student.id,
                name: student.name.trim(),
                subject: student.subject.trim(),
                mark: student.mark
            }));

            nextId = students.length > 0
                ? Math.max(...students.map(student => student.id)) + 1
                : 1;

            refreshApp();

            alert("Student records imported successfully!");

        } catch (error) {

            alert("Import failed: " + error.message);

        }

        this.value = "";

    });


/* 14. FUNCTION - Reset sample data */

document.getElementById("resetBtn")
    .addEventListener("click", function() {

        const confirmReset = confirm(
            "Reset all records to sample data?"
        );

        if (!confirmReset) return;

        students = [
            {
                id: 1,
                name: "Asha",
                subject: "Computer Science",
                mark: 92
            },
            {
                id: 2,
                name: "Ravi",
                subject: "Mathematics",
                mark: 84
            },
            {
                id: 3,
                name: "Priya",
                subject: "Physics",
                mark: 76
            }
        ];

        nextId = 4;

        document.getElementById("studentForm").reset();

        document.getElementById("searchInput").value = "";

        refreshApp();

        alert("Sample data restored!");

    });


/* 15. INITIALIZE APPLICATION */

refreshApp();
