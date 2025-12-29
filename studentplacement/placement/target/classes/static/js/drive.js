const base = 'http://localhost:8081/api';
const token = localStorage.getItem('token');

// CREATE DRIVE
async function createDrive() {
  const companyId = document.getElementById('driveCompanyId').value;
  const date = document.getElementById('driveDate').value;
  const role = document.getElementById('driveRole').value;

  const res = await fetch(`${base}/drives`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({ company: { id: companyId }, date, role })
  });

  if (res.ok) {
    alert('Drive scheduled successfully ✅');
    loadDrives();
  } else {
    alert('Error scheduling drive ❌');
  }
}

// VIEW ALL DRIVES
async function loadDrives() {
  const res = await fetch(`${base}/drives`, {
    headers: { 'Authorization': 'Bearer ' + token }
  });

  const list = document.getElementById('drivesList');
  list.innerHTML = '';

  if (!res.ok) {
    list.innerText = 'Failed to load drives ❌';
    return;
  }

  const arr = await res.json();
  arr.forEach(d => {
    const li = document.createElement('li');
    li.innerText = `Drive #${d.id} | ${d.company?.name} | ${d.role} | ${d.date}`;
    list.appendChild(li);
  });
}

// STUDENT APPLY TO DRIVE (REMOVED)
// The function applyDrive() was here, but it was pointing to the wrong
// API endpoint (/api/applications) and sending data that the
// backend ApplicationController cannot accept.
// This feature requires a backend change to the Application model.