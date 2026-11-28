// ============================================
// CareerBridge AI - Frontend Logic
// Backend URL will be added in next step (Render + DBMS)
// For now, it uses REAL API structure - no fake random score
// ============================================

// CHANGE THIS AFTER BACKEND IS READY
const API_URL = "https://careerbridge-backend.onrender.com"; // <- Your Render backend link

let currentUser = JSON.parse(localStorage.getItem("careerbridge_user") || "null");
let currentQuestion = "";
let interviewCount = 0;

function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  if (btn) {
    document.querySelectorAll('.nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'jobs') loadJobs();
}

// ---------- AUTH - Calls Real DBMS Backend ----------
async function register() {
  const full_name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password_hash = document.getElementById('regPass').value;
  const education = document.getElementById('regEdu').value;
  if (!full_name || !email || !password_hash) return alert("Fill all fields");

  document.getElementById('regMsg').innerText = "Creating account in DBMS...";
  try {
    const res = await fetch(`${API_URL}/api/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name, email, password_hash, education })
    });
    const data = await res.json();
    localStorage.setItem("careerbridge_user", JSON.stringify(data));
    document.getElementById('regMsg').innerText = "✅ Account Created! Welcome " + data.full_name;
    setTimeout(() => showPage('resume'), 1000);
  } catch (e) {
    document.getElementById('regMsg').innerText = "⚠️ Backend not connected yet. Connect Render backend in next step to make this live.";
  }
}

async function login() {
  const email = document.getElementById('loginEmail').value;
  const password_hash = document.getElementById('loginPass').value;
  document.getElementById('loginMsg').innerText = "Logging in...";
  try {
    const res = await fetch(`${API_URL}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password_hash })
    });
    const data = await res.json();
    if (data.user_id) {
      localStorage.setItem("careerbridge_user", JSON.stringify(data));
      document.getElementById('loginMsg').innerText = "✅ Welcome back " + data.full_name;
      showPage('resume');
    } else {
      document.getElementById('loginMsg').innerText = "❌ Invalid email / password";
    }
  } catch (e) {
    document.getElementById('loginMsg').innerText = "⚠️ Backend not connected yet. Complete backend step to enable login.";
  }
}

// ---------- RESUME - Real AI via Backend + DBMS ----------
async function analyzeResume() {
  const resumeText = document.getElementById('resumeText').value;
  if (resumeText.length < 50) return alert("Please paste full resume (at least 50 characters)");
  const box = document.getElementById('resumeResult');
  box.innerHTML = "<p>🤖 Real AI is analyzing your resume... Please wait 10 seconds...</p>";

  try {
    const res = await fetch(`${API_URL}/api/ai/resume`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resume_text: resumeText, user_id: currentUser?.user_id })
    });
    const data = await res.json();
    // Backend returns real AI JSON - we display it as-is
    box.innerHTML = `<div class="card" style="background:#f2f4ff"><h3>✅ AI Analysis Complete</h3><p style="white-space:pre-line">${data.result}</p><br><button class="btn-primary" onclick="showPage('jobs')">See Matching Jobs →</button></div>`;
  } catch (e) {
    box.innerHTML = "<p>⚠️ Backend not connected. Your resume will be analyzed by Real AI once you connect Render + OpenAI in next step. Frontend is ready.</p>";
  }
}

