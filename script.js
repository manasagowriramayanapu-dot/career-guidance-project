document.addEventListener("DOMContentLoaded", () => {

  // ⭐ STARS
  function createStars(containerClass) {
    const container = document.querySelector(containerClass);
    if (!container) return;

    for (let i = 0; i < 25; i++) {
      let star = document.createElement("span");
      star.style.left = Math.random() * 100 + "%";
      star.style.animationDuration = (Math.random() * 10 + 8) + "s";
      star.style.animationDelay = Math.random() * 5 + "s";
      container.appendChild(star);
    }
  }

  createStars(".left");
  createStars(".right");

  // 👤 USER
  const userEl = document.querySelector(".user");
  const username = localStorage.getItem("username");

  if (userEl && username) {
    userEl.innerText = "👤 " + username;
  }

  // 🔐 PROTECT QUIZ PAGE
  if (window.location.pathname.includes("quiz.html")) {
    if (!username) {
      window.location.href = "login.html";
      return;
    }
  }

  // ================= LOGIN =================
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.querySelector("input[type='email']").value;
      const password = document.querySelector("input[type='password']").value;

      const res = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        localStorage.setItem("username", data.name);
        window.location.href = "quiz.html";
      }
    });
  }

  // ================= REGISTER =================
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.querySelector("input[type='text']").value;
      const email = document.querySelector("input[type='email']").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirmPassword").value;

      if (password !== confirmPassword) {
        alert("Passwords do not match ❌");
        return;
      }

      const res = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();
      alert(data.message);

      if (res.ok) {
        window.location.href = "login.html";
      }
    });
  }

  // ================= QUIZ =================
  const questions = [
    { question: "What do you enjoy more?", options: ["Coding", "Design", "Helping People", "Business"], answer: "" },
    { question: "Which subject do you like?", options: ["Math", "Art", "Biology", "Economics"], answer: "" },
    { question: "Your strength?", options: ["Logic", "Creativity", "Empathy", "Leadership"], answer: "" },
    { question: "Preferred work style?", options: ["Computer", "Creative tools", "People interaction", "Management"], answer: "" },
    { question: "What excites you?", options: ["Building apps", "Designing", "Helping patients", "Running business"], answer: "" }
  ];

  const careerMap = {
    tech: ["Software Developer", "Web Developer", "Data Analyst"],
    design: ["UI/UX Designer", "Graphic Designer", "Animator"],
    medical: ["Doctor", "Nurse", "Pharmacist"],
    business: ["Entrepreneur", "Manager", "Marketing Specialist"]
  };

  let currentQ = 0;

  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("nextBtn");
  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  function loadQuestion() {
    if (!questionEl) return;

    const q = questions[currentQ];
    questionEl.innerText = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach(option => {
      const btn = document.createElement("button");
      btn.innerText = option;
      btn.onclick = () => {
        q.answer = option;
        document.querySelectorAll(".options button").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        updateProgress();
      };
      optionsEl.appendChild(btn);
    });

    updateProgress();
  }

  function updateProgress() {
    const percent = ((currentQ + 1) / questions.length) * 100;
    if (progressFill) progressFill.style.width = percent + "%";
    if (progressText) progressText.innerText = `${currentQ + 1} / ${questions.length}`;
  }

  if (nextBtn) {
    nextBtn.onclick = () => {
      if (!questions[currentQ].answer) {
        alert("Select option ⚠️");
        return;
      }

      currentQ++;

      if (currentQ < questions.length) {
        loadQuestion();
      } else {
        showResult();
      }
    };
  }

  function showResult() {
    let score = { tech: 0, design: 0, medical: 0, business: 0 };

    questions.forEach(q => {
      if (q.answer.includes("Coding") || q.answer.includes("Math")) score.tech++;
      if (q.answer.includes("Design") || q.answer.includes("Art")) score.design++;
      if (q.answer.includes("Biology") || q.answer.includes("Helping")) score.medical++;
      if (q.answer.includes("Business") || q.answer.includes("Economics")) score.business++;
    });

    let result = Object.keys(score).reduce((a, b) => score[a] > score[b] ? a : b);
    let careers = careerMap[result];

    localStorage.setItem("userData", JSON.stringify({
      name: username,
      result: result
    }));

    document.querySelector(".quiz-header").style.display = "none";
    document.querySelector(".quiz-container").innerHTML = `
      <div class="result-box">
        <h2>Your Career Path</h2>
        <h1>${result.toUpperCase()} 🚀</h1>
        <p>Recommended Careers:</p>
        ${careers.map(c => `<div class="career-pill">${c}</div>`).join("")}
        <br>
        <button class="home-btn" onclick="goHome()">Go Home</button>
      </div>
    `;
  }

  // Load first question
  if (questionEl && !localStorage.getItem("userData")) {
    loadQuestion();
  }
});

