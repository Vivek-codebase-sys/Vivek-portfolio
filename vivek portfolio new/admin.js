import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, setDoc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase.js";

const isFirebaseConfigured = Object.values(firebaseConfig).every(value =>
  typeof value === "string" && value.trim().length > 0 && !/^(PASTE_|YOUR_)/.test(value)
);

const $ = id => document.getElementById(id);
const msg = text => { $("message").textContent = text; };

function isValidOptionalUrl(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

if (!isFirebaseConfigured) {
  msg("Setup needed: add all Firebase web app values in firebase.js, then refresh this page.");
} else {
  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);

    $("loginBtn").onclick = async () => {
      try {
        await signInWithEmailAndPassword(auth, $("email").value.trim(), $("password").value);
        $("password").value = "";
        msg("");
      } catch {
        msg("Sign-in failed. Check your email/password and Firebase setup.");
      }
    };
    $("logoutBtn").onclick = async () => {
      try { await signOut(auth); msg("Signed out."); }
      catch { msg("Could not sign out. Please try again."); }
    };

    onAuthStateChanged(auth, async user => {
      $("loginBox").hidden = !!user;
      $("dashboard").hidden = !user;
      if (!user) return;
      $("signedInAs").textContent = "Signed in: " + (user.email || "account");
      try { await loadAll(); }
      catch {
        msg("Could not load the dashboard. Check your Firestore rules and connection.");
      }
    });

    async function loadAll() {
      const p = await getDoc(doc(db, "siteContent", "profile"));
      const data = p.exists() ? p.data() : {};
      $("pName").value = data.name || "Vivek Kushwaha";
      $("pHeadline").value = data.headline || "Aspiring Software Developer";
      $("pAbout").value = data.about || "I’m currently pursuing BCA and building my foundation in programming and web development. I like turning what I learn into practical projects and continuously improving my skills.";
      $("pEducation").value = data.education || "BCA Student · Expected graduation 2029";
      $("pEmail").value = data.email || "vivekkushwaha8014@gmail.com";
      $("pGithub").value = data.github || "https://github.com/Vivek-codebase-sys";
      $("pLinkedin").value = data.linkedin || "https://www.linkedin.com/in/2630718vivekkushwaha";
      $("pResume").value = data.resume || "";
      await renderCollection("skills", "skillsItems", d => d.name);
      await renderCollection("projects", "projectItems", d => d.title);
      await renderCollection("certificates", "certificateItems", d => d.title);
    }

    $("saveProfile").onclick = async () => {
      const github = $("pGithub").value.trim();
      const linkedin = $("pLinkedin").value.trim();
      const resume = $("pResume").value.trim();
      if (!isValidOptionalUrl(github) || !isValidOptionalUrl(linkedin) || !isValidOptionalUrl(resume)) {
        msg("Social links must use a valid http:// or https:// address."); return;
      }
      try {
        await setDoc(doc(db, "siteContent", "profile"), {
          name: $("pName").value.trim(), headline: $("pHeadline").value.trim(), about: $("pAbout").value.trim(),
          education: $("pEducation").value.trim(), email: $("pEmail").value.trim(), github, linkedin, resume
        });
        msg("Profile saved.");
      } catch { msg("Could not save profile. Check Firestore rules and connection."); }
    };

    $("addSkill").onclick = async () => {
      const name = $("skillName").value.trim();
      if (!name) { msg("Enter a skill name first."); return; }
      try {
        await addDoc(collection(db, "skills"), { name });
        $("skillName").value = "";
        await renderCollection("skills", "skillsItems", d => d.name);
        msg("Skill added.");
      } catch { msg("Could not add skill. Check Firestore rules and connection."); }
    };

    $("addProject").onclick = async () => {
      const title = $("projectTitle").value.trim();
      const link = $("projectLink").value.trim();
      const image = $("projectImage").value.trim();
      if (!title) { msg("Enter a project title first."); return; }
      if (!isValidOptionalUrl(link) || !isValidOptionalUrl(image)) {
        msg("Project and image links must use a valid http:// or https:// address."); return;
      }
      try {
        await addDoc(collection(db, "projects"), {
          title, description: $("projectDescription").value.trim(), link, image, technologies: $("projectTech").value.split(",").map(x => x.trim()).filter(Boolean)
        });
        ["projectTitle", "projectDescription", "projectLink", "projectImage", "projectTech"].forEach(id => $(id).value = "");
        await renderCollection("projects", "projectItems", d => d.title);
        msg("Project added.");
      } catch { msg("Could not add project. Check Firestore rules and connection."); }
    };

    $("addCertificate").onclick = async () => {
      const title = $("certTitle").value.trim();
      const link = $("certLink").value.trim();
      const image = $("certImage").value.trim();
      if (!title) { msg("Enter a certificate title first."); return; }
      if (!isValidOptionalUrl(link) || !isValidOptionalUrl(image)) { msg("Certificate links and images must use a valid http:// or https:// address."); return; }
      try {
        await addDoc(collection(db, "certificates"), {
          title, issuer: $("certIssuer").value.trim(), link, image, detail: $("certDetail").value.trim()
        });
        ["certTitle", "certIssuer", "certLink", "certImage", "certDetail"].forEach(id => $(id).value = "");
        await renderCollection("certificates", "certificateItems", d => d.title);
        msg("Certificate added.");
      } catch { msg("Could not add certificate. Check Firestore rules and connection."); }
    };

    async function renderCollection(name, rootId, labelFn) {
      const root = $(rootId);
      root.replaceChildren();
      const snap = await getDocs(collection(db, name));
      snap.forEach(s => {
        const row = document.createElement("div"); row.className = "item";
        const span = document.createElement("span"); span.textContent = labelFn(s.data()) || "Untitled";
        const actions = document.createElement("div"); actions.style.cssText = "display:flex;gap:7px;flex-shrink:0";
        if (name === "projects" || name === "certificates") {
          const edit = document.createElement("button"); edit.type = "button"; edit.textContent = "Edit"; edit.style.background = "#344a70";
          edit.onclick = async () => {
            const current = s.data();
            const title = prompt("Title", current.title || ""); if (title === null) return;
            const description = name === "projects" ? prompt("Description", current.description || "") : current.detail || ""; if (description === null) return;
            const link = prompt("Public link (optional)", current.link || ""); if (link === null) return;
            const image = prompt("Image URL (optional)", current.image || ""); if (image === null) return;
            if (!isValidOptionalUrl(link) || !isValidOptionalUrl(image)) { msg("Links must use http:// or https://."); return; }
            const patch = { title: title.trim(), link: link.trim(), image: image.trim() };
            if (name === "projects") { patch.description = description.trim(); patch.technologies = (prompt("Technologies, comma separated", (current.technologies || []).join(", ")) || "").split(",").map(x => x.trim()).filter(Boolean); }
            else { patch.detail = description.trim(); patch.issuer = current.issuer || ""; }
            edit.disabled = true; try { await updateDoc(doc(db, name, s.id), patch); await renderCollection(name, rootId, labelFn); msg("Item updated."); } catch { edit.disabled = false; msg("Could not update this item."); }
          }; actions.appendChild(edit);
        }
        const del = document.createElement("button"); del.type = "button"; del.textContent = "Delete";
        del.onclick = async () => {
          if (!confirm("Delete this item?")) return;
          del.disabled = true;
          try {
            await deleteDoc(doc(db, name, s.id));
            await renderCollection(name, rootId, labelFn);
            msg("Item deleted.");
          } catch {
            del.disabled = false;
            msg("Could not delete this item. Check Firestore rules and connection.");
          }
        };
        actions.appendChild(del); row.append(span, actions); root.append(row);
      });
    }
  } catch {
    msg("Firebase could not start. Check the web config in firebase.js.");
  }
}
