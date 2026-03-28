const API = "http://localhost:5000/api";

// LOAD POSTS
async function loadPosts() {
  const res = await fetch(API + "/posts");
  const posts = await res.json();

  const container = document.getElementById("posts");

  container.innerHTML = "";

  posts.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <p>${p.text}</p>
        ${p.fileUrl ? `<a href="/uploads/${p.fileUrl}" target="_blank">View File</a>` : ""}
      </div>
    `;
  });
}

// LOAD FILES
async function loadFiles() {
  const res = await fetch(API + "/files");
  const files = await res.json();

  const list = document.getElementById("fileList");

  list.innerHTML = "";

  files.forEach(file => {
    list.innerHTML += `
      <li>
        ${file.title}
        <a href="/uploads/${file.fileUrl}" download>Download</a>
      </li>
    `;
  });
}

// CALL FUNCTIONS
loadPosts();
loadFiles();