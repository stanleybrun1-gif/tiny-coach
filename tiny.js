"use strict";
/* Le cerveau de Brown de poche : la même recherche que sur le Mac (cahier.py + serveur.py),
   mais seulement dans les leçons de basket. Rien n'est inventé. */
const VIDES_TXT = `le la les un une des du de d l au aux et ou a à en dans sur sous pour par avec sans
ce cet cette ces se sa son ses mon ma mes ton ta tes notre nos votre vos leur leurs je tu il elle on
nous vous ils elles me te moi toi lui y est sont être fait faire quoi que quel quelle quels quelles
comment c ça cela ne pas plus moins très bien tout tous toute toutes si
mais donc car j m n s t qu etre avoir parle dis moi peux peut veux dois faut`;
const sansAccent = t => t.toLowerCase().normalize("NFD").replace(/\p{Mn}/gu, "");
const VIDES = new Set(VIDES_TXT.split(/\s+/).filter(Boolean).map(sansAccent));
const SYNONYMES = { "balle": "ballon", "shoote": "tire", "shootent": "tirent", "shooteur": "tireuse", "geant": "grande", "disputent": "chicanent", "engueulent": "chicanent", "demarre": "parti", "affichage": "tableau", 
  // table de marque
  chronometre: "chrono", chronometreuse: "chronometreur", marqueuse: "marqueur", pointage: "score", operatrice: "operateur", siren: "sirene", sonnerie: "sirene",
  gar: "joueuse", gars: "joueuse", scorer: "marquer", scorent: "marquer", brule: "fatigue", brulee: "fatigue", creve: "fatigue", fatigant: "fatigue", guard: "meneuse", piegent: "piege", run: "serie", pressent: "presse", press: "presse", individuel: "perso", egoiste: "perso",
  // masculin et féminin : même leçon (copie de cahier.py)
  joueur: "joueuse", meneur: "meneuse", defenseur: "defenseuse", tireur: "tireuse", passeur: "passeuse", attaquant: "attaquante", dribbleur: "dribbleuse", coequipier: "coequipiere", ailier: "ailiere", remplacant: "remplacante", meilleur: "meilleure", fatiguee: "fatigue", blessee: "blesse", decouragee: "decourage", grand: "grande", piegee: "piege",
  exclu: "sortir", exclue: "sortir", expulse: "sortir", expulsee: "sortir",
  warping: "gauchissement", souleve: "releve", soulevent: "relevent", bonu: "bonus", zonne: "zone",
  petite: "jeune", adverse: "adversaire", shoot: "tir", shooteuse: "tireuse", shooter: "tir", clock: "chrono",
  texter: "message", texto: "message", enfant: "jeune", basketball: "basket", "basket-ball": "basket",
  // mots québécois et anglais du gymnase
  pratique: "entrainement", practice: "entrainement", training: "entrainement",
  game: "match", tryout: "selection", bench: "banc", rebound: "rebond", foul: "faute",
  ref: "arbitre", referee: "arbitre", steal: "interception", turnover: "perte",
  dunk: "smash", shot: "tir", entraineur: "coach", entraineuse: "coach",
  // fautes de frappe courantes
  "exo": "exercice", excersise: "exercice", excercise: "exercice", exercise: "exercice", excercice: "exercice",
  exercie: "exercice", exersice: "exercice", debutan: "debutant", debutante: "debutant",
  apprentisage: "apprentissage", aprentissage: "apprentissage", competision: "competition",
  competiton: "competition", defence: "defense", drible: "dribble", dribler: "dribbler",
  arbite: "arbitre", panie: "panier", rebon: "rebond", entrainemen: "entrainement" };
