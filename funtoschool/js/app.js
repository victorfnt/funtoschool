// Initialize or load data from localStorage
function getSchoolData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SCHOOL_DATA));
    return JSON.parse(JSON.stringify(DEFAULT_SCHOOL_DATA));
  }
  return JSON.parse(saved);
}

// Save updated data back to localStorage
function saveSchoolData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Reset everything back to clean default state
function resetDemoData() {
  if (confirm("Reset all demo scores, students, and announcements back to default?")) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SCHOOL_DATA));
    window.location.reload();
  }
}

// Automatic Nigerian Secondary/Primary Grading Scale
function calculateGrade(total) {
  if (total >= 75) return { grade: "A1", remark: "Excellent", badge: "bg-success" };
  if (total >= 70) return { grade: "B2", remark: "Very Good", badge: "bg-success" };
  if (total >= 65) return { grade: "B3", remark: "Good", badge: "bg-primary" };
  if (total >= 60) return { grade: "C4", remark: "Credit", badge: "bg-info text-dark" };
  if (total >= 50) return { grade: "C6", remark: "Credit", badge: "bg-info text-dark" };
  if (total >= 40) return { grade: "D7", remark: "Pass", badge: "bg-warning text-dark" };
  return { grade: "F9", remark: "Fail", badge: "bg-danger" };
}

// Helper to safely create text elements (prevents XSS)
function createTextEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  el.textContent = text;
  return el;
}