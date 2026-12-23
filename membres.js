"use strict";
/* Brown en ligne : porte d'entrée des membres et accueil personnalisé (2026-12-23).
   Attention : c'est une porte avec un code, pas une vraie serrure (site statique). Les codes ne sont pas écrits ici, seulement leur empreinte. */
const MEMBRES = (() => {
  const CONFIG = {"sel": "8fda6a3ce9d4dd17", "membres": [{"h": "64ebf9c9c348efaf59a7fe7765cad6c452bd2e1b035c0fdb8d8da4eb89197dcb", "nom": "Coach GD", "titre": "Entraîneur-chef · AAA Juvénile · Monarque", "genre": "garcons", "categorie": "Juvénile", "genreFixe": true, "plan": "Compétition", "reseau": "civil", "division": "AAA", "essai": {"fin": "2027-01-06", "ouverts": ["ask", "match", "prat", "eq", "tab"]}}, {"h": "a608e3fe40161a85acc78e4404685a005cc7b3c7d72c4223b77bbd94146b1571", "nom": "Coach", "titre": "Créateur de Brown", "genre": "filles"}]};   // écrit par travail/faire_membres.py (panneau de contrôle)
  const SEL = CONFIG.sel, LISTE = CONFIG.membres;
  const CLE = "tiny-membre";
  /* Lien « ?code » (icône du Bureau) : toujours commencer par la page du code */
  if (/[?&]code\b/.test(location.search)) { try { localStorage.removeItem(CLE); sessionStorage.removeItem("tiny-bienvenue"); } catch (e) {} history.replaceState(null, "", location.pathname); }
  const auj = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const fini = m => !!(m && m.essai && m.essai.fin && auj() > m.essai.fin);
  /* Le membre connecté : on garde seulement son empreinte, ses réglages viennent toujours de CONFIG (le panneau peut les changer) */
  const brut = () => { try { return JSON.parse(localStorage.getItem(CLE)); } catch (e) { return null; } };
  const lire = () => { const b = brut(); const m = b && b.h && LISTE.find(x => x.h === b.h); return m && !fini(m) ? m : null; };
  /* Équipe verrouillée : le choix fait dans « Mes membres » gagne toujours, même s'il change après l'entrée */
  { const m = lire(); if (m && m.genreFixe) try { localStorage.setItem("tiny-genre", m.genre); localStorage.removeItem("tiny-categorie"); } catch (e) {} }
  const termine = () => { const b = brut(); const m = b && b.h && LISTE.find(x => x.h === b.h); return fini(m); };
  const ouvert = k => { const m = lire(); return !m || !m.essai || (m.essai.ouverts || []).includes(k); };
  const dateFr = iso => { const [a, mo, j] = iso.split("-").map(Number); return (j === 1 ? "1er" : j) + " " + ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"][mo - 1] + " " + a; };
  async function empreinte(t) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(SEL + t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
  async function essayer(code) {
    const h = await empreinte(code.trim().toUpperCase().replace(/\s+/g, ""));
    const m = LISTE.find(x => x.h === h); if (!m) return null;
    if (fini(m)) return "fini";
    try { localStorage.setItem(CLE, JSON.stringify({ h: m.h })); localStorage.setItem("tiny-genre", m.genre); localStorage.removeItem("tiny-categorie"); } catch (e) {}
    return m;
  }
  function sortir() { try { localStorage.removeItem(CLE); } catch (e) {} location.reload(); }
  const style = document.createElement("style");
  style.textContent = `
  #porte { position:fixed; inset:0; z-index:50; display:flex; align-items:center; justify-content:center; padding:24px;
    background:radial-gradient(circle at 50% 30%, #0f474f 0%, #07343b 55%, #04252a 100%); color:#f1ebd3; font-family:-apple-system, system-ui, sans-serif; overflow:auto; }
  #porte .pt-boite { width:100%; max-width:440px; text-align:center; animation:monte .5s ease both; }
  #porte .pt-ballon { width:96px; height:96px; margin:0 auto 14px; border-radius:50%; background:#f2dc8b; position:relative; box-shadow:0 0 0 6px #0f474f, 0 12px 40px #0008; animation:rebond 1.6s ease-in-out infinite; }
  #porte .pt-ballon::before, #porte .pt-ballon::after { content:""; position:absolute; inset:0; border-radius:50%; }
  #porte .pt-ballon::before { background:linear-gradient(#07343b,#07343b) center/5px 100% no-repeat, linear-gradient(#07343b,#07343b) center/100% 5px no-repeat; }
  #porte .pt-ballon::after { border:5px solid #07343b; border-top-color:transparent; border-bottom-color:transparent; inset:6px 22px; }
  #porte h1 { margin:6px 0 2px; font-size:34px; letter-spacing:.5px; } #porte h1 span { color:#f2dc8b; }
  #porte .pt-sous { color:#b3cdce; margin:0 0 26px; font-size:16px; }
  #porte .pt-mission { margin:-14px auto 24px; max-width:340px; color:#d8ece9; font-size:15px; line-height:1.45; }
  #porte .pt-qui { margin:14px 0 8px; font-size:24px; font-weight:800; color:#fff; } #porte .pt-mot { margin:18px auto 6px; max-width:360px; color:#c4e3e0; line-height:1.5; font-size:16px; }
  #porte input { width:100%; font-size:24px; text-align:center; letter-spacing:6px; text-transform:uppercase; padding:16px; border-radius:16px; border:2px solid #2b6a73; background:#052a30; color:#f1ebd3; outline:none; }
  #porte input:focus { border-color:#f2dc8b; }
  #porte button { width:100%; margin-top:12px; padding:16px; border:0; border-radius:16px; background:#f2dc8b; color:#07343b; font-size:19px; font-weight:800; cursor:pointer; }
  #porte .pt-err { min-height:22px; margin-top:10px; color:#ffb4a2; font-size:15px; }
  #porte .pt-petit { margin-top:22px; color:#7fa5a7; font-size:13px; }
  #porte.secoue .pt-boite { animation:secoue .4s; }
  #porte .bienvenue .salut { font-size:18px; color:#b3cdce; margin:0; }
  #porte .bienvenue h2 { font-size:32px; margin:4px 0 6px; color:#f2dc8b; line-height:1.1; }
  #porte .bienvenue .pt-titre { display:inline-block; padding:8px 16px; border-radius:30px; border:2px solid #f2dc8b; font-weight:700; font-size:15px; margin-bottom:22px; }
  #porte .pt-points { text-align:left; display:grid; gap:10px; margin:0 0 8px; }
  #porte .pt-points div { display:flex; gap:12px; align-items:center; background:#0f474f; border:1px solid #2b6a73; border-radius:14px; padding:12px 14px; font-size:15px; line-height:1.35; animation:monte .5s ease both; }
  #porte .pt-points div:nth-child(2) { animation-delay:.12s } #porte .pt-points div:nth-child(3) { animation-delay:.24s } #porte .pt-points div:nth-child(4) { animation-delay:.36s }
  #porte .pt-points i { font-style:normal; font-size:26px; }
  @keyframes monte { from { opacity:0; transform:translateY(18px) } to { opacity:1; transform:none } }
  @keyframes rebond { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-12px) } }
  @keyframes secoue { 0%,100% { transform:none } 25% { transform:translateX(-10px) } 75% { transform:translateX(10px) } }`;
  document.head.appendChild(style);
  function bienvenue(m, fini) {
    const garcons = m.genre === "garcons";
    const p = document.getElementById("porte");
    p.innerHTML = `<div class="pt-boite bienvenue"><img src="logo.svg" alt="" style="width:104px;height:104px;border-radius:24%;display:block;margin:0 auto 14px;box-shadow:0 0 0 1px #2b6a73,0 12px 40px #0008"><p class="salut">Bienvenue sur la plateforme</p><h2>Brown Assistant Coach</h2>
      <p class="pt-qui">${m.nom}</p><div class="pt-titre">🏆 ${m.titre}</div>
      <p class="pt-mot">Content de t'avoir avec nous. Brown va t'aider à préparer tes pratiques et à prendre les bonnes décisions en match, avec ${garcons ? "tes joueurs" : "tes joueuses"}.</p>
      <button type="button" id="go">Découvrir comment Brown fonctionne →</button></div>`;
    document.getElementById("go").onclick = () => { p.remove(); fini && fini(); };
  }
  function porte(fini) {
    const p = document.createElement("div"); p.id = "porte";
    p.innerHTML = `<form class="pt-boite"><img src="logo.svg" alt="" style="width:104px;height:104px;border-radius:24%;display:block;margin:0 auto 14px;box-shadow:0 0 0 1px #2b6a73,0 12px 40px #0008"><h1 style="line-height:1.12;margin-bottom:8px">Brown<br><span>Assistant Coach</span></h1><p class="pt-sous">Le coach, c'est toi. Brown t'aide.</p><p class="pt-mission">Mieux préparer tes pratiques et prendre les bonnes décisions en match, avec des réponses claires et des jeux dessinés.</p>
      <input id="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ton code" maxlength="12" aria-label="Ton code de membre">
      <button type="submit">Entrer</button><div class="pt-err" id="err"></div><p class="pt-petit">Brown est réservé aux membres. Demande ton code à la personne qui t'a parlé de Brown.</p></form>`;
    document.body.appendChild(p);
    const f = p.querySelector("form"), champ = p.querySelector("#code");
    setTimeout(() => champ.focus(), 300);
    f.onsubmit = async e => {
      e.preventDefault();
      const m = await essayer(champ.value);
      if (m === "fini") { p.querySelector("#err").textContent = "La période d'essai de ce code est terminée. Merci pour ton aide !"; return; }
      if (!m) { p.querySelector("#err").textContent = "Code inconnu. Vérifie et réessaie."; p.classList.remove("secoue"); void p.offsetWidth; p.classList.add("secoue"); return; }
      // le mode filles/garçons du membre s'applique après un rechargement : on garde l'accueil ouvert pour après
      try { sessionStorage.setItem("tiny-bienvenue", "1"); } catch (e) {}
      location.reload();
    };
  }
  function demarrer(fini) {
    const m = lire();
    if (!m) { porte(fini); if (termine()) { const e = document.getElementById("err"); if (e) e.textContent = "La période d'essai est terminée. Merci pour ton aide ! Parles-en à la personne qui t'a parlé de Brown."; } return; }
    let b = null; try { b = sessionStorage.getItem("tiny-bienvenue"); sessionStorage.removeItem("tiny-bienvenue"); } catch (e) {}
    if (b) { const p = document.createElement("div"); p.id = "porte"; document.body.appendChild(p); bienvenue(m, fini); }
  }

  /* ——— Version d'essai : bandeau, bouton « Mon avis », écrans fermés ——— */
  const AVIS = "tiny-avis";
  const QUESTIONS = ["Quel écran as-tu vraiment ouvert pendant une pratique ou un match ?", "Qu'est-ce qui t'a fait perdre du temps, ou t'a semblé faux pour ton niveau ?",
    "Une réponse ou un exercice t'a-t-il appris quelque chose ? Lequel ?", "Qu'est-ce qui manque pour que tu l'utilises chaque semaine ?", "Combien un club paierait-il par saison pour ça ?"];
  const css2 = `
  #essai-bandeau { position:fixed; top:0; left:0; right:0; z-index:40; padding:calc(4px + env(safe-area-inset-top)) 12px 4px; text-align:center; font:700 12px -apple-system, system-ui, sans-serif; letter-spacing:.5px;
    color:#05252a; background:linear-gradient(90deg, #f2dc8b, #3fe0d0); box-shadow:0 0 14px rgba(63,224,208,.5); }
  body.essai { padding-top:calc(24px + env(safe-area-inset-top)) !important; }
  #avis-btn { position:fixed; right:12px; bottom:calc(174px + env(safe-area-inset-bottom)); z-index:41; padding:11px 15px; border-radius:24px; border:1px solid #3fe0d0; background:rgba(1,20,24,.85);
    color:#f2dc8b; font:700 14px -apple-system, system-ui, sans-serif; box-shadow:0 0 16px rgba(63,224,208,.4); backdrop-filter:blur(8px); }
  #avis, #ferme { position:fixed; inset:0; z-index:55; display:flex; align-items:flex-end; justify-content:center; background:rgba(0,10,12,.7); font-family:-apple-system, system-ui, sans-serif; color:#eaf7f5; }
  #ferme { align-items:center; }
  #avis .f, #ferme .f { width:100%; max-width:520px; max-height:88vh; overflow:auto; background:linear-gradient(160deg, #0d4a52, #031c20); border:1px solid #3fe0d0; border-radius:22px 22px 0 0; padding:18px 18px calc(18px + env(safe-area-inset-bottom)); box-shadow:0 0 30px rgba(63,224,208,.35); }
  #ferme .f { border-radius:22px; margin:20px; text-align:center; padding:26px 20px; }
  #avis h3, #ferme h3 { margin:0 0 8px; color:#f2dc8b; font-size:20px; } #ferme .cad { font-size:46px; filter:drop-shadow(0 0 12px #3fe0d0); }
  #avis textarea { width:100%; min-height:90px; border-radius:14px; border:1px solid #3fe0d0; background:rgba(1,18,22,.7); color:#eaf7f5; font:16px -apple-system, system-ui, sans-serif; padding:12px; }
  #avis .rang { display:flex; gap:8px; margin-top:10px; flex-wrap:wrap; } #avis button, #ferme button { flex:1; padding:13px; border-radius:14px; border:1px solid #3fe0d055; background:#ffffff10; color:#eaf7f5; font-weight:700; font-size:15px; }
  #avis button.oui, #ferme button.oui { background:linear-gradient(90deg, #f2dc8b, #ffeaa8); color:#05252a; border:0; }
  #avis ul { padding-left:18px; color:#c4e3e0; font-size:14px; line-height:1.45; } #avis .notes { font-size:14px; color:#a6cdc9; margin-top:12px; }
  #avis .notes div { border-left:2px solid #3fe0d0; padding:4px 10px; margin:6px 0; white-space:pre-wrap; }`;
  const lireAvis = () => { try { return JSON.parse(localStorage.getItem(AVIS)) || []; } catch (e) { return []; } };
  const ecran = () => { const p = location.pathname, h = location.hash;
    if (/match\.html$/.test(p)) return h.startsWith("#pratique") ? "prat" : "match";
    if (/tableau\.html$/.test(p)) return "tab"; if (/observateur\.html$/.test(p)) return "obs";
    if (/equipe\.html$/.test(p)) { if (h === "#pratiques" || /^#p-/.test(h)) return "prat"; const id = decodeURIComponent(h.slice(1)); if (id && typeof JEUX === "object" && JEUX[id]) return /^exercice/.test(JEUX[id].contre) ? (ouvert("prat") ? "prat" : "match") : (ouvert("match") ? "match" : "prat"); return "eq"; }
    if (/jeux\.html$/.test(p)) return ouvert("match") || ouvert("prat") ? "match" : "eq";
    return "ask"; };
  function bientot(texte) {
    if (document.getElementById("ferme")) return;
    const d = document.createElement("div"); d.id = "ferme";
    d.innerHTML = `<div class="f"><div class="cad">🔒</div><h3>Bientôt disponible</h3><p>${texte || "Cette partie de Brown n'est pas ouverte pendant la version d'essai."}</p><div class="rang" style="display:flex;gap:8px"><button class="oui" type="button">Retour à l'accueil</button></div></div>`;
    document.body.appendChild(d); d.querySelector("button").onclick = () => { location.href = "index.html"; };
  }
  function avis() {
    if (document.getElementById("avis")) return;
    const d = document.createElement("div"); d.id = "avis";
    const notes = lireAvis();
    d.innerHTML = `<div class="f"><h3>💬 Mon avis sur Brown</h3><p style="margin:0 0 10px;color:#a6cdc9;font-size:14px">Note ce qui marche, ce qui manque ou ce qui semble faux. C'est gardé sur cet appareil. Touche « Envoyer mes notes » pour les partager.</p>
      <textarea placeholder="Ex. : l'exercice « Sortir du coin » est super pour mon équipe juvénile…"></textarea>
      <div class="rang"><button class="oui" type="button" data-a="garder">Garder la note</button><button type="button" data-a="envoyer">📤 Envoyer mes notes</button><button type="button" data-a="fermer">Fermer</button></div>
      <p style="margin:16px 0 4px;color:#3fe0d0;font:600 12px ui-monospace,Menlo,monospace;letter-spacing:2px">QUESTIONS POUR LA FIN DE L'ESSAI</p><ul>${QUESTIONS.map(q => "<li>" + q + "</li>").join("")}</ul>
      <div class="notes">${notes.length ? "<b>Tes notes (" + notes.length + ")</b>" + notes.map(n => "<div>" + n.date + " · " + n.ecran + "\n" + n.texte.replace(/[<>&]/g, "") + "</div>").join("") : ""}</div></div>`;
    document.body.appendChild(d);
    d.addEventListener("click", async e => { const a = e.target.dataset && e.target.dataset.a; if (!a && e.target !== d) return; if (!a || a === "fermer") return d.remove();
      if (a === "garder") { const t = d.querySelector("textarea").value.trim(); if (!t) return; const l = lireAvis(); l.push({ date: auj(), ecran: document.title.replace(/^Brown( Assistant Coach)?\s*[—-]?\s*/, "") || "Brown", texte: t }); try { localStorage.setItem(AVIS, JSON.stringify(l)); } catch (x) {} d.remove(); avis(); }
      if (a === "envoyer") { const l = lireAvis(); const m = lire() || {}; const txt = "Mon avis sur Brown (" + (m.nom || "") + ")\n\n" + (l.map(n => "• " + n.date + " — " + n.ecran + " : " + n.texte).join("\n") || "(pas encore de note)");
        try { if (navigator.share) await navigator.share({ title: "Mon avis sur Brown", text: txt }); else { await navigator.clipboard.writeText(txt); e.target.textContent = "✓ Copié"; } } catch (x) { try { await navigator.clipboard.writeText(txt); e.target.textContent = "✓ Copié"; } catch (y) {} } } });
  }
  function essaiUI() {
    const m = lire(); if (!m || window !== window.top) return;
    if (m.genreFixe) { try { if (localStorage.getItem("tiny-genre") !== m.genre) { localStorage.setItem("tiny-genre", m.genre); location.reload(); return; } } catch (e) {} }
    if (!m.essai) return;
    const st = document.createElement("style"); st.textContent = css2; document.head.appendChild(st);
    const b = document.createElement("div"); b.id = "essai-bandeau"; b.textContent = "VERSION D'ESSAI · jusqu'au " + dateFr(m.essai.fin); document.body.appendChild(b); document.body.classList.add("essai");
    const a = document.createElement("button"); a.id = "avis-btn"; a.type = "button"; a.textContent = "💬 Mon avis"; a.onclick = avis; document.body.appendChild(a);
    const garde = () => { if (!ouvert(ecran())) bientot(); else { const f = document.getElementById("ferme"); if (f) f.remove(); } }; garde(); addEventListener("hashchange", garde);
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", essaiUI); else essaiUI();
  return { lire, sortir, demarrer, ouvert, bientot, termine };
})();
