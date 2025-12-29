const base = "http://localhost:8081/api/auth";

// REGISTER
async function registerUser() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const role = document.getElementById("regRole").value || "STUDENT";

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch(`${base}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();
    if (res.ok) {
      alert("✅ Registered Successfully! You can now login.");
      window.location.href = "login.html";
    } else {
      alert("❌ " + (data.error || "Registration failed"));
    }
  } catch (err) {
    alert("Server Error: " + err.message);
  }
}

// LOGIN
async function loginUser() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch(`${base}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("email", data.email);
      localStorage.setItem("userId", data.userId); // <-- ADD THIS LINE

      alert("✅ Login Successful!");

      // ROLE-BASED REDIRECT 🚀
      if (data.role === "STUDENT") {
        window.location.href = "student.html";
      } else if (data.role === "PLACEMENT_OFFICER") {
        window.location.href = "dashboard.html";
      } else if (data.role === "COMPANY_REP") {
        window.location.href = "company.html";
      } else {
        window.location.href = "index.html";
      }
    } else {
      alert("❌ " + (data.error || "Invalid credentials"));
    }
  } catch (err) {
    alert("Server Error: " + err.message);
  }
}

// LOGOUT
function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("email");
  localStorage.removeItem("userId"); // <-- ADD THIS LINE
  window.location.href = "login.html";
}