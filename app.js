
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js";
import { getDatabase, ref, push, onValue, remove } from "https://www.gstatic.com/firebasejs/9.0.0/firebase-database.js";
const firebaseConfig = {
 apiKey: "AIzaSyATcPw-MrNpTFhpsZBL0Af8R5PEdJ0tax4",
 authDomain: "fir-16230.firebaseapp.com",
 databaseURL: "https://fir-16230-default-rtdb.europe-west1.firebasedatabase.app",
 projectId: "fir-16230",
 storageBucket: "fir-16230.appspot.com",
 messagingSenderId: "229648106948",
 appId: "1:229648106948:web:eabf7d70851bd4c05ed091"
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const tasksRef = ref(db, "tasks");
const input = document.getElementById("taskInput");
const btn = document.getElementById("addBtn");
const list = document.getElementById("taskList");
function formatTime(ms) {
 if (!ms) return "";
 const d = new Date(ms);
 return d.toLocaleString(); // datum + vrijeme prema tvom računaru
}
btn.addEventListener("click", () => {
 const text = input.value.trim();
 if (!text) return;
 push(tasksRef, {
   text: text,
   createdAt: Date.now()
 });
 input.value = "";
 input.focus();
});
onValue(tasksRef, (snapshot) => {
 list.innerHTML = "";
 snapshot.forEach((child) => {
   const id = child.key;        // ID zapisa u bazi
   const task = child.val();    // {text, createdAt}
   const li = document.createElement("li");
   const left = document.createElement("span");
   left.className = "task-text";
   left.textContent = task.text;
   const right = document.createElement("span");
   right.className = "task-time";
   right.textContent = formatTime(task.createdAt);
   li.appendChild(left);
   li.appendChild(right);
   // BRISANJE na klik
   li.addEventListener("click", () => {
     remove(ref(db, `tasks/${id}`));
   });
   list.appendChild(li);
 });
});