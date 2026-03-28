const API = "http://localhost:5000/api";

/* LOGIN */
async function login() {
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      email: email.value,
      password: password.value
    })
  });

  const data = await res.json();

  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);
  localStorage.setItem("userId", data.userId);

  if (data.role === "student") {
    window.location = "dashboard.html";
  } else {
    window.location = "dashboard.html";
  }
}

/* REGISTER */
async function register() {
  await fetch(API + "/auth/register", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      password: password.value,
      role: role.value
    })
  });

  alert("Registered!");
  window.location = "login.html";
}

/* NAVIGATION */
function goToRegister() {
  window.location = "register.html";
}

function logout() {
  localStorage.clear();
  window.location = "login.html";
}

/* FILE UPLOAD */
async function uploadFile() {
  const formData = new FormData();
  formData.append("title", document.getElementById("title").value);
  formData.append("file", document.getElementById("file").files[0]);

  await fetch(API + "/files/upload", {
    method: "POST",
    body: formData
  });

  alert("File uploaded");
}

/* MEETUP */
async function createMeetup() {
  await fetch(API + "/meetups", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      title: mtitle.value,
      date: date.value,
      time: time.value,
      link: link.value
    })
  });

  alert("Meetup created");
}