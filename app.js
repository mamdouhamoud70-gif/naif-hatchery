import { auth, db } from "./firebase.js";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

/* ---------- LOGIN ---------- */
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "dashboard.html";
  } catch (err) {
    document.getElementById("loginError").innerText = err.message;
  }
};

/* ---------- AUTH PROTECT ---------- */
if (window.location.pathname.includes("dashboard")) {
  onAuthStateChanged(auth, user => {
    if (!user) window.location.href = "index.html";
  });
}

/* ---------- LOGOUT ---------- */
window.logout = function () {
  signOut(auth);
  window.location.href = "index.html";
};

/* ---------- STATIONS ---------- */
window.addStation = async function () {
  const name = document.getElementById("stationName").value;
  if (!name) return;
  await addDoc(collection(db, "stations"), { name });
  loadStations();
};

window.loadStations = async function () {
  const list = document.getElementById("stationList");
  if (!list) return;
  list.innerHTML = "";
  const snap = await getDocs(collection(db, "stations"));
  snap.forEach(d => {
    list.innerHTML += `<li>${d.data().name} 
    <button onclick="deleteStation('${d.id}')">❌</button></li>`;
  });
};

window.deleteStation = async function (id) {
  await deleteDoc(doc(db, "stations", id));
  loadStations();
};

/* ---------- MEDICINES ---------- */
window.addMedicine = async function () {
  const name = document.getElementById("medName").value;
  const qty = Number(document.getElementById("medQty").value);
  await addDoc(collection(db, "medicines"), { name, qty });
  loadMedicines();
};

window.loadMedicines = async function () {
  const list = document.getElementById("medList");
  if (!list) return;
  list.innerHTML = "";
  const snap = await getDocs(collection(db, "medicines"));
  snap.forEach(d => {
    list.innerHTML += `<li>${d.data().name} - ${d.data().qty}</li>`;
  });
};

/* ---------- WORKERS ---------- */
window.addWorker = async function () {
  const name = document.getElementById("workerName").value;
  const file = document.getElementById("workerFile").value;
  await addDoc(collection(db, "workers"), { name, file });
  loadWorkers();
};

window.loadWorkers = async function () {
  const list = document.getElementById("workerList");
  if (!list) return;
  list.innerHTML = "";
  const snap = await getDocs(collection(db, "workers"));
  snap.forEach(d => {
    list.innerHTML += `<li>${d.data().file} - ${d.data().name}</li>`;
  });
};

/* auto load */
loadStations();
loadMedicines();
loadWorkers();