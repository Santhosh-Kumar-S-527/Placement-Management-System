const base = 'http://localhost:8081/api';
let token = localStorage.getItem("token");
const email = localStorage.getItem("email");

document.getElementById("userEmail").innerText = email || "User";

// Redirect if no token
if (!token) {
  alert("Please log in first!");
  window.location.href = "login.html";
}

// ✅ Load all companies on page load
async function loadCompanies() {
  try {
    const res = await fetch(`${base}/companies`, {
      headers: { "Authorization": "Bearer " + token }
    });

    const list = document.getElementById("companiesList");
    list.innerHTML = "";

    if (!res.ok) {
      list.innerHTML = "<li>Failed to load companies ❌</li>";
      return;
    }

    const data = await res.json();
    if (data.length === 0) {
      list.innerHTML = "<li>No companies registered yet.</li>";
    } else {
      // ✅ Display all company fields
      data.forEach(c => {
        const li = document.createElement("li");
        li.textContent = `${c.name} | ${c.role} | ${c.packageLpa} | ${c.eligibility}`;
        list.appendChild(li);
      });
    }
  } catch (err) {
    console.error("Error loading companies:", err);
  }
}

// ✅ Add new company
document.getElementById("addCompanyBtn").addEventListener("click", async () => {
  // ✅ Get all fields from the new form
  const name = document.getElementById("companyName").value.trim();
  const role = document.getElementById("companyRole").value.trim();
  const packageLpa = document.getElementById("companyPackage").value.trim();
  const eligibility = document.getElementById("companyEligibility").value.trim();

  if (!name || !role || !packageLpa || !eligibility) {
    alert("Please fill in all fields!");
    return;
  }

  try {
    const res = await fetch(`${base}/companies`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      // ✅ Send all fields in the request body
      body: JSON.stringify({ name, role, packageLpa, eligibility })
    });

    const text = await res.text();

    if (res.ok) {
      document.getElementById("companyResult").innerText = "✅ Company added successfully!";
      // Clear all inputs
      document.getElementById("companyName").value = "";
      document.getElementById("companyRole").value = "";
      document.getElementById("companyPackage").value = "";
      document.getElementById("companyEligibility").value = "";
      loadCompanies(); // Refresh the list
    } else {
      console.error("Error response:", text);
      alert("Error adding company:\n" + text);
    }
  } catch (err) {
    console.error("Request failed:", err);
    alert("Request failed. Check console for details.");
  }
});

// ✅ Logout
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// Initial load
loadCompanies();