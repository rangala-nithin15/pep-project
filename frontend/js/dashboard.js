const API = "http://localhost:5000/api";

/* 🔹 LOAD USER */
async function loadUser() {
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  const res = await fetch(`${API}/users/${userId}`);
  const data = await res.json();

  document.getElementById("username").innerText = data.name;
  document.getElementById("role").innerText = data.role;

  // 🔥 ROLE CONTROL
  if (role === "alumni") {
    document.getElementById("alumniSection").style.display = "block";
  } else {
    document.getElementById("studentSection").style.display = "block";
  }
}

/* 🔹 LOAD FILES */
async function loadFiles() {
  const res = await fetch(`${API}/files`);
  const files = await res.json();

  document.getElementById("fileCount").innerText = files.length;

  const list = document.getElementById("fileList");
  if (!list) return;

  list.innerHTML = "";

  files.forEach(file => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${file.title}
      <a href="/uploads/${file.fileUrl}" download>Download</a>
    `;

    list.appendChild(li);
  });
}

/* 🔹 UPLOAD FILE */
async function uploadFile() {
  const formData = new FormData();

  formData.append("title", document.getElementById("title").value);
  formData.append("file", document.getElementById("file").files[0]);

  await fetch(`${API}/files/upload`, {
    method: "POST",
    body: formData
  });

  alert("File uploaded");
  loadFiles(); // refresh
}

/* 🔹 CREATE MEETUP */
async function createMeetup() {
  await fetch(`${API}/meetups`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: mTitle.value,
      date: mDate.value,
      time: mTime.value,
      link: mLink.value
    })
  });

  alert("Meetup created");
  loadMeetups(); // refresh
}

/* 🔹 LOAD MEETUPS */
async function loadMeetups() {
  const res = await fetch(`${API}/meetups`);
  const data = await res.json();

  document.getElementById("meetupCount").innerText = data.length;

  const list = document.getElementById("meetupList");
  const container = document.getElementById("meetups");

  if (list) list.innerHTML = "";
  if (container) container.innerHTML = "";

  data.forEach(m => {
    const html = `
      <p>
        ${m.title} - ${m.date} ${m.time}
        <a href="${m.link}" target="_blank">Join</a>
      </p>
    `;

    if (list) {
      const li = document.createElement("li");
      li.innerHTML = html;
      list.appendChild(li);
    }

    if (container) {
      container.innerHTML += html;
    }
  });
}

/* 🔹 LOGOUT */
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

/* 🔥 INITIAL LOAD */
loadUser();
loadFiles();
loadMeetups();