// 🚀 START QUIZ
function startQuiz() {
  const user = localStorage.getItem("username");
  if (user) {
    localStorage.removeItem("userData");
    window.location.href = "quiz.html";
  } else {
    window.location.href = "login.html";
  }
}

// 🏠 HOME BUTTON
function goHome() {
  window.location.href = "index.html";
}

// 🎓 COLLEGES BUTTON
function openColleges() {
  const data = JSON.parse(localStorage.getItem("userData"));
  if (!data) {
    alert("Complete quiz first 🧠");
    window.location.href = "quiz.html";
    return;
  }
  window.location.href = "colleges.html";
}

// ===== SHOW/HIDE SECTIONS =====
function showHome() {
  hideAllSections();
  document.getElementById('homeSection').style.display = 'block';
}

function showFeatureMenu() {
  hideAllSections();
  document.getElementById('featureMenu').style.display = 'flex';
}

function showContact() {
  hideAllSections();
  document.getElementById('contactSection').style.display = 'block';
  loadContacts();
}

function showFeedback() {
  hideAllSections();
  document.getElementById('feedbackSection').style.display = 'block';
}

function showQuizFeature() {
  hideAllSections();
  document.getElementById('quizFeatureSection').style.display = 'block';
}

function hideAllSections() {
  document.getElementById('homeSection').style.display = 'none';
  document.getElementById('featureMenu').style.display = 'none';
  document.getElementById('contactSection').style.display = 'none';
  document.getElementById('feedbackSection').style.display = 'none';
  document.getElementById('quizFeatureSection').style.display = 'none';
}

// ===== CONTACT DATA =====
const contacts = [
  {name: "Dr. Poornima Mam", phone: "+91 9848653210", img: "Profile1.png"},
  {name: "Veda Mam", phone: "+91 984818250", img: "Profile1.png"},
  {name: "Sukrutha", phone: "+91 7730873385", img: "Profile2.jpeg"},
  {name: "Manasa", phone: "+91 984818250", img: "Profile3.jpeg"},
  {name: "Yashwanth", phone: "+1122334455", img: "profile1.png"}
];

function loadContacts() {
  const container = document.getElementById('contactContainer');
  container.innerHTML = '';
  contacts.forEach(c => {
    const card = document.createElement('div');
    card.className = 'contact-card';
    card.innerHTML = `
      <img src="${c.img}" alt="${c.name}" class="contact-img">
      <div class="contact-info">
        <h4>${c.name}</h4>
        <p>${c.phone}</p>
      </div>
    `;
    container.appendChild(card);
  });
}

// ===== FEEDBACK FORM =====
const feedbackForm = document.getElementById('feedbackForm');
const feedbackList = document.getElementById('feedbackList');

if(feedbackForm){
  feedbackForm.addEventListener('submit', async function(e) {
  e.preventDefault();

  const name = document.getElementById('fbName').value;
  const email = document.getElementById('fbEmail').value;
  const message = document.getElementById('fbMessage').value;

  const res = await fetch("http://127.0.0.1:5000/submit-feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, message })
  });

  const data = await res.json();
  alert(data.message || "Feedback sent!");

  feedbackForm.reset();
});

  displayFeedbacks();
}

function displayFeedbacks() {
  const feedbacks = JSON.parse(localStorage.getItem('feedbacks') || '[]');
  if(feedbackList){
    feedbackList.innerHTML = feedbacks.map(f => `
      <div class="feedback-item">
        <h4>${f.name} (${f.email})</h4>
        <p>${f.message}</p>
      </div>
    `).join('');
  }
}

