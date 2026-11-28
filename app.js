// CareerBridge - Made by Diya Sharma

let currentUser = JSON.parse(localStorage.getItem("my_user") || "null");

window.onload = function(){
  if(currentUser){
    showMain();
  } else {
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("mainApp").classList.add("hidden");
  }
};

function doLogin(){
  let name = document.getElementById("nameInput").value;
  let email = document.getElementById("emailInput").value;
  let branch = document.getElementById("branchInput").value;
  if(!name || !email){
    alert("Please enter your name and email");
    return;
  }
  currentUser = { name, email, branch, loginTime: new Date().toString() };
  localStorage.setItem("my_user", JSON.stringify(currentUser));
  showMain();
}

function showMain(){
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("mainApp").classList.remove("hidden");
  document.getElementById("userNameTop").innerText = currentUser.name;
  document.getElementById("hiName").innerText = currentUser.name;
  document.getElementById("hiBranch").innerText = currentUser.branch;
  openPage('homePage');
}

function doLogout(){
  if(confirm("Do you want to logout?")){
    localStorage.removeItem("my_user");
    location.reload();
  }
}

function openPage(id){
  if(!currentUser){
    alert("Please login first");
    return;
  }
  document.querySelectorAll("#mainApp .box").forEach(b => b.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

function checkResume(){
  let text = document.getElementById("resumeText").value.toLowerCase();
  if(text.length < 30){
    alert("Please write a longer resume");
    return;
  }
  let skills = ["java","python","html","css","sql","javascript"];
  let found = skills.filter(s => text.includes(s));
  let missing = skills.filter(s => !text.includes(s));
  let result = `Hi ${currentUser.name}, I read your resume.\n\nSkills I found: ${found.join(", ") || "No skill clearly written"}\n\nSkills you should learn: ${missing.join(", ")}\n\nMy suggestion: Add 1 more project and write 2-3 lines about your project.`;
  document.getElementById("resumeResult").innerHTML = "<div style='background:#eefaf2;padding:12px;border-radius:6px;white-space:pre-line'>" + result + "</div>";
}

function showJobs(){
  let skill = document.getElementById("skillInput").value;
  let jobs = [
    { title: skill + " Fresher", company: "Infosys", place: "Pune", salary: "4-6 LPA" },
    { title: "Junior " + skill + " Developer", company: "TCS", place: "Noida", salary: "3.5-5 LPA" },
    { title: skill + " Intern", company: "Startup - Noida", place: "Noida / Remote", salary: "10k / month Stipend" }
  ];
  document.getElementById("jobList").innerHTML = jobs.map(j => 
    `<div style="border:1px solid #ddd; padding:12px; margin:10px 0; border-radius:6px;">
    <b>${j.title}</b><br>${j.company} - ${j.place} - ${j.salary}<br><br>
    <button onclick="alert('Applied to ${j.company}.')">Apply</button>
    </div>`
  ).join("");
}

let questions = [
  "Tell me about yourself.",
  "Which project did you make? Tell me about it.",
  "What is your biggest strength?",
  "If you do not know something, what do you do?"
];
let qNo = 0;
function startInterview(){
  qNo = 0;
  document.getElementById("chatBox").innerText = "Interviewer: " + questions[0];
}
function submitAns(){
  let ans = document.getElementById("ansInput").value;
  if(!ans){ alert("Please write your answer first"); return; }
  let box = document.getElementById("chatBox");
  box.innerText += "\n\nYou: " + ans + "\nMy Feedback: Good, you can add more detail. Try to add an example.";
  document.getElementById("ansInput").value = "";
  qNo++;
  if(qNo < questions.length){
    box.innerText += "\n\nInterviewer: " + questions[qNo];
  } else {
    box.innerText += "\n\nInterview finished! You did well. Keep practicing.";
  }
}

function makeRoadmap(){
  let goal = document.getElementById("goalInput").value;
  if(!goal){ alert("Please write your goal"); return; }
  document.getElementById("roadmapResult").innerHTML = `
  <div style="background:#eefaf2;padding:12px;border-radius:6px;">
  <b>${currentUser.name}'s Plan - ${goal}</b><br><br>
  <b>Week 1:</b> Revise basics + Fix resume<br>
  <b>Week 2:</b> Make one small project and put it on GitHub<br>
  <b>Week 3:</b> Practice 1 interview question daily<br>
  <b>Week 4:</b> Apply to 10 companies<br><br>
  I made this plan based on your goal.
  </div>`;
}
