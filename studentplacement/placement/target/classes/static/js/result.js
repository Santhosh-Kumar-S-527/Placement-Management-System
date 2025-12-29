const base = 'http://localhost:8081/api';
const token = localStorage.getItem('token');

// ADD RESULT
async function createResult() {
  const userId = document.getElementById('resUserId').value;
  const companyId = document.getElementById('resCompanyId').value;
  const role = document.getElementById('resRole').value;
  // ✅ FIX: Default to 0.0 if input is empty to avoid sending NaN
  const packageOffered = parseFloat(document.getElementById('resPackage').value) || 0.0;
  const dateOfJoining = document.getElementById('resJoinDate').value;

  const res = await fetch(`${base}/results`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    },
    body: JSON.stringify({
      user: { id: userId },
      company: { id: companyId },
      role,
      packageOffered,
      dateOfJoining
    })
  });

  const text = await res.text();
  document.getElementById('resResult').innerText = res.ok
    ? 'Result added successfully ✅'
    : 'Error: ' + text;

  if (res.ok) loadResults();
}

// VIEW RESULTS
async function loadResults() {
  const res = await fetch(`${base}/results`, {
    headers: { 'Authorization': 'Bearer ' + token }
  });

  const list = document.getElementById('resultsList');
  list.innerHTML = '';

  if (!res.ok) {
    list.innerText = 'Failed to load results ❌';
    return;
  }

  const arr = await res.json();
  arr.forEach(r => {
    const li = document.createElement('li');
    li.innerText = `#${r.id} | User ${r.user?.id} → ${r.company?.name} | ${r.role} | ₹${r.packageOffered}L | Join: ${r.dateOfJoining}`;
    list.appendChild(li);
  });
}