// ===== INITIALIZE =====
showHome();
// ===== CHATBOT =====

function toggleChatbot() {
  const box = document.getElementById("chatbotBox");
  box.style.display = box.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
  const input = document.getElementById("chatInput");
  const chatBody = document.getElementById("chatBody");

  const msg = input.value.trim();
  if (!msg) return;

  // Show user message
  chatBody.innerHTML += `<div class="user-msg">${msg}</div>`;

  // Get bot reply
  const reply = getBotReply(msg);

  setTimeout(() => {
    chatBody.innerHTML += `<div class="bot-msg">${reply}</div>`;
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 500);

  input.value = "";
}

// ===== BOT LOGIC =====

function getBotReply(msg) {
  msg = msg.toLowerCase().trim();

  const userData = JSON.parse(localStorage.getItem("userData"));
  const username = localStorage.getItem("username");

  // ===== GREETING =====
  if (msg.includes("hi") || msg.includes("hello")) {
    return `Hi ${username || "there"} 👋 How can I help you today?`;
  }

  // ===== ABOUT USER =====
  if (msg.includes("about me") || msg.includes("who am i")) {
    if (userData) {
      return `👤 Name: ${username}\n🎯 Career Path: ${userData.result.toUpperCase()} 🚀`;
    }
    return username 
      ? `You are ${username} 😊 Take the quiz to know your career path!`
      : "Please login and take quiz to know about yourself!";
  }

  // ===== NAME =====
  if (msg.includes("name")) {
    return username 
      ? `Your name is ${username} 😊`
      : "Please login so I can know your name!";
  }

  // ===== CAREERS =====
  if (
    msg.includes("career") ||
    msg.includes("careers") ||
    msg.includes("recommend") ||
    msg.includes("suggest")
  ) {
    return "Top career paths: 💻 Tech, 🎨 Design, 🏥 Medical, 💼 Business";
  }

  // ===== SKILLS =====
  if (msg === "skills" || msg.includes("my skills")) {
    if (userData) {
      return `Based on your quiz, your strength is in ${userData.result.toUpperCase()} 🚀`;
    }
    return "Tell me your interest (tech/design/medical/business) or take quiz 🧠";
  }

  // ===== TECH FIELD =====
  if (
    msg.includes("tech") ||
    msg.includes("coding") ||
    msg.includes("developer")
  ) {
    return "💻 Tech careers:\n- Software Developer\n- Web Developer\n- AI Engineer\n- Data Analyst";
  }

  // ===== DESIGN =====
  if (msg.includes("design")) {
    return "🎨 Design careers:\n- UI/UX Designer\n- Graphic Designer\n- Animator";
  }

  // ===== MEDICAL =====
  if (msg.includes("medical") || msg.includes("doctor")) {
    return "🏥 Medical careers:\n- Doctor\n- Nurse\n- Pharmacist";
  }

  // ===== BUSINESS =====
  if (msg.includes("business") || msg.includes("mba")) {
    return "💼 Business careers:\n- Entrepreneur\n- Manager\n- Marketing Specialist";
  }

  // ===== FOLLOW-UP (IN THAT / MORE) 🔥
  if (msg.includes("in that") || msg.includes("more") || msg.includes("details")) {
    return "You can explore roles like Software Developer, Data Analyst, UI Designer depending on your interest 🚀";
  }

  // ===== COLLEGES =====
  if (msg.includes("college")) {
    if (userData) {
      return `🎓 Based on your profile (${userData.result.toUpperCase()}), go to Colleges section for best options!`;
    }
    return "Take the quiz first 🧠 then I can suggest colleges!";
  }

  // ===== PERSONAL CAREER =====
  if (userData && msg.includes("my career")) {
    return `Your best suited field is ${userData.result.toUpperCase()} 🚀`;
  }

  // ===== SHORT INPUT FIX =====
  if (msg.length < 4) {
    return "Please type a bit more so I can understand 😊";
  }
  // ===== POLITE CONVERSATION =====
if (msg.includes("thank") || msg.includes("thanks")) {
  return "You're welcome 😊 Happy to help!";
}

if (msg.includes("ok") || msg.includes("okay")) {
  return "👍 Great! Let me know if you need anything else.";
}

if (msg.includes("bye")) {
  return "Goodbye 👋 All the best for your career 🚀";
}

if (msg.includes("how are you")) {
  return "I'm doing great 🤖 Ready to guide you!";
}
  // ===== DEFAULT =====
  return "Ask me about careers, your skills, or colleges 🎯";
} 

let selectedOption = "";

/* SECTION SWITCH */
function showSection(type) {
  document.getElementById("coursesSection").classList.add("hidden");
  document.getElementById("examsSection").classList.add("hidden");
  document.getElementById("collegesSection").classList.add("hidden");

  if (type === "courses") {
    document.getElementById("coursesSection").classList.remove("hidden");
  }

  if (type === "exams") {
    showExams();
  }

  if (type === "colleges") {
    showColleges();
  }
}

/* COURSE INFO */
function selectOption(type) {
  selectedOption = type;

  const info = {
    diploma: "Engineering diplomas in CS, Civil, Mechanical.",
    inter: "Intermediate MPC, BiPC, MEC, CEC.",
    iti: "ITI jobs like electrician, fitter.",
    vocational: "Skill-based job courses.",
    sports: "Athlete & coaching careers.",
    commerce: "CA, Business, Finance.",
    arts: "Humanities & UPSC careers.",
    defence: "Army, Navy, NDA exams.",
    agriculture: "Farming & agri science.",
    finearts: "Music, Dance, Painting."
  };

  document.getElementById("infoBox").innerText = info[type];
}

/* EXAMS */
function showExams() {
  const exams = {
    diploma: "POLYCET",
    inter: "EAMCET, NEET, JEE",
    iti: "ITI Entrance",
    commerce: "CA Foundation",
    defence: "NDA Exam"
  };

  document.getElementById("examsSection").classList.remove("hidden");
  document.getElementById("examsSection").innerHTML =
    `<h3>Exams</h3><p>${exams[selectedOption] || "Select course first"}</p>`;
}

/* COLLEGES */
function showColleges() {
  const data = JSON.parse(localStorage.getItem("userData"));

  document.getElementById("collegesSection").classList.remove("hidden");

  if (!data) {
    document.getElementById("collegesSection").innerHTML =
      "<p>Complete quiz first 🧠</p>";
    return;
  }

  const map = {
    tech: ["IIIT Hyderabad", "JNTU", "CBIT","MGIT"],
    design: ["NIFT Hyderabad"],
    medical: ["Osmania Medical College"],
    business: ["ICFAI Business School"]
  };

  const colleges = map[data.result];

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
  const msg = input.value.toLowerCase();
  input.value = "";

  let reply = "";

  if (msg.includes("course")) {
    reply = "Choose Diploma, Inter, ITI based on your interest 🎯";
  }
  else if (msg.includes("college")) {
    reply = "Go to Colleges section 🎓";
  }
  else if (msg.includes("skill")) {
    const data = JSON.parse(localStorage.getItem("userData"));
    reply = data ? `You are strong in ${data.result} 🚀` : "Take quiz first";
  }
  else if (msg.includes("hello") || msg.includes("hi")) {
    reply = "Hi 👋 Ask me about courses, exams or colleges!";
  }
  else {
    reply = "Ask about courses, exams or colleges 😊";
  }

  const chatBody = document.getElementById("chatBody");
  chatBody.innerHTML += `<p><b>You:</b> ${msg}</p>`;
  chatBody.innerHTML += `<p><b>Bot:</b> ${reply}</p>`;
}
// 🌍 LANGUAGE DATA
const translations = {

  en: {
    title: "Your Personalized Career & College Guide",
    desc: "Discover your path with AI-powered quizzes, career maps & nearby college suggestions.",
    start: "Start Your Quiz →",
    learn: "▶ Learn How It Works",
    feature: "Select Feature",
    contact: "Contact",
    feedback: "Feedback",
    quiz: "Quiz"
  },

  te: {
    title: "మీ వ్యక్తిగత కెరీర్ & కాలేజ్ గైడ్",
    desc: "AI క్విజ్‌లతో మీ మార్గాన్ని కనుగొనండి.",
    start: "మీ క్విజ్ ప్రారంభించండి →",
    learn: "▶ ఇది ఎలా పనిచేస్తుంది",
    feature: "ఫీచర్ ఎంచుకోండి",
    contact: "సంప్రదించండి",
    feedback: "ఫీడ్‌బ్యాక్",
    quiz: "క్విజ్"
  },

  hi: {
    title: "आपका करियर और कॉलेज गाइड",
    desc: "AI क्विज़ के साथ अपना रास्ता खोजें।",
    start: "क्विज़ शुरू करें →",
    learn: "▶ यह कैसे काम करता है",
    feature: "फीचर चुनें",
    contact: "संपर्क",
    feedback: "फीडबैक",
    quiz: "क्विज़"
  },

  kn: {
    title: "ನಿಮ್ಮ ವೃತ್ತಿ ಮತ್ತು ಕಾಲೇಜು ಮಾರ್ಗದರ್ಶಿ",
    desc: "AI ಕ್ವಿಜ್ ಮೂಲಕ ನಿಮ್ಮ ಮಾರ್ಗ ಕಂಡುಹಿಡಿಯಿರಿ.",
    start: "ಕ್ವಿಜ್ ಪ್ರಾರಂಭಿಸಿ →",
    learn: "▶ ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    feature: "ವೈಶಿಷ್ಟ್ಯ ಆಯ್ಕೆಮಾಡಿ",
    contact: "ಸಂಪರ್ಕ",
    feedback: "ಪ್ರತಿಕ್ರಿಯೆ",
    quiz: "ಕ್ವಿಜ್"
  },

  ta: {
    title: "உங்கள் தொழில் மற்றும் கல்லூரி வழிகாட்டி",
    desc: "AI வினாடி வினா மூலம் உங்கள் பாதையை கண்டறியுங்கள்.",
    start: "வினாடி வினா தொடங்கு →",
    learn: "▶ இது எப்படி வேலை செய்கிறது",
    feature: "அம்சத்தை தேர்வு செய்யவும்",
    contact: "தொடர்பு",
    feedback: "கருத்து",
    quiz: "வினாடி வினா"
  }

};
function applyLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  // ===== HOME PAGE =====
  if (document.querySelector(".hero")) {
    document.querySelector(".hero h1").innerText = t.title;
    document.querySelector(".hero p").innerText = t.desc;

    document.querySelector(".primary-btn").innerText = t.start;
    document.querySelector(".secondary-btn").innerText = t.learn;
  }

  // ===== FEATURE MENU =====
  if (document.querySelector("#featureMenu")) {
    document.querySelector("#featureMenu h2").innerText = t.feature;

    const links = document.querySelectorAll("#featureMenu ul li a");
    if (links.length >= 3) {
      links[0].innerText = t.contact;
      links[1].innerText = t.feedback;
      links[2].innerText = t.quiz;
    }
  }

  // ===== NEW PAGE (COURSES PAGE) =====
  if (document.querySelector(".container")) {
    document.querySelector(".container h2").innerText = t.careerTitle;

    const btns = document.querySelectorAll(".top-buttons button");
    if (btns.length >= 3) {
      btns[0].innerText = t.courses;
      btns[1].innerText = t.exams;
      btns[2].innerText = t.colleges;
    }
  }
}

function changeLanguage() {
  const lang = document.getElementById("langSelect").value;
  localStorage.setItem("lang", lang);
  applyLanguage(lang);
}
const savedLang = localStorage.getItem("lang") || "en";
applyLanguage(savedLang);

// Set dropdown value correctly
const langSelect = document.getElementById("langSelect");
if (langSelect) langSelect.value = savedLang;
// 🎯 SAVE STAGE
function selectStage(stage) {
  localStorage.setItem("stage", stage);

  document.getElementById("stageMsg").innerText =
    "✅ Selected: After " + stage;

  // Reset previous selection
  selectedOption = "";
}