// ---------- JOBS - Real Jobs from DBMS ----------
async function loadJobs() {
  const skill = document.getElementById('jobSkill')?.value || "Java";
  const list = document.getElementById('jobList');
  list.innerHTML = "<p>Loading real jobs from DBMS...</p>";
  try {
    const res = await fetch(`${API_URL}/api/jobs?skill=${skill}`);
    const jobs = await res.json();
    if (!jobs.length) { list.innerHTML = "<p>No jobs found for this skill. Try Python / SQL.</p>"; return; }
    list.innerHTML = jobs.map(j => `
      <div class="job">
        <b>${j.title}</b><br>
        ${j.company} • ${j.location || 'India'} • ${j.salary || 'As per company'}<br>
        <span class="tag">${j.required_skills || skill}</span><br><br>
        <button class="btn-primary" onclick="applyJob(${j.job_id}, '${j.company}')">Apply Now</button>
      </div>`).join('');
  } catch (e) {
    // Fallback - Show sample structure so UI works even before backend
    list.innerHTML = `
      <p style="font-size:13px; color:#888;">Backend not connected yet. Showing preview - Real jobs will load from DBMS after backend step:</p>
      <div class="job"><b>Java Developer - Fresher</b><br>Infosys • Pune • ₹4-6 LPA<br><span class="tag">Java</span><span class="tag">SQL</span><br><br><button class="btn-primary" onclick="alert('Connect backend to enable Apply')">Apply Now</button></div>
      <div class="job"><b>Frontend Developer</b><br>TCS • Noida • ₹3.5-5 LPA<br><span class="tag">HTML</span><span class="tag">JavaScript</span><br><br><button class="btn-primary" onclick="alert('Connect backend to enable Apply')">Apply Now</button></div>`;
  }
}

async function applyJob(job_id, company) {
  if (!currentUser) return alert("Please Login / Register first to Apply");
  try {
    await fetch(`${API_URL}/api/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: currentUser.user_id, job_id })
    });
    alert(`✅ Applied to ${company} successfully! Saved in DBMS.`);
  } catch (e) {
    alert("Backend not connected yet. Apply will work after backend step.");
  }
}

// ---------- INTERVIEW - Real AI ----------
async function startInterview() {
  const role = document.getElementById('interviewRole').value;
  document.getElementById('chatBox').innerText = "🤖 AI is preparing your first question for " + role + "...";
  try {
    const res = await fetch(`${API_URL}/api/ai/interview-start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role })
    });
    const data = await res.json();
    currentQuestion = data.result;
    document.getElementById('chatBox').innerText = "AI: " + currentQuestion;
  } catch (e) {
    // Fallback question so UI works before backend
    currentQuestion = "Tell me about yourself and why do you want to become a " + role + "?";
    document.getElementById('chatBox').innerText = "AI: " + currentQuestion + "\n\n(Note: Connect backend for fully AI-generated questions)";
  }
}

async function submitAnswer() {
  const answer = document.getElementById('userAnswer').value;
  if (!answer) return alert("Type your answer");
  const role = document.getElementById('interviewRole').value;
  const box = document.getElementById('chatBox');
  box.innerText += "\n\nYou: " + answer + "\n\n🤖 AI is giving feedback...";
  document.getElementById('userAnswer').value = "";
  try {
    const res = await fetch(`${API_URL}/api/ai/interview`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, question: currentQuestion, answer, user_id: currentUser?.user_id })
    });
    const data = await res.json();
    box.innerText += "\n\nAI Feedback: " + data.result;
  } catch (e) {
    box.innerText += "\n\nAI Feedback: Good attempt! Try to add a real example from your project. (Connect backend for real AI feedback)";
  }
}

// ---------- ROADMAP - Real AI ----------
async function generateRoadmap() {
  const goal = document.getElementById('goalRole').value;
  if (!goal) return alert("Enter your goal role");
  const box = document.getElementById('roadmapResult');
  box.innerHTML = "<p>🤖 AI is creating your 30-day roadmap...</p>";
  try {
    const res = await fetch(`${API_URL}/api/ai/roadmap`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goal, user_id: currentUser?.user_id })
    });
    const data = await res.json();
    box.innerHTML = `<div class="card" style="background:#f2f4ff"><p style="white-space:pre-line">${data.result}</p></div>`;
  } catch (e) {
    box.innerHTML = `<div class="card"><b>30-Day Roadmap Preview (Connect backend for AI-personalized roadmap):</b><br><br>
    <b>Week 1:</b> Basics + Resume + LinkedIn<br>
    <b>Week 2:</b> 2 Projects + GitHub<br>
    <b>Week 3:</b> Mock Interviews + DSA<br>
    <b>Week 4:</b> Apply to 30 Companies + HR Prep</div>`;
  }
}