// Expressions de plusieurs mots, remplacées avant de couper en mots
const EXPRESSIONS = [[/\btime ?out/g, "temps mort"], [/\blay ?up/g, "lay up"], [/\bfree ?throw/g, "lancer franc"],
  [/\bfull ?court/g, "tout terrain"], [/\b3 ?pts?\b/g, "3 points"],
  [/\bcest\b/g, "c est"], [/\bdune\b/g, "d une"], [/\bdun\b/g, "d un"], [/\bjai\b/g, "j ai"],
  [/\bquil(s?)\b/g, "qu il$1"], [/\bquelle est\b/g, "qu elle est"], [/\bquon\b/g, "qu on"], [/\blautre\b/g, "l autre"],
  // langage du gymnase (copie de cahier.py)
  [/\b(on|ils|elles|je|personne) (?:ne )?score\b/g, "$1 marque"],
  [/\b(leurs?|mon|notre|nos|un|le|les) gros(?: joueurs?)?\b(?! (?:match|ecart|probleme|score|joueu))/g, "$1 grande"],
  [/\bpoint guards?\b/g, "meneuse"],
  [/\bswitch\w*/g, "changent ecran"],
  [/\btrapp(?:ent|e|es|er)\b/g, "piegent"],
  [/\b(?:a terre moralement|moral a terre|la tete basse)\b/g, "decourage"],
  [/\b\d{1,2} ?(?:a|-) ?0\b/g, "serie"],
  [/\b(?:leur|le) (?:numero )?\d{1,2} (?=nous tue|est en feu|marque|score|rentre|domine)/g, "leur numero 10 "],
  [/\bnous tue\w*|\best en feu\b(?= *$)/g, "marque tout"], [/\b(?:deux|2) pour (?:un|1)\b/g, "deuxpourun"],
  // zones et presses dites à la voix : « deux trois » devient 2-3 (copie de cahier.py)
  [/\b(?:une?|1)[ -]+(?:trois|3)[ -]+(?:une?|1)\b/g, "1-3-1"],
  [/\b(?:une?|1)[ -]+(?:deux|2)[ -]+(?:une?|1)[ -]+(?:une?|1)\b/g, "1-2-1-1"],
  [/\b(?:deux|2)[ -]+(?:deux|2)[ -]+(?:une?|1)\b/g, "2-2-1"],
  [/\b(?:une?|1)[ -]+(?:deux|2)[ -]+(?:deux|2)\b/g, "1-2-2"],
  [/\b(?:deux|2)[ -]+(?:une?|1)[ -]+(?:deux|2)\b/g, "2-1-2"],
  [/\b(zone(?: en)?|(?:font|fait|jou\w*|defend\w*|sont|ont) (?:en|une|la)|leur|la)[ -]+(?:deux|de|2)[ \/-]+(?:trois|3)\b(?![ ]*(?:sec|s\b|point|pt|metre|joueu|passe))/g, "$1 2-3"],
  [/\b(zone(?: en)?|(?:font|fait|jou\w*|defend\w*|sont|ont) (?:en|une|la)|leur|la)[ -]+(?:trois|3)[ \/-]+(?:deux|2)\b(?![ ]*(?:sec|s\b|point|pt|metre|joueu|passe))/g, "$1 3-2"],
  [/\bzone (?:en )?(2)(3)\b/g, "zone $1-$2"],
  [/\bzone (?:en )?(3)(2)\b/g, "zone $1-$2"],
  [/\bzone (?:en )?(1)(3)(1)\b/g, "zone $1-$2-$3"],
  [/\bzone (?:en )?(2)(1)(2)\b/g, "zone $1-$2-$3"],
  [/\bpresse (?:en )?(2)(2)(1)\b/g, "presse $1-$2-$3"],
  [/\bpresse (?:en )?(1)(2)(1)(1)\b/g, "presse $1-$2-$3-$4"]];

// « Dis Brown, … » : on enlève l'appel par son nom (copie de cahier.py)
const APPEL = /^[^a-z0-9à-ÿ]*(?:(?:(?:dis|dit|h[eé]|hey|eh|ok|allo|allô)[\s,]+)?(?:brown|braune|braoun|tiny|tini|tinny|taini|tayni)|(?:dis|dit|h[eé]|hey|ok|allo|allô)[\s,]+b|b(?=\s*,))(?![a-z0-9_à-ÿ])[\s,.:;!?]*/i;
const sansAppel = t => t.replace(APPEL, "");

