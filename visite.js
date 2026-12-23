"use strict";
/* Visite guidée « futuriste » de Brown en ligne (2026-12-23). S'ouvre une fois après l'accueil du membre ; bouton « Visite guidée » pour la revoir. */
const VISITE = (() => {
  const VUE = "tiny-visite-vue";
  const garcons = () => { try { return localStorage.getItem("tiny-genre") === "garcons"; } catch (e) { return false; } };
  const nom = () => (typeof MEMBRES === "object" && (MEMBRES.lire() || {}).nom) || "Coach";
  const ecrans = () => [
    { img: null, mission: true, tag: "NOTRE MISSION", titre: "Pourquoi Brown ?",
      texte: `<b>Aider chaque coach à faire grandir ses athlètes.</b><br><br>📋 <b>Mieux préparer :</b> un plan clair pour chaque catégorie, d'Atome à Juvénile.<br>🏀 <b>Mieux décider :</b> des réponses simples et des jeux dessinés, même pendant le match.<br>🌱 <b>Mieux progresser :</b> des exercices pour les filles et les garçons, du premier dribble aux rêves d'université.<br><br>Les exercices dessinés montrent leurs sources. Tout est en français, dans ta poche, même sans Internet au gymnase.<br><br><b>Le coach, c'est toi. Brown t'aide.</b>` },
    { img: "visite/1-accueil.jpg", tag: "SYSTÈME EN LIGNE", titre: `Bienvenue, ${nom()}`,
      texte: `Brown est ton assistant de coach. Tout part de cet écran : de gros boutons, et une barre pour écrire ta question.` },
    { img: "visite/2-question.jpg", tag: "MODULE 01 · QUESTIONS", titre: "Demande, Brown répond",
      texte: `Écris comme au gymnase : « Comment battre une zone 2-3 ? » Brown répond simplement et te propose des jeux à voir en 2D.` },
    { img: "visite/3-match.jpg", tag: "MODULE 02 · EN MATCH", titre: "Un problème ? Un jeu.",
      texte: `Pendant le match, touche ce qui arrive : « Ils nous pressent », « Ils jouent en zone 2-3 »… Brown te montre tout de suite des jeux qui peuvent t'aider.` },
    { img: "visite/5-jeu.jpg", tag: "MODULE 03 · JEUX DESSINÉS", titre: "Le jeu, étape par étape",
      texte: `Chaque jeu est animé étape par étape. Mets les prénoms de ${garcons() ? "tes joueurs" : "tes joueuses"} dans « Mon équipe » : ils apparaissent sur le terrain.` },
    { img: "visite/4-pratique.jpg", tag: "MODULE 04 · PRATIQUES", titre: "Ta pratique, prête",
      texte: CATEGORIE.exosLimites() ? `Pars de ton plan ou construis ta pratique avec tes exercices dessinés, chacun avec sa fiche et sa source.` : `Pars d'un plan tout fait ou construis le tien avec plus de 110 exercices dessinés, chacun avec sa fiche et sa source.` },
    { img: null, tag: "DERNIÈRE ÉTAPE", titre: "Brown dans ta poche",
      texte: `<b>iPhone</b> : touche <b>Partager</b> ⬆️ puis <b>« Sur l'écran d'accueil »</b>.<br><b>Android</b> : touche <b>⋮</b> puis <b>« Installer l'application »</b> ou <b>« Ajouter à l'écran d'accueil »</b>.<br>Ensuite, Brown marche même <b>sans Internet</b>, au gymnase.` }
  ];
  const css = `
  #visite { position:fixed; inset:0; z-index:60; color:#e9f6f4; font-family:-apple-system, system-ui, sans-serif; overflow:hidden;
    background:radial-gradient(ellipse at 50% -10%, #0b4d55 0%, #031c20 55%, #010d10 100%); display:flex; flex-direction:column; }
  #visite .v-grille { position:absolute; inset:-50% -50% 0; transform:perspective(500px) rotateX(62deg); transform-origin:50% 100%; pointer-events:none; opacity:.35;
    background-image:linear-gradient(#3fe0d0 1px, transparent 1px), linear-gradient(90deg, #3fe0d0 1px, transparent 1px); background-size:46px 46px; animation:v-defile 6s linear infinite;
    -webkit-mask-image:linear-gradient(to top, #000 0%, transparent 70%); mask-image:linear-gradient(to top, #000 0%, transparent 70%); }
  @keyframes v-defile { to { background-position:0 46px, 0 0; } }
  #visite .v-haut { position:relative; display:flex; align-items:center; gap:10px; padding:calc(14px + env(safe-area-inset-top)) 18px 8px; }
  #visite .v-barres { flex:1; display:flex; gap:5px; } #visite .v-barres i { flex:1; height:4px; border-radius:4px; background:#ffffff22; overflow:hidden; }
  #visite .v-barres i.fait { background:#f2dc8b; box-shadow:0 0 8px #f2dc8b; } #visite .v-barres i.ici { background:linear-gradient(90deg, #f2dc8b, #3fe0d0); box-shadow:0 0 10px #3fe0d0; }
  #visite .v-passer { background:none; border:1px solid #3fe0d055; color:#9fd8d2; border-radius:20px; padding:6px 13px; font-size:13px; letter-spacing:1px; }
  #visite .v-scene { position:relative; flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:6px 22px; min-height:0; }
  #visite .v-tel { position:relative; width:min(54vw, 230px, 34vh); aspect-ratio:390/780; border-radius:26px; padding:6px; margin-bottom:18px;
    background:linear-gradient(145deg, #3fe0d0, #f2dc8b 50%, #3fe0d0); box-shadow:0 0 26px #3fe0d088, 0 0 70px #f2dc8b33; animation:v-flotte 4s ease-in-out infinite; }
  #visite .v-tel img { width:100%; height:100%; object-fit:cover; object-position:top; border-radius:21px; display:block; background:#07343b; }
  #visite .v-tel::after { content:""; position:absolute; inset:6px; border-radius:21px; pointer-events:none;
    background:linear-gradient(180deg, transparent 0%, #3fe0d033 50%, transparent 52%) 0 -100% / 100% 200% no-repeat; animation:v-scan 3.2s linear infinite; }
  @keyframes v-scan { to { background-position:0 200%; } }
  @keyframes v-flotte { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-7px) } }
  #visite .v-terrain { width:min(64vw, 250px); margin-bottom:18px; filter:drop-shadow(0 0 8px #3fe0d0); animation:v-flotte 4s ease-in-out infinite; }
  #visite .v-terrain * { fill:none; stroke:#3fe0d0; stroke-width:3; stroke-dasharray:900; stroke-dashoffset:900; animation:v-trace 2.2s ease forwards; }
  #visite .v-terrain .b { stroke:#f2dc8b; } @keyframes v-trace { to { stroke-dashoffset:0; } }
  #visite .v-mission { font-size:84px; margin-bottom:16px; filter:drop-shadow(0 0 18px #f2dc8b) drop-shadow(0 0 40px #3fe0d0); animation:v-flotte 4s ease-in-out infinite; }
  #visite .v-tag { font:600 12px ui-monospace, Menlo, monospace; letter-spacing:3px; color:#3fe0d0; text-shadow:0 0 8px #3fe0d0; margin:0 0 6px; }
  #visite h2 { margin:0 0 8px; font-size:27px; line-height:1.15; text-align:center; color:#fff; text-shadow:0 0 14px #f2dc8b99; }
  #visite .v-texte { max-width:430px; margin:0; text-align:center; font-size:16px; line-height:1.5; color:#c4e3e0; }
  #visite .v-texte b { color:#f2dc8b; }
  #visite .v-choix { display:grid; grid-template-columns:1fr 1fr; gap:10px; width:100%; max-width:440px; margin:18px 0 12px; }
  #visite .v-choix button { display:flex; align-items:center; gap:9px; text-align:left; padding:13px 12px; border-radius:16px; border:1px solid rgba(63,224,208,.45); color:#eaf7f5; font-size:15px; font-weight:700;
    background:linear-gradient(160deg, rgba(22,104,112,.55), rgba(3,28,33,.75)); box-shadow:0 0 14px rgba(63,224,208,.15); }
  #visite .v-choix button:active { border-color:#f2dc8b; box-shadow:0 0 18px rgba(242,220,139,.5); }
  #visite .v-choix i { font-style:normal; font-size:22px; }
  #visite .v-ecrire { display:flex; gap:8px; width:100%; max-width:440px; }
  #visite .v-ecrire input { flex:1; padding:14px; border-radius:14px; border:1px solid #3fe0d0; background:rgba(1,18,22,.7); color:#eaf7f5; font-size:16px; }
  #visite .v-ecrire button { width:52px; border-radius:14px; border:0; background:linear-gradient(90deg, #f2dc8b, #ffeaa8); color:#05252a; font-size:22px; font-weight:800; box-shadow:0 0 14px rgba(242,220,139,.5); }
  #visite .v-plus-tard { margin-top:16px; background:none; border:0; color:#9fd8d2; text-decoration:underline; font-size:14px; }
  #visite .v-anim { animation:v-entre .45s ease both; } #visite .v-anim.d1 { animation-delay:.08s } #visite .v-anim.d2 { animation-delay:.16s } #visite .v-anim.d3 { animation-delay:.24s }
  @keyframes v-entre { from { opacity:0; transform:translateY(16px); filter:blur(4px) } to { opacity:1; transform:none; filter:none } }
  #visite .v-bas { position:relative; display:flex; gap:10px; padding:10px 18px calc(16px + env(safe-area-inset-bottom)); }
  #visite .v-bas button { flex:1; padding:15px; border-radius:16px; font-size:17px; font-weight:800; letter-spacing:.5px; }
  #visite .v-prec { flex:.6 !important; background:#ffffff0d; color:#9fd8d2; border:1px solid #3fe0d044; }
  #visite .v-suiv { background:linear-gradient(90deg, #f2dc8b, #ffe9a6); color:#05252a; border:0; box-shadow:0 0 18px #f2dc8b88; }
  #visite .v-prec:disabled { opacity:.3; }`;
  let i = 0, el = null;
  const terrain = `<svg class="v-terrain v-anim" viewBox="0 0 220 240"><rect x="10" y="10" width="200" height="220" rx="6"/><path d="M75 10v80h70V10"/><circle cx="110" cy="90" r="26"/><path d="M30 10v40a80 80 0 0 0 160 0V10"/><circle class="b" cx="110" cy="30" r="8"/><path class="b" d="M96 22h28"/></svg>`;
  function dessiner() {
    const E = ecrans(), e = E[i];
    el.querySelector(".v-barres").innerHTML = E.map((_, k) => `<i class="${k < i ? "fait" : k === i ? "ici" : ""}"></i>`).join("");
    el.querySelector(".v-scene").innerHTML = (e.img ? `<div class="v-tel v-anim"><img src="${e.img}" alt=""></div>` : e.mission ? `<div class="v-mission v-anim"><img src="logo.svg" alt="" style="width:120px;border-radius:24%"></div>` : terrain) +
      `<p class="v-tag v-anim d1">${e.tag} · 0${i + 1}/0${E.length}</p><h2 class="v-anim d2">${e.titre}</h2><p class="v-texte v-anim d3"${e.mission ? " data-sans-genre" : ""}>${e.texte}</p>`;
    el.querySelector(".v-prec").disabled = i === 0;
    el.querySelector(".v-suiv").textContent = i === E.length - 1 ? "Commencer 🏀" : "Suivant →";
  }
  let apres = null;
  function fermer() { try { localStorage.setItem(VUE, "1"); } catch (e) {} el && el.remove(); el = null; const f = apres; apres = null; f && f(); }
  function aller(d) { const n = ecrans().length; if (i + d >= n) return fermer(); i = Math.max(0, i + d); dessiner(); }
  function ouvrir(ensuite) {
    if (el) return; i = 0; apres = typeof ensuite === "function" ? ensuite : null;
    if (!document.getElementById("v-style")) { const s = document.createElement("style"); s.id = "v-style"; s.textContent = css; document.head.appendChild(s); }
    el = document.createElement("div"); el.id = "visite"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Visite guidée de Brown");
    el.innerHTML = `<div class="v-grille"></div><div class="v-haut"><div class="v-barres"></div><button class="v-passer" type="button">PASSER</button></div><div class="v-scene"></div>
      <div class="v-bas"><button class="v-prec" type="button">←</button><button class="v-suiv" type="button">Suivant →</button></div>`;
    document.body.appendChild(el);
    el.querySelector(".v-passer").onclick = fermer; el.querySelector(".v-prec").onclick = () => aller(-1); el.querySelector(".v-suiv").onclick = () => aller(1);
    let x0 = null; el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) aller(dx < 0 ? 1 : -1); x0 = null; });
    addEventListener("keydown", function k(e) { if (!el) return removeEventListener("keydown", k); if (e.key === "ArrowRight") aller(1); if (e.key === "ArrowLeft") aller(-1); if (e.key === "Escape") fermer(); });
    dessiner();
  }

  /* Après la visite : « Qu'est-ce que tu veux apprendre du basketball ? » (chaque choix a une vraie leçon dans Brown) */
  const CHOIX = [["🛡️", "Attaquer une zone 2-3", "Comment attaquer une zone 2-3 ?"], ["⚡", "Casser une presse", "Comment casser une presse ?"],
    ["🔁", "Défendre le pick and roll", "Comment défendre le pick and roll ?"], ["📦", "Gagner les rebonds", "Comment boxer au rebond ?"],
    ["🎯", "Améliorer le tir", "Comment améliorer mon tir ?"], ["📋", "Un plan de pratique", CATEGORIE.questionPlan() || "Un plan de pratique débutant ?"]];
  function apprendre() {
    if (!document.getElementById("v-style")) { const s = document.createElement("style"); s.id = "v-style"; s.textContent = css; document.head.appendChild(s); }
    const d = document.createElement("div"); d.id = "visite";
    d.innerHTML = `<div class="v-grille"></div><div class="v-scene" style="justify-content:center">
      <div class="v-mission v-anim"><img src="logo.svg" alt="" style="width:92px;border-radius:24%"></div>
      <p class="v-tag v-anim d1">C'EST PARTI · ${nom().toUpperCase()}</p>
      <h2 class="v-anim d2">Qu'est-ce que tu veux apprendre du basketball aujourd'hui ?</h2>
      <div class="v-choix v-anim d3">${CHOIX.map(([i, t, q]) => `<button type="button" data-q="${q}"><i>${i}</i>${t}</button>`).join("")}</div>
      <form class="v-ecrire v-anim d3"><input placeholder="Ou écris ta question…" aria-label="Ta question"><button type="submit">→</button></form>
      <button type="button" class="v-plus-tard">Plus tard, montre-moi l'accueil</button></div>`;
    document.body.appendChild(d);
    const poser = q => { d.remove(); if (q && typeof envoyer === "function") envoyer(q); };
    d.querySelectorAll(".v-choix button").forEach(b => b.onclick = () => poser(b.dataset.q));
    d.querySelector(".v-ecrire").onsubmit = e => { e.preventDefault(); poser(d.querySelector(".v-ecrire input").value.trim()); };
    d.querySelector(".v-plus-tard").onclick = () => poser("");
  }
  const dejaVue = () => { try { return !!localStorage.getItem(VUE); } catch (e) { return true; } };
  return { ouvrir, dejaVue, apprendre };
})();
