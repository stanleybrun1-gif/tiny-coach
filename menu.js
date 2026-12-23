"use strict";
/* Réglage Filles / Garçons (2026-12-23) : les textes de Brown sont écrits au féminin ;
   en mode « garçons », on les met au masculin au moment de les afficher. Les fichiers ne changent pas. */
const GENRE = (() => {
  const CLE = "tiny-genre";
  try { const q = location.search.match(/[?&](garcons|filles)\b/); if (q && !(typeof MEMBRES === "object" && (MEMBRES.lire() || {}).genreFixe)) localStorage.setItem(CLE, q[1]); } catch (e) {}   // lien « …?garcons »
  const lire = () => { try { return localStorage.getItem(CLE) === "garcons" ? "garcons" : "filles"; } catch (e) { return "filles"; } };
  /* Noms de personnes : féminin → masculin (singulier ; le pluriel ajoute s) */
  const NOMS = { joueuse: "joueur", "défenseuse": "défenseur", "défenseure": "défenseur", tireuse: "tireur", attaquante: "attaquant", meneuse: "meneur",
    porteuse: "porteur", "coéquipière": "coéquipier", voisine: "voisin", "piégeuse": "piégeur", passeuse: "passeur", poseuse: "poseur", "ailière": "ailier", dribbleuse: "dribbleur",
    coupeuse: "coupeur", partante: "partant", "remplaçante": "remplaçant", receveuse: "receveur", rebondeuse: "rebondeur", marqueuse: "marqueur",
    coureuse: "coureur", chasseuse: "chasseur", sauteuse: "sauteur", "piégeuse": "piégeur", "traîneuse": "traîneur", remiseuse: "remiseur",
    "entraîneuse": "entraîneur", gardienne: "gardien", "lanceuse": "lanceur", "intercepteuse": "intercepteur", "bloqueuse": "bloqueur", "titulaire": "titulaire", "athlète": "athlète",
    "débutante": "débutant", "voleuse": "voleur", "serveuse": "serveur", pivot: "pivot", "arrière": "arrière", "arbitre": "arbitre", "adversaire": "adversaire" };
  /* Mots qui deviennent des noms de personnes seulement après un article (« une grande », « l'intérieure ») */
  const SUBST = { grande: "grand", petite: "petit", "intérieure": "intérieur", "extérieure": "extérieur", "première": "premier", "dernière": "dernier",
    meilleure: "meilleur", suivante: "suivant", gagnante: "gagnant", perdante: "perdant", seule: "seul", plus_grande: "plus grand" };
  /* Adjectifs devant ou après un nom de personne, ou après « il est » */
  const ADJ = { seule: "seul", "prête": "prêt", grande: "grand", petite: "petit", "première": "premier", "dernière": "dernier", meilleure: "meilleur",
    ouverte: "ouvert", couverte: "couvert", prise: "pris", partie: "parti", sortie: "sorti", revenue: "revenu", battue: "battu", perdue: "perdu",
    nerveuse: "nerveux", dangereuse: "dangereux", irrespectueuse: "irrespectueux", contente: "content", forte: "fort", lente: "lent",
    active: "actif", attentive: "attentif", agressive: "agressif", prudente: "prudent", "intérieure": "intérieur", "extérieure": "extérieur",
    suivante: "suivant", gaucher: "gaucher", "gauchère": "gaucher", "droitière": "droitier", bonne: "bon", mauvaise: "mauvais", nouvelle: "nouveau",
    "fatiguée": "fatigué", "essoufflée": "essoufflé", "visée": "visé", "placée": "placé", "démarquée": "démarqué", "blessée": "blessé", "libérée": "libéré", absente: "absent", disponible: "disponible",
    "concentrée": "concentré", "calme": "calme", heureuse: "heureux", "sérieuse": "sérieux", "rapide": "rapide", "grosse": "gros", "vieille": "vieux",
    "certaine": "certain", "sûre": "sûr", "capable": "capable", "chacune": "chacun" };
  const DET = { la: "le", une: "un", cette: "ce", sa: "son", ta: "ton", ma: "mon", toute: "tout", toutes: "tous", certaines: "certains",
    aucune: "aucun", quelle: "quel", quelles: "quels", "chère": "cher", plusieurs: "plusieurs", nouvelle: "nouveau" };
  /* Choses au féminin : « elle » qui les suit reste « elle » */
  const CHOSES = "zone défense balle passe équipe presse raquette ligne faute remise attaque règle possession main position coupe rotation transition aide" +
    " contre-attaque pratique séance période mi-temps prolongation feuille table tête jambe cheville épaule action option lecture situation pression course" +
    " distance porte boîte box minute seconde fois zone-press série partie stratégie lettre question réponse leçon fiche note vidéo musique saison ligue" +
    " école famille carte poche place case tactique attaque-zone sortie entrée main-forte force base progression consigne étape habileté technique faute-technique" +
    " vitesse direction aile pénétration feinte reprise dribble-reprise violation sanction victoire défaite note règle-des chaise image page appli application" +
    " parole voix bouche dent tête-à-tête 2-3 3-2 1-3-1 1-2-2 2-2-1 1-2-1-1 diagonale spirale prise trappe ronde file colonne chaîne ligne-de-fond attente";
  const CH = new Set(CHOSES.split(" "));
  const STRICT = new Set("zone défense équipe presse faute balle remise règle attaque ligue école feuille table période possession contre-attaque rotation pénétration violation sanction chose idée option vidéo page appli application saison pratique séance boîte box".split(" "));
  const nomsRe = Object.keys(NOMS).join("|");
  const cap = (src, dst) => src[0] === src[0].toUpperCase() && src[0] !== src[0].toLowerCase() ? dst[0].toUpperCase() + dst.slice(1) : dst;
  const L = "A-Za-zÀ-ÖØ-öø-ÿœŒ";
  const mot = (w) => new RegExp(`(?<![${L}])${w}(?![${L}])`, "g");
  function masc(nom) { const pl = /s$/.test(nom) && NOMS[nom.slice(0, -1).toLowerCase()] !== undefined; const b = pl ? nom.slice(0, -1) : nom; const m = NOMS[b.toLowerCase()]; return m === undefined ? null : cap(b, m) + (pl ? "s" : ""); }
  function adj(a) { const pl = /s$/.test(a) && ADJ[a.slice(0, -1).toLowerCase()] !== undefined; const b = pl ? a.slice(0, -1) : a; const m = ADJ[b.toLowerCase()]; if (m === undefined) return null; return cap(b, m) + (pl ? (/[sx]$/.test(m) ? "" : (m === "nouveau" ? "x" : "s")) : ""); }
  const voy = s => /^[aeiouyhéèêàâîïôœ]/i.test(s);
  function garcons(t) {
    if (!t || typeof t !== "string") return t;
    let s = t;
    // 0. fille(s)
    s = s.replace(mot("(sa|ta|ma) fille"), (m, d) => cap(d, { sa: "son", ta: "ton", ma: "mon" }[d.toLowerCase()]) + " fils")
         .replace(mot("filles"), m => cap(m, "garçons")).replace(mot("fille"), m => cap(m, "garçon"))
         .replace(mot("[Ff]éminin(e?s?)"), m => cap(m, "masculin" + (m.endsWith("es") ? "s" : m.endsWith("e") ? "" : m.endsWith("s") ? "s" : "")));
    // « il ou elle » : une seule fois
    s = s.replace(new RegExp(`(?<![${L}])([Ii]ls?) ou elles?(?![${L}])`, "g"), "$1");
    // 1. déterminant + (adjectif) + nom de personne : « la meilleure joueuse » → « le meilleur joueur »
    const adjAvant = "(?:(?:meilleure|première|dernière|seule|grande|petite|autre|deuxième|troisième|nouvelle|bonne|mauvaise|même|plus grande|plus petite)s? )?";
    const reGN = new RegExp(`(?<![${L}])(de la |à la |la |une |cette |sa |ta |ma |notre |votre |toutes les |toute la |certaines |aucune |quelle |quelles |chaque |l'|les |des |aux |deux |trois |quatre |cinq |tes |ses |mes |leurs? |nos |vos |nouvelles? |autres? |)(${adjAvant})((?:${nomsRe})s?)(?![${L}])`, "gi");
    s = s.replace(reGN, (m, det, ad, nom) => {
      const n = masc(nom); if (!n) return m;
      let a = ad ? ad.trim().split(" ").map(w => adj(w) || (w === "autres" || w === "autre" || /ième/.test(w) || w === "même" || w === "mêmes" || w === "plus" ? w : w)).join(" ") + " " : "";
      if (/nouvel/.test(a)) a = a.replace(/nouveau /i, voy(n) ? "nouvel " : "nouveau ");
      const tete = a || n;
      let d = det;
      const dl = det.toLowerCase().trim();
      if (dl === "de la") d = voy(tete) ? cap(det, "de l'") : cap(det, "du ");
      else if (dl === "à la") d = voy(tete) ? cap(det, "à l'") : cap(det, "au ");
      else if (dl === "la") d = voy(tete) ? cap(det, "l'") : cap(det, "le ");
      else if (dl === "cette") d = cap(det, voy(tete) ? "cet " : "ce ");
      else if (dl === "toute la") d = cap(det, voy(tete) ? "tout l'" : "tout le ");
      else if (dl === "nouvelle" || dl === "nouvelles") d = cap(det, voy(tete) ? "nouvel " : "nouveau ");
      else if (DET[dl] !== undefined) d = cap(det, DET[dl]) + " ";
      if ((dl === "sa" || dl === "ta" || dl === "ma") ) d = cap(det, DET[dl]) + " ";
      return d + a + n;
    });
    // 2. article + adjectif employé comme nom : « la grande vient », « une intérieure », « la première qui »
    const reSub = new RegExp(`(?<![${L}])(de la |à la |la |une |l'|les |des |aux |deux |trois |leurs? |notre |nos |tes |ses |ta |sa |ton |ta plus |la plus |une autre |l'autre |les autres |plus )((?:grande|petite|intérieure|extérieure|première|dernière|meilleure|suivante|gagnante|perdante|seule)s?)(?=[ ,.;:!?)»…\\n]|$)(?!\\s+(?:${[...CH].join("|").replace(/[-]/g, "\\-")}|passes?|lignes?|minutes?|secondes?|années?|heures?|semaines?|pratiques?|règles?|étapes?|équipes?|leçons?|parties?|séances?|saisons?|fois|minute|seconde|place|équipe|joueu\\w*|défenseu\\w*|attaquant\\w*)(?![${L}]))`, "gi");
    s = s.replace(new RegExp(`(?<![${L}])([Ll]a|[Uu]ne) suivante(?![${L}])(?!\\s+(?:passe|ligne|fois|minute|seconde|place|équipe|course|étape|possession|période|action|file|série)s?(?![${L}]))`, "g"), (m, d) => (/^l/i.test(d) ? cap(d, "le") : cap(d, "un")) + " suivant");
    s = s.replace(reSub, (m, det, w) => {
      const a = adj(w); if (!a) return m; const dl = det.toLowerCase().trim();
      const map = { "de la": voy(a) ? "de l'" : "du ", "à la": voy(a) ? "à l'" : "au ", la: voy(a) ? "l'" : "le ", une: "un ", "ta": "ton ", "sa": "son ", "ta plus": "ton plus ", "la plus": "le plus ", "une autre": "un autre " };
      return (map[dl] !== undefined ? cap(det, map[dl]) : det) + a;
    });
    // 3. pronoms : celle(s), elle(s), chacune, elle-même
    s = s.replace(mot("[Cc]elles"), m => cap(m, "ceux")).replace(mot("[Cc]elle"), m => cap(m, "celui"))
         .replace(mot("[Cc]hacune"), m => cap(m, "chacun")).replace(mot("[Ee]lles?-mêmes?"), m => cap(m, m.startsWith("elles") || m.startsWith("Elles") ? "eux-mêmes" : "lui-même"));
    // elle(s) : garde « elle » seulement si, dans la même phrase, le dernier nom féminin est une chose (la zone, la défense…)
    s = s.replace(new RegExp(`(?<![${L}])([Ee]lles?)(?![${L}'-])`, "g"), (m, e, pos, tout) => {
      const phrase = tout.slice(Math.max(0, pos - 200), pos).replace(/<[^>]*>/g, " ").split(/[.!?:;\n]/).pop();
      const fem = [...phrase.matchAll(new RegExp(`(?<![${L}])(?:la|une|cette|sa|ta|ma|l'|les|des|leurs?|aux|notre|votre|toute la)\\s*([${L}0-9-]+)`, "gi"))];
      const pers = new RegExp(`^(joueu|défenseu|meneu|tireu|attaquant|grand|intérieur|extérieur|ailier|pivot|coéquipier|passeu|porteu|joueur|défenseur|meneur|tireur|arrière|adversaire|athlète|fille|garçon|coach)`);
      let chose = -1, perso = -1;
      for (const f of fem) { const w = f[1].toLowerCase(); if (pers.test(w)) perso = f.index; else if (STRICT.has(w) || STRICT.has(w.replace(/s$/, ""))) chose = f.index; }
      for (const f of phrase.matchAll(new RegExp(`(?<![${L}0-9])(?:X?[1-5]|joueurs?|défenseurs?|attaquants?|tireurs?|meneurs?|remplaçants?|passeurs?|porteurs?|coéquipiers?|celui|lui)(?![${L}0-9])`, "g"))) perso = Math.max(perso, f.index);
      if (chose > perso) return m;
      return e.length === 5 ? cap(e, "ils") : cap(e, "il");
    });
    // pronom après une préposition : « derrière elle » → « derrière lui »
    s = s.replace(new RegExp(`(?<![${L}])(derrière|devant|sur|sous|vers|avec|pour|contre|entre|chez|sans|après|avant|près d'|loin d'|à côté d'|autour d'|de|à|qu'à) (ils|il)(?=[ ,.;:!?)»…]|$)|(?<![${L}])(comme|et|ou) (ils|il)(?=[,.;:!?)»…]|$)`, "g"),
      (m, p, e, p2, e2) => (p || p2) + " " + ((e || e2) === "ils" ? "eux" : "lui"));
    s = s.replace(new RegExp(`(?<![${L}])([Dd])['’](ils?)(?=[ ,.;:!?)»…]|$)`, "g"), (m, d, e) => e === "ils" ? d + "'eux" : d + "e lui");
    s = s.replace(new RegExp(`(?<![${L}])([Ss])i (ils?)(?![${L}])`, "g"), "$1'$2");
    // « la » pronom devant un verbe : « elle la suit » → « il le suit »
    s = s.replace(new RegExp(`(?<![${L}])([Ll])a (fait|font|suit|suivent|bloque|bloquent|laisse|laissent|force|forcent|pousse|poussent|regarde|regardent|lâche|lâchent|colle|collent|serre|serrent|reprend|rattrape|dépasse|dépassent|défend|défendent|attend|attendent|aide|aident|appelle|appellent|cherche|cherchent|trouve|trouvent|voit|voient|gêne|gênent|oblige|obligent|surveille|surveillent|empêche|empêchent|félicite|remplace|refuse|refusent|ralentit|contient|accompagne|piège|piègent|retient|protège|protègent|touche|touchent|devance|devancent|perd|perdent|quitte|quittent|garde|gardent|fais|suis|bloque|laisse|garde|regarde|touche|toucher|suivre|bloquer|gêner|rattraper|dépasser|pousser|contenir|coller|lâcher|féliciter|remplacer|piéger|doubler|forcer|laisser|aider|attendre|arrêter|empêcher|devancer|surveiller)(?![${L}])`, "g"),
      (m, l, v) => (l === "L" ? "L" : "l") + "e " + v);
    // « un joueur au poste haut, une en bas » → « un en bas » : seulement si la phrase parle d'un joueur et compte des places
    s = s.replace(new RegExp(`((?:un|deux|trois) (?:joueur|défenseur|meneur|tireur|grand)s?(?![${L}])[^.!?:;\n]*)`, "g"), p => p.replace(/((?:, |,? et |,? puis |\((?:dont )?))une (?=(?:au|en|à|dans|sous|près|sur|de chaque)(?![a-zà-ÿ]))/g, "$1un "));
    // « une » pronom : « une tire, une prend le rebond » ; « l'une »
    s = s.replace(new RegExp(`((?:^|[,;:.(]|\\bet|\\bpuis) ?)([Uu])ne (tire|tirent|prend|fait|va|reste|court|dribble|défend|joue|reçoit|monte|descend|sort|entre|attend|part|revient|glisse|saute|crie|compte|bloque|lance|ramasse|attrape|se place|se met|arrête|protège|recule|sprinte|coupe vers)(?![${L}])`, "g"), (m, a, u, v) => a + u + "n " + v);
    s = s.replace(new RegExp(`(?<![${L}])([Ll])'une(?![${L}])`, "g"), "$1'un");
    // « <b>5</b> prête », « on est éliminée », « qui arrive seule »
    s = s.replace(new RegExp(`(</b>(?: (?:est|reste|sont|restent|se retrouve|devient))?(?: pas| bien| très| toujours| encore| déjà)*) (seules?|prêtes?|placées?|démarquées?|libérées?|sorties?|parties?|revenues?|arrivées?|fatiguées?|bloquées?|battues?|ouvertes?|couvertes?)(?![${L}])`, "g"),
      (m, d, w) => d + " " + (adj(w) || w.replace(/ée(s?)$/, "é$1").replace(/ie(s?)$/, "i$1").replace(/ue(s?)$/, "u$1").replace(/te(s?)$/, "t$1")));
    s = s.replace(new RegExp(`(?<![${L}])((?:[Oo]n|[Oo]n ne) (?:est|reste|sera|serait|soit)(?: pas| bien| très| toujours| encore| déjà| vite)*) ([${L}]+ées?)(?![${L}])`, "g"), (m, d, w) => d + " " + w.replace(/ée(s?)$/, "é$1"));
    s = s.replace(new RegExp(`(?<![${L}])(?<!elles? (?:[${L}]+ ){0,3})(seules?)(?=[ ]?[,.;:!?)]| (?:au|à|en|dans|sous|sur|devant|derrière|contre|face|avec|et|ou|près|loin|du|de la|sans)(?![${L}]))`, "g"), m => adj(m) || m);
    // 4. adjectifs après « il est », « ils restent », « joueur seul »…
    s = s.replace(new RegExp(`(?<![${L}])((?:ils?|[${L}]+eurs?|[${L}]+ants?|celui|ceux|chacun|qui|personne) (?:ne |n')?(?:est|sont|soit|soient|reste|restent|devient|deviennent|se retrouve|se retrouvent|se sent|se sentent|semble|semblent|paraît|était|étaient|sera|seront|serait|a l'air|se met|se mettent|se place|se placent)(?: pas| plus| bien| très| trop| toujours| encore| jamais| déjà| vite| là| aussi| assez)*) ([${L}]+)`, "g"),
      (m, debut, w) => { const a = adj(w) || (/(?:ée|ées)$/.test(w) ? w.replace(/ée(s?)$/, "é$1") : null); return a ? debut + " " + a : m; });
    s = s.replace(new RegExp(`(?<![${L}])((?:joueur|défenseur|attaquant|meneur|tireur|passeur|porteur|coéquipier|ailier|pivot|grand|adversaire|intérieur|coureur|receveur)s?) (seules?|libres?|ouvertes?|démarquées?|placées?|fatiguées?|prêtes?|suivantes?|gauchère|droitière|dangereuses?|nerveuses?)(?![${L}])`, "gi"),
      (m, n, w) => n + " " + (adj(w) || w));
    // participes en -ée(s) qui se rapportent à une personne : « <b>X1</b> reste coincée », « les joueurs écartées »
    const NOMSEE = new Set("durée idée année journée entrée arrivée montée échappée poussée gorgée lobée allée soirée rangée mêlée foulée plongée ruée fée tranchée bouée".split(" "));
    s = s.replace(new RegExp(`(?<![${L}])([${L}]{3,}é)e(s?)(?![${L}])`, "g"), (m, rac, pl, pos, tout) => {
      if (NOMSEE.has(m.toLowerCase().replace(/s$/, ""))) return m;
      const av = tout.slice(Math.max(0, pos - 70), pos).replace(/<[^>]*>/g, " ").split(/[.;:!?\n]/).pop();
      if (new RegExp(`(?<![${L}])(?:la|une|les|des|sa|ta|cette|leurs?|aux)\\s+(?:[${L}-]+\\s+)?$`, "i").test(av)) return m;   // « la passe lobée » : nom juste avant
      let perso = -1, chose = -1;
      for (const f of av.matchAll(new RegExp(`(?<![${L}0-9])(?:X?[1-5]|ils?|lui|eux|celui|ceux|chacun|[${L}]+eurs?|attaquants?|remplaçants?|partants?|coéquipiers?|ailiers?|pivots?|grands?|arrières?|autres)(?![${L}0-9])`, "gi"))) perso = f.index;
      for (const f of av.matchAll(new RegExp(`(?<![${L}])(?:la|une|cette|sa|ta|les|des|elles?)\\s+([${L}-]+)`, "gi"))) { if (!/^(joueu|défenseu|attaquant|meneu|tireu)/i.test(f[1])) chose = f.index; }
      for (const f of av.matchAll(new RegExp(`(?<![${L}])(?:main|mains|passe|passes|porte|coupe|zone|défense|ligne|balle|raquette|position|jambe|jambes|tête)(?![${L}])`, "gi"))) chose = Math.max(chose, f.index);
      return perso > chose ? rac + pl : m;
    });
    // « la plus proche » après un nom de personne masculin
    s = s.replace(new RegExp(`((?:joueur|défenseur|attaquant|meneur|tireur|coéquipier|celui|ceux)s? )la plus `, "gi"), "$1le plus ");
    s = s.replace(/(?<![A-Za-zÀ-ÿ])([a-zà-ÿ]{2,})-la(?![A-Za-zÀ-ÿ])/gi, "$1-le");
    // ailière forte → ailier fort
    s = s.replace(/ailier fortes?/gi, m => m.replace(/fortes?/i, x => /s$/.test(x) ? "forts" : "fort"));
    // « toutes » seul devant un verbe : « elles vont toutes », « toutes les 5 » → « tous »
    s = s.replace(new RegExp(`((?:ils|eux) (?:[${L}]+ )?)toutes(?![${L}])`, "g"), "$1tous");
    // « la joueuse ou le joueur » → une seule fois
    s = s.replace(new RegExp(`(?<![${L}])((?:le|un|du|au|chaque) joueur|les joueurs|des joueurs) (?:ou|et) \\1(?![${L}])`, "gi"), "$1");
    return s;
  }
  const actif = () => lire() === "garcons";
  /* Passe sur la page : textes, attributs title/placeholder/aria-label ; et tout ce qui arrive ensuite */
  function surNoeud(n) {
    if (n.nodeType === 3) { const p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName) || p.isContentEditable || (p.closest && p.closest("[data-sans-genre]"))) return; if (n.__g === n.nodeValue) return; const v = garcons(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; n.__g = n.nodeValue; return; }
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.nodeName) || n.hasAttribute("data-sans-genre")) return;
    for (const a of ["title", "aria-label", "placeholder"]) if (n.hasAttribute && n.hasAttribute(a)) { const v = garcons(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v); }
    for (const c of n.childNodes) surNoeud(c);
  }
  function brancher() {
    if (!actif() || !document.body) return;
    // un nœud texte ne suffit pas pour les accords (« la » et « <b>joueuse</b> ») : on corrige aussi les éléments courts entiers
    surNoeud(document.body);
    new MutationObserver(l => { for (const m of l) { if (m.type === "characterData") surNoeud(m.target); else m.addedNodes.forEach(surNoeud); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function choisir(g) { try { localStorage.setItem(CLE, g === "garcons" ? "garcons" : "filles"); } catch (e) {} location.reload(); }
  return { lire, choisir, garcons, actif, brancher };
})();

/* Mode garçons : on met au masculin les textes des jeux (avant qu'ils soient dessinés) et tout ce qui s'affiche */
if (GENRE.actif()) {
  if (typeof JEUX === "object") {
    const TXT = new Set(["titre", "resume", "court", "texte", "erreur", "facile", "dur", "joueurs", "materiel", "regles", "si", "enseigner"]);
    const passe = (o, k) => { if (typeof o === "string") return TXT.has(k) ? GENRE.garcons(o) : o; if (Array.isArray(o)) return o.map(x => passe(x, k)); if (o && typeof o === "object") { for (const c in o) if (c !== "sources" && c !== "url") o[c] = passe(o[c], typeof o[c] === "string" || Array.isArray(o[c]) ? c : k); } return o; };
    for (const id in JEUX) passe(JEUX[id]);
  }
  if (document.body) GENRE.brancher(); else addEventListener("DOMContentLoaded", GENRE.brancher);
}
/* Le même menu en bas de tous les écrans de Brown (Mac et Brown de poche). Caché dans les dessins intégrés. */
(() => {
  const large = () => typeof ecranLarge === "function" ? ecranLarge() : (window.top.innerWidth >= 1800 && window.top.innerHeight >= 1000 && window.top.innerWidth > window.top.innerHeight) || /[?&]large\b/.test(window.top.location.search);
  const majLarge = () => document.documentElement.classList.toggle("large", large()); majLarge(); addEventListener("resize", majLarge);
  { const g = document.createElement("style"); g.textContent = `html.large button:not(#menuTiny *), html.large select { min-height:48px; } html.large .cartes { max-width:1180px; gap:20px; } html.large .cartes a { padding:20px 24px; border-radius:22px; } html.large .cartes i { font-size:46px; } html.large .cartes b { font-size:26px; } html.large .cartes small { font-size:18px; }
    html.large .accueil .gros { font-size:58px; } html.large .accueil h1 { font-size:38px; margin:4px 0; } html.large .accueil > p { font-size:21px; } html.large .accueil .idees button { font-size:18px; padding:12px 18px; }`; document.head.appendChild(g); }
  const poche = location.pathname.endsWith(".html") || document.title.includes("poche") || typeof LECONS === "object" || /github\.io$/.test(location.hostname);
  /* Brown en ligne : les membres seulement (la porte est dans index.html, membres.js) */
  if (poche && !/index\.html$|\/$/.test(location.pathname) && window === window.top) { let m = null; try { m = localStorage.getItem("tiny-membre"); } catch (e) {} if (!m || (typeof MEMBRES === "object" && !MEMBRES.lire())) { location.replace("index.html"); return; } }
  const L = poche ? { ask: "index.html", match: "match.html", prat: "match.html#pratique", eq: "equipe.html", obs: "observateur.html", tab: "tableau.html" }
                  : { ask: "/", match: "/match", prat: "/match#pratique", eq: "/equipe", obs: "/observateur", tab: "/tableau" };
  /* Version d'essai (Brown en ligne, membres.js) : écran fermé pour ce membre ? */
  const ferme = k => typeof MEMBRES === "object" && !MEMBRES.ouvert(k === "tab" ? "tab" : k);
  const LIEUX = [["ask", "💬", "Demander"], ["match", "🏀", "En match"], ["prat", "🏋️", "Pratique"], ["eq", "📘", "Jeux"], ["tab", "✏️", "Dessiner"], ["obs", "👀", "Observer"]];
  /* Ma catégorie (2026-12-23) : Atome, Benjamin, Cadet, Juvénile (secondaire, RSEQ). Textes = leçons « Quoi apprendre en catégorie X ? ».
     Âges et ballons : RSEQ Montréal, règlement basketball 2026-2027 (à revérifier chaque saison ; ballon 7 = garçons cadet et juvénile).
     Conseils : Canada Basketball, Athlete Development Model (zone et presse seulement après les bases, vers 13-15 ans filles, 14-16 ans garçons).
     plan = numéro dans PLANS, niveau = filtre de l'écran Jeux (correspondance choisie par Claude, à ajuster avec le coach) */
  const CATS = {
    Atome: { age: "12-13 ans", conseil: "Homme à homme obligatoire : à Montréal, la zone est permise à partir de Cadet. La presse aussi vient plus tard.", plan: 0, nomPlan: "Débutant, 60 min", niveau: "débutant", texte: "Les fondamentaux bien faits : dribble des deux mains, arrêt et pivot, passes, lay-up des deux côtés, tir de forme, position défensive et homme à homme simple. Le plaisir reste important." },
    Benjamin: { age: "13-14 ans", conseil: "Homme à homme obligatoire : à Montréal, la zone est permise à partir de Cadet. La presse vient plus tard.", plan: 1, nomPlan: "Intermédiaire, 75 min", niveau: "apprentissage", texte: "Les fondamentaux en mouvement et sous un peu de pression, le un contre un, les coupes et le donne et va, la défense d'aide, le rebond, la contre-attaque simple, et les règles d'équipe de base." },
    Cadet: { age: "14-15 ans", conseil: "À Montréal, la zone est permise à partir de Cadet. Ajoute la zone et la presse quand l'homme à homme est solide.", plan: 2, nomPlan: "Avancé, 90 min", niveau: "apprentissage", texte: "Les fondamentaux à vitesse de match, les écrans et le pick and roll, l'attaque contre la zone, la défense d'équipe (aide, rotations), la presse simple, les situations de fin de match et la condition physique." },
    "Juvénile": { age: "15-18 ans", conseil: "Toutes les stratégies, sans oublier les fondamentaux.", plan: 3, nomPlan: "Compétition, 90 min", niveau: "compétition", texte: "Le jeu complet : systèmes d'attaque et de défense, lecture de jeu, préparation contre un adversaire, condition physique, leadership, et préparer celles qui veulent jouer au cégep." }
  };
  const CLE_CAT = "tiny-categorie";
  /* Sans choix sur l'appareil : la catégorie prévue pour ce membre dans « Mes membres » (« - » = le coach a enlevé son choix) */
  /* Verrou (2026-12-23) : équipe et catégorie choisies dans « Mes membres » : le membre ne peut pas les changer et voit seulement le plan de sa catégorie */
  const verrou = () => { const m = typeof MEMBRES === "object" && MEMBRES.lire(); return m && m.genreFixe && m.categorie && Object.hasOwn(CATS, m.categorie) ? m.categorie : ""; };
  /* Le plan choisi pour ce membre dans « Mes membres » (sinon, celui de sa catégorie). niveau = classement des jeux d'équipe : Intermédiaire et Avancé = apprentissage */
  const NIV = { "Débutant": { plan: 0, nomPlan: "Débutant, 60 min", niveau: "débutant" }, "Intermédiaire": { plan: 1, nomPlan: "Intermédiaire, 75 min", niveau: "apprentissage" }, "Avancé": { plan: 2, nomPlan: "Avancé, 90 min", niveau: "apprentissage" }, "Compétition": { plan: 3, nomPlan: "Compétition, 90 min", niveau: "compétition" } };
  const monNiveau = () => { if (!verrou()) return ""; const p = MEMBRES.lire().plan; return p && Object.hasOwn(NIV, p) ? p : Object.keys(NIV)[CATS[verrou()].plan]; };
  const infosCat = c => c && CATS[c] ? { ...CATS[c], ballon: CATS[c].plan > 1 && GENRE.lire() === "garcons" ? 7 : 6, ...(NIV[monNiveau()] || {}) } : undefined;
  const maCat = () => { if (verrou()) return verrou(); let c = null; try { c = localStorage.getItem(CLE_CAT); } catch (e) {} if (c === null && typeof MEMBRES === "object") c = (MEMBRES.lire() || {}).categorie; return c && Object.hasOwn(CATS, c) ? c : ""; };
  /* Préparation USA (NCAA), avec Juvénile. Vérifié le 2026-12-23 dans les documents officiels 2026-2027 : guide CBSA, fiche Québec, manuel D1, article sur l'âge. À revérifier chaque année */
  const blocUsa = () => `<div class="cat-liens mon-plan"><a class="usa-basket" href="${poche ? "prep-usa.html" : "/prep-usa"}">🇺🇸 Préparation USA : le basket<small>Semaine, séances, mouvements, jeux et physique</small></a></div><details class="usa" data-sans-genre><summary>🎓 Préparation USA : l'école (NCAA)</summary>
    <p>Pour jouer à l'université aux États-Unis, l'école compte autant que le basket. On commence tôt.</p>
    <h4>Les étapes</h4><ul>
    <li><b>Secondaire 3 :</b> les notes commencent à compter. Travaille surtout l'anglais, les maths, les sciences et les sciences humaines. Ouvre un compte Profil sur le site de la NCAA.</li>
    <li><b>Secondaire 4 :</b> vérifie tes cours avec l'école et prépare une courte vidéo de matchs. En D1, les coachs peuvent appeler à partir du ${GENRE.lire() === "garcons" ? "15" : "1er"} juin. Si une université te recrute, passe au compte de certification.</li>
    <li><b>Secondaire 5 :</b> termine ton DES et demande ta certification finale à partir du 1er avril. Le compte de certification est obligatoire avant une visite officielle en D1, avant de signer une bourse et avant de jouer. En D3, une personne de l'étranger doit aussi avoir un compte.</li>
    <li><b>Cégep :</b> un DEC général donne 2 ans de plus pour finir les cours reconnus. Surveille la règle de l'âge.</li></ul>
    <h4>Les notes</h4><ul>
    <li>16 cours reconnus par la NCAA.</li><li>Moyenne d'au moins <b>2,3 sur 4 en D1</b> et <b>2,2 en D2</b>. En D3, chaque université décide.</li>
    <li>Au Québec : 80 et plus = 4, 70 à 79 = 3, 60 à 69 = 2. <b>Vise 70 et plus partout.</b></li></ul>
    <h4>L'âge, en D1</h4><p>Jusqu'à 5 ans pour jouer, si on commence l'université au plus tard l'année scolaire qui suit ses 19 ans.</p>
    <h4>Attention avant de signer</h4><p>Un contrat pro, un agent, un salaire ou un prix en argent peuvent nuire. Demande d'abord à la NCAA.</p>
    <p class="usa-liens">Liens officiels : <a href="https://eligibilitycenter.org" target="_blank" rel="noopener">s'inscrire</a> · <a href="http://fs.ncaa.org/Docs/eligibility_center/Student_Resources/CBSA.pdf" target="_blank" rel="noopener">guide</a> · <a href="https://s3.amazonaws.com/fs.ncaa.org/Docs/eligibility_center/International_Information/Guide/Countries/CanadaQuebec.pdf" target="_blank" rel="noopener">fiche du Québec</a> · <a href="https://www.ncaa.org/news/division-i-adopts-age-based-eligibility-model/" target="_blank" rel="noopener">règle de l'âge</a> (en anglais)</p>
    <p class="cat-source">Règles 2026-2027, vérifiées en décembre 2026. Elles changent souvent : confirme avec la NCAA et l'école.</p></details>`;
  /* Scolaire (RSEQ, D1 à D4) ou civil (MBL, AAA à A) : choisi dans « Mes membres ». Au civil, l'âge et le ballon du RSEQ ne s'appliquent pas : on ne les montre pas */
  const reseau = () => verrou() ? MEMBRES.lire().reseau || "" : "";
  const nomReseau = () => reseau() ? (reseau() === "civil" ? "Civil" : "Scolaire") + (MEMBRES.lire().division ? " " + MEMBRES.lire().division : "") + " · " : "";
  const blocCat = () => { const c = maCat(), d = infosCat(c), civil = reseau() === "civil";
    return `<div class="categorie"><div class="genre">${verrou() ? `<span>🔒 Mon équipe : <b>${nomReseau()}${GENRE.lire() === "garcons" ? "Garçons" : "Filles"} · ${c}</b> · Plan <b>${monNiveau()}</b></span>` : "Ma catégorie : " + Object.keys(CATS).map(n => `<button type="button" onclick="CATEGORIE.choisir('${n}')" aria-pressed="${n === c}" class="${n === c ? "ici" : ""}">${n}</button>`).join("")}</div>` +
      (d ? `<div class="cat-carte"><b class="m-titre">${c} : quoi apprendre</b>${civil ? "" : `<div class="cat-infos"><span>🎂 ${d.age}</span><span>🏀 Ballon ${d.ballon}</span></div>`}<p>${d.texte}</p><p class="cat-conseil">💡 ${d.conseil}</p><div class="cat-liens">${ferme("prat") || verrou() ? "" : `<button type="button" onclick="CATEGORIE.aller('prat')">📋 Plan de pratique<small>${d.nomPlan}</small></button>`}${ferme("eq") ? "" : `<button type="button" onclick="CATEGORIE.aller('eq')">📘 Jeux conseillés<small>Niveau ${d.niveau === "apprentissage" ? "intermédiaire et avancé" : d.niveau}</small></button>`}</div><p class="cat-source">${civil ? "Source : Canada Basketball (conseil). Âge, ballon et zone : vérifie le règlement de la MBL." : "Sources : RSEQ Montréal, saison 2026-2027 (âge, ballon) ; Canada Basketball (conseil). Zone : vérifie le règlement de ta ligue."}</p></div>` : "") + (c === "Juvénile" ? blocUsa() : "") + "</div>"; };
  window.CATEGORIE = {
    verrou, monNiveau,
    planPermis: i => !verrou() || NIV[monNiveau()].plan === i,
    niveauJeux: () => verrou() ? NIV[monNiveau()].niveau : "",
    exosLimites: () => !!verrou() && !MEMBRES.lire().exos,
    /* Exercices : seulement ceux de son plan, sauf si « Tous » est choisi dans « Mes membres » (les jeux ne sont pas touchés ici) */
    exoPermis: id => !verrou() || !!MEMBRES.lire().exos || !(JEUX[id] || {}).fiche || [...PLANS[NIV[monNiveau()].plan].jeux, ...(PLANS[NIV[monNiveau()].plan].varier || [])].includes(id),
    /* La question du cahier qui donne le plan du membre */
    questionPlan: () => verrou() ? "Un plan de pratique " + ["débutant", "intermédiaire", "avancé", "compétition"][NIV[monNiveau()].plan] + " ?" : "",
    choisir(n) { if (verrou()) return; try { localStorage.setItem(CLE_CAT, maCat() === n ? "-" : n); } catch (e) {} const s = document.querySelector(".categorie"); if (s) s.outerHTML = blocCat(); },
    aller(k) { const d = infosCat(maCat()); if (!d) return; try { sessionStorage.setItem("tiny-ouvre-" + k, k === "prat" ? d.plan : d.niveau); } catch (e) {} location.href = L[k]; }
  };
  /* L'écran d'arrivée lit la demande une seule fois */
  window.demande = k => { try { const v = sessionStorage.getItem("tiny-ouvre-" + k); sessionStorage.removeItem("tiny-ouvre-" + k); return v; } catch (e) { return null; } };
  /* Les 5 gros boutons de l'accueil */
  /* Membre avec un plan choisi pour lui : son plan en premier, un seul bouton */
  const cartePlan = () => verrou() && !ferme("prat") ? `<div class="cat-liens mon-plan"><button type="button" onclick="CATEGORIE.aller('prat')">📋 Mon plan de pratique<small>${NIV[monNiveau()].nomPlan}</small></button></div>` : "";
  window.cartesAccueil = () => cartePlan() + '<div class="cartes">' + [
    ["match", "🏀", "J'ai un problème en match", "Choisis ce qui arrive, Brown te montre des jeux."],
    ["prat", "🏋️", "Je prépare ma pratique", verrou() ? "Mon plan, mes exercices et mes pratiques." : "Les plans et les exercices dessinés."],
    ["eq", "📘", "Je choisis nos jeux", "Les jeux à apprendre à mon équipe."],
    ["tab", "✏️", "Je dessine un jeu", "Bouge les joueuses avec le doigt."],
    ["obs", "👀", "J'observe le match", "Touche ce qui arrive, Brown t'avertit."]
  ].map(([k, i, t, s]) => ferme(k) ? `<a href="#" class="ferme" onclick="MEMBRES.bientot(); return false;"><i>🔒</i><span><b>${t}</b><small>Bientôt disponible</small></span></a>`
                                    : `<a href="${L[k]}"><i>${i}</i><span><b>${t}</b><small>${s}</small></span></a>`).join("") + "</div>" +
    (typeof MEMBRES === "object" && (MEMBRES.lire() || {}).genreFixe ? "" : `<div class="genre">Mon équipe : <button type="button" onclick="GENRE.choisir('filles')" class="${GENRE.lire() === "filles" ? "ici" : ""}">👧 Filles</button><button type="button" onclick="GENRE.choisir('garcons')" class="${GENRE.lire() === "garcons" ? "ici" : ""}">👦 Garçons</button></div>`) +
    blocCat() +
    /* La mission, toujours visible sur l'accueil (2026-12-23) ; la visite guidée existe seulement en ligne */
    `<section class="mission" data-sans-genre><b class="m-titre">🎯 Notre mission</b><p class="m-but">Aider chaque coach à faire grandir ses athlètes.</p><ul><li><i>📋</i><span><b>Mieux préparer :</b> un plan clair pour chaque catégorie, d'Atome à Juvénile.</span></li><li><i>🏀</i><span><b>Mieux décider :</b> des réponses simples et des jeux dessinés, même pendant le match.</span></li><li><i>🌱</i><span><b>Mieux progresser :</b> des exercices pour les filles et les garçons, du premier dribble aux rêves d'université.</span></li></ul><p class="m-fin">Le coach, c'est toi. Brown t'aide.</p>${poche ? '<button type="button" onclick="VISITE.ouvrir()">🎬 Voir la visite guidée</button>' : ""}</section>`;

  /* Style moderne « néon » (2026-12-23), aux couleurs de la visite guidée ; le terrain des dessins ne change pas. Ancien style : menu.avant-style.js */
  if (!location.search.includes("seul") && window === window.top) { const n = document.createElement("style"); n.id = "style-moderne"; n.textContent = ':root { --fond:#031c20; --carte:rgba(14,70,78,.55); --carte2:rgba(20,92,100,.6); --bord:rgba(63,224,208,.30); --texte:#eaf7f5; --doux:#a6cdc9; --orange:#f2dc8b; --orange2:#ffeeb0; --neon:#3fe0d0; } html { background:radial-gradient(ellipse at 50% -15%, #0c5560 0%, #04262b 45%, #010f12 100%) fixed !important; } body { background:transparent !important; } body::before { content:""; position:fixed; left:-50%; right:-50%; bottom:0; height:55vh; z-index:-1; pointer-events:none; opacity:.16; background-image:linear-gradient(#3fe0d0 1px, transparent 1px), linear-gradient(90deg, #3fe0d0 1px, transparent 1px); background-size:44px 44px; transform:perspective(420px) rotateX(60deg); transform-origin:50% 100%; -webkit-mask-image:linear-gradient(to top, #000, transparent); mask-image:linear-gradient(to top, #000, transparent); } header { background:rgba(2,22,26,.72) !important; backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); border-bottom:1px solid rgba(63,224,208,.25) !important; } .nom span, h1 span, h2 span { color:var(--orange) !important; text-shadow:0 0 12px rgba(242,220,139,.55); } .accueil h1, #detail h1, h1 { letter-spacing:.3px; text-shadow:0 0 18px rgba(242,220,139,.25); } .accueil .gros { filter:drop-shadow(0 0 14px rgba(242,220,139,.6)); } .cartes a, .idee, .tiny .bulle, .jeu, .carte, .tuile, .onglets button, details, section, .bloc, .boite, .athletes > div, .pratique, .plan { background:var(--carte) !important; border:1px solid var(--bord) !important; backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); box-shadow:inset 0 1px 0 rgba(255,255,255,.06), 0 8px 24px rgba(0,0,0,.25); transition:border-color .2s, box-shadow .2s, transform .15s; } .cartes a { border-radius:20px !important; } .cartes a:hover, .cartes a:active, .idee:active, .jeu:active, .tuile:active, .onglets button:active { border-color:var(--neon) !important; box-shadow:0 0 0 1px var(--neon), 0 0 22px rgba(63,224,208,.35) !important; transform:translateY(-1px); } .cartes i { filter:drop-shadow(0 0 8px rgba(63,224,208,.45)); } .cartes b { letter-spacing:.2px; } .onglets button.actif, .actif { border-color:var(--orange) !important; color:var(--orange) !important; box-shadow:0 0 16px rgba(242,220,139,.35) !important; } .moi .bulle { background:linear-gradient(135deg, #1f8a87, #2b6a73) !important; box-shadow:0 0 16px rgba(63,224,208,.25); } .jeu span, #envoyer, button.principal, .principal, .gros-bouton, .nouvelle, #go { background:linear-gradient(90deg, #f2dc8b, #ffeaa8) !important; color:#05252a !important; box-shadow:0 0 18px rgba(242,220,139,.5) !important; border:0 !important; } .boite:focus-within { border-color:var(--neon) !important; box-shadow:0 0 0 1px var(--neon), 0 0 20px rgba(63,224,208,.3) !important; } input, textarea, select { background:rgba(1,18,22,.6); color:var(--texte); } #menuTiny { background:rgba(1,16,19,.82) !important; backdrop-filter:blur(16px); -webkit-backdrop-filter:blur(16px); border-top:1px solid rgba(63,224,208,.25) !important; } #menuTiny a.ici { color:var(--orange) !important; border-top-color:var(--neon) !important; background:linear-gradient(180deg, rgba(63,224,208,.16), transparent) !important; text-shadow:0 0 10px rgba(242,220,139,.5); } #menuTiny a.ici i { filter:drop-shadow(0 0 8px rgba(63,224,208,.7)); } .genre button.ici { box-shadow:0 0 14px rgba(242,220,139,.45); } main, #chat, .page, .contenu { background:transparent !important; } body::before { opacity:.30 !important; height:60vh !important; } .cartes a, .idee, .tiny .bulle, .jeu, .tuile, .athletes > div, .plan { background:linear-gradient(160deg, rgba(22,104,112,.55) 0%, rgba(3,28,33,.75) 100%) !important; border:1px solid rgba(63,224,208,.38) !important; box-shadow:0 0 0 1px rgba(63,224,208,.06), 0 0 18px rgba(63,224,208,.10), 0 10px 26px rgba(0,0,0,.35) !important; } .cartes a i { display:grid; place-items:center; width:52px; height:52px; flex:none; border-radius:16px; font-size:28px !important; background:radial-gradient(circle at 30% 25%, rgba(63,224,208,.30), rgba(63,224,208,.06)); border:1px solid rgba(63,224,208,.45); box-shadow:0 0 14px rgba(63,224,208,.3); } .accueil h1 { background:linear-gradient(90deg, #ffeaa8, #f2dc8b 40%, #3fe0d0); -webkit-background-clip:text; background-clip:text; color:transparent !important; font-size:30px !important; text-shadow:none; } .tiny .bulle { border-left:3px solid var(--neon) !important; } .jeu b { color:#fff !important; } .boite { background:rgba(1,20,24,.7) !important; border:1px solid rgba(63,224,208,.45) !important; box-shadow:0 0 18px rgba(63,224,208,.18) !important; } #menuTiny a.ici::after { content:""; position:absolute; bottom:calc(6px + env(safe-area-inset-bottom, 0px)); width:6px; height:6px; border-radius:50%; background:var(--neon); box-shadow:0 0 10px var(--neon), 0 0 20px var(--neon); } #menuTiny a { position:relative; } .tuile, .probleme, #tuiles > * { border-radius:18px !important; }'; document.head.appendChild(n); }
  if (location.search.includes("seul") || window !== window.top) return;
  const st = document.createElement("style");
  st.textContent = `
    :root { --menu: calc(66px + env(safe-area-inset-bottom, 0px)); }
    body { padding-bottom: var(--menu) !important; }
    #menuTiny { position:fixed; left:0; right:0; bottom:0; height:var(--menu); padding-bottom:env(safe-area-inset-bottom, 0px); z-index:8; display:flex; justify-content:center; gap:4px; background:#052a30; border-top:1px solid #2b6a73; font-family:-apple-system, system-ui, sans-serif; }
    #menuTiny a { flex:1; max-width:150px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; color:#b3cdce; text-decoration:none; font-size:13px; font-weight:600; border-top:3px solid transparent; }
    #menuTiny a i { font-style:normal; font-size:24px; line-height:1.1; }
    #menuTiny a.ici { color:#f2dc8b; border-top-color:#f2dc8b; background:#12444a; }
    html.large { --menu:84px; } html.large #menuTiny a { max-width:190px; font-size:16px; } html.large #menuTiny a i { font-size:31px; }
    body.plein #menuTiny { display:none; } body.plein { padding-bottom:0 !important; }
    .cartes { display:grid; grid-template-columns:1fr 1fr; gap:12px; max-width:720px; margin:0 auto 22px; text-align:left; }
    .cartes a { display:flex; align-items:center; gap:14px; padding:18px; border-radius:18px; background:#0f474f; border:2px solid #2b6a73; color:#f1ebd3; text-decoration:none; }
    .cartes a:hover, .cartes a:active { border-color:#f2dc8b; }
    .cartes i { font-style:normal; font-size:36px; } .cartes b { display:block; font-size:18px; line-height:1.25; } .cartes small { color:#b3cdce; font-size:14px; }
    .cartes a:last-child:nth-child(odd) { grid-column:1 / -1; }
    .categorie { max-width:720px; margin:0 auto 24px; } .categorie .genre { flex-wrap:wrap; margin:0 0 14px; } .cat-carte { padding:20px; border-radius:18px; text-align:center; background:var(--carte, #0f474f); border:1px solid var(--bord, #2b6a73); }
    .cat-carte .m-titre { font-size:19px; color:#f2dc8b; } .accueil .cat-carte p { margin:8px auto 0; max-width:580px; font-size:16px; line-height:1.5; color:#f1ebd3; }
    .cat-infos { display:flex; justify-content:center; gap:10px; margin-top:10px; } .cat-infos span { padding:5px 12px; border-radius:20px; background:rgba(63,224,208,.14); font-size:14px; font-weight:700; } .accueil .cat-carte .cat-conseil { color:#f2dc8b; font-weight:600; } .accueil .cat-carte .cat-source { font-size:12px; color:#b3cdce; margin-top:14px; }
    .usa-basket { display:block; width:100%; box-sizing:border-box; margin-top:14px; padding:16px 20px; border-radius:18px; text-align:center; text-decoration:none; font-size:18px; font-weight:700; color:#f2dc8b; background:var(--carte, #0f474f); border:2px solid #f2dc8b; } .cat-liens .usa-basket small { display:block; margin-top:4px; font-size:14px; font-weight:400; color:#b3cdce !important; opacity:1; }
    .usa { margin-top:14px; padding:16px 20px; border-radius:18px; text-align:left; background:var(--carte, #0f474f); border:1px solid var(--bord, #2b6a73); } .usa summary { cursor:pointer; font-size:18px; font-weight:700; color:#f2dc8b; } .usa h4 { margin:16px 0 4px; color:#f2dc8b; font-size:16px; } .accueil .usa p, .usa li { margin:6px 0 0; max-width:none; font-size:15px; line-height:1.5; color:#f1ebd3; } .usa ul { margin:0; padding-left:20px; } .usa a { color:#3fe0d0; } .accueil .usa .cat-source { font-size:12px; color:#b3cdce; }
    .mon-plan.cat-liens { max-width:720px; margin:0 auto 14px; } .mon-plan.cat-liens button { max-width:none; padding:18px; font-size:19px; }
    .cat-liens { display:flex; flex-wrap:wrap; justify-content:center; gap:10px; margin-top:16px; } .cat-liens button { flex:1 1 200px; max-width:270px; padding:12px 16px; border:0; border-radius:14px; background:#f2dc8b; color:#07343b; font:700 16px -apple-system, system-ui, sans-serif; cursor:pointer; } .cat-liens small { display:block; margin-top:2px; font-size:13px; font-weight:500; color:#07343b; }
    .mission { max-width:720px; margin:0 auto 24px; padding:20px; border-radius:18px; text-align:center; } .accueil .mission p { margin:8px auto 0; max-width:560px; font-size:16px; line-height:1.5; color:#f1ebd3; }
    .accueil .mission .m-but { font-size:22px; font-weight:700; line-height:1.3; } .mission ul { list-style:none; margin:14px auto 4px; padding:0; max-width:520px; text-align:left; } .mission li { display:flex; gap:12px; padding:9px 0; font-size:16px; line-height:1.45; color:#f1ebd3; } .mission li i { font-style:normal; font-size:22px; line-height:1.2; } .mission li b { color:#f2dc8b; }
    .mission .m-titre { font-size:19px; color:#f2dc8b; } .accueil .mission .m-fin { font-weight:700; color:#f2dc8b; }
    .mission button { margin-top:16px; padding:13px 20px; border:0; border-radius:14px; background:#f2dc8b; color:#07343b; font:700 16px -apple-system, system-ui, sans-serif; cursor:pointer; }
    .genre { display:flex; justify-content:center; align-items:center; gap:8px; margin:-8px auto 20px; color:#b3cdce; font-size:15px; }
    .genre button { padding:8px 14px; border-radius:20px; border:2px solid #2b6a73; background:#0f474f; color:#f1ebd3; font-size:15px; font-weight:600; cursor:pointer; }
    .genre button.ici { border-color:#f2dc8b; color:#f2dc8b; }
    @media (max-width:560px) { #menuTiny { gap:0; } #menuTiny a { font-size:11.5px; } .cartes { gap:9px; } .cartes a { flex-direction:column; align-items:flex-start; gap:6px; padding:13px; } .cartes i { font-size:30px; } .cartes b { font-size:16px; } .cartes small { font-size:13px; } }`;
  document.head.appendChild(st);
  const n = document.createElement("div"); n.id = "menuTiny"; n.setAttribute("role", "navigation"); n.setAttribute("aria-label", "Menu de Brown");
  LIEUX.forEach(([k, i, t]) => { const a = document.createElement("a"); a.href = L[k]; a.dataset.k = k; a.innerHTML = `<i>${i}</i>${t}`;
    if (ferme(k)) { a.innerHTML = `<i>🔒</i>${t}`; a.style.opacity = ".45"; a.addEventListener("click", e => { e.preventDefault(); e.stopImmediatePropagation(); MEMBRES.bientot(); }); }
    n.appendChild(a); });
  document.body.appendChild(n);
  function ici() {
    const p = location.pathname;
    const k = /match/.test(p) ? (location.hash.startsWith("#pratique") ? "prat" : "match") : /tableau/.test(p) ? "tab" : /observateur/.test(p) ? "obs" : /equipe/.test(p) ? "eq" : /jeux/.test(p) ? (typeof JEUX === "object" && /^exercice/.test((JEUX[location.hash.slice(1)] || {}).contre) ? "prat" : "match") : "ask";
    n.querySelectorAll("a").forEach(a => a.classList.toggle("ici", a.dataset.k === k));
  }
  addEventListener("hashchange", ici); ici();
  /* Déjà sur le bon écran : on revient à son début */
  n.addEventListener("click", e => {
    const a = e.target.closest("a"); if (!a) return;
    if (a.classList.contains("ici") && window.debutEcran) { e.preventDefault(); window.debutEcran(); }
  });
})();
