"use strict";
/* Mode écran large (2026-12-17) : grand écran couché, en plein écran (ex. tableau tactile 18,5 po, 1920 × 1080).
   Aussi forcé par ?large dans l'adresse. Le téléphone et le Mac en fenêtre normale ne changent pas. */
function ecranLarge() {
  let w = window; try { if (window.top.innerWidth) w = window.top; } catch (e) {}
  return /[?&]large\b/.test(w.location.search) || /[?&]large\b/.test(location.search) || (w.innerWidth >= 1800 && w.innerHeight >= 1000 && w.innerWidth > w.innerHeight);
}
/* Prénoms des athlètes dans les dessins. Tout reste sur cet appareil (localStorage), rien n'est envoyé.
   { joueurs:[{id, nom, postes:[1..5]}], cinq:{1:id,…,5:id}, afficher:true } */
const NOMS = (() => {
  const CLE = "tiny-equipe", EX = "tiny-equipe-exemple";
  const EXEMPLE = { afficher: true, cinq: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }, joueurs: [["Maya", [1]], ["Inès", [2]], ["Zoé", [3]], ["Léa", [4]], ["Aya", [5]], ["Noa", [1, 2]], ["Emma", [3, 4]], ["Sara", [4, 5]]].map(([nom, postes], i) => ({ id: i + 1, nom, postes })) };
  const lire = (s, c) => { try { return JSON.parse(s().getItem(c)); } catch (e) { return null; } };
  const L = () => localStorage, S = () => sessionStorage;
  const vide = () => ({ joueurs: [], cinq: {}, afficher: true });
  const enExemple = () => !!lire(S, EX);
  function equipe() {
    const d = lire(S, EX) || lire(L, CLE); if (!d || !Array.isArray(d.joueurs)) return vide();
    d.cinq = d.cinq || {}; for (const p in d.cinq) if (!d.joueurs.some(j => j.id === d.cinq[p])) delete d.cinq[p];
    return d;
  }
  function garder(d) { try { if (enExemple()) sessionStorage.setItem(EX, JSON.stringify(d)); else localStorage.setItem(CLE, JSON.stringify(d)); return true; } catch (e) { return false; } }
  const exemple = oui => { try { if (oui) sessionStorage.setItem(EX, JSON.stringify(EXEMPLE)); else sessionStorage.removeItem(EX); } catch (e) {} };
  /* Prénom seulement (athlètes mineurs) : « Maya Tremblay » devient « Maya T. » */
  function propre(s) {
    const m = s.replace(/[<>&"]/g, "").trim().split(/\s+/).filter(Boolean); if (!m.length) return "";
    const n = m[0][0].toUpperCase() + m[0].slice(1, 14); return m.length > 1 ? n + " " + m[1][0].toUpperCase() + "." : n;
  }
  /* Place un athlète à une position. S'il jouait déjà ailleurs dans le cinq, les deux échangent. */
  function placer(d, poste, id) {
    const avant = d.cinq[poste], autre = Object.keys(d.cinq).find(p => d.cinq[p] === id);
    if (autre && autre !== String(poste)) { if (avant) d.cinq[autre] = avant; else delete d.cinq[autre]; }
    if (id) d.cinq[poste] = id; else delete d.cinq[poste];
  }
  /* Nom du pion k (« 1 » ou « X1 »), ou "" s'il faut laisser le numéro */
  let cache = false;   // vidéo « avec les numéros » : on cache les prénoms le temps de la faire
  const masquer = oui => { cache = !!oui; };
  function nom(k, jeu) {
    const d = equipe(); if (!d.afficher || cache) return "";
    const def = jeu && jeu.nous === "def", m = String(k).match(def ? /^X([1-5])$/ : /^([1-5])$/);
    const j = m && d.joueurs.find(x => x.id === d.cinq[m[1]]); return j ? j.nom : "";
  }
  const APRES = /^(?:,\d|%|(?:es|e|x)\b| (?:points?|contre|secondes?|mètres?|dribbles?|passes|lancers?|min|minutes?|tirs?|paniers?|essais?|places?|autres|joueu\w*|coins|dehors|équipes?|fois|étapes?|défenseu\w*|attaquant\w*|couloirs|gagne|pas|sur \d|à \d|ou \d|[2-9]?e)(?![\wéè]))/i;
  const AVANT = /(?:(?:^|[^\wéèà])(?:les|la|le|un|en|des|aux|tous|contre|zone|presse|passes?|premier à|tir à|repart de|mène de|mener de|perd de|menés? de|écart de|passes \d et|« \d et|\d sur) |n° ?|« |[=+] ?|[-,\d])$/i;
  /* Remplace les numéros de joueurs par les prénoms, mais pas les nombres (« 3 contre 2 », « à 3 points ») */
  function texte(t, jeu) {
    if (!t || !equipe().afficher || cache) return t;
    const def = jeu && jeu.nous === "def", plat = s => s.replace(/<[^>]*>/g, "");
    return t.replace(def ? /X([1-5])(?!\d)/g : /(?<![\dX])([1-5])(?!\d|\w)/g, (tout, n, pos) => {
      const av = plat(t.slice(0, pos)), ap = plat(t.slice(pos + tout.length));
      const seul = /<b>$/.test(t.slice(0, pos)) && t.slice(pos + tout.length).startsWith("</b>");
      if (!def && !seul && (APRES.test(ap) || AVANT.test(av) || /^-\d/.test(ap) || /^ (?:près|en bas)/.test(ap) && /\), $/.test(av))) return tout;
      const x = nom(def ? "X" + n : n, jeu); return x ? "\u0001" + x + "\u0002" : tout;
    }).replace(/\b([dD]|[qQ]u)e ((?:<b>)?\u0001[AEIOUÉÈÊËÀÂÎÏÔÖÛÜaeiouéèêëàâîïôöûü])/g, "$1'$2").replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>");
  }
  const court = s => s.length > 10 ? s.slice(0, 9) + "…" : s;
  return { masquer, equipe, garder, exemple, enExemple, propre, placer, nom, texte, court, POSTES: ["", "Meneuse", "Arrière", "Ailière", "Ailière forte", "Pivot"] };
})();
