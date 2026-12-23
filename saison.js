/* « Ma saison » (2026-12-23) : résultats publics de la MBL, sur l'accueil du membre dont c'est l'équipe seulement.
   Données : saison-data.js, refaites par maj_saison.py. Aucun nom de joueur. */
(() => {
  if (typeof SAISON !== "object") return;
  const sien = m => !!m && /monarque/i.test(m.titre || "") && m.categorie === "Juvénile";
  const panneau = typeof cartesAccueil !== "function";   // panneau « Mes membres » du Mac
  if (!panneau && !(typeof MEMBRES === "object" && sien(MEMBRES.lire()))) return;
  const S = SAISON, J = S.matchs.filter(x => "nous" in x), n = J.length;
  const MOIS = ["janv.", "févr.", "mars", "avril", "mai", "juin", "juill.", "août", "sept.", "oct.", "nov.", "déc."];
  const quand = d => { const [, a, b] = d.split("-").map(Number); return (b === 1 ? "1er" : b) + " " + MOIS[a - 1]; };
  const heure = h => { const [a, b] = h.split(":"); return Number(a) + " h" + (b === "00" ? "" : " " + b); };
  const v1 = (x, k) => (x / k).toFixed(1).replace(".", ","), rang = r => r === 1 ? "1re" : r + "e";
  const bilan = l => l.filter(x => x.nous > x.eux).length + " V, " + l.filter(x => x.nous < x.eux).length + " D";
  const moy = (l, k) => l.length ? Math.round(l.reduce((s, x) => s + x[k], 0) / l.length) : 0;
  const dom = J.filter(x => x.dom), ext = J.filter(x => !x.dom), def = J.filter(x => x.nous < x.eux);
  const analyse = x => !!window.ANALYSES && ANALYSES.a(x.date, x.adv);
  const bloc = () => {
    const a = new Date(), auj = a.getFullYear() + "-" + String(a.getMonth() + 1).padStart(2, "0") + "-" + String(a.getDate()).padStart(2, "0");
    const suite = S.matchs.filter(x => !("nous" in x) && x.date >= auj), p = suite[0];
    const avant = x => J.filter(y => y.adv === x.adv).pop();
    const ligne = x => { const y = avant(x); return `<li><span>${quand(x.date)}, ${heure(x.heure)}</span><b>${x.adv}</b><em>${x.dom ? "à la maison" : "à l'extérieur"}${y ? (y.nous < y.eux ? " · 🔥 revanche" : ` · gagné ${y.nous}-${y.eux}`) : ""}</em></li>`; };
    return `<section class="saison" data-sans-genre><b class="s-titre">📊 Ma saison : ${S.equipe}</b><p class="s-sous">MBL · ${S.division}</p>
      <div class="s-cases"><div><b>${S.v} - ${S.d}</b><small>victoires - défaites</small></div><div><b>${S.rang === 1 ? "1er" : S.rang + "e"}</b><small>sur ${S.equipes} au classement</small></div><div><b>${v1(S.pour, n)}</b><small>points marqués par match<br>${rang(S.rangAttaque)} attaque</small></div><div><b>${v1(S.contre, n)}</b><small>points accordés par match<br>${rang(S.rangDefense)} défense</small></div></div>
      ${p ? `<p class="s-prochain">🏀 Prochain match : <b>${quand(p.date)}, ${heure(p.heure)}, contre ${p.adv}</b> (${p.dom ? "à la maison" : "à l'extérieur"})</p>` : ""}
      <details><summary>Ce que les chiffres montrent</summary><ul class="s-points"><li>À la maison : ${bilan(dom)}, ${moy(dom, "nous")} points marqués par match.</li><li>À l'extérieur : ${bilan(ext)}, ${moy(ext, "nous")} points marqués par match.</li>${def.length ? `<li>Dans les défaites : ${moy(def, "eux")} points accordés en moyenne.</li>` : ""}</ul></details>
      ${suite.length ? `<details><summary>Matchs à venir (${suite.length})</summary><ul class="s-liste">${suite.map(ligne).join("")}</ul></details>` : ""}
      <details><summary>Tous les résultats (${n})${J.some(analyse) ? " · 📋 analyse" : ""}</summary><ul class="s-liste">${J.slice().reverse().map(x => `<li><span>${quand(x.date)}</span>${analyse(x) ? `<div class="s-deux"><button type="button" class="s-analyse" onclick="ANALYSES.ouvrir('${x.date}','adv')">${x.adv} <small>📋 Voir l'analyse</small></button><button type="button" class="s-analyse" onclick="ANALYSES.ouvrir('${x.date}','nous')">Monarques <small>📋 Voir l'analyse</small></button></div>` : `<b>${x.adv}</b>`}<em>${x.nous > x.eux ? "✅" : "❌"} ${x.nous}-${x.eux}</em></li>`).join("")}</ul></details>
      <p class="s-source">Source : <a href="${S.source}" target="_blank" rel="noopener">site de la MBL</a>, lu le ${quand(S.lu)} ${S.lu.slice(0, 4)}. En cas d'égalité ou de matchs en retard, le rang peut changer.</p></section>`;
  };
  const st = document.createElement("style");
  st.textContent = `.saison { max-width:720px; margin:0 auto 24px; padding:20px; border-radius:18px; background:var(--carte, #0f474f); border:1px solid var(--bord, #2b6a73); text-align:left; } .saison .s-titre { font-size:19px; color:#f2dc8b; } .accueil .saison p { margin:4px 0 0; max-width:none; font-size:16px; line-height:1.45; color:#f1ebd3; } .accueil .saison .s-sous, .accueil .saison .s-source { font-size:14px; color:#b3cdce; }
    .s-cases { display:grid; grid-template-columns:repeat(auto-fit, minmax(130px, 1fr)); gap:10px; margin:14px 0; } .s-cases div { padding:12px; border-radius:14px; background:rgba(0,0,0,.22); text-align:center; } .s-cases b { display:block; font-size:26px; color:#f2dc8b; } .s-cases small { font-size:13px; line-height:1.35; color:#d8ece9; }
    .saison details { border-top:1px solid var(--bord, #2b6a73); margin-top:10px; padding:4px 12px 0; border-radius:12px; } .saison summary { cursor:pointer; padding:10px 0; font-size:16px; font-weight:700; color:#f1ebd3; } .saison ul { margin:0; padding:0 0 6px; } .saison .s-points { padding-left:20px; } .saison li { font-size:15px; line-height:1.45; color:#f1ebd3; } .s-points li { margin:4px 0; }
    .s-liste { list-style:none; } .s-liste li { display:grid; grid-template-columns:120px 1fr auto; gap:8px; padding:8px 0; border-top:1px solid rgba(63,224,208,.14); align-items:baseline; } .s-liste span { color:#b3cdce; font-size:14px; } .s-liste em { font-style:normal; font-size:14px; text-align:right; } .saison a { color:#3fe0d0; } .saison .s-deux { grid-column:1 / -1; display:grid; grid-template-columns:1fr 1fr; gap:8px; } .saison .s-deux .s-analyse { width:100%; justify-self:stretch; } .saison .s-deux + em { grid-column:1 / -1; } .saison .s-analyse { justify-self:start; min-height:44px; padding:8px 14px; border-radius:14px; border:1px solid #f2dc8b; background:#12616a; color:#f1ebd3; font:700 15px -apple-system, system-ui, sans-serif; text-align:left; cursor:pointer; } .saison .s-analyse small { display:block; font-size:13px; font-weight:600; color:#f2dc8b; }
    @media (max-width:480px) { .s-cases { grid-template-columns:1fr 1fr; } .s-liste li { grid-template-columns:104px 1fr; } .s-liste em { grid-column:2; text-align:left; } }`;
  document.head.appendChild(st);
  if (panneau) { window.MA_SAISON = { sien, bloc }; return; }
  const base = cartesAccueil;
  window.cartesAccueil = () => { const h = base(), i = h.indexOf('<div class="categorie">'); return i < 0 ? h + bloc() : h.slice(0, i) + bloc() + h.slice(i); };
})();
