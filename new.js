let selectedOption = "";

/* 🎯 LOAD OPTIONS */
function loadOptions() {
  const stage = localStorage.getItem("stage");
  const container = document.getElementById("optionsContainer");

  if (!container) return;

  let options = [];

  if (stage === "10th") {
    options = [
      { key: "diploma", label: "Diploma" },
      { key: "inter", label: "Intermediate" },
      { key: "iti", label: "ITI" },
      { key: "vocational", label: "Vocational" },
      { key: "sports", label: "Sports" },
      { key: "finearts", label: "Fine Arts" }
    ];
  }

  if (stage === "12th") {
    options = [
      { key: "engineering", label: "Engineering" },
      { key: "medical", label: "Medical" },
      { key: "commerce", label: "Commerce" },
      { key: "arts", label: "Arts" },
      { key: "defence", label: "Defence" },
      { key: "management", label: "Management" }
    ];
  }

  container.innerHTML = options.map(opt =>
    `<button onclick="selectOption('${opt.key}')">${opt.label}</button>`
  ).join("");
}

/* 🎯 SELECT STAGE */
function selectStage(stage) {
  localStorage.setItem("stage", stage);
  selectedOption = "";

  document.getElementById("stageMsg").innerText =
    "✅ Selected: After " + stage;

  document.getElementById("mainTitle").innerText =
    "Career Guidance: After " + stage + " 🚀";

  loadOptions();
}

/* SECTION SWITCH */
function showSection(type) {
  document.getElementById("coursesSection").classList.add("hidden");
  document.getElementById("examsSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");

  if (type === "courses") {
    document.getElementById("coursesSection").classList.remove("hidden");
  }

  if (type === "exams") showExams();
  if (type === "colleges") showColleges();
}

/* COURSE INFO */
function selectOption(type) {
  const stage = localStorage.getItem("stage");

  if (!stage) {
    alert("Please select stage first 🎯");
    return;
  }

  selectedOption = type;

  const info10th = {
    diploma: "Engineering diplomas in CS, Civil, Mechanical.",
    inter: "Intermediate MPC, BiPC, MEC, CEC.",
    iti: "ITI jobs like electrician, fitter.",
    vocational: "Skill-based job courses.",
    sports: "Sports careers & training.",
    finearts: "Music, Dance, Painting."
  };

  const info12th = {
    engineering: "B.Tech, BE courses.",
    medical: "MBBS, BDS, Nursing.",
    commerce: "B.Com, CA, BBA.",
    arts: "BA, UPSC, Humanities.",
    defence: "Army, Navy, NDA.",
    management: "BBA, MBA careers."
  };

  let info = stage === "10th" ? info10th[type] : info12th[type];

  document.getElementById("infoBox").innerText =
    info || "Select a valid option";
}

/* EXAMS */
function showExams() {
  const stage = localStorage.getItem("stage");

  if (!stage) {
    alert("Select stage first 🎯");
    return;
  }

  const exams10th = {
    diploma: "POLYCET",
    inter: "EAMCET",
    iti: "ITI Entrance"
  };

  const exams12th = {
    engineering: "JEE, EAMCET",
    medical: "NEET",
    commerce: "CA Foundation",
    arts: "UPSC",
    defence: "NDA"
  };

  const exams = stage === "10th" ? exams10th : exams12th;

  document.getElementById("examsSection").classList.remove("hidden");
  document.getElementById("examsSection").innerHTML =
    `<h3>Exams</h3>
     <p>${exams[selectedOption] || "Select course first"}</p>`;
}

/* COLLEGES */
function showColleges() {
  const stage = localStorage.getItem("stage");

  document.getElementById("collegesSection").classList.remove("hidden");

  if (!stage) {
    document.getElementById("collegesSection").innerHTML =
      "<p>Select stage first 🎯</p>";
    return;
  }

  const colleges10th = ["Polytechnic Colleges", "ITI Institutes"];
  const colleges12th = ["IITs", "NITs", "AIIMS", "NIFT", "ICFAI"];

  const colleges = stage === "10th" ? colleges10th : colleges12th;

  document.getElementById("collegesSection").innerHTML =
    `<h3>Recommended Colleges</h3>
     ${colleges.map(c => `<p>🎓 ${c}</p>`).join("")}`;
}