// Score, temps et fautes dits au banc : ramenés à une leçon connue (copie de cahier.py)
const CHIFFRES = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10 };
// Blessures : droit à la bonne consigne (copie de cahier.py)
const SANTE_SAUF = new RegExp("c.?est quoi|exercice|prevenir|eviter|programme|proteg|signes?\\b|symptome|retour|revenir|rejouer|combien|ecole|papier|medecin|protocole|parents|regle|grandiss|arbitre|quand appeler|pliomet|apres une commotion|baiss");
const SANTE = [["inconscient|sans connaissance|perdu connaissance|perd connaissance|evanoui|tombe dans les pommes|convulsion|respire (?:plus|pas)\\b|(?:tombe|par terre|au sol|couche|etendu).*(?:bouge|reagit|reveille|repond)\\w* (?:plus|pas)|arret cardiaque|tremble\\w*.*(?:par terre|au sol)", "Un joueur est inconscient, je fais quoi ?"], ["(?:mal|douleur|raide).{0,12}\\b(?:cou|nuque|dos)\\b", "Un joueur a mal au cou ou au dos après une chute, je fais quoi ?"], ["(?:cogn|coup|coude|choc|frapp|tape|tomb|heurt|recu|bless|mal a la|mal de).*\\b(?:tete(?! de)|crane|front|tempe)\\b|\\btete\\b.*(?:cogn|choc|heurt)|etourdi|voit (?:flou|double|embrouille)|\\bvomi", "Coup à la tête pendant le match, je fais quoi ?"], ["(?:mal|difficulte|peine|arrive (?:plus|pas)|capable|misere) (?:a |de )?(?:bien )?respirer|etouffe|manque d.air|(?:mal|douleur|serre).{0,12}poitrine|crise d.asthme", "Un joueur a du mal à respirer, je fais quoi ?"], ["(?:cass(?!er|ent)|fractur|deboit|disloqu|lux).*\\b(?:bras|jambe|poignet|epaule|coude|main|pied|cheville|os|clavicule|nez)\\b|\\b(?:bras|jambe|poignet|epaule|coude|clavicule)\\b.*(?:cass(?!er|ent)|fractur|deboit|disloqu|lux|croche|deform)", "Un joueur a peut-être un os cassé ou déboîté, je fais quoi ?"], ["\\b(?:doigts?|pouce)\\b.*(?:coinc|foul|cass(?!er|ent)|tord|mal|lux|deboit|enfl|croche|pli|gonfl)|(?:coinc|foul|cass(?!er|ent)|tord|mal|lux|deboit|enfl|gonfl).*\\b(?:doigts?|pouce)\\b", "Un joueur s'est fait mal au doigt, je fais quoi ?"], ["\\bgenoux?\\b.*(?:tord|mal|enfl|gonfl|crac|tourn|bloqu|bless|lach)|(?:tord|\\bmal\\b|enfl|gonfl|crac|tourn|bless).*\\bgenoux?\\b", "Un joueur s'est fait mal au genou, je fais quoi ?"], ["\\bcheville\\b.*(?:tord|mal|enfl|gonfl|crac|tourn|bless|foul|vir)|(?:tord|\\bmal\\b|enfl|gonfl|crac|tourn|bless|foul|vir).*\\bcheville\\b", "Que faire si une joueuse se tord la cheville ?"],
 ["\\bcrampes?\\b", "Un joueur a une crampe, je fais quoi ?"],
 ["\\b(?:bras|jambe|poignet|epaule|coude|clavicule|hanche)\\b.*(?:sorti|enfl|gonfl|crac)|(?:enfl|gonfl|crac).*\\b(?:bras|jambe|poignet|epaule|coude|clavicule|hanche)\\b", "Un joueur a peut-être un os cassé ou déboîté, je fais quoi ?"],
 ["(?:reprendre|retrouver?|cherche|perdu|manque) (?:de |son |le )?souffle|souffle (?:coupe|court)", "Un joueur a du mal à respirer, je fais quoi ?"],
 ["\\bsaigne\\w*\\b(?!.*\\bnez\\b)|\\bcoupure|\\bplaie|s.est (?:coupe|ouvert)\\b", "Que faire si une joueuse saigne ?"],
 ["\\bmal (?:au|aux|a la|a l.|a son|a sa|a ses) ?(?:ventre|coeur|cuisse|mollet|hanche|pieds?|talon|main|poignet|coude|epaule|bras|jambes?|dents?|oeil|yeux|aine|cotes?|oreille|machoire|tibia|tendon|muscle)|\\b(?:malaise|fievre|reaction allergique|allergie|enfle\\w*|malade|tremble\\w*|brulure|boite)\\b|(?:perdu|casse\\w*) (?:une |sa |deux )?dents?\\b|(?:doigt|coup|ballon|pris).*\\boeil\\b|(?:poignet|epaule|coude|pied|cuisse|main).*foul|foul.*(?:poignet|epaule|coude|pied)|sent pas bien", "Un joueur est blessé ou malade, je fais quoi ?"]].map(([m, q]) => [new RegExp(m), q]);
