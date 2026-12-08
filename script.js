const courses = [
  {id:"java",title:"Java Programming",icon:"J",level:"Beginner",price:"₹5",desc:"Learn Java fundamentals, variables, conditions, loops, methods and object-oriented programming.",modules:["What Java is and how a program runs","Variables, data types and operators","if/else, switch and loops","Methods and arrays","Classes, objects and basic OOP","Mini-project: Student marks calculator"],preview:"// Your first Java program\nclass Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello, learner!\");\n  }\n}",project:"Build a simple student marks calculator using variables, conditions and methods."},
  {id:"javascript",title:"JavaScript",icon:"JS",level:"Beginner",price:"₹5",desc:"Make websites interactive with variables, functions, conditions, arrays and DOM basics.",modules:["JavaScript and the browser","let, const and data types","Conditions and loops","Functions and arrays","DOM selection and events","Mini-project: Interactive quiz"],preview:"// A tiny JavaScript example\nconst learner = \"Anant\";\nconsole.log(`Keep learning, ${learner}!`);",project:"Create a small quiz with multiple-choice answers and a score display."},
  {id:"python",title:"Python Programming",icon:"Py",level:"Beginner",price:"₹5",desc:"Start with readable Python syntax, input/output, conditions, loops, functions and lists.",modules:["Installing/using Python safely","print(), input() and variables","Numbers, strings and booleans","Conditions and loops","Lists and functions","Mini-project: Number guessing game"],preview:"# Your first Python program\nname = input(\"Your name: \")\nprint(\"Welcome,\", name)",project:"Build a simple quiz or number-guessing game in Python."},
  {id:"cyber",title:"Cybersecurity Basics",icon:"盾",level:"Awareness",price:"₹5",desc:"Understand online safety, passwords, phishing, privacy, updates and responsible security.",modules:["What cybersecurity means","Strong passwords and password managers","Recognising phishing and scams","Device updates and backups","Privacy and safe browsing","Mini-project: Personal cyber-safety checklist"],preview:"CYBER-SAFETY CHECKLIST\n✓ Use unique passwords\n✓ Turn on multi-factor authentication\n✓ Check links before opening\n✓ Keep software updated",project:"Create a family-friendly cyber-safety checklist. Practice only on your own accounts and devices."}
];

const grid = document.getElementById("courseGrid");
const dialog = document.getElementById("courseDialog");
const dialogContent = document.getElementById("dialogContent");

function renderCourses(){
  grid.innerHTML = courses.map(course => `
    <article class="course-card">
      <div class="course-icon">${course.icon}</div>
      <h3>${course.title}</h3>
      <p>${course.desc}</p>
      <div class="course-meta"><span>${course.level}</span><span class="course-price">${course.price} / course</span></div>
      <button type="button" data-course="${course.id}">View course details →</button>
    </article>`).join("");
}
renderCourses();

grid.addEventListener("click", event => {
  const button = event.target.closest("button[data-course]");
  if (!button) return;
  const course = courses.find(item => item.id === button.dataset.course);
  if (!course) return;
  dialogContent.innerHTML = `
    <span class="dialog-tag">PREMIUM COURSE · ${course.level.toUpperCase()}</span>
    <h2>${course.title}</h2>
    <p>${course.desc}</p>
    <div class="dialog-price">${course.price} <small style="font-size:12px;color:#667085">per course (planned price)</small></div>
    <h3>Course outline</h3>
    <ol>${course.modules.map(module => `<li>${module}</li>`).join("")}</ol>
    <h3>Lesson preview</h3>
    <div class="lesson-preview">${course.preview.replace(/</g,"&lt;").replace(/>/g,"&gt;")}</div>
    <h3>Practical project</h3><p>${course.project}</p>
    <div class="dialog-warning"><b>Guardian-managed access:</b> This is a course preview, not a payment checkout. Ask your parent/guardian to confirm the payment arrangement and provide course materials after they verify any payment. No UPI ID or QR is configured on this demo site.</div>`;
  dialog.showModal();
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
