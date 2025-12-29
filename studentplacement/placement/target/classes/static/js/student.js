const base = "http://localhost:8081/api";
const token = localStorage.getItem("token"); // ✅ FIX 1: Use "token", not "jwt"
const email = localStorage.getItem("email");
const userId = localStorage.getItem("userId"); // ✅ FIX 2: Get userId for applications

// Redirect to login if not logged in
if (!token || !userId) {
  alert("Please log in first!");
  window.location.href = "login.html";
}

document.getElementById("welcome").textContent = "Welcome, " + email;

async function loadCompanies() {
  const res = await fetch(`${base}/companies`, {
    headers: { Authorization: "Bearer " + token },
  });

  const table = document.getElementById("companyList");
  table.innerHTML = "";

  if (!res.ok) {
    table.innerHTML = `<tr><td colspan="5">Failed to fetch companies ❌</td></tr>`;
    return;
  }

  const data = await res.json();
  if (data.length === 0) {
    table.innerHTML = `<tr><td colspan="5">No companies available.</td></tr>`;
    return;
  }

  // ✅ FIX 3: Build table rows (<tr>) instead of list items (<li>)
  data.forEach((c) => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${c.name}</td>
        <td>${c.role}</td>
        <td>${c.packageLpa}</td>
        <td>${c.eligibility}</td>
        <td><button onclick="apply(${c.id})">Apply</button></td>
    `;
    table.appendChild(row);
  });
}

async function apply(companyId) {
  // ✅ FIX 4: Send correct JSON structure with IDs
  const res = await fetch(`${base}/applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify({
      user: { id: userId },
      company: { id: companyId },
      status: "Applied",
    }),
  });

  const text = await res.text();
  alert(res.ok ? "✅ Application submitted!" : "❌ " + text);
}

// This function was in student.html, adding it here
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// Load companies when the page loads
window.onload = loadCompanies;