function sante(q) {
  const t = sansAccent(q);
  if (SANTE_SAUF.test(t) || leconIdentique(q)) return null;
  const r = SANTE.find(([m]) => m.test(t));
  return r ? r[1] : null;
}
function situation(q) {
  const urgence = sante(q);
  if (urgence) return urgence;
  let t = sansAccent(q);
  if (/\btable\b|marqueu|feuille|chronometr|j.ecris|je note|je barre|au coach|arbitre|entraineu/.test(t)) return q;   // question de la table de marque
  t = t.replace(new RegExp("\\b(" + Object.keys(CHIFFRES).join("|") + ")\\b(?= ?(?:points?|pts?|fautes?|secondes?|sec|minutes?|min|il|et|avec|$))", "g"), (_, m) => CHIFFRES[m]);
  const reste = t.match(/\b(?:reste\w*|avec) (\d+|une?) ?(secondes?|sec|s|minutes?|min)\b/);
  if (reste) {
    let n = /^\d+$/.test(reste[1]) ? +reste[1] : 1;
    if (reste[2].startsWith("m")) n *= 60;
    const ecart = t.match(/\b(mene|gagne|perd|tire de l.arriere)\w* (?:de |par )?(\d+)/);
    if (n <= 120 && /\begalite\b|\begaux\b|\best egal\b|\bnulle?\b/.test(t)) return "On est à égalité à la fin du match, on fait quoi ?";
    if (n <= 120 && ecart) {
      const e = +ecart[2];
      if (/mene|gagne/.test(ecart[1]) && e <= 2 && /\b(?:ils|elles) ont (?:le ballon|la balle)|(?:ballon|balle) a eux|leur (?:ballon|balle)/.test(t)) return "On mène de 1 ou 2 points à la fin et ils ont le ballon";
      if (ecart[1] === "mene" || ecart[1] === "gagne")
        return e <= 2 ? "Que faire quand on mène de 1 ou 2 points avec 30 secondes ?" : e === 3 ? "Comment défendre quand on mène de 3 points à la fin ?" : "On mène de plusieurs points à la fin, on fait quoi ?";
      if (e <= 3 && /\b(?:ils|elles) ont (?:le ballon|la balle)|(?:ballon|balle) a eux|leur (?:ballon|balle)/.test(t)) return "On perd à la fin et ils ont le ballon";
      if (e <= 2 && n <= 15) return "On perd de 1 ou 2 points, il reste moins de 15 secondes, on a le ballon";
      return e <= 2 ? "Que faire quand on perd de 1 ou 2 points avec 30 secondes ?" : e === 3 ? "Que faire quand on perd de 3 points à la fin ?" : "Que faire quand on perd de peu en fin de match ?";
    }
  }
  const f = t.match(/^(?:le|la|l.|mon|ma|notre|leur|un|une|numero)\b.{0,40}\b(?:a|as) (?:deja )?([234]) fautes?\b(?! (?:d.equipe|techni|antisp|disqual|offens))/);
  if (f && !/equipe|quart|mi-temps|demie/.test(t)) {
    if (/\bleur|adversaire|adverse/.test(t)) return "Leur joueuse a 4 fautes, on fait quoi ?";
    return { 2: "Une joueuse a 2 fautes, que faire ?", 3: "Une joueuse a 3 fautes, que faire ?", 4: "Une joueuse a 4 fautes, que faire ?" }[f[1]];
  }
  return q;
}

