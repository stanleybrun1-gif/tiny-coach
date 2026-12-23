/* Analyses de match (2026-12-23), ouvertes depuis « Ma saison ». Le robot de la MBL ne touche jamais à ce fichier.
   Clé : date du match à la MBL. Joueurs par numéro seulement, jamais de nom.
   Un point : [seconde, numéro, zone (p près, m mi-distance, 3, l lancers), quart, côté g/c/d ou [x, y] en mètres ou nombre de lancers réussis, course rapide, numéro probable] */
window.ANALYSES = (() => {
  const MATCHS = {
    "2026-12-19": { adv: "Parc Ex", video: "WgQnvLHRcHw", score: "77-84",
      resume: "Parc Ex part très fort, 13 à 0, et mène 25 à 18 après le 1er quart, puis 46 à 35 à la mi-temps. Au 4e quart, l'écart monte à 22 points (82 à 60). Les Monarques marquent alors 15 points de suite et reviennent à 82 à 75, mais il ne reste plus assez de temps. Score final à la MBL : Parc Ex 84, Monarques 77. Meilleurs marqueurs : le no 9 des Monarques (24 points) et le no 4 de Parc Ex (23 points).",
      equipes: {
      adv: { nom: "Parc Ex",
        retenir: ["Au moins 12 de leurs 24 paniers près du cercle viennent d'une course rapide ou d'un ballon volé.",
          "Le no 4 marque 23 points. Ses 4 paniers à 3 points viennent tous de la gauche (en regardant le panier).",
          "Un seul panier à mi-distance dans tout le match."],
        attaque: [["1er quart", 25, "Ils partent 13 à 0. Ils courent, volent des ballons et reprennent leurs tirs ratés. Le no 0 marque 4 paniers près du cercle et le no 4 marque 2 fois à 3 points.", [68, 158, 504, 668]],
          ["2e quart", 21, "Encore des courses rapides. Six joueurs différents marquent.", [1100, 1207, 1225, 1674]],
          ["3e quart", 22, "Ils foncent au panier. Le no 42 marque 7 points et le no 4 en marque 6.", [2225, 2351, 2443, 2902]],
          ["4e quart", 17, "Le no 4 (8 points) et le no 10 (6 points) font presque tout. Dans les 4 dernières minutes, aucun panier : seulement 3 lancers francs.", [3033, 3201, 3394, 3475]]],
        defense: [["1er quart", 18, "Pression sur tout le terrain, puis homme à homme avec un défenseur collé au ballon. Les Monarques ne marquent pas pendant plus de 3 minutes. Peut-être une zone 2-3, vue une seule fois (3:15).", [195, 269, 679]],
          ["2e quart", 17, "Surtout homme à homme. Quand un Monarque fonce, un 2e défenseur vient aider. Ils laissent les Monarques passer de 21 à 30 sans marquer eux-mêmes.", [1344, 1411, 1520]],
          ["3e quart", 21, "Ils se serrent autour du panier. Ils font des fautes : les Monarques vont 3 fois aux lancers francs.", [2203, 2508, 2731]],
          ["4e quart", 21, "Deux ou trois défenseurs entourent celui qui fonce. Encore des fautes : 4 fois aux lancers francs. Les Monarques marquent 15 points de suite, de 60 à 75.", [3552, 3655, 4070]]],
        points: [[68,0,"p",1,"d"],[106,42,"p",1,"d",1],[128,0,"p",1,"g"],[158,0,"p",1,"d",1],[270,4,"p",1,"c",1],[296,4,"l",1,1],[338,42,"p",1,"c"],[451,0,"p",1,"g",1],[504,4,"3",1,[-6.6,3.7]],[563,13,"l",1,2],[638,12,"p",1,"d"],[668,4,"3",1,[-5.55,5.75]],[1077,10,"p",2,"g"],[1100,13,"p",2,"g",1],[1146,42,"p",2,"d",1,1],[1207,14,"3",2,[6.3,4.3]],[1225,13,"p",2,"d",1],[1557,14,"p",2,"g",1],[1674,12,"p",2,"g"],[1707,10,"p",2,"d",0,1],[1845,50,"l",2,2],[1933,12,"l",2,2],[2038,13,"m",3,[4.6,1.9]],[2190,4,"p",3,"g",1],[2225,42,"p",3,"c"],[2302,12,"l",3,2],[2351,42,"p",3,"d"],[2443,42,"3",3,[-4.2,7.2]],[2475,14,"p",3,"g",0,1],[2616,10,"l",3,2],[2839,10,"l",3,1],[2871,4,"p",3,"c",1],[2902,4,"p",3,"c"],[3033,4,"3",4,[-6.15,4.75]],[3141,13,"l",4,2],[3201,4,"p",4,"d",1],[3369,10,"p",4,"g",1],[3394,4,"3",4,[-6.85,2.65],0,1],[3475,10,"p",4,"d"],[4000,12,"l",4,1],[4036,10,"l",4,2]] },
      nous: { nom: "Monarques",
        retenir: ["Ils marquent surtout près du panier : 46 de leurs 77 points.",
          "Le no 9 marque 24 points, dont 11 dans le 4e quart. Le no 1 en marque 18.",
          "Trois paniers à 3 points dans tout le match, contre 6 pour Parc Ex.",
          "Au 4e quart, ils passent de 60 à 82 jusqu'à 75 à 82, avec 15 points de suite."],
        attaque: [["1er quart", 18, "Aucun point pendant plus de 3 minutes. Ensuite, le no 9 (7 points) et le no 4 (7 points) foncent au panier, et 5 points viennent des lancers francs.", [410, 590, 683, 883]],
          ["2e quart", 17, "Ils attaquent en dribble et marquent 9 points de suite, de 21 à 30. Le no 21 réussit un tir à 3 points dans le coin droit.", [1344, 1411, 1520, 1693, 1993]],
          ["3e quart", 21, "Ils foncent au panier : 7 paniers près du cercle. Le no 1 marque 7 points et le no 9 en marque 6.", [2082, 2206, 2237, 2421, 2731]],
          ["4e quart", 21, "Le no 9 marque 11 points. Le no 1 et le no 14 marquent aussi après des rebonds. Ils reviennent à 7 points de Parc Ex.", [3297, 3500, 3552, 3655, 3876]]],
        defense: [["1er quart", 25, "Leur quart le plus difficile. Parc Ex part 13 à 0, avec des courses rapides et des ballons volés.", [68, 158, 270]],
          ["2e quart", 21, "Ils mettent de la pression sur le porteur du ballon, sur tout le terrain. Dans les 8 dernières minutes, Parc Ex marque seulement 10 points.", [1070, 1387]],
          ["3e quart", 22, "Ils essaient de coincer le ballon : à 40:37, trois joueurs entourent le porteur. Juste avant, ils ont l'air en zone (pas certain). Parc Ex marque quand même en fonçant.", [2430, 2437, 2584]],
          ["4e quart", 17, "Leur meilleur quart en défense. Pression, bras levés, et aucun panier de Parc Ex dans les 4 dernières minutes.", [3645, 3745, 3774]]],
        points: [[376,9,"l",1,1],[410,9,"p",1,"d",1],[484,9,"l",1,2],[590,4,"p",1,"c",1],[683,4,"3",1,[-5.8,5.3]],[849,9,"l",1,2],[883,14,"p",1,"d",1],[905,4,"p",1,"c"],[1050,14,"m",1,[-3.3,4.2]],[1111,4,"p",2,"c",0,1],[1183,1,"l",2,1],[1344,1,"p",2,"c"],[1368,14,"m",2,[-4.2,4.6]],[1411,21,"3",2,[6.85,2.2]],[1520,14,"p",2,"d"],[1693,1,"p",2,"c"],[1783,3,"l",2,1],[1993,3,"p",2,"d",1],[2082,9,"p",3,"c",1],[2133,1,"p",3,"g",0,1],[2206,9,"p",3,"d"],[2237,4,"3",3,[-6.85,2.4],0,1],[2421,14,"p",3,"g"],[2531,9,"l",3,2],[2574,1,"p",3,"g"],[2682,21,"p",3,"g"],[2731,1,"p",3,"c"],[2751,1,"l",3,1],[2784,4,"l",3,1],[3297,1,"p",4,"d"],[3440,1,"l",4,2],[3499,9,"p",4,"c",1],[3553,9,"p",4,"g"],[3578,9,"l",4,1],[3655,9,"p",4,"g",1],[3690,14,"p",4,"d"],[3795,9,"l",4,2],[3854,14,"m",4,[3,3.6]],[3876,1,"p",4,"g"],[4070,9,"p",4,"d"]] } },
      prudence: ["Le tableau du gymnase finit à 85 points pour Parc Ex, la MBL en affiche 84. Cette analyse compte les 85.", "Les endroits sont estimés à l'œil, car la caméra est basse.", "Un astérisque (*) veut dire : numéro probable, pas certain.", "Les tirs ratés ne sont pas comptés.", "La défense est décrite à partir d'images prises pendant tout le match, pas de chaque action."] }
  };
  const som = l => l.reduce((s, x) => s + x.pts, 0), h = t => Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
  const NOM = { p: "près du panier", m: "mi-distance", 3: "3 points", l: "lancer franc" }, COUL = { p: "#3fe0d0", m: "#c9a6ff", 3: "#ffab5c" };
  const lire = E => E.points.map(a => ({ t: a[0], n: a[1], z: a[2], q: a[3], pos: a[4], c: a[5], doute: a[6], pts: a[2] === "l" ? a[4] : a[2] === "3" ? 3 : 2 }));
  const lien = (A, t) => `https://www.youtube.com/watch?v=${A.video}&t=${Math.max(0, t - 5)}s`;
  const terrain = (A, E, P, n) => {
    const K = 40, X = x => 320 + x * K, Y = y => 12 + y * K, a = Math.sqrt(6.75 ** 2 - 6.6 ** 2), G = { g: [], c: [], d: [] };
    P.filter(x => x.z === "p").forEach(x => G[x.pos].push(x));
    const place = (L, x0, col) => L.forEach((p, i) => { p.X = x0 + i % col * 26; p.Y = Y(1) + Math.floor(i / col) * 26; });
    place(G.g, X(0) - 87, 3); place(G.c, X(0), 1); place(G.d, X(0) + 35, 3);
    P.filter(x => x.z === "3" || x.z === "m").forEach(p => { p.X = X(p.pos[0]); p.Y = Y(p.pos[1]); });
    return `<svg viewBox="0 0 640 362" role="img" aria-label="Demi-terrain avec les paniers réussis : ${E.nom}"><rect width="640" height="362" rx="12" fill="#07343b"/><g fill="none" stroke="#5f9aa0" stroke-width="2"><path d="M20 ${Y(0)}H620M20 ${Y(0)}V352M620 ${Y(0)}V352"/><rect x="${X(-2.45)}" y="${Y(0)}" width="${4.9 * K}" height="${5.8 * K}"/><circle cx="320" cy="${Y(5.8)}" r="${1.8 * K}"/><path d="M${X(-6.6)} ${Y(0)}V${Y(1.575 + a)}A${6.75 * K} ${6.75 * K} 0 0 0 ${X(6.6)} ${Y(1.575 + a)}V${Y(0)}"/></g><path d="M${X(-.9)} 22H${X(.9)}" stroke="#fff" stroke-width="2"/><circle cx="320" cy="31" r="8" fill="none" stroke="#ff7b3d" stroke-width="3"/><text x="32" y="344" fill="#a6cdc9" font-size="19">Gauche</text><text x="608" y="344" fill="#a6cdc9" font-size="19" text-anchor="end">Droite</text>`
      + P.filter(p => p.X && (n === null || p.n === n)).map(p => `<a href="${lien(A, p.t)}" target="_blank" rel="noopener" aria-label="No ${p.n}, ${NOM[p.z]}, ${h(p.t)}"><circle cx="${p.X}" cy="${p.Y}" r="12.5" fill="${COUL[p.z]}"/><text x="${p.X}" y="${p.Y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#04262b">${p.n}</text></a>`).join("") + "</svg>";
  };
  const style = document.createElement("style");
  style.textContent = `#analyse { box-sizing:border-box; width:min(760px, 100vw); max-width:100vw; height:100dvh; max-height:100dvh; margin:0 auto; padding:0 18px 40px; border:0; background:#04262b; color:#eaf7f5; font:16px/1.5 -apple-system, system-ui, sans-serif; text-align:left; overflow:auto; } #analyse::backdrop { background:#000b; } #analyse * { box-sizing:border-box; }
    #analyse .an-haut { position:sticky; top:0; z-index:2; display:flex; justify-content:space-between; align-items:center; gap:12px; margin:0 -18px; padding:calc(12px + env(safe-area-inset-top)) 18px 12px; background:#04262b; border-bottom:1px solid #2b6a73; } #analyse h2 { margin:0; font-size:21px; line-height:1.2; color:#f2dc8b; } #analyse h3 { margin:26px 0 8px; font-size:18px; color:#f2dc8b; } #analyse p { margin:8px 0; max-width:none; font-size:15px; color:#b3cdce; }
    #analyse button { font:700 15px -apple-system, system-ui, sans-serif; min-height:44px; padding:9px 14px; border-radius:22px; border:1px solid #2b6a73; background:#0f474f; color:#eaf7f5; cursor:pointer; } #analyse button.an-oui { width:100%; margin-top:16px; padding:15px; border-radius:16px; font-size:18px; background:#f2dc8b; color:#05252a; } #analyse button[aria-pressed=true] { background:#f2dc8b; color:#05252a; } #analyse :focus-visible, .saison .s-analyse:focus-visible { outline:3px solid #3fe0d0; outline-offset:2px; }
    #analyse .an-cases { display:grid; grid-template-columns:repeat(2, 1fr); gap:10px; margin-top:16px; } #analyse .an-cases div { padding:12px 8px; border-radius:14px; background:#0b3a42; text-align:center; font-size:14px; } #analyse .an-cases b { display:block; font-size:26px; color:#f2dc8b; } @media (min-width:560px) { #analyse .an-cases { grid-template-columns:repeat(4, 1fr); } }
    #analyse .an-terrain[hidden], #analyse .an-bloc[hidden] { display:none; } #analyse button.an-jeu { margin-top:10px; background:#12616a; color:#f1ebd3; border-color:#f2dc8b; } #analyse button.an-jeu[aria-expanded=true] { background:#0b3a42; } #analyse .an-carte { display:grid; gap:7px; margin-top:10px; padding:14px; border-radius:14px; background:#0b3a42; } #analyse .an-carte > b { font-size:17px; color:#f2dc8b; } #analyse .an-equipes button { flex:1; } #analyse .an-voir { display:flex; flex-wrap:wrap; gap:8px; } #analyse .an-voir a { display:inline-flex; align-items:center; min-height:44px; padding:0 14px; border-radius:22px; border:1px solid #2b6a73; color:#3fe0d0; font-weight:700; text-decoration:none; } #analyse .an-nums { display:flex; flex-wrap:wrap; gap:8px; margin:12px 0; } #analyse svg { display:block; width:100%; height:auto; } #analyse .an-leg { display:flex; flex-wrap:wrap; gap:6px 14px; margin-top:10px; font-size:14px; } #analyse .an-leg i { display:inline-block; width:13px; height:13px; margin-right:6px; border-radius:50%; vertical-align:-1px; }
    #analyse ul, #analyse ol { margin:0; padding-left:22px; } #analyse li { margin:7px 0; font-size:16px; } #analyse table { width:100%; border-collapse:collapse; font-variant-numeric:tabular-nums; } #analyse th, #analyse td { padding:8px 4px; text-align:right; border-top:1px solid #1d555d; font-size:15px; } #analyse th { border:0; font-size:13px; color:#a6cdc9; } #analyse th:first-child, #analyse td:first-child { text-align:left; font-weight:700; }
    #analyse details { margin-top:18px; padding:4px 14px; border:1px solid #2b6a73; border-radius:14px; } #analyse summary { padding:11px 0; font-weight:700; cursor:pointer; } #analyse .an-l { display:flex; gap:10px; padding:11px 0; border-top:1px solid #1d555d; color:inherit; text-decoration:none; font-size:15px; } #analyse .an-l b { min-width:50px; color:#3fe0d0; }`;
  document.head.appendChild(style);
  function ouvrir(cle, qui) {
    const A = MATCHS[cle]; if (!A) return;
    const E = A.equipes[qui] || A.equipes.adv, autre = E === A.equipes.adv ? "nous" : "adv";
    const P = lire(E), z = k => P.filter(x => x.z === k), N = [...new Set(P.map(x => x.n))].sort((a, b) => som(P.filter(x => x.n === b)) - som(P.filter(x => x.n === a)));
    const rangee = (t, L) => { const c = k => L.filter(x => x.z === k).length; return `<tr><td>${t}</td><td>${som(L)}</td><td>${c("p")}</td><td>${c("m")}</td><td>${c("3")}</td><td>${som(L.filter(x => x.z === "l"))}</td></tr>`; };
    const tete = t => `<tr><th>${t}</th><th>Points</th><th>Près</th><th>Mi-dist.</th><th>3 pts</th><th>Lancers</th></tr>`, puces = l => l.map(x => `<li>${x}</li>`).join("");
    const vieux = document.getElementById("analyse"); if (vieux) vieux.remove();
    const d = document.createElement("dialog"); d.id = "analyse"; d.setAttribute("data-sans-genre", ""); d.setAttribute("aria-labelledby", "an-titre");
    d.innerHTML = `<div class="an-haut"><h2 id="an-titre">Analyse : ${E.nom}</h2><button type="button" class="an-fermer">✕ Fermer</button></div>
      <div class="an-nums an-equipes">${["adv", "nous"].map(k => `<button type="button" data-equipe="${k}" aria-pressed="${k !== autre}">${A.equipes[k].nom}</button>`).join("")}</div>
      <div class="an-carte"><b>Le match en bref</b><span>${A.resume}</span></div>
      <p>Score à la MBL : Monarques ${A.score} ${A.adv}. Les chiffres ci-dessous sont ceux de cette équipe : ${E.nom}.</p>
      <div class="an-cases">${[["p", "près du panier"], ["3", "à 3 points"], ["l", "aux lancers francs"], ["m", "à mi-distance"]].map(([k, t]) => `<div><b>${som(z(k))}</b>points ${t}</div>`).join("")}</div>
      <button type="button" class="an-oui" aria-expanded="false">📍 Voir où ils marquent leurs points</button>
      <div class="an-terrain" hidden><div class="an-nums"></div><div class="an-svg"></div><div class="an-leg">${[["p", "Près du panier"], ["m", "Mi-distance"], ["3", "3 points"]].map(([k, t]) => `<span><i style="background:${COUL[k]}"></i>${t}</span>`).join("")}</div><p>Gauche et droite : en regardant le panier. Le chiffre est le numéro du joueur. Près du cercle, les points sont placés côte à côte pour qu'on les voie tous. Touche un point pour voir la vidéo.</p></div>
      ${[["attaque", "🏀 Ce qu'ils font en attaque"], ["defense", "🛡️ Ce qu'ils font en défense"]].map(([k, n]) => `<button type="button" class="an-oui an-jeu" aria-expanded="false" data-k="${k}">${n}</button><div class="an-bloc" data-k="${k}" hidden>${E[k].map(([quart, n, quoi, m]) => `<div class="an-carte"><b>${quart} : ${n} points ${k === "attaque" ? "marqués" : "accordés"}</b><span>${quoi}</span><span class="an-voir">${m.map(s => `<a href="${lien(A, s)}" target="_blank" rel="noopener">▶ ${h(s)}</a>`).join("")}</span></div>`).join("")}</div>`).join("")}
      <h3>🔑 À retenir</h3><ol>${puces(E.retenir)}</ol>
      <h3>Par joueur</h3><table>${tete("No")}${N.map(n => rangee(n, P.filter(x => x.n === n))).join("")}</table>
      <h3>Par quart</h3><table>${tete("Quart")}${[1, 2, 3, 4].map(q => rangee(q === 1 ? "1er" : q + "e", P.filter(x => x.q === q))).join("")}</table>
      <details><summary>Tous leurs points, avec la vidéo</summary>${P.map(p => `<a class="an-l" href="${lien(A, p.t)}" target="_blank" rel="noopener"><b>${h(p.t)}</b><span>No ${p.n}${p.doute ? "*" : ""}, ${p.z === "l" ? p.pts + (p.pts > 1 ? " lancers réussis" : " lancer réussi") : NOM[p.z] + (Array.isArray(p.pos) ? p.pos[0] < 0 ? " à gauche" : " à droite" : "")}${p.c ? " (course ou vol)" : ""}</span></a>`).join("")}</details>
      <details><summary>À prendre avec prudence</summary><ul>${puces(A.prudence)}</ul></details>`;
    const $ = s => d.querySelector(s), dessiner = n => {
      $(".an-svg").innerHTML = terrain(A, E, P, n);
      $(".an-terrain .an-nums").replaceChildren(...[null, ...N.filter(k => P.some(x => x.n === k && x.z !== "l"))].map(k => { const b = document.createElement("button"); b.type = "button"; b.textContent = k === null ? "Tous" : "No " + k; b.setAttribute("aria-pressed", k === n); b.onclick = () => dessiner(k); return b; }));
    };
    dessiner(null);
    d.querySelectorAll(".an-jeu").forEach(b => b.onclick = () => { const s = $(`.an-bloc[data-k=${b.dataset.k}]`); s.hidden = !s.hidden; b.setAttribute("aria-expanded", !s.hidden); });
    $(".an-oui:not(.an-jeu)").onclick = e => { const s = $(".an-terrain"); s.hidden = !s.hidden; e.target.setAttribute("aria-expanded", !s.hidden); e.target.textContent = s.hidden ? "📍 Voir où ils marquent leurs points" : "Cacher le terrain"; };
    d.querySelectorAll("[data-equipe]").forEach(b => b.onclick = () => { if (b.dataset.equipe === autre) ouvrir(cle, autre); });
    $(".an-fermer").onclick = () => d.close(); d.onclose = () => d.remove();
    document.body.appendChild(d); d.showModal(); d.scrollTop = 0;
  }
  return { a: (date, adv) => !!MATCHS[date] && MATCHS[date].adv === adv, ouvrir };
})();
