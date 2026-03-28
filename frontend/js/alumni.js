const API = "http://localhost:5000/api";

// CREATE POST
async function createPost() {
  const formData = new FormData();

  formData.append("text", document.getElementById("postText").value);
  formData.append("file", document.getElementById("postFile").files[0]);

  const res = await fetch(API + "/posts", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  alert(data.message || "Post created");
}

// UPLOAD FILE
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