const API = "https://attendance-monitoring-system-2-oubl.onrender.com/api";

// Load students on start
window.onload = () => {
  loadStudents();
};

// ================= STUDENTS =================

async function loadStudents() {
  const res = await fetch(`${API}/students`);
  const students = await res.json();

  const list = document.getElementById("studentList");
  const select1 = document.getElementById("attendanceStudent");
  const select2 = document.getElementById("summaryStudent");

  list.innerHTML = "";
  select1.innerHTML = "";
  select2.innerHTML = "";

  students.forEach(s => {
    // List
    const li = document.createElement("li");
    li.innerHTML = `
      ${s.name}
      <div>
        <button onclick="deleteStudent('${s.id}')">❌</button>
      </div>
    `;
    list.appendChild(li);

    // Dropdowns
    select1.innerHTML += `<option value="${s.id}">${s.name}</option>`;
    select2.innerHTML += `<option value="${s.id}">${s.name}</option>`;
  });
}

async function addStudent() {
  const name = document.getElementById("studentName").value;

  if (!name) return alert("Enter name");

  await fetch(`${API}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name })
  });

  document.getElementById("studentName").value = "";
  loadStudents();
}

async function deleteStudent(id) {
  await fetch(`${API}/students/${id}`, {
    method: "DELETE"
  });

  loadStudents();
}

// ================= ATTENDANCE =================

async function markAttendance() {
  const student_id = document.getElementById("attendanceStudent").value;
  const status = document.getElementById("status").value;

  await fetch(`${API}/attendance`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ student_id, status })
  });

  alert("Attendance recorded!");
}

// ================= SUMMARY =================

async function getSummary() {
  const id = document.getElementById("summaryStudent").value;

  const res = await fetch(`${API}/attendance/summary/${id}`);
  const data = await res.json();

  document.getElementById("summaryResult").innerHTML = `
    <p>Present: ${data.total_present}</p>
    <p>Absent: ${data.total_absent}</p>
    <p>Percentage: ${data.attendance_percentage}%</p>
    <p style="color:red;">${data.alert || ""}</p>
  `;
}