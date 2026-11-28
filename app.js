// CareerBridge - Made by Diya Sharma

let currentUser = JSON.parse(localStorage.getItem("cb_user") || "null");
let progress = JSON.parse(localStorage.getItem("cb_progress") || '{"resume":false,"jobs":false,"interview":false,"roadmap":false}');
let history = JSON.parse(localStorage.getItem("cb_history") || "[]");
let lastScore = localStorage.getItem("cb_score") || null;

let tips = [
  "Recruiters spend only 7 seconds on a resume. Keep it clean, short and with numbers.",
  "Instead of 'Made a website', write 'Built a website used by 50 students'. Numbers win.",
  "Your GitHub is your new resume. Keep 2-3 strong projects there.",
  "Before any interview, read the company's website for 10 minutes. It shows interest.",
  "Learn one skill deeply instead of 5 skills lightly. Depth always wins.",
  "Practice answers out loud. Reading in your mind is not enough for interviews."
];

let allJobs = [
  {title:"Java Developer - Fresher", company:"Infosys", place:"Pune", salary:"₹4-6 LPA", skill:"Java", type:"Full-time", exp:"Fresher"},
  {title:"Junior Java Developer", company:"TCS", place:"Noida", salary:"₹3.5-5 LPA", skill:"Java", type:"Full-time", exp:"Fresher"},
  {title:"Frontend Developer", company:"Wipro", place:"Noida", salary:"₹3-4.5 LPA", skill:"HTML", type:"Full-time", exp:"Fresher"},
  {title:"Python Developer - Fresher", company:"Accenture", place:"Gurgaon", salary:"₹5-7 LPA", skill:"Python", type:"Full-time", exp:"Fresher"},
  {title:"Java Intern", company:"Startup - Noida", place:"Remote", salary:"₹10k / month", skill:"Java", type:"Internship", exp:"Student"},
  {title:"Data Analyst - Fresher", company:"Deloitte", place:"Bangalore", salary:"₹5-6 LPA", skill:"Python", type:"Full-time", exp:"Fresher"},
  {title:"Web Developer Intern", company:"Zeta Tech", place:"Remote", salary:"₹8k / month", skill:"JavaScript", type:"Internship", exp:"Student"},
  {title:"SQL Analyst", company:"HDFC Bank", place:"Noida", salary:"₹4-5 LPA", skill:"SQL", type:"Full-time", exp:"Fresher"},
];

let companies = [
  {name:"Infosys", hiring:"Java, Python, SQL", jobs:"124 open", culture:"Good for freshers, strong training"},
  {name:"TCS", hiring:"Java, HTML, Testing", jobs:"210 open", culture:"Stable, good work-life balance"},
  {name:"Accenture", hiring:"Python, Cloud, Data", jobs:"98 open", culture:"Fast learning, good projects"},
  {name:"Wipro", hiring:"Frontend, Java", jobs:"76 open", culture:"Good for starting career"},
  {name:"Deloitte", hiring:"Data Analyst, SQL", jobs:"54 open", culture:"Premium clients, good pay"},
  {name:"HCLTech", hiring:"Java, Support, Testing", jobs:"143 open", culture:"Many fresher openings"},
];

window.onload = () => {
  if(currentUser) showMain();
  newTip();
  updateProgress();
  if(lastScore) {
    document.getElementById("lastScore").innerText = lastScore;
    document.getElementById("lastScoreText").innerText = "Your last resume score. Check again to improve it.";
  }
  renderHistory();
  renderCompanies();
};

