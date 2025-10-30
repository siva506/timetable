const form = document.getElementById("entryForm");
const tableBody = document.querySelector("#timetable tbody");
const submitBtn = document.getElementById("submitTimetable");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const subjectName = document.getElementById("subjectName").value;
  const subjectCode = document.getElementById("subjectCode").value;
  const facultyName = document.getElementById("facultyName").value;
  const startTime = document.getElementById("startTime").value;
  const endTime = document.getElementById("endTime").value;
  const editIndex = document.getElementById("editIndex").value;

  const rowData = [subjectName, subjectCode, facultyName, startTime, endTime];

  if (editIndex) {
    const row = tableBody.rows[editIndex];
    for (let i = 0; i < rowData.length; i++) {
      row.cells[i].textContent = rowData[i];
    }
    row.cells[5].innerHTML = `<button onclick="editRow(${editIndex})">Edit</button>`;
  } else {
    const row = tableBody.insertRow();
    rowData.forEach(data => {
      const cell = row.insertCell();
      cell.textContent = data;
    });
    const actionCell = row.insertCell();
    actionCell.innerHTML = `<button onclick="editRow(${tableBody.rows.length - 1})">Edit</button>`;
  }

  form.reset();
  document.getElementById("editIndex").value = "";
});

function editRow(index) {
  const row = tableBody.rows[index];
  document.getElementById("subjectName").value = row.cells[0].textContent;
  document.getElementById("subjectCode").value = row.cells[1].textContent;
  document.getElementById("facultyName").value = row.cells[2].textContent;
  document.getElementById("startTime").value = row.cells[3].textContent;
  document.getElementById("endTime").value = row.cells[4].textContent;
  document.getElementById("editIndex").value = index;
}

submitBtn.addEventListener("click", function () {
  const timetable = [];
  for (let row of tableBody.rows) {
    const entry = {
      subjectName: row.cells[0].textContent,
      subjectCode: row.cells[1].textContent,
      facultyName: row.cells[2].textContent,
      startTime: row.cells[3].textContent,
      endTime: row.cells[4].textContent,
    };
    timetable.push(entry);
  }
  console.log("Final Timetable:", timetable);
  alert("Timetable submitted! Check console for output.");
});