/* CHATBOT */
function toggleChat() {
  const box = document.getElementById("chatBox");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function handleChat(e) {
  if (e.key !== "Enter") return;

  const input = document.getElementById("chatInput");
  const msg = input.value.toLowerCase().trim();
  input.value = "";

  let reply = "";
  let stage = "";
  if (msg.includes("10th") || msg.includes("after 10th")) stage = "10th";
  if (msg.includes("12th") || msg.includes("after 12th")) stage = "12th";

  let course = "";
  const courses10th = ["diploma", "intermediate", "iti", "vocational", "sports", "fine arts"];
  const courses12th = ["engineering", "medical", "commerce", "arts", "defence"];
  const allCourses = courses10th.concat(courses12th);

  for (let c of allCourses) {
    if (msg.includes(c)) course = c;
  }

  if (msg.includes("course")) {
    reply = stage
      ? stage === "10th"
        ? "After 10th: Diploma, Intermediate, ITI, Vocational, Sports, Fine Arts."
        : "After 12th: Engineering, Medical, Commerce, Arts, Defence."
      : "Choose based on your stage 🎯";
  } else if (msg.includes("exam")) {
    const exams10th = { diploma: "POLYCET", intermediate: "EAMCET", iti: "ITI Entrance", vocational: "Skill-based exams" };
    const exams12th = { engineering: "JEE, EAMCET", medical: "NEET", commerce: "CA Foundation", arts: "UPSC", defence: "NDA" };
    if (stage && course) {
      const exams = stage === "10th" ? exams10th : exams12th;
      reply = exams[course] || "Select a valid course first";
    } else reply = "Select stage and course first 🎯";
  } else if (msg.includes("college")) {
    const colleges10th = { diploma: ["Polytechnic Colleges", "Engineering Diploma Institutes"], iti: ["ITI Institutes"] };
    const colleges12th = { engineering: ["IITs", "NITs", "IIITs"], medical: ["AIIMS", "Medical Colleges"], commerce: ["ICFAI", "BBA Colleges"], arts: ["NIFT", "Arts Colleges"], defence: ["Defence Academies"] };
    if (stage && course) {
      const colleges = stage === "10th" ? colleges10th : colleges12th;
      reply = colleges[course] ? `Recommended Colleges: ${colleges[course].join(", ")}` : "Select a valid course first";
    } else reply = "Select stage and course first 🎯";
  } else if (msg.includes("hello") || msg.includes("hi")) {
    reply = "Hi 👋 Ask me about courses, exams or colleges!";
  } else reply = "Ask about courses, exams or colleges 😊";

  const chatBody = document.getElementById("chatBody");
  chatBody.innerHTML += `<p><b>You:</b> ${msg}</p>`;
  chatBody.innerHTML += `<p><b>Bot:</b> ${reply}</p>`;
  chatBody.scrollTop = chatBody.scrollHeight;
}

/* ===== CAREER NOTES SYSTEM – CLEAN VERSION ===== */
const noteToggle = document.querySelector('.note-toggle'); // notes icon/button
const noteContainer = document.getElementById("careerNoteContainer");
const saveBtn = document.getElementById("saveNoteBtn");
const noteTextarea = document.getElementById("careerNote");

let notesVisible = false;

// Toggle note textarea panel
if (noteToggle) {
  noteToggle.addEventListener('click', () => {
    notesVisible = !notesVisible;
    if (noteTextarea) noteTextarea.style.display = notesVisible ? 'block' : 'none';
    if (saveBtn) saveBtn.style.display = notesVisible ? 'block' : 'none';
  });
}

// Save note to backend
if (saveBtn) {
  saveBtn.addEventListener('click', () => {
    const note = noteTextarea.value.trim();
    if (!note) return alert("Please write something!");

    const loggedInUser = localStorage.getItem("username");
    if (!loggedInUser) return alert("Please log in first!");

    const datetime = new Date().toLocaleString();

    fetch("http://127.0.0.1:5000/save-notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: loggedInUser, note, datetime })
    })
    .then(res => res.json())
    .then(data => {
      alert(data.message || "✅ Note saved successfully!");
      noteTextarea.value = ""; // clear textarea
    })
    .catch(err => {
      console.error("Error saving note:", err);
      alert("❌ Failed to save note. Check console.");
    });
  });
}

// Logout Notes User
function logoutUser() {
  localStorage.removeItem("username");
  alert("You have been logged out from notes system!");
}