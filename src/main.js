const form = document.getElementById("login-form");
const statusDiv = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Jika dibuka dalam tetingkap desktop Tauri, gunakan backend Rust
  if (window.__TAURI__ && window.__TAURI__.core) {
    try {
      const response = await window.__TAURI__.core.invoke("login", { username, password });
      statusDiv.textContent = response;
      statusDiv.className = "success";
    } catch (err) {
      statusDiv.textContent = err;
      statusDiv.className = "error";
    }
  } else {
    // Fallback jika dibuka terus melalui pelayar web (localhost:3366)
    if (username === "bbm" && password === "bbm1234") {
      statusDiv.textContent = "Login berhasil! Selamat datang, bbm. (Mode Web)";
      statusDiv.className = "success";
    } else {
      statusDiv.textContent = "Username atau password salah!";
      statusDiv.className = "error";
    }
  }
});
