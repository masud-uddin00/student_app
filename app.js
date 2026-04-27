// ADD STUDENT
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("studentForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const key = document.getElementById("storageKey").value;
      const student = {
        id: document.getElementById("studentId").value,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        course: document.getElementById("course").value
      };

      let data = JSON.parse(localStorage.getItem(key)) || [];
      data.push(student);

      localStorage.setItem(key, JSON.stringify(data));

      alert("Student Added!");

      form.reset();
    });
  }
});


// VIEW STUDENTS
function loadStudents() {
  const key = document.getElementById("viewKey").value;
  const table = document.getElementById("studentTable");

  table.innerHTML = "";

  let data = JSON.parse(localStorage.getItem(key));

  if (!data || data.length === 0) {
    table.innerHTML = "<tr><td colspan='5' class='text-center'>No Data Found</td></tr>";
    return;
  }

  data.forEach(student => {
    const row = `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.phone}</td>
        <td>${student.course}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}