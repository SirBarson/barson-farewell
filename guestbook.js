import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp, query, orderBy, limit, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const $ = (id) => document.getElementById(id);
const form = $("gb"), st = $("st"), wall = $("wallGrid"), totalTxt = $("totalTxt");
const configured = !String(firebaseConfig.apiKey).startsWith("PASTE");
let photoData = "";
let mine = null; // the message this visitor just posted, so it can be highlighted

function say(msg, cls) { st.textContent = msg; st.className = "status " + (cls || ""); }

// character counter
$("gm").addEventListener("input", () => { $("left").textContent = 600 - $("gm").value.length; });

// photo: resize to a small square so it can be stored with the message
function toSquare(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const s = 160, c = document.createElement("canvas"); c.width = c.height = s;
      const m = Math.min(img.width, img.height), sx = (img.width - m) / 2, sy = (img.height - m) / 2;
      c.getContext("2d").drawImage(img, sx, sy, m, m, 0, 0, s, s);
      URL.revokeObjectURL(url); resolve(c.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad image")); };
    img.src = url;
  });
}
const pv = $("pv2"), pvIcon = pv.innerHTML;
$("gp").addEventListener("change", async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    photoData = await toSquare(f);
    const im = document.createElement("img"); im.src = photoData; im.alt = "Your photo preview";
    pv.replaceChildren(im); $("rm").hidden = false; say("");
  } catch { photoData = ""; say("That photo could not be read. Please choose a JPG or PNG.", "err"); }
});
$("rm").addEventListener("click", () => { photoData = ""; $("gp").value = ""; pv.innerHTML = pvIcon; $("rm").hidden = true; });

function ago(ms) {
  const s = Math.round((ms - Date.now()) / 1000), r = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const u = [["day", 86400], ["hour", 3600], ["minute", 60]];
  for (const [n, v] of u) if (Math.abs(s) >= v) return r.format(Math.round(s / v), n);
  return "just now";
}
function card(d) {
  const a = document.createElement("article"); a.className = "note";
  if (mine && d.name === mine.name && d.message === mine.message) a.classList.add("mine");
  const h = document.createElement("header");
  let av;
  if (typeof d.photo === "string" && d.photo.startsWith("data:image/jpeg;base64,")) {
    av = document.createElement("img"); av.className = "av"; av.src = d.photo; av.alt = "";
  } else {
    av = document.createElement("div"); av.className = "av"; av.textContent = (d.name || "?").trim().charAt(0).toUpperCase();
  }
  const w = document.createElement("div");
  const n = document.createElement("h4"); n.textContent = d.name;
  const t = document.createElement("time"); t.textContent = ago(d.ms);
  w.append(n, t); h.append(av, w);
  const p = document.createElement("p"); p.textContent = d.message;
  a.append(h, p); return a;
}
function render(list) {
  wall.replaceChildren();
  if (!list.length) {
    const e = document.createElement("p"); e.className = "empty"; e.textContent = "No messages yet. Be the first to write one for the Majors."; wall.append(e);
  } else list.forEach((d) => wall.append(card(d)));
  totalTxt.textContent = list.length === 1 ? "1 message so far" : list.length + " messages so far";
}

if (!configured) {
  totalTxt.textContent = "Message wall not connected yet";
  render([]); wall.firstChild.textContent = "The message wall is not connected yet. Follow SETUP.md to connect it.";
  $("gs").disabled = true; say("Messages can be posted once the site is connected (see SETUP.md).", "err");
} else {
  const db = getFirestore(initializeApp(firebaseConfig));
  const col = collection(db, "messages");
  onSnapshot(query(col, orderBy("createdAt", "desc"), limit(200)), (snap) => {
    render(snap.docs.map((x) => {
      const d = x.data({ serverTimestamps: "estimate" });
      return { name: d.name, message: d.message, photo: d.photo, ms: d.createdAt ? d.createdAt.toMillis() : Date.now() };
    }));
  }, (err) => {
    console.error("Message wall error:", err);
    totalTxt.textContent = "Could not load messages";
    wall.replaceChildren(); const e = document.createElement("p"); e.className = "empty";
    e.textContent = "The messages could not be loaded. Please refresh the page. (Site owner: check that the Firestore rules are published.)"; wall.append(e);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if ($("gh").value) return; // spam trap
    const name = $("gn").value.trim().replace(/\s+/g, " "), message = $("gm").value.trim();
    if (name.length < 2) { say("Please enter your full name.", "err"); $("gn").focus(); return; }
    if (!message) { say("Please write your message.", "err"); $("gm").focus(); return; }
    const last = Number(localStorage.getItem("gb_last") || 0);
    if (Date.now() - last < 20000) { say("Please wait a few seconds before posting again.", "err"); return; }
    const btn = $("gs"); btn.disabled = true; btn.querySelector("span").textContent = "Posting…"; say("");
    mine = { name, message };
    const finish = () => {
      localStorage.setItem("gb_last", String(Date.now()));
      form.reset(); photoData = ""; pv.innerHTML = pvIcon; $("rm").hidden = true; $("left").textContent = 600;
    };
    const showMine = () => setTimeout(() => {
      const m = wall.querySelector(".mine");
      (m || $("wall")).scrollIntoView({ behavior: "smooth", block: m ? "center" : "start" });
    }, 250);
    try {
      const sent = addDoc(col, { name, message, photo: photoData, createdAt: serverTimestamp() });
      const first = await Promise.race([sent.then(() => "ok"), new Promise((r) => setTimeout(() => r("slow"), 10000))]);
      finish();
      if (first === "ok") {
        say("Thank you, " + name.split(" ")[0] + "! Your message is now on the wall.", "ok");
      } else {
        // slow connection: the message is already showing on this page and is delivered as soon as the network allows
        say("Thank you, " + name.split(" ")[0] + "! Your message is on the wall and is still being delivered. Please keep this page open for a moment.", "ok");
        sent.then(() => say("Thank you, " + name.split(" ")[0] + "! Your message is now on the wall.", "ok"))
            .catch(() => { mine = null; say("Your message could not be saved. Please check your connection and post it again.", "err"); });
      }
      showMine();
    } catch (err) {
      console.error("Post failed:", err); mine = null;
      say("Your message could not be sent. Check your connection and try again.", "err");
    }
    btn.disabled = false; btn.querySelector("span").textContent = "Post my message";
  });
}