// Qui défend ? eux ou nous (copie de cahier.py)
function camp(t) {
  t = sansAccent(t);
  if (/\bc ?'?’?est quoi\b|\bc quoi\b/.test(t)) return "definition";
  if (/\b(ils?|elles?|eux|contre|affront\w*|attaquer|battre|casser|adversaires?|leurs?|les autres|l ?'?’?autre equipe)\b/.test(t)) return "eux";
  if (/\b(on|nous|notre|nos|mon|ma|mes)\b/.test(t)) return "nous";
  return null;
}

function normaliser(t) {
  t = sansAccent(t);
  for (const [motif, mis] of EXPRESSIONS) t = t.replace(motif, mis);
  t = t.replace(/\b(\d)\s*-\s*(\d)(?:\s*-\s*(\d))?(?:\s*-\s*(\d))?\b/g,
    (...m) => " z" + m.slice(1, 5).filter(Boolean).join("") + " ");
  const out = [];
  for (let m of t.match(/[a-z0-9]+/g) || []) {
    if (VIDES.has(m) || (m.length < 2 && !/^\d+$/.test(m))) continue;
    if (m.length > 4 && m.endsWith("s")) m = m.slice(0, -1);
    out.push(SYNONYMES[m] || m);
  }
  return out;
}

/* Le cahier, préparé une seule fois */
const DOCS = LECONS.map(e => ({ titre: e.question, reponse: e.reponse, jeux: e.jeux || [], niveaux: e.niveaux || [], camp: e.camp }));
const TOKS = LECONS.map(e => {
  const c = new Map();
  for (const m of normaliser(`${e.question} ${e.reponse} ${e.question}${e.question}`)) c.set(m, (c.get(m) || 0) + 1);
  let n = 0; c.forEach(v => n += v);
  return { c, n };
});
const MOY = TOKS.reduce((s, t) => s + t.n, 0) / TOKS.length;
const DF = new Map();
TOKS.forEach(t => t.c.forEach((_, m) => DF.set(m, (DF.get(m) || 0) + 1)));

function chercher(question, n = 3) {
  const q = new Set(normaliser(question));
  if (!q.size) return [];
  const N = DOCS.length, k1 = 1.4, b = 0.75, notes = [];
  TOKS.forEach((t, i) => {
    let s = 0;
    q.forEach(m => {
      const f = t.c.get(m);
      if (f) {
        const df = DF.get(m), idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
        s += idf * f * (k1 + 1) / (f + k1 * (1 - b + b * t.n / MOY));
      }
    });
    if (s > 0) notes.push([s, i]);
  });
  notes.sort((x, y) => y[0] - x[0] || x[1] - y[1]);
  if (!notes.length) return [];
  const meilleur = notes[0][0];
  return notes.slice(0, n).filter(([s]) => s >= 0.45 * meilleur && s > 3.0).map(([, i]) => DOCS[i]);
}

/* Ressemblance mot pour mot (comme difflib.SequenceMatcher.ratio de Python) */
function ressemblance(a, b) {
  const b2j = new Map();
  [...b].forEach((ch, j) => { if (!b2j.has(ch)) b2j.set(ch, []); b2j.get(ch).push(j); });
  function plusLong(alo, ahi, blo, bhi) {
    let bi = alo, bj = blo, bs = 0, j2len = new Map();
    for (let i = alo; i < ahi; i++) {
      const nouv = new Map();
      for (const j of b2j.get(a[i]) || []) {
        if (j < blo) continue;
        if (j >= bhi) break;
        const k = (j2len.get(j - 1) || 0) + 1; nouv.set(j, k);
        if (k > bs) { bi = i - k + 1; bj = j - k + 1; bs = k; }
      }
      j2len = nouv;
    }
    return [bi, bj, bs];
  }
  let total = 0;
  const pile = [[0, a.length, 0, b.length]];
  while (pile.length) {
    const [alo, ahi, blo, bhi] = pile.pop();
    const [i, j, k] = plusLong(alo, ahi, blo, bhi);
    if (k) {
      total += k;
      if (alo < i && blo < j) pile.push([alo, i, blo, j]);
      if (i + k < ahi && j + k < bhi) pile.push([i + k, ahi, j + k, bhi]);
    }
  }
  return a.length + b.length ? 2 * total / (a.length + b.length) : 1;
}

const sansBout = t => t.replace(/^[ ?]+|[ ?]+$/g, "");
const GENERAUX = new Set(["basket", "jeu", "terrain", "match", "regle"]);

// La leçon écrite avec exactement les mêmes mots (copie de cahier.py)
const lettres = t => (sansAccent(t).match(/[a-z0-9]+/g) || []).join(" ");
const IDENTIQUES = new Map();
DOCS.forEach(d => { const k = lettres(d.titre); if (!IDENTIQUES.has(k)) IDENTIQUES.set(k, d); });
const leconIdentique = q => IDENTIQUES.get(lettres(q)) || null;

/* Catégorie verrouillée : les plans des autres catégories ne sont jamais montrés, on donne le sien */
const estPlan = d => /^(Pratique (débutant|intermédiaire|avancée|compétition|de 120 minutes)\b|\d+ minutes\. 10 min|Pour 90 minutes : échauffement|45 minutes( intenses)? : |10 minutes d'échauffement, 20 de fondamentaux)/.test(d.reponse || "");
const monPlan = () => { const q = typeof window === "object" && window.CATEGORIE ? CATEGORIE.questionPlan() : ""; return q ? leconIdentique(q) : null; };

function repondre(question) {
  const appel = question; question = situation(sansAppel(question));
  if (appel.trim() && !question.trim()) return { texte: "Oui, je t'écoute.", sources: [], jeux: [] };
  const mien = monPlan(), permise = d => !mien || !estPlan(d) || d.reponse === mien.reponse;
  let trouves = chercher(question);
  if (!trouves.length) trouves = [leconIdentique(question)].filter(Boolean);
  if (!trouves.length)
    return { texte: "Je n'ai pas la réponse, alors je préfère ne pas inventer. Essaie avec d'autres mots.", sources: [], jeux: [] };
  let texte = null, meilleur = trouves[0];

  /* Mode niveau : « exercice de dribble niveau compétition » */
  const mn = question.match(/niveau\s+(d[ée]butant|apprentissage|comp[ée]tition)/i);
  if (mn && !/\bplan\b|entra[iî]nement|c.est quoi|quand passer|savoir le niveau/i.test(question)) {
    const niv = { d: "débutant", a: "apprentissage", c: "compétition" }[mn[1][0].toLowerCase()];
    const sujet = (question.slice(0, mn.index) + question.slice(mn.index + mn[0].length)).replace(/^[ ?,]+|[ ?,]+$/g, "");
    const mots = new Set(normaliser(sujet).filter(m => !["exercice", "jeu", "basket", "donne", "moi", "idee"].includes(m)));
    const touche = t => [...new Set(normaliser(t))].some(m => mots.has(m));
    const cands = chercher(sujet || "exercice", 120).filter(d => d.niveaux.includes(niv) && permise(d));
    const dansTitre = cands.filter(d => !mots.size || touche(d.titre));
    const bons = (dansTitre.length ? dansTitre : cands.filter(d => touche(d.reponse))).slice(0, 3);
    if (bons.length) {
      texte = `Niveau ${niv} :\n` + bons.map(d => `• ${d.titre.replace(/[ ?]+$/, "")} — ${d.reponse}`).join("\n");
      trouves = bons; meilleur = { reponse: null };
    }
  }

  /* Leçon exacte : la question du cahier qui ressemble le plus à la tienne */
  const qq = new Set(normaliser(question).filter(m => !GENERAUX.has(m)));
  const choix = [];
  if (texte === null && qq.size) {
    const qui = camp(question);
    for (const d of chercher(question, 80)) {
      if (d.camp && qui && d.camp !== qui) continue;   // conseil pour l'autre camp
      const ql = new Set(normaliser(d.titre).filter(m => !GENERAUX.has(m)));
      const inter = [...qq].filter(m => ql.has(m)).length;
      if (inter / qq.size >= 0.6) {
        const union = new Set([...qq, ...ql]).size;
        choix.push([inter / union, ressemblance(sansBout(question.toLowerCase()), sansBout(d.titre.toLowerCase())), d]);
      }
    }
  }
  const pareille = texte === null ? leconIdentique(question) : null;
  if (pareille) { meilleur = pareille; texte = pareille.reponse; }
  else if (choix.length) {
    let m = choix[0];
    for (const c of choix) if (c[0] > m[0] || (c[0] === m[0] && c[1] > m[1])) m = c;
    meilleur = m[2]; texte = meilleur.reponse;
  }

  /* Pas de leçon exacte : les leçons les plus proches, sans rien inventer */
  if (texte === null) {
    trouves = trouves.filter(permise).slice(0, 3);
    if (!trouves.length) trouves = [mien];
    texte = "Je n'ai pas la réponse exacte. Voici ce qui s'en rapproche :\n" +
      trouves.map(d => `• ${d.titre.replace(/[ ?]+$/, "")} — ${d.reponse}`).join("\n");
    meilleur = { reponse: null };
  }
  let intro = "";
  if (mien && estPlan(meilleur)) { if (!permise(meilleur)) intro = `Voici ton plan (${CATEGORIE.monNiveau()}) :\n`; meilleur = mien; texte = mien.reponse; }
  const garde = texte === meilleur.reponse ? [meilleur] : trouves;
  const sources = [...new Set(garde.map(d => `Leçon : « ${d.titre} »`))];
  const jeux = [...new Set(garde.flatMap(d => d.jeux || []))]
    .filter(id => typeof JEUX === "undefined" || JEUX[id])
    .map(id => ({ id, titre: typeof JEUX !== "undefined" && JEUX[id] ? JEUX[id].titre : id }));
  return { texte: intro + texte, sources, jeux };
}

if (typeof module !== "undefined") module.exports = { repondre, chercher, normaliser, ressemblance };