function addHistory(text){
  history.unshift({text, time: new Date().toLocaleString('en-IN', {day:'numeric', month:'short', hour:'numeric', minute:'numeric', hour12:true})});
  history = history.slice(0, 5);
  localStorage.setItem("cb_history", JSON.stringify(history));
  renderHistory();
}
function renderHistory(){
  let box = document.getElementById("historyBox");
  if(!box) return;
  if(!history.length){ box.innerHTML = "<p class='muted small'>No activity yet. Start with Resume Check.</p>"; return; }
  box.innerHTML = history.map(h => `<div style="padding:10px 0;border-bottom:1px solid #f0ece5;display:flex;justify-content:space-between"><span style="font-size:14px">${h.text}</span><span style="font-size:11px;color:#999">${h.time}</span></div>`).join("");
}
function renderCompanies(){
  let box = document.getElementById("companyList");
  if(!box) return;
  box.innerHTML = companies.map(c => `<div class="company-card" onclick="alert('${c.name} is looking for: ${c.hiring}\\n${c.culture}')"><b>${c.name}</b> • <span style="color:#1a7a4a;font-weight:700;font-size:12px">${c.jobs}</span><br><span style="font-size:13px;color:#666">Hiring for: ${c.hiring}</span><br><span style="font-size:12px;color:#999">${c.culture}</span></div>`).join("");
}
function newTip(){
  document.getElementById("dailyTip").innerText = tips[Math.floor(Math.random()*tips.length)];
}
function updateProgress(){
  let done = Object.values(progress).filter(v=>v).length;
  let pct = done*25;
  let bar = document.getElementById("progressBar");
  if(bar) bar.style.width = pct+"%";
  let p = document.getElementById("progressPct");
  if(p) p.innerText = pct+"%";
  let t = document.getElementById("progressText");
  if(t) t.innerText = pct===100 ? "🎉 Amazing! You are 100% Job Ready!" : `Complete all 4 steps to become job-ready. ${done}/4 done.`;
  ["resume","jobs","interview","roadmap"].forEach(k=>{
    let el = document.getElementById("tick"+k.charAt(0).toUpperCase()+k.slice(1));
    if(el) el.innerText = progress[k] ? "✅ Done" : "○ Not Done";
  });
}
function saveProgress(k){
  progress[k]=true;
  localStorage.setItem("cb_progress", JSON.stringify(progress));
  updateProgress();
}
function doLogin(){
  let name = document.getElementById("nameInput").value.trim();
  let email = document.getElementById("emailInput").value.trim();
  let branch = document.getElementById("branchInput").value;
  let topSkill = document.getElementById("skillTop").value;
  if(!name || !email){ alert("Please enter your name and email"); return; }
  currentUser = {name, email, branch, topSkill};
  localStorage.setItem("cb_user", JSON.stringify(currentUser));
  showMain();
  addHistory("👋 Joined CareerBridge");
}
function showMain(){
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("mainApp").classList.remove("hidden");
  document.getElementById("topName").innerText = currentUser.name;
  document.getElementById("avatar").innerText = currentUser.name.charAt(0).toUpperCase();
  document.getElementById("hiName").innerText = currentUser.name;
  document.getElementById("profileSkill").innerText = currentUser.topSkill;
  document.getElementById("skillInput").value = currentUser.topSkill === "HTML / CSS" ? "HTML" : currentUser.topSkill;
  openPage('homePage');
}
function doLogout(){ if(confirm("Do you want to logout?")){ localStorage.removeItem("cb_user"); location.reload(); } }
function openPage(id, btn){
  document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  if(btn){ document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active")); btn.classList.add("active"); }
  window.scrollTo({top:0, behavior:"smooth"});
  if(id==='jobsPage') showJobs();
}

// RESUME - Real calculation
function checkResume(){
  let text = document.getElementById("resumeText").value;
  let role = document.getElementById("targetRole").value;
  if(text.length < 40){ alert("Please paste your full resume (at least 40 characters)"); return; }
  let low = text.toLowerCase();
  let allSkills = ["java","python","html","css","sql","javascript","react","node"];
  let found = allSkills.filter(s=>low.includes(s));
  let missing = ["java","python","sql","html"].filter(s=>!low.includes(s));
  let hasProject = low.includes("project") || low.includes("built") || low.includes("made");
  let hasGithub = low.includes("github") || low.includes("linkedin");
  let score = 35 + found.length*7 + (hasProject?12:0) + (hasGithub?8:0) + (text.length>300?8:0);
  if(score>96) score=96;
  if(score<30) score=30;

  document.getElementById("scoreBox").classList.remove("hidden");
  let circle = document.getElementById("scoreCircle");
  let num = document.getElementById("scoreNumber");
  let cur = 0;
  let timer = setInterval(()=>{
    cur++;
    num.innerText = cur;
    circle.style.background = `conic-gradient(${cur>=70?'#1a7a4a':cur>=50?'#ff4d00':'#e11d48'} 0% ${cur}%, #eee ${cur}% 100%)`;
    if(cur>=score){
      clearInterval(timer);
      document.getElementById("scoreLabel").innerText = score>=75 ? "Excellent! Recruiter would shortlist you 🔥" : score>=55 ? "Good! Just a little improvement needed" : "Needs Work - Add projects & skills";
      document.getElementById("scoreDesc").innerText = `For ${role} role • Checked skills, projects, length & keywords`;
    }
  }, 12);

  document.getElementById("skillsFound").innerHTML = found.map(s=>`<span class="pill">${s.toUpperCase()}</span>`).join("") + (missing.length? `<p style="font-size:13px;margin-top:10px;color:#666">Missing: <b>${missing.join(", ")}</b></p>`:"");
  document.getElementById("resumeResult").innerHTML = `<div class="result">Hi ${currentUser.name},\n\nSkills Found: ${found.join(", ") || "Not clearly mentioned"}\nProject Mentioned: ${hasProject?"Yes ✅":"No ❌ - Add 1 project"}\nGitHub / LinkedIn: ${hasGithub?"Yes ✅":"No ❌ - Add link"}\n\nNext Step: Add 2-3 lines about what you BUILT, not just what you know. Recruiters love results.</div>`;

  localStorage.setItem("cb_score", score);
  document.getElementById("lastScore").innerText = score;
  document.getElementById("lastScoreText").innerText = "Your latest score. Improve it to 80+ for best shortlisting.";
  saveProgress("resume");
  addHistory(`📄 Checked resume for ${role} - Score ${score}`);
}

// JOBS - Real filter
function showJobs(){
  let q = (document.getElementById("skillInput").value || "").toLowerCase();
  let loc = document.getElementById("locFilter").value;
  let filtered = allJobs.filter(j=>{
    let matchSkill = j.skill.toLowerCase().includes(q) || j.title.toLowerCase().includes(q) || q==="";
    let matchLoc = loc==="All" || j.place.includes(loc);
    return matchSkill && matchLoc;
  });
  if(!filtered.length){
    document.getElementById("jobList").innerHTML = "<p class='muted'>No jobs found for this search. Try Java / Python / HTML.</p>";
    return;
  }
  document.getElementById("jobList").innerHTML = filtered.map(j=>{
    let match = q && j.skill.toLowerCase()===q ? 92 : 78;
    return `<div class="job-card"><div><b>${j.title}</b><p>${j.company} • ${j.place} • ${j.salary} • ${j.type}</p><span class="pill">${j.skill}</span><span class="pill">${j.exp}</span></div><div style="text-align:right"><span class="match">${match}% Match</span><br><br><button class="btn-primary" style="width:auto;padding:10px 18px;margin:0" onclick="applyJob('${j.company}','${j.title}')">Apply</button></div></div>`
  }).join("");
  saveProgress("jobs");
}
function applyJob(company, title){
  alert(`🎉 Applied Successfully!\n\n${title} at ${company}\n\nOur team will contact you on ${currentUser.email} if shortlisted.`);
  addHistory(`💼 Applied to ${company} - ${title}`);
}

// INTERVIEW
let questionsBank = {
  "Java Developer": ["Tell me about yourself.","What is OOP? Explain with a real example.","Difference between ArrayList and LinkedList?","Tell me about a Java project you made."],
  "Frontend Developer": ["Tell me about yourself.","What is the difference between Flexbox and Grid?","How do you make a website responsive?","Show me a project you built with HTML/CSS/JS."],
  "Data Analyst": ["Tell me about yourself.","What is the difference between SQL and Excel?","How would you clean messy data?","Tell me about a data project you did."],
  "HR Round": ["Tell me about yourself.","Why should we hire you?","What is your biggest strength and weakness?","Where do you see yourself in 2 years?"]
};
let qList = [], qNo = 0, timeLeft = 30, timerId = null;
function startInterview(){
  let role = document.getElementById("roleSelect").value;
  qList = questionsBank[role] || questionsBank["Java Developer"];
  qNo = 0; timeLeft = 30;
  document.getElementById("chatBox").innerText = "Interviewer: " + qList[0] + "\n\n⏱ You have 30 seconds. Answer like a real interview.";
  document.getElementById("timerBadge").innerText = "⏱ 30s";
  startTimer();
}
function startTimer(){
  clearInterval(timerId);
  timerId = setInterval(()=>{
    timeLeft--;
    document.getElementById("timerBadge").innerText = "⏱ " + timeLeft + "s";
    if(timeLeft<=0){ clearInterval(timerId); document.getElementById("chatBox").innerText += "\n\n⏰ Time Over! Try to be faster next time."; }
  },1000);
}
function submitAns(){
  let ans = document.getElementById("ansInput").value.trim();
  if(!ans){ alert("Please write your answer first"); return; }
  clearInterval(timerId);
  let box = document.getElementById("chatBox");
  let score = ans.length > 120 ? 9 : ans.length > 60 ? 7 : 5;
  box.innerText += "\n\nYou: " + ans + `\nFeedback (${score}/10): ${score>=8?"Excellent! Clear and detailed.":"Good. Add one real example to make it stronger."}`;
  document.getElementById("ansInput").value = "";
  qNo++;
  if(qNo < qList.length){
    timeLeft = 30;
    box.innerText += "\n\nInterviewer: " + qList[qNo];
    startTimer();
  } else {
    box.innerText += "\n\n🎉 Interview Finished! You answered all questions. Practice daily to improve.";
    saveProgress("interview");
    addHistory("🎤 Completed Mock Interview");
  }
}

// ROADMAP
function makeRoadmap(){
  let goal = document.getElementById("goalInput").value.trim();
  if(!goal){ alert("Please write your goal"); return; }
  let skill = currentUser.topSkill || "Java";
  document.getElementById("roadmapResult").innerHTML = `
  <div class="result"><b>${currentUser.name}'s 30-Day Plan - ${goal}</b>\n\nWEEK 1 - Foundation\n• Revise ${skill} basics daily 1 hour\n• Fix resume with ATS keywords\n• Create / update GitHub + LinkedIn\n\nWEEK 2 - Build\n• Build 1 small project in ${skill}\n• Push code to GitHub with README\n• Learn 5 interview questions\n\nWEEK 3 - Practice\n• 1 mock interview daily on CareerBridge\n• Solve 2 easy coding questions daily\n• Ask a senior to review your resume\n\nWEEK 4 - Apply\n• Apply to 10 companies from Jobs section\n• Follow up on applications\n• Revise your project story for HR round\n\nYou can do this. Start Week 1 today.</div>`;
  document.getElementById("checklist").classList.remove("hidden");
  saveProgress("roadmap");
  addHistory(`🗓️ Created roadmap for ${goal}`);
}
function checkRoadmapTask(el){
  if(el.checked) addHistory("✅ Completed a roadmap task");
                                                    }
