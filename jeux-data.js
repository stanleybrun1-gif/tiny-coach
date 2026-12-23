"use strict";
/* Les jeux, partagés par jeux.html (2D) et terrain-3d.html (3D). */
/* Terrain : le panier est en haut. Unités : 10 = 1 pied environ. Panier en (250, 52). */
const PANIER = [250, 52];
const BASE_32 = { X1:[250,250], X2:[120,200], X3:[380,200], X4:[190,95], X5:[310,95] };
const BASE_131 = { X1:[250,295], X2:[105,205], X3:[250,175], X4:[395,205], X5:[250,62] };
/* Remise en jeu sous le panier contre une défense homme à homme : chacune devant sa joueuse, côté panier. */
const BASE_REMISE = { X1:[300,12], X2:[200,165], X3:[300,165], X4:[288,98], X5:[212,98] };
const BASE_23 = { X1:[185,262], X2:[315,262], X3:[100,125], X4:[250,85], X5:[400,125] };
/* Terrain complet : la ligne du milieu est à y = 470, notre panier (remise en jeu) en bas à y = 888. */
const BASE_PRESSE = { X1:[250,905], X2:[150,820], X3:[350,820], X4:[250,640], X5:[250,380] };

/* ====== LES JEUX ======
   Chaque étape ne donne que ce qui change. att = nos joueuses 1 à 5, def = défenseuses, ballon = qui l'a, tir = on tire. */
const JEUX = {
  "positions": {
    titre: "Les 5 positions", contre: "placement de base en attaque",
    resume: "Où se place chaque joueuse quand l'équipe attaque : 1 meneuse, 2 arrière, 3 ailière, 4 ailière forte, 5 pivot.",
    etapes: [
      { texte: "Les joueuses arrivent du milieu du terrain. <b>1 — la meneuse</b> : en haut, au milieu, derrière la ligne à 3 points. Elle a le ballon et lance le jeu.",
        att: {1:[250,330], 2:[310,445], 3:[190,445], 4:[350,455], 5:[150,455]}, def: {}, ballon: 1 },
      { texte: "<b>2 — l'arrière</b> : sur l'aile droite, derrière la ligne à 3 points. Elle est prête à tirer de loin.",
        att: {2:[415,235]} },
      { texte: "<b>3 — l'ailière</b> : sur l'aile gauche (ou dans le coin). Elle tire, pénètre et coupe.",
        att: {3:[85,235]} },
      { texte: "<b>4 — l'ailière forte</b> : près de la raquette, côté droit, au poste haut ou au poste bas. Écrans et rebonds.",
        att: {4:[335,140]} },
      { texte: "<b>5 — la pivot</b> : au poste bas, collée à la raquette près du panier, dos au panier. Rebonds et paniers faciles.",
        att: {5:[180,90]} },
      { texte: "Les <b>5 en place</b> : 3 dehors (1, 2, 3), 2 près du panier (4, 5). La meneuse passe à l'aile pour commencer.",
        att: {}, ballon: 2 }
    ]
  },
  "zone32-milieu": {
    titre: "Le trou du milieu", contre: "contre une zone 3-2",
    resume: "La 3-2 a trois joueuses en haut et deux en bas : le milieu (poste haut) est vide.",
    etapes: [
      { texte: "On se place avec <b>deux meneuses en haut</b>, chacune dans un trou de la zone. <b>5</b> se cache sous la ligne des lancers francs.",
        att: {1:[175,300], 2:[325,300], 3:[40,40], 4:[460,40], 5:[250,125]}, def: BASE_32, ballon: 1 },
      { texte: "<b>1</b> attaque le trou entre X1 et X2 en dribble : <b>deux défenseuses</b> viennent sur elle.",
        att: {1:[190,255]}, def: {X1:[218,248], X2:[165,228]} },
      { texte: "<b>5</b> monte au poste haut (ligne des lancers francs) et reçoit la passe. La zone doit se refermer.",
        att: {5:[250,185]}, def: {X1:[228,232], X4:[205,122], X5:[298,112]}, ballon: 5 },
      { texte: "Si <b>X4 monte sur 5</b>, la ligne de fond est vide : <b>3</b> coupe et reçoit. Si personne ne monte, 5 tire.",
        att: {3:[150,45]}, def: {X4:[228,152]}, ballon: 3 },
      { texte: "<b>Lay-up</b> tout près du panier.", att: {3:[215,48]}, tir: true }
    ]
  },
  "zone32-hautbas": {
    titre: "Le haut-bas", contre: "contre une zone 3-2",
    resume: "Une joueuse au poste haut, une au poste bas : les deux défenseuses du bas ne peuvent pas couvrir les deux.",
    etapes: [
      { texte: "<b>5</b> au poste haut (coude gauche), <b>4</b> au poste bas à droite, les autres écartées.",
        att: {1:[250,305], 2:[70,235], 3:[430,235], 4:[310,62], 5:[200,182]}, def: BASE_32, ballon: 1 },
      { texte: "<b>1</b> passe à <b>5</b> au poste haut. X1 recule et X4 monte pour l'arrêter.",
        def: {X1:[232,218], X4:[205,135]}, ballon: 5 },
      { texte: "<b>4</b> bloque X5 avec son dos : elle se met <b>entre X5 et le panier</b> et lève la main.",
        att: {4:[282,72]}, def: {X5:[318,104]} },
      { texte: "<b>5</b> fait une passe à terre ou lobée à <b>4</b> : <b>lay-up</b>.", att: {4:[262,56]}, ballon: 4, tir: true }
    ]
  },
  "zone32-coin": {
    titre: "Le coin opposé", contre: "contre une zone 3-2",
    resume: "Quand la zone glisse vers le ballon, le coin de l'autre côté est seul.",
    etapes: [
      { texte: "On écarte bien : <b>3</b> et <b>4</b> dans les coins, <b>5</b> au poste bas à droite.",
        att: {1:[250,305], 2:[70,235], 3:[40,40], 4:[460,40], 5:[300,70]}, def: BASE_32, ballon: 1 },
      { texte: "Passe à <b>2</b> sur l'aile gauche : <b>toute la zone glisse</b> vers le ballon.",
        def: {X1:[190,242], X2:[100,212], X3:[305,218], X4:[150,92], X5:[262,92]}, ballon: 2 },
      { texte: "<b>Passe longue par-dessus</b> la zone vers <b>4</b> dans le coin opposé. Seule X5 peut sortir, et elle est loin.",
        def: {X3:[345,182], X5:[360,72]}, ballon: 4 },
      { texte: "Si X5 arrive, <b>4</b> passe à <b>5</b>, seule sous le panier. Sinon, 4 tire à trois points.",
        att: {5:[268,56]}, def: {X5:[425,52]}, ballon: 5, tir: true }
    ]
  },
  "zone32-transition": {
    titre: "Attaquer avant la zone", contre: "contre une zone 3-2",
    resume: "Une zone a besoin de temps pour se placer. On court avant : la 3-2 n'a que deux joueuses derrière.",
    etapes: [
      { texte: "Rebond pris : <b>on court tout de suite</b>. 1 garde le ballon au milieu, 2 et 3 dans les couloirs.",
        att: {1:[250,440], 2:[80,430], 3:[420,430], 4:[215,462], 5:[300,465]},
        def: {X1:[230,385], X2:[130,365], X3:[370,365], X4:[210,185], X5:[290,185]}, ballon: 1 },
      { texte: "Les trois défenseuses du haut sont <b>encore en train de revenir</b>. Il y a seulement X4 et X5 devant le panier.",
        att: {1:[250,255], 2:[60,150], 3:[440,150], 4:[220,385], 5:[300,395]},
        def: {X1:[240,305], X2:[140,295], X3:[360,295], X4:[200,112], X5:[300,112]} },
      { texte: "<b>3 contre 2</b> : X4 vient sur 1, alors <b>1 passe à 2</b>.",
        att: {1:[250,205], 2:[110,92]}, def: {X4:[226,165]}, ballon: 2 },
      { texte: "<b>2 finit au panier</b> avant que la zone soit placée.", att: {2:[205,55]}, def: {X5:[272,84]}, tir: true }
    ]
  },
  "zone23-postehaut": {
    titre: "Le poste haut", contre: "contre une zone 2-3",
    resume: "La 2-3 a deux joueuses en haut : on met une meneuse entre les deux et on attaque la ligne des lancers francs.",
    etapes: [
      { texte: "<b>Une seule meneuse</b> en haut (1), entre les deux défenseuses du haut. 2 et 3 aux ailes, 4 dans le coin, <b>5</b> sous le panier.",
        att: {1:[250,310], 2:[70,230], 3:[430,230], 4:[40,40], 5:[330,62]}, def: BASE_23, ballon: 1 },
      { texte: "<b>1 passe à 2</b> sur l'aile : la zone glisse vers le ballon.",
        def: {X1:[140,238], X2:[250,252], X3:[88,140], X4:[205,88], X5:[340,100]}, ballon: 2 },
      { texte: "<b>5 monte au poste haut</b> (ligne des lancers francs) et reçoit. X4 doit monter sur elle.",
        att: {5:[250,190]}, def: {X2:[255,228], X4:[250,135]}, ballon: 5 },
      { texte: "X4 est montée : <b>le dessous est vide</b>. <b>3</b> coupe sur la ligne de fond et reçoit. Si personne ne monte, 5 tire.",
        att: {3:[335,58]}, def: {X5:[385,110]}, ballon: 3 },
      { texte: "<b>Lay-up</b>.", att: {3:[272,52]}, tir: true }
    ]
  },
  "zone23-coincourt": {
    titre: "Le coin court", contre: "contre une zone 2-3",
    resume: "Une joueuse sur la ligne de fond, entre le coin et la raquette : la défenseuse du milieu doit sortir et laisse le panier.",
    etapes: [
      { texte: "<b>4</b> se place au <b>coin court</b> (ligne de fond, à côté de la raquette). <b>5</b> au coude droit.",
        att: {1:[250,310], 2:[70,230], 3:[430,230], 4:[122,42], 5:[325,182]}, def: BASE_23, ballon: 1 },
      { texte: "<b>1 passe à 2</b> sur l'aile gauche. X1 et X3 vont vers le ballon.",
        def: {X1:[130,238], X3:[92,150], X4:[215,90]}, ballon: 2 },
      { texte: "<b>2 passe à 4</b> au coin court. <b>X4 doit sortir</b> du milieu pour l'arrêter.",
        def: {X4:[158,62], X3:[96,118]}, ballon: 4 },
      { texte: "Le milieu est vide : <b>5 plonge</b> vers le panier et reçoit.",
        att: {5:[262,92]}, def: {X5:[360,112], X2:[290,230]}, ballon: 5 },
      { texte: "<b>Panier facile</b> sous le cercle.", att: {5:[255,60]}, tir: true }
    ]
  },
  "zone23-renversement": {
    titre: "Le renversement rapide", contre: "contre une zone 2-3",
    resume: "On attire la zone d'un côté, puis le ballon change de côté plus vite que les défenseuses.",
    etapes: [
      { texte: "On écarte : 1 en haut, 2 et 3 aux ailes, 4 dans le coin gauche, <b>5</b> au poste haut.",
        att: {1:[250,310], 2:[70,230], 3:[430,230], 4:[40,40], 5:[290,190]}, def: BASE_23, ballon: 1 },
      { texte: "<b>Passe à 2</b> : toute la zone glisse à gauche.",
        def: {X1:[140,238], X2:[245,250], X3:[85,145], X4:[200,88], X5:[330,100]}, ballon: 2 },
      { texte: "<b>2 renvoie tout de suite à 1</b>…", def: {X1:[200,262], X2:[270,262]}, ballon: 1 },
      { texte: "…et <b>1 passe à 3</b> de l'autre côté. X2 doit courir loin : <b>3 tire à trois points</b> avant qu'elle arrive.",
        def: {X2:[350,255], X5:[400,140]}, ballon: 3, tir: true }
    ]
  },
  "presse-milieu": {
    titre: "La passe au milieu", contre: "pour casser une presse", terrain: "complet",
    resume: "Une presse veut piéger le ballon sur les côtés. Le milieu du terrain est la clé.",
    etapes: [
      { texte: "Remise en jeu sous notre panier : <b>1</b> remet. <b>2 et 3</b> se démarquent, <b>5 se place au milieu</b>, 4 part loin devant.",
        att: {1:[250,958], 2:[120,860], 3:[380,860], 4:[250,560], 5:[250,760]}, def: BASE_PRESSE, ballon: 1 },
      { texte: "<b>2 reçoit</b> sur le côté gauche. La presse arrive pour la <b>piéger à deux</b>.",
        att: {2:[110,805]}, def: {X1:[165,850], X2:[125,745], X4:[205,650]}, ballon: 2 },
      { texte: "<b>Avant le piège, 2 passe au milieu</b> à 5, qui est seule.",
        att: {5:[250,700]}, def: {X4:[225,640]}, ballon: 5 },
      { texte: "5 se retourne et avance : <b>3 et 4 courent</b>. Il ne reste qu'une défenseuse derrière : <b>on attaque à 3 contre 2</b>.",
        att: {5:[250,520], 3:[420,420], 4:[110,420]}, def: {X4:[235,575], X5:[260,380], X3:[360,700]} },
      { texte: "<b>5 passe à 3</b>, qui file au panier : <b>lay-up</b>.", att: {3:[295,62]}, def: {X5:[255,120]}, ballon: 3, tir: true }
    ]
  },
  "presse-retour": {
    titre: "Le retour à la passeuse", contre: "pour casser une presse", terrain: "complet",
    resume: "Quand la presse piège dans le coin, la passeuse est souvent seule : on lui redonne le ballon et on change de côté.",
    etapes: [
      { texte: "Même placement : <b>1</b> remet le ballon, 2 et 3 se démarquent, 5 au milieu, 4 devant.",
        att: {1:[250,958], 2:[120,860], 3:[380,860], 4:[250,560], 5:[250,760]}, def: BASE_PRESSE, ballon: 1 },
      { texte: "<b>2 reçoit</b> près de la ligne de côté. <b>1 entre sur le terrain</b> juste derrière elle.",
        att: {2:[110,805], 1:[235,900]}, def: {X1:[150,850], X2:[125,745]}, ballon: 2 },
      { texte: "Le piège arrive : <b>2 passe en arrière à 1</b>, seule, parce que sa défenseuse est partie piéger.",
        def: {X3:[305,800]}, ballon: 1 },
      { texte: "<b>1 renverse vers 3</b> de l'autre côté : <b>la presse est battue</b>.",
        att: {3:[420,700]}, def: {X3:[340,750], X4:[260,640]}, ballon: 3 },
      { texte: "3 avance en dribble pendant que <b>4 et 5 courent</b>, puis passe à 4 : <b>lay-up</b>.",
        att: {3:[420,330], 5:[290,430], 4:[205,62]}, def: {X5:[250,150], X4:[300,520]}, ballon: 4, tir: true }
    ]
    },
  "zone131-coins": {
    titre: "Les coins", contre: "contre une zone 1-3-1",
    resume: "La 1-3-1 n'a qu'une joueuse en bas pour les deux coins : chaque passe au coin la fait sortir du panier.",
    etapes: [
      { texte: "<b>Deux meneuses en haut</b> (1 et 2) de chaque côté de X1. <b>3 et 4 dans les coins</b>, <b>5</b> près du panier.",
        att: {1:[175,305], 2:[325,305], 3:[40,40], 4:[460,40], 5:[195,115]}, def: BASE_131, ballon: 1 },
      { texte: "<b>1 passe à 3</b> dans le coin gauche. <b>X5 doit courir</b> jusqu'au coin, et X2 descend pour piéger.",
        def: {X5:[95,62], X2:[90,135], X3:[215,160]}, ballon: 3 },
      { texte: "X5 a quitté le panier : <b>5 plonge</b> dessous et reçoit avant le piège.",
        att: {5:[235,72]}, def: {X3:[228,118]}, ballon: 5 },
      { texte: "<b>Panier facile</b> sous le cercle.", att: {5:[250,58]}, tir: true }
    ]
  },
  "zone131-fond": {
    titre: "Derrière la zone", contre: "contre une zone 1-3-1",
    resume: "Une joueuse court sur la ligne de fond, derrière la zone, d'un coin court à l'autre. X5 ne peut pas tout couvrir.",
    etapes: [
      { texte: "<b>4</b> se place derrière la zone, au <b>coin court gauche</b>. <b>5</b> dans le coin droit.",
        att: {1:[175,305], 2:[325,305], 3:[55,150], 4:[122,42], 5:[460,40]}, def: BASE_131, ballon: 1 },
      { texte: "<b>1 passe à 2</b> : la zone glisse vers la droite.",
        def: {X1:[292,288], X4:[385,215], X3:[268,175], X5:[300,62]}, ballon: 2 },
      { texte: "<b>4 court sur la ligne de fond</b>, derrière la zone, jusqu'au coin court droit.",
        att: {4:[362,46]}, def: {X5:[330,62]} },
      { texte: "<b>2 passe à 5</b> dans le coin. X5 doit choisir : si elle sort sur 5, <b>4 est seule</b>.",
        def: {X5:[422,56]}, ballon: 5 },
      { texte: "<b>5 passe à 4</b> : <b>lay-up</b>.", att: {4:[288,56]}, ballon: 4, tir: true }
    ]
    },
  "remise-box": {
    titre: "Le Box", contre: "remise en jeu sous le panier",
    resume: "Quatre joueuses en carré. Un écran libère une joueuse tout près du panier.",
    etapes: [
      { texte: "<b>1</b> remet le ballon depuis la ligne de fond. Les 4 autres forment un <b>carré</b> : 4 et 5 près du panier, 2 et 3 aux coudes.",
        att: {1:[315,-20], 2:[190,190], 3:[310,190], 4:[310,75], 5:[190,75]}, def: BASE_REMISE, ballon: 1 },
      { texte: "<b>4 pose un écran</b> sur la défenseuse de 5. En même temps, 2 recule en haut pour la sécurité.",
        att: {4:[232,82], 2:[200,300]}, def: {X2:[205,265]} },
      { texte: "<b>5 coupe au panier</b> derrière l'écran : sa défenseuse reste bloquée. La passe arrive.",
        att: {5:[282,45]}, def: {X5:[222,98], X4:[262,95]}, ballon: 5 },
      { texte: "<b>Lay-up</b>. Si c'est fermé, la passe de sécurité va à 2 en haut.", att: {5:[262,50]}, tir: true }
    ]
  },
  "remise-stack": {
    titre: "Le Stack (la file)", contre: "remise en jeu sous le panier",
    resume: "Quatre joueuses en file. Au signal, toutes partent en même temps dans quatre directions.",
    etapes: [
      { texte: "Les 4 joueuses se mettent <b>en file</b> à côté de la raquette. <b>1</b> remet le ballon et crie le signal.",
        att: {1:[335,-20], 2:[300,185], 3:[300,148], 4:[300,111], 5:[300,74]},
        def: {X1:[318,12], X2:[272,190], X3:[272,153], X4:[272,116], X5:[272,79]}, ballon: 1 },
      { texte: "<b>« Go ! »</b> : 5 fonce au panier, 4 part au coin gauche, <b>3 au coin droit</b>, 2 remonte en haut. Les défenseuses ne savent pas qui suivre.",
        att: {5:[255,42], 4:[60,45], 3:[455,45], 2:[250,305]}, def: {X5:[262,70], X4:[160,80], X3:[395,95], X2:[255,255]} },
      { texte: "<b>3 est seule dans le coin</b> : la remise va à elle, et elle tire à trois points. Si 5 est seule au panier, la passe va à 5.",
        ballon: 3, tir: true }
    ]
  }
};


/* ====== LES EXERCICES DESSINÉS (2026-11-30) ======
   Même format que les jeux. cones = cônes posés au sol. "C" = le coach. Les id « ex-tt- » sont sur tout le terrain (2D seulement). */
Object.assign(JEUX, {
  "ex-layup-2files": {
    titre: "Lay-up en deux files", contre: "exercice — lay-ups",
    resume: "Une file de tireuses sur l'aile, une file de rebondeuses sous le panier. On change de file après chaque passage.",
    etapes: [
      { texte: "File des tireuses sur l'aile droite (<b>1</b>, <b>2</b>), file des rebondeuses à gauche (<b>3</b>, <b>4</b>). <b>1</b> a le ballon.",
        att: {1:[410,260], 2:[440,300], 3:[150,70], 4:[115,45]}, def: {}, ballon: 1 },
      { texte: "<b>1</b> dribble vers le panier, main droite.", att: {1:[320,130]} },
      { texte: "Lay-up : « droite, gauche, haut », dans le coin du carré.", att: {1:[280,72]}, tir: true },
      { texte: "<b>3</b> prend le rebond avant que le ballon touche le sol.", att: {3:[255,80]}, ballon: 3 },
      { texte: "<b>3</b> passe à <b>2</b>, la prochaine tireuse. <b>1</b> va au bout de la file des rebondeuses, <b>3</b> au bout de la file des tireuses.",
        att: {1:[100,30], 3:[460,330]}, ballon: 2 }
    ]
  },
  "ex-mikan": {
    titre: "L'exercice Mikan", contre: "exercice — lay-ups",
    resume: "Sous le panier, lay-ups à droite puis à gauche, sans laisser tomber le ballon.",
    etapes: [
      { texte: "<b>1</b> sous le panier, à droite, ballon tenu haut.", att: {1:[290,70]}, def: {}, ballon: 1 },
      { texte: "Lay-up <b>main droite</b> côté droit.", att: {1:[285,62]}, tir: true },
      { texte: "Elle rattrape le ballon sous le filet et fait un pas vers la gauche.", att: {1:[215,68]}, ballon: 1 },
      { texte: "Lay-up <b>main gauche</b> côté gauche.", att: {1:[215,62]}, tir: true },
      { texte: "Rattraper, pas vers la droite… et on continue 30 secondes sans arrêt.", att: {1:[288,68]}, ballon: 1 }
    ]
  },
  "ex-slalom": {
    titre: "Slalom en dribble", contre: "exercice — dribble",
    resume: "Une ligne de cônes en zigzag : on change de main à chaque cône, puis lay-up.",
    cones: [[220,420],[280,350],[220,280],[280,210]],
    etapes: [
      { texte: "<b>1</b> part du milieu du terrain avec le ballon.", att: {1:[250,465]}, def: {}, ballon: 1 },
      { texte: "Premier cône : changement de main devant (crossover).", att: {1:[265,420]} },
      { texte: "Deuxième cône : entre les jambes.", att: {1:[235,350]} },
      { texte: "Troisième cône : dans le dos.", att: {1:[265,280]} },
      { texte: "Dernier cône : changement de main, puis on accélère.", att: {1:[235,210]} },
      { texte: "Lay-up main droite. On chronomètre l'aller.", att: {1:[275,75]}, tir: true }
    ]
  },
  "ex-tt-zigzag": {
    titre: "Zigzag défensif", contre: "exercice — défense", terrain: "complet",
    resume: "L'attaquante dribble en zigzag sur tout le terrain ; la défenseuse glisse et la fait tourner à chaque changement de direction.",
    cones: [[90,820],[410,680],[90,540],[410,400],[90,260]],
    etapes: [
      { texte: "<b>1</b> avec le ballon sur la ligne de fond, <b>X1</b> devant elle en position basse.", att: {1:[250,925]}, def: {X1:[250,885]}, ballon: 1 },
      { texte: "<b>1</b> part vers le cône de gauche. <b>X1</b> glisse, sans croiser les pieds, en restant devant.", att: {1:[100,830]}, def: {X1:[120,790]} },
      { texte: "Changement de direction : <b>X1</b> se retourne et repart en glissant de l'autre côté.", att: {1:[400,690]}, def: {X1:[380,650]} },
      { texte: "Encore : on ne vole pas le ballon, on la fait tourner.", att: {1:[100,550]}, def: {X1:[120,510]} },
      { texte: "Toujours entre l'attaquante et le panier.", att: {1:[400,410]}, def: {X1:[380,370]} },
      { texte: "Dernier cône, puis on change de rôle au retour.", att: {1:[100,270]}, def: {X1:[120,230]} }
    ]
  },
  "ex-coupe-v": {
    titre: "La coupe en V", contre: "exercice — coupes",
    resume: "Emmener la défenseuse vers le panier, puis remonter vite vers le ballon.",
    etapes: [
      { texte: "<b>1</b> au haut avec le ballon. <b>2</b> sur l'aile, collée par <b>X2</b>.", att: {1:[250,330], 2:[415,250]}, def: {X2:[390,225]}, ballon: 1 },
      { texte: "<b>2</b> descend vers le panier de 2 ou 3 pas : elle emmène <b>X2</b> avec elle.", att: {2:[385,130]}, def: {X2:[365,140]} },
      { texte: "Elle plante le pied et remonte vite vers le ballon en montrant les mains : c'est le V.", att: {2:[440,265]}, def: {X2:[395,200]} },
      { texte: "<b>1</b> passe : <b>2</b> reçoit libre, en triple menace.", ballon: 2 }
    ]
  },
  "ex-donne-va": {
    titre: "Donne et va", contre: "exercice — coupes",
    resume: "Je passe, je coupe vers le panier, je reçois en retour.",
    etapes: [
      { texte: "<b>1</b> au haut avec le ballon, <b>2</b> sur l'aile.", att: {1:[250,330], 2:[420,250]}, def: {X1:[250,290]}, ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b>.", ballon: 2 },
      { texte: "<b>1</b> coupe tout de suite vers le panier, devant sa défenseuse.", att: {1:[285,110]}, def: {X1:[265,170]} },
      { texte: "<b>2</b> lui redonne le ballon.", ballon: 1 },
      { texte: "Lay-up !", att: {1:[270,70]}, tir: true }
    ]
  },
  "ex-tt-huit": {
    titre: "Le huit à trois", contre: "exercice — passe", terrain: "complet",
    resume: "Trois joueuses, tout le terrain : je passe et je cours derrière celle à qui j'ai passé. Le ballon ne touche pas le sol.",
    etapes: [
      { texte: "<b>1</b> au milieu avec le ballon, <b>2</b> à gauche, <b>3</b> à droite, sur la ligne de fond.", att: {1:[250,925], 2:[90,925], 3:[410,925]}, def: {}, ballon: 1 },
      { texte: "<b>1</b> passe à <b>3</b> et court derrière elle.", att: {1:[380,800], 3:[330,780], 2:[110,790]}, ballon: 3 },
      { texte: "<b>3</b> passe à <b>2</b> et court derrière elle.", att: {3:[130,640], 2:[230,620], 1:[400,650]}, ballon: 2 },
      { texte: "<b>2</b> passe à <b>1</b> et court derrière elle.", att: {2:[390,470], 1:[270,450], 3:[110,480]}, ballon: 1 },
      { texte: "<b>1</b> passe à <b>3</b> et court derrière elle.", att: {1:[120,300], 3:[230,280], 2:[400,310]}, ballon: 3 },
      { texte: "<b>3</b> passe à <b>2</b>…", att: {3:[380,160], 2:[300,140], 1:[120,170]}, ballon: 2 },
      { texte: "…qui finit par un lay-up.", att: {2:[275,72]}, tir: true }
    ]
  },
  "ex-tt-3c2": {
    titre: "3 contre 2 (défense en tandem)", contre: "exercice — transition", terrain: "complet",
    resume: "Trois attaquantes contre deux défenseuses placées l'une devant l'autre.",
    etapes: [
      { texte: "<b>1</b> au milieu avec le ballon, <b>2</b> et <b>3</b> dans les couloirs. <b>X1</b> en haut, <b>X2</b> près du panier.",
        att: {1:[250,560], 2:[80,560], 3:[420,560]}, def: {X1:[250,270], X2:[250,120]}, ballon: 1 },
      { texte: "<b>1</b> avance au milieu. <b>X1</b> l'arrête au haut de la raquette.", att: {1:[250,330], 2:[70,300], 3:[430,300]}, def: {X1:[250,290]} },
      { texte: "<b>1</b> passe à <b>3</b> sur l'aile. <b>X2</b> sort sur elle, <b>X1</b> descend protéger le panier.",
        att: {3:[420,200]}, def: {X2:[385,170], X1:[230,110]}, ballon: 3 },
      { texte: "<b>3</b> passe à <b>2</b> de l'autre côté : la défense a un temps de retard.", att: {2:[110,130]}, def: {X1:[170,110]}, ballon: 2 },
      { texte: "Si <b>X1</b> arrive trop tard : lay-up. Ensuite on rejoue en 2 contre 1 dans l'autre sens.", att: {2:[220,70]}, tir: true }
    ]
  },
  "ex-shell": {
    titre: "Le shell drill", contre: "exercice — défense",
    resume: "4 contre 4 autour de la raquette : à chaque passe, toutes les défenseuses changent de place (sur le ballon, refus, aide).",
    etapes: [
      { texte: "Quatre attaquantes : deux en haut, deux sur les ailes. <b>X1</b> est sur le ballon, les autres en aide.",
        att: {1:[175,320], 2:[325,320], 3:[70,210], 4:[430,210]}, def: {X1:[180,285], X2:[290,250], X3:[115,180], X4:[340,150]}, ballon: 1 },
      { texte: "Passe à <b>2</b> : <b>X2</b> sort sur le ballon, <b>X1</b> recule en refus, <b>X4</b> refuse la passe à l'aile, <b>X3</b> va en aide au milieu.",
        ballon: 2, def: {X2:[320,285], X1:[210,280], X4:[400,200], X3:[200,140]} },
      { texte: "Passe à <b>4</b> sur l'aile : <b>X4</b> sur le ballon, <b>X2</b> refuse le retour, <b>X1</b> et <b>X3</b> en aide dans la raquette.",
        ballon: 4, def: {X4:[410,200], X2:[300,270], X1:[230,180], X3:[175,120]} },
      { texte: "Les défenseuses bougent pendant que le ballon est en l'air, et elles parlent : « ballon ! », « aide ! »." }
    ]
  },
  "ex-closeout": {
    titre: "Sortie sur la tireuse", contre: "exercice — défense",
    resume: "Sprint vers la tireuse, petits pas à la fin, main haute, sans se faire dépasser.",
    etapes: [
      { texte: "Le coach (<b>C</b>) sous le panier avec le ballon, <b>X1</b> à côté de lui. <b>1</b> attend sur l'aile.", att: {C:[230,40], 1:[420,240]}, def: {X1:[270,70]}, ballon: "C" },
      { texte: "Le coach passe à <b>1</b> : <b>X1</b> sprinte vers elle.", ballon: 1, def: {X1:[350,160]} },
      { texte: "À deux mètres : petits pas, genoux pliés, une main haute vers le ballon.", def: {X1:[395,210]} },
      { texte: "<b>1</b> peut tirer ou dribbler une fois : <b>X1</b> doit gêner le tir ou rester devant.", att: {1:[390,180]}, def: {X1:[370,160]} }
    ]
  },
  "ex-pick-roll": {
    titre: "Le pick and roll", contre: "exercice — écrans",
    resume: "Écran pour la porteuse, puis la poseuse roule vers le panier.",
    etapes: [
      { texte: "<b>1</b> au haut avec le ballon, défendue par <b>X1</b>. <b>5</b> au coude, défendue par <b>X5</b>.",
        att: {1:[250,330], 5:[320,200]}, def: {X1:[250,295], X5:[315,165]}, ballon: 1 },
      { texte: "<b>5</b> monte poser l'écran sur le côté de <b>X1</b>, immobile.", att: {5:[285,300]}, def: {X5:[300,255]} },
      { texte: "<b>1</b> passe tout près de l'écran : <b>X1</b> est bloquée. <b>X5</b> sort pour l'arrêter.", att: {1:[330,240]}, def: {X1:[260,320], X5:[330,215]} },
      { texte: "<b>5</b> roule vers le panier : <b>1</b> lui passe (passe dans la poche).", att: {5:[270,120]}, ballon: 5 },
      { texte: "Lay-up de <b>5</b>.", att: {5:[262,75]}, tir: true }
    ]
  },
  "ex-ecran-bas": {
    titre: "L'écran vers le bas", contre: "exercice — écrans",
    resume: "Une joueuse descend poser un écran pour libérer celle du bas, qui monte recevoir.",
    etapes: [
      { texte: "<b>1</b> au haut avec le ballon. <b>3</b> sur l'aile, <b>4</b> au poste bas défendue par <b>X4</b>.",
        att: {1:[250,330], 3:[420,250], 4:[330,90]}, def: {X4:[320,120]}, ballon: 1 },
      { texte: "<b>3</b> descend poser un écran sur <b>X4</b>.", att: {3:[345,140]} },
      { texte: "<b>4</b> monte vers l'aile en frôlant l'écran. <b>X4</b> est bloquée.", att: {4:[430,250]}, def: {X4:[355,175]} },
      { texte: "<b>1</b> passe à <b>4</b>, libre pour tirer.", ballon: 4 },
      { texte: "Tir !", tir: true }
    ]
  },
  "ex-cercle-blocage": {
    titre: "Le cercle de blocage", contre: "exercice — rebond",
    resume: "Le ballon au milieu du cercle : les défenseuses bloquent leur attaquante pendant 3 secondes.",
    etapes: [
      { texte: "Le coach (<b>C</b>) a le ballon au milieu. Les défenseuses à l'intérieur du cercle, les attaquantes autour.",
        att: {C:[250,190], 1:[250,100], 2:[340,190], 3:[160,190]}, def: {X1:[250,140], X2:[300,190], X3:[200,190]}, ballon: "C" },
      { texte: "Au sifflet, les attaquantes foncent vers le ballon. Chaque défenseuse pivote et la bloque avec le dos.",
        att: {1:[250,125], 2:[315,190], 3:[185,190]}, def: {X1:[250,150], X2:[290,190], X3:[210,190]} },
      { texte: "3 secondes de blocage : personne ne touche le ballon. Ensuite on change de rôle." }
    ]
  },
  "ex-singe": {
    titre: "Le singe au milieu", contre: "exercice — passe",
    resume: "Deux passeuses, une défenseuse entre elles : on passe sans dribbler, avec des feintes.",
    etapes: [
      { texte: "<b>1</b> et <b>2</b> à 5 mètres l'une de l'autre, <b>X1</b> au milieu.", att: {1:[160,260], 2:[340,260]}, def: {X1:[250,260]}, ballon: 1 },
      { texte: "<b>X1</b> monte sur <b>1</b>. Feinte haute, puis passe à terre à côté de sa jambe.", def: {X1:[195,260]}, ballon: 2 },
      { texte: "<b>X1</b> court vers <b>2</b>. Pivot, feinte, passe par-dessus la tête.", def: {X1:[305,260]}, ballon: 1 },
      { texte: "Si <b>X1</b> touche le ballon, elle prend la place de la passeuse." }
    ]
  },
  "ex-etoile": {
    titre: "L'étoile", contre: "exercice — passe",
    resume: "Cinq joueuses en étoile : on passe à celle d'en face, puis on court à sa place.",
    etapes: [
      { texte: "Cinq joueuses placées comme les pointes d'une étoile. <b>1</b> a le ballon.",
        att: {1:[250,420], 2:[400,300], 3:[350,110], 4:[150,110], 5:[100,300]}, def: {}, ballon: 1 },
      { texte: "<b>1</b> passe à <b>3</b> (en face) et court prendre sa place.", ballon: 3, att: {1:[330,140]} },
      { texte: "<b>3</b> passe à <b>5</b> et court prendre sa place.", ballon: 5, att: {3:[120,280]} },
      { texte: "<b>5</b> passe à <b>2</b> et court prendre sa place.", ballon: 2, att: {5:[380,290]} },
      { texte: "Et ainsi de suite : passer, puis bouger. Ensuite avec deux ballons." }
    ]
  },
  "ex-autour-monde": {
    titre: "Autour du monde", contre: "exercice — tir",
    resume: "Cinq endroits autour du panier : on avance au suivant seulement après un panier.",
    cones: [[40,60],[110,210],[250,250],[390,210],[460,60]],
    etapes: [
      { texte: "<b>1</b> commence dans le coin gauche.", att: {1:[45,70]}, def: {}, ballon: 1 },
      { texte: "Tir du coin.", tir: true },
      { texte: "Réussi : on passe à l'aile.", att: {1:[115,215]}, ballon: 1 },
      { texte: "Tir de l'aile.", tir: true },
      { texte: "Puis le haut…", att: {1:[250,255]}, ballon: 1 },
      { texte: "…l'autre aile…", att: {1:[385,215]} },
      { texte: "…et l'autre coin. Plus loin quand c'est facile.", att: {1:[455,70]} },
      { texte: "Tir final.", tir: true }
    ]
  },
  "ex-tt-navette": {
    titre: "Sprints en navette", contre: "exercice — condition physique", terrain: "complet",
    resume: "Lancers francs, milieu, autre lancer franc, bout du terrain : aller-retour à chaque ligne.",
    cones: [[250,750],[250,470],[250,190],[250,5]],
    etapes: [
      { texte: "<b>1</b> part de la ligne de fond.", att: {1:[250,930]}, def: {}, ballon: 1 },
      { texte: "Sprint à la ligne des lancers francs, on touche la ligne…", att: {1:[250,760]} },
      { texte: "…et retour.", att: {1:[250,930]} },
      { texte: "Sprint au milieu, et retour.", att: {1:[250,480]} },
      { texte: "Retour à la ligne de fond.", att: {1:[250,930]} },
      { texte: "Sprint à l'autre ligne des lancers francs, et retour.", att: {1:[250,200]} },
      { texte: "Retour.", att: {1:[250,930]} },
      { texte: "Dernier sprint jusqu'au bout du terrain, et retour. Repos 1 minute.", att: {1:[250,15]} }
    ]
  },
  "ex-agilite": {
    titre: "Agilité 5-10-5", contre: "exercice — condition physique",
    resume: "Trois cônes à 5 mètres : droite, gauche, retour au milieu, le plus vite possible.",
    cones: [[150,300],[250,300],[350,300]],
    etapes: [
      { texte: "<b>1</b> au cône du milieu, en position basse.", att: {1:[250,320]}, def: {}, ballon: 1 },
      { texte: "Sprint 5 mètres à droite, on touche le cône.", att: {1:[345,320]} },
      { texte: "Sprint 10 mètres à gauche, on touche le cône.", att: {1:[155,320]} },
      { texte: "Sprint 5 mètres pour revenir au milieu. On chronomètre.", att: {1:[250,320]} }
    ]
  },
  "ex-1c1-aile": {
    titre: "Un contre un depuis l'aile", contre: "exercice — un contre un",
    resume: "Réception sur l'aile, triple menace, une feinte et un départ rapide.",
    etapes: [
      { texte: "<b>1</b> reçoit sur l'aile, en triple menace. <b>X1</b> devant elle.", att: {1:[410,250]}, def: {X1:[385,225]}, ballon: 1 },
      { texte: "Feinte de tir : <b>X1</b> se relève.", def: {X1:[392,232]} },
      { texte: "Départ du côté de la ligne de fond, un grand premier pas, épaule devant.", att: {1:[400,130]}, def: {X1:[375,175]} },
      { texte: "Deux dribbles maximum, puis lay-up.", att: {1:[300,70]}, def: {X1:[330,110]}, tir: true }
    ]
  },
  "ex-penetre-passe": {
    titre: "Pénétrer et passer", contre: "exercice — attaque",
    resume: "La porteuse attire une défenseuse d'aide, puis passe à la coéquipière laissée seule.",
    etapes: [
      { texte: "<b>1</b> au haut avec le ballon, <b>2</b> dans le coin. <b>X2</b> défend <b>2</b>.", att: {1:[250,330], 2:[455,60]}, def: {X1:[250,295], X2:[410,85]}, ballon: 1 },
      { texte: "<b>1</b> pénètre vers le panier et bat <b>X1</b>.", att: {1:[300,160]}, def: {X1:[270,220]} },
      { texte: "<b>X2</b> vient aider : elle laisse <b>2</b> seule.", def: {X2:[320,120]} },
      { texte: "<b>1</b> passe dans le coin à <b>2</b>.", ballon: 2 },
      { texte: "Tir à 3 points.", tir: true }
    ]
  },
  "ex-drop-step": {
    titre: "Le drop step au poste bas", contre: "exercice — poste",
    resume: "Dos au panier, la joueuse sent la défenseuse d'un côté et part de l'autre.",
    etapes: [
      { texte: "<b>5</b> au poste bas, dos au panier, assise sur <b>X5</b>. <b>2</b> sur l'aile avec le ballon.", att: {5:[330,110], 2:[420,240]}, def: {X5:[325,85]}, ballon: 2 },
      { texte: "<b>5</b> montre la cible loin de <b>X5</b>. <b>2</b> lui passe.", ballon: 5 },
      { texte: "<b>X5</b> est du côté du milieu : <b>5</b> fait un grand pas vers la ligne de fond, vers le panier.", att: {5:[310,70]}, def: {X5:[330,95]} },
      { texte: "Un dribble, ballon protégé, et elle finit.", att: {5:[285,62]}, tir: true }
    ]
  },
  "ex-handoff": {
    titre: "La passe à la main", contre: "exercice — écrans",
    resume: "La porteuse donne le ballon de la main à la main en passant tout près, puis sert d'écran.",
    etapes: [
      { texte: "<b>5</b> au haut avec le ballon, <b>2</b> sur l'aile défendue par <b>X2</b>.", att: {5:[250,320], 2:[420,260]}, def: {X2:[400,235]}, ballon: 5 },
      { texte: "<b>5</b> dribble vers <b>2</b>. <b>2</b> descend un peu, puis remonte vers elle.", att: {5:[350,300], 2:[400,200]} },
      { texte: "Elles se croisent : <b>5</b> donne le ballon de la main à la main et reste comme un écran sur <b>X2</b>.", att: {2:[330,330], 5:[365,295]}, def: {X2:[385,270]}, ballon: 2 },
      { texte: "<b>2</b> est libre : tir ou attaque du panier.", att: {2:[300,320]}, tir: true }
    ]
  },
  "ex-flare": {
    titre: "L'écran d'écartement (flare)", contre: "exercice — écrans",
    resume: "L'écran libère une joueuse qui s'éloigne du ballon pour un tir à 3 points.",
    etapes: [
      { texte: "<b>1</b> avec le ballon sur l'aile gauche. <b>2</b> au haut, défendue par <b>X2</b>. <b>5</b> au coude droit.",
        att: {1:[90,250], 2:[250,330], 5:[315,200]}, def: {X2:[235,300]}, ballon: 1 },
      { texte: "<b>5</b> pose l'écran à l'intérieur de <b>X2</b>.", att: {5:[255,290]} },
      { texte: "<b>2</b> s'écarte vers l'aile droite, loin du ballon. <b>X2</b> est bloquée par l'écran.", att: {2:[420,250]}, def: {X2:[270,280]} },
      { texte: "<b>1</b> fait une passe transversale à <b>2</b>.", ballon: 2 },
      { texte: "Tir à 3 points.", tir: true }
    ]
  },
  "ex-2c1": {
    titre: "Le 2 contre 1", contre: "exercice — transition",
    resume: "La porteuse attaque tout droit pour obliger la défenseuse à choisir.",
    etapes: [
      { texte: "<b>1</b> avec le ballon et <b>2</b>, à partir du milieu. <b>X1</b> protège le panier.", att: {1:[200,460], 2:[380,460]}, def: {X1:[250,150]}, ballon: 1 },
      { texte: "<b>1</b> attaque le panier tout droit. <b>2</b> reste écartée, à la hauteur du panier.", att: {1:[215,230], 2:[400,200]} },
      { texte: "<b>X1</b> vient arrêter <b>1</b> : elle laisse <b>2</b> seule.", att: {1:[225,150]}, def: {X1:[235,120]} },
      { texte: "<b>1</b> passe à <b>2</b>.", ballon: 2, att: {2:[345,110]} },
      { texte: "Lay-up de <b>2</b>.", att: {2:[285,72]}, tir: true }
    ]
  },
  "ex-backdoor": {
    titre: "La coupe porte arrière", contre: "exercice — coupes",
    resume: "Quand la défenseuse refuse la passe trop fort, on coupe dans son dos vers le panier.",
    etapes: [
      { texte: "<b>1</b> au haut avec le ballon. <b>2</b> sur l'aile ; <b>X2</b> la colle, la main dans la ligne de passe.",
        att: {1:[250,330], 2:[420,240]}, def: {X2:[385,255]}, ballon: 1 },
      { texte: "<b>2</b> fait un pas vers le ballon : <b>X2</b> la suit encore plus.", att: {2:[400,270]}, def: {X2:[365,285]} },
      { texte: "<b>2</b> plante le pied et coupe derrière <b>X2</b>, vers le panier.", att: {2:[300,110]}, def: {X2:[350,230]} },
      { texte: "<b>1</b> fait une passe à terre (ou lobée) devant elle.", ballon: 2 },
      { texte: "Lay-up.", att: {2:[275,70]}, tir: true }
    ]
  }
});

/* ====== Paquet 1 : attaque contre l'homme à homme (2026-12-02) ====== */
Object.assign(JEUX, {
 "hh-horns": {
  "titre": "Horns — pick and roll",
  "contre": "contre une défense homme à homme",
  "resume": "Deux grandes aux coudes : l'une pose l'écran pour la meneuse, l'autre s'écarte. Jeu très simple pour commencer une attaque.",
  "etapes": [
   {
    "texte": "Position <b>Horns</b> : <b>4</b> et <b>5</b> aux deux coudes, <b>2</b> et <b>3</b> dans les coins. <b>1</b> a le ballon en haut.",
    "att": {
     "1": [
      250,
      300
     ],
     "4": [
      190,
      190
     ],
     "5": [
      310,
      190
     ],
     "2": [
      460,
      40
     ],
     "3": [
      40,
      40
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X4": [
      203,
      161
     ],
     "X5": [
      297,
      161
     ],
     "X2": [
      428,
      42
     ],
     "X3": [
      72,
      42
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> monte poser un écran à côté de <b>X1</b>, sans bouger.",
    "att": {
     "5": [
      282,
      292
     ]
    },
    "def": {
     "X5": [
      300,
      250
     ]
    }
   },
   {
    "texte": "<b>1</b> dribble en frôlant l'écran : <b>X1</b> est bloquée. <b>X5</b> sort pour arrêter <b>1</b>.",
    "att": {
     "1": [
      345,
      230
     ]
    },
    "def": {
     "X1": [
      262,
      322
     ],
     "X5": [
      340,
      205
     ]
    }
   },
   {
    "texte": "<b>5</b> roule vers le panier. <b>4</b> s'écarte au haut pour faire de la place.",
    "att": {
     "5": [
      275,
      120
     ],
     "4": [
      160,
      295
     ]
    },
    "def": {
     "X1": [
      330,
      202
     ],
     "X4": [
      171,
      265
     ],
     "X5": [
      325,
      200
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>5</b>, seule devant le panier.",
    "att": {},
    "def": {
     "X5": [
      310,
      175
     ]
    },
    "ballon": 5
   },
   {
    "texte": "Lay-up de <b>5</b>.",
    "att": {
     "5": [
      262,
      75
     ]
    },
    "def": {
     "X5": [
      300,
      150
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-ucla": {
  "titre": "La coupe UCLA",
  "contre": "contre une défense homme à homme",
  "resume": "La meneuse passe à l'aile, puis coupe vers le panier en frôlant l'écran de la pivot au coude.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>2</b> à l'aile droite, <b>3</b> à l'aile gauche, <b>5</b> au coude droit, <b>4</b> dans le coin gauche.",
    "att": {
     "1": [
      250,
      300
     ],
     "2": [
      420,
      235
     ],
     "3": [
      80,
      235
     ],
     "5": [
      310,
      190
     ],
     "4": [
      40,
      40
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X2": [
      398,
      212
     ],
     "X3": [
      102,
      212
     ],
     "X5": [
      297,
      161
     ],
     "X4": [
      72,
      42
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> passe à <b>2</b> sur l'aile.",
    "att": {},
    "def": {},
    "ballon": 2
   },
   {
    "texte": "<b>1</b> coupe vers le panier en frôlant <b>5</b> : <b>X1</b> reste coincée derrière l'écran.",
    "att": {
     "1": [
      290,
      110
     ]
    },
    "def": {
     "X1": [
      290,
      235
     ]
    }
   },
   {
    "texte": "<b>2</b> passe à <b>1</b>.",
    "att": {},
    "def": {
     "X1": [
      272,
      84
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Lay-up de <b>1</b>.",
    "att": {
     "1": [
      268,
      72
     ]
    },
    "def": {
     "X1": [
      247,
      48
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-flex": {
  "titre": "Le flex",
  "contre": "contre une défense homme à homme",
  "resume": "Une joueuse traverse sous le panier grâce à l'écran de la pivot au poste bas.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>2</b> à droite en haut, <b>4</b> à l'aile gauche, <b>5</b> au poste bas droit, <b>3</b> dans le coin droit.",
    "att": {
     "1": [
      250,
      300
     ],
     "2": [
      390,
      300
     ],
     "4": [
      80,
      235
     ],
     "5": [
      315,
      95
     ],
     "3": [
      450,
      60
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X2": [
      374,
      272
     ],
     "X4": [
      102,
      212
     ],
     "X5": [
      288,
      77
     ],
     "X3": [
      418,
      59
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> passe à <b>4</b> sur l'aile gauche.",
    "att": {},
    "def": {},
    "ballon": 4
   },
   {
    "texte": "<b>5</b> pose l'écran. <b>3</b> coupe sous le panier en frôlant <b>5</b> : <b>X3</b> reste bloquée.",
    "att": {
     "3": [
      190,
      85
     ]
    },
    "def": {
     "X3": [
      340,
      100
     ]
    }
   },
   {
    "texte": "<b>4</b> passe à <b>3</b> au poste bas gauche.",
    "att": {},
    "def": {
     "X3": [
      218,
      70
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Lay-up de <b>3</b>.",
    "att": {
     "3": [
      225,
      66
     ]
    },
    "def": {
     "X3": [
      253,
      50
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-passe-va": {
  "titre": "Passe et va (5 dehors)",
  "contre": "contre une défense homme à homme",
  "resume": "Les 5 joueuses écartées. On passe, on coupe vers le panier, une autre remplit la place.",
  "etapes": [
   {
    "texte": "Les <b>5 dehors</b> : <b>1</b> en haut avec le ballon, <b>2</b> et <b>3</b> aux ailes, <b>4</b> et <b>5</b> dans les coins.",
    "att": {
     "1": [
      250,
      300
     ],
     "2": [
      420,
      235
     ],
     "3": [
      80,
      235
     ],
     "4": [
      460,
      40
     ],
     "5": [
      40,
      40
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X2": [
      398,
      212
     ],
     "X3": [
      102,
      212
     ],
     "X4": [
      428,
      42
     ],
     "X5": [
      72,
      42
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>.",
    "att": {},
    "def": {},
    "ballon": 2
   },
   {
    "texte": "<b>X1</b> regarde le ballon : <b>1</b> coupe vers le panier dans son dos.",
    "att": {
     "1": [
      275,
      110
     ]
    },
    "def": {
     "X1": [
      320,
      235
     ]
    }
   },
   {
    "texte": "<b>2</b> redonne à <b>1</b>. <b>3</b> monte remplir la place en haut.",
    "att": {
     "3": [
      250,
      300
     ]
    },
    "def": {
     "X1": [
      262,
      81
     ],
     "X3": [
      250,
      268
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Lay-up de <b>1</b>.",
    "att": {
     "1": [
      265,
      72
     ]
    },
    "def": {
     "X1": [
      246,
      46
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-pnr-coin": {
  "titre": "Pick and roll et passe au coin",
  "contre": "contre une défense homme à homme",
  "resume": "Si la défenseuse du coin vient aider sur la joueuse qui roule, la tireuse du coin est seule.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>5</b> près du coude, <b>2</b> et <b>3</b> dans les coins, <b>4</b> à l'aile gauche.",
    "att": {
     "1": [
      250,
      300
     ],
     "5": [
      300,
      220
     ],
     "2": [
      460,
      40
     ],
     "3": [
      40,
      40
     ],
     "4": [
      80,
      235
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X5": [
      291,
      189
     ],
     "X2": [
      428,
      42
     ],
     "X3": [
      72,
      42
     ],
     "X4": [
      102,
      212
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> monte poser l'écran sur <b>X1</b>.",
    "att": {
     "5": [
      282,
      292
     ]
    },
    "def": {
     "X5": [
      298,
      255
     ]
    }
   },
   {
    "texte": "<b>1</b> attaque à droite. <b>X1</b> est bloquée, <b>X5</b> sort sur elle.",
    "att": {
     "1": [
      345,
      225
     ]
    },
    "def": {
     "X1": [
      262,
      322
     ],
     "X5": [
      352,
      200
     ]
    }
   },
   {
    "texte": "<b>5</b> roule vers le panier : <b>X2</b> quitte le coin pour l'arrêter.",
    "att": {
     "5": [
      270,
      115
     ]
    },
    "def": {
     "X1": [
      330,
      197
     ],
     "X5": [
      330,
      190
     ],
     "X2": [
      305,
      115
     ]
    }
   },
   {
    "texte": "<b>1</b> passe dans le coin : <b>2</b> est seule.",
    "att": {},
    "def": {
     "X2": [
      310,
      110
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Tir à 3 points de <b>2</b>.",
    "att": {},
    "def": {
     "X2": [
      400,
      70
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-pick-pop": {
  "titre": "Pick and pop",
  "contre": "contre une défense homme à homme",
  "resume": "La grande pose l'écran puis recule au lieu de rouler : elle tire de loin.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>4</b> (bonne tireuse) près du coude, <b>5</b> au poste bas gauche, <b>2</b> et <b>3</b> dans les coins.",
    "att": {
     "1": [
      250,
      300
     ],
     "4": [
      300,
      220
     ],
     "5": [
      185,
      95
     ],
     "2": [
      460,
      40
     ],
     "3": [
      40,
      40
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X4": [
      291,
      189
     ],
     "X5": [
      212,
      77
     ],
     "X2": [
      428,
      42
     ],
     "X3": [
      72,
      42
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>4</b> pose l'écran sur <b>X1</b>.",
    "att": {
     "4": [
      282,
      292
     ]
    },
    "def": {
     "X4": [
      298,
      255
     ]
    }
   },
   {
    "texte": "<b>1</b> attaque à droite. <b>X4</b> sort pour l'arrêter.",
    "att": {
     "1": [
      350,
      230
     ]
    },
    "def": {
     "X1": [
      262,
      322
     ],
     "X4": [
      340,
      210
     ]
    }
   },
   {
    "texte": "<b>4</b> recule derrière la ligne à 3 points (« pop ») au lieu de rouler.",
    "att": {
     "4": [
      225,
      310
     ]
    },
    "def": {
     "X1": [
      330,
      250
     ],
     "X4": [
      335,
      215
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>4</b>, seule.",
    "att": {},
    "def": {
     "X4": [
      300,
      240
     ]
    },
    "ballon": 4
   },
   {
    "texte": "Tir à 3 points de <b>4</b>.",
    "att": {},
    "def": {
     "X4": [
      260,
      270
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-hand-off": {
  "titre": "Le relais à la main (hand-off)",
  "contre": "contre une défense homme à homme",
  "resume": "La grande donne le ballon de la main à la main à une arrière qui passe tout près d'elle : sa défenseuse se cogne à la grande.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>5</b> près du coude droit, <b>2</b> dans le coin droit, <b>3</b> à l'aile gauche, <b>4</b> dans le coin gauche.",
    "att": {
     "1": [
      250,
      300
     ],
     "5": [
      330,
      220
     ],
     "2": [
      460,
      40
     ],
     "3": [
      80,
      235
     ],
     "4": [
      40,
      40
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X5": [
      316,
      191
     ],
     "X2": [
      428,
      42
     ],
     "X3": [
      102,
      212
     ],
     "X4": [
      72,
      42
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> monte à l'aile droite et reçoit la passe de <b>1</b>.",
    "att": {
     "5": [
      380,
      270
     ]
    },
    "def": {
     "X5": [
      364,
      243
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>2</b> remonte du coin et frôle <b>5</b>, qui lui donne le ballon dans la main.",
    "att": {
     "2": [
      405,
      295
     ]
    },
    "def": {
     "X2": [
      400,
      240
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> attaque le panier : <b>X2</b> est coincée derrière <b>5</b>.",
    "att": {
     "2": [
      305,
      150
     ]
    },
    "def": {
     "X2": [
      385,
      255
     ]
    }
   },
   {
    "texte": "Lay-up de <b>2</b>.",
    "att": {
     "2": [
      270,
      75
     ]
    },
    "def": {
     "X2": [
      350,
      180
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-ascenseur": {
  "titre": "Les portes de l'ascenseur",
  "contre": "contre une défense homme à homme",
  "resume": "Une tireuse passe entre deux coéquipières qui se referment derrière elle comme des portes : sa défenseuse reste coincée.",
  "etapes": [
   {
    "texte": "<b>4</b> et <b>5</b> à la ligne des lancers francs, un trou entre elles. <b>2</b> sous le panier. <b>1</b> avec le ballon, <b>3</b> à l'aile gauche.",
    "att": {
     "1": [
      250,
      300
     ],
     "4": [
      205,
      200
     ],
     "5": [
      295,
      200
     ],
     "2": [
      250,
      80
     ],
     "3": [
      80,
      235
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X4": [
      214,
      169
     ],
     "X5": [
      286,
      169
     ],
     "X2": [
      250,
      60
     ],
     "X3": [
      102,
      212
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> se décale à droite pour faire de la place.",
    "att": {
     "1": [
      380,
      290
     ]
    },
    "def": {
     "X1": [
      365,
      262
     ],
     "X2": [
      250,
      48
     ]
    }
   },
   {
    "texte": "<b>2</b> sprinte vers le haut dans le trou… et les <b>portes se ferment</b> : <b>4</b> et <b>5</b> se collent. <b>X2</b> reste coincée.",
    "att": {
     "2": [
      250,
      285
     ],
     "4": [
      232,
      200
     ],
     "5": [
      268,
      200
     ]
    },
    "def": {
     "X4": [
      236,
      168
     ],
     "X5": [
      264,
      168
     ],
     "X2": [
      250,
      150
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>.",
    "att": {},
    "def": {},
    "ballon": 2
   },
   {
    "texte": "Tir à 3 points de <b>2</b>.",
    "att": {},
    "def": {
     "X2": [
      250,
      155
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-iso": {
  "titre": "L'isolation",
  "contre": "contre une défense homme à homme",
  "resume": "On donne le ballon à notre meilleure joueuse et les autres vident son côté : elle joue un contre un.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>3</b> (notre meilleure) à l'aile gauche, <b>2</b> à l'aile droite, <b>4</b> et <b>5</b> aux postes bas.",
    "att": {
     "1": [
      250,
      300
     ],
     "3": [
      80,
      235
     ],
     "2": [
      420,
      235
     ],
     "4": [
      315,
      95
     ],
     "5": [
      185,
      95
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X3": [
      102,
      212
     ],
     "X2": [
      398,
      212
     ],
     "X4": [
      288,
      77
     ],
     "X5": [
      212,
      77
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> passe à <b>3</b>.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tout le monde <b>vide le côté gauche</b> : <b>3</b> est seule avec <b>X3</b>.",
    "att": {
     "1": [
      360,
      300
     ],
     "5": [
      400,
      70
     ],
     "4": [
      460,
      40
     ]
    },
    "def": {
     "X1": [
      347,
      271
     ],
     "X4": [
      428,
      42
     ],
     "X5": [
      368,
      66
     ]
    }
   },
   {
    "texte": "<b>3</b> attaque par la ligne de fond et passe <b>X3</b>.",
    "att": {
     "3": [
      140,
      95
     ]
    },
    "def": {
     "X3": [
      135,
      140
     ]
    }
   },
   {
    "texte": "Lay-up de <b>3</b>. (Si <b>X5</b> vient aider, <b>5</b> est seule : on lui passe.)",
    "att": {
     "3": [
      210,
      62
     ]
    },
    "def": {
     "X3": [
      170,
      110
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-croise": {
  "titre": "L'écran croisé (pour la pivot)",
  "contre": "contre une défense homme à homme",
  "resume": "Une grande traverse la raquette pour bloquer la défenseuse de la pivot, qui arrive seule au poste bas côté ballon.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>2</b> et <b>3</b> aux ailes, <b>4</b> au poste bas gauche, <b>5</b> au poste bas droit.",
    "att": {
     "1": [
      250,
      300
     ],
     "2": [
      420,
      235
     ],
     "3": [
      80,
      235
     ],
     "4": [
      185,
      95
     ],
     "5": [
      315,
      95
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X2": [
      398,
      212
     ],
     "X3": [
      102,
      212
     ],
     "X4": [
      212,
      77
     ],
     "X5": [
      288,
      77
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> passe à <b>3</b> sur l'aile gauche.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "<b>4</b> traverse la raquette et pose l'écran sur <b>X5</b>.",
    "att": {
     "4": [
      275,
      95
     ]
    },
    "def": {
     "X4": [
      230,
      95
     ]
    }
   },
   {
    "texte": "<b>5</b> passe au-dessus de l'écran et arrive au poste bas gauche. <b>X5</b> est bloquée.",
    "att": {
     "5": [
      190,
      95
     ]
    },
    "def": {
     "X4": [
      240,
      85
     ],
     "X5": [
      305,
      72
     ]
    }
   },
   {
    "texte": "<b>3</b> passe à <b>5</b>.",
    "att": {},
    "def": {
     "X4": [
      245,
      85
     ],
     "X5": [
      295,
      72
     ]
    },
    "ballon": 5
   },
   {
    "texte": "Lay-up de <b>5</b>.",
    "att": {
     "5": [
      222,
      68
     ]
    },
    "def": {
     "X5": [
      275,
      70
     ]
    },
    "tir": true
   }
  ]
 },
 "hh-stagger": {
  "titre": "Le double écran (stagger)",
  "contre": "contre une défense homme à homme",
  "resume": "Deux écrans l'un après l'autre libèrent notre tireuse qui monte du panier vers l'aile.",
  "etapes": [
   {
    "texte": "<b>2</b> (notre tireuse) près du panier à gauche. <b>4</b> et <b>5</b> placées l'une au-dessus de l'autre sur sa route. <b>1</b> avec le ballon, <b>3</b> à l'aile droite.",
    "att": {
     "1": [
      250,
      300
     ],
     "2": [
      150,
      60
     ],
     "4": [
      130,
      130
     ],
     "5": [
      110,
      195
     ],
     "3": [
      420,
      235
     ]
    },
    "def": {
     "X1": [
      250,
      268
     ],
     "X2": [
      175,
      55
     ],
     "X4": [
      157,
      113
     ],
     "X5": [
      132,
      172
     ],
     "X3": [
      398,
      212
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> monte vers l'aile en frôlant <b>4</b> puis <b>5</b>. <b>X2</b> se cogne au premier écran.",
    "att": {
     "2": [
      75,
      255
     ]
    },
    "def": {
     "X2": [
      155,
      115
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>, seule sur l'aile.",
    "att": {},
    "def": {
     "X2": [
      145,
      135
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Tir à 3 points de <b>2</b>.",
    "att": {},
    "def": {
     "X2": [
      120,
      200
     ]
    },
    "tir": true
   }
  ]
 }
});

/* ====== Paquet 2 : fin de match (2026-12-02) ====== */
Object.assign(JEUX, {
 "fdm-cote-retour": {
  "titre": "Remise de côté : le retour à la passeuse",
  "contre": "fin de match",
  "resume": "Après le temps mort, on remet de côté. La passeuse redonne vite le ballon et le reprend tout de suite pour un tir à 3 points.",
  "etapes": [
   {
    "texte": "<b>1</b> remet de côté. <b>5</b> au coude gauche, <b>4</b> au coude droit, <b>2</b> en haut à droite, <b>3</b> dans le coin droit.",
    "att": {
     "1": [
      -6,
      280
     ],
     "5": [
      180,
      195
     ],
     "4": [
      320,
      195
     ],
     "2": [
      400,
      300
     ],
     "3": [
      465,
      40
     ]
    },
    "def": {
     "X1": [
      24,
      280
     ],
     "X5": [
      175,
      165
     ],
     "X4": [
      315,
      165
     ],
     "X2": [
      385,
      270
     ],
     "X3": [
      440,
      45
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> monte vers le ballon et reçoit la remise.",
    "att": {
     "5": [
      110,
      270
     ]
    },
    "def": {
     "X5": [
      125,
      245
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>1</b> entre sur le terrain. <b>4</b> pose un écran sur <b>X1</b>.",
    "att": {
     "1": [
      40,
      250
     ],
     "4": [
      70,
      215
     ]
    },
    "def": {
     "X1": [
      70,
      245
     ],
     "X4": [
      110,
      200
     ]
    }
   },
   {
    "texte": "<b>1</b> frôle l'écran et file en haut. <b>5</b> lui remet le ballon en main.",
    "att": {
     "1": [
      150,
      330
     ]
    },
    "def": {
     "X1": [
      85,
      235
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>X1</b> est restée derrière l'écran : <b>1</b> tire à 3 points.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "fdm-cote-lob": {
  "titre": "Remise de côté : le lob derrière",
  "contre": "fin de match",
  "resume": "Quand la défenseuse de la grande se place devant elle pour bloquer la passe, un écran dans son dos libère la grande sous le panier.",
  "etapes": [
   {
    "texte": "<b>1</b> remet de côté. <b>5</b> au coude gauche, <b>2</b> en haut, <b>4</b> près du panier à droite, <b>3</b> à l'aile droite.",
    "att": {
     "1": [
      -6,
      280
     ],
     "5": [
      180,
      195
     ],
     "2": [
      250,
      280
     ],
     "4": [
      320,
      80
     ],
     "3": [
      450,
      230
     ]
    },
    "def": {
     "X1": [
      24,
      280
     ],
     "X5": [
      160,
      215
     ],
     "X2": [
      250,
      245
     ],
     "X4": [
      290,
      100
     ],
     "X3": [
      420,
      210
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>X5</b> se met devant <b>5</b> pour bloquer la passe. <b>4</b> part dans le coin pour vider le panier.",
    "att": {
     "4": [
      470,
      40
     ]
    },
    "def": {
     "X4": [
      440,
      50
     ]
    }
   },
   {
    "texte": "<b>2</b> pose un écran <b>dans le dos</b> de <b>X5</b>.",
    "att": {
     "2": [
      185,
      165
     ]
    },
    "def": {
     "X2": [
      215,
      190
     ]
    }
   },
   {
    "texte": "<b>5</b> se retourne et file au panier. <b>X5</b> est bloquée.",
    "att": {
     "5": [
      235,
      75
     ]
    },
    "def": {
     "X5": [
      175,
      195
     ]
    }
   },
   {
    "texte": "<b>1</b> lance un lob haut, au-dessus des défenseuses.",
    "att": {},
    "def": {},
    "ballon": 5
   },
   {
    "texte": "<b>5</b> attrape et marque tout de suite.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "fdm-fond-coin": {
  "titre": "Remise sous le panier : 3 points du coin",
  "contre": "fin de match",
  "resume": "Départ en carré. La tireuse descend dans le coin grâce à un écran, tout près de la passeuse : passe courte, tir à 3 points.",
  "etapes": [
   {
    "texte": "<b>1</b> remet sous le panier. Carré : <b>4</b> et <b>5</b> près du panier, <b>2</b> et <b>3</b> aux coudes. <b>3</b> est notre tireuse.",
    "att": {
     "1": [
      315,
      -20
     ],
     "2": [
      190,
      190
     ],
     "3": [
      310,
      190
     ],
     "4": [
      310,
      75
     ],
     "5": [
      190,
      75
     ]
    },
    "def": {
     "X1": [
      300,
      12
     ],
     "X2": [
      200,
      165
     ],
     "X3": [
      300,
      165
     ],
     "X4": [
      288,
      98
     ],
     "X5": [
      212,
      98
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>4</b> monte poser un écran sur <b>X3</b>. <b>2</b> recule en haut pour la sécurité.",
    "att": {
     "4": [
      335,
      160
     ],
     "2": [
      250,
      300
     ]
    },
    "def": {
     "X4": [
      310,
      130
     ],
     "X2": [
      250,
      268
     ]
    }
   },
   {
    "texte": "<b>3</b> frôle l'écran et descend dans le coin droit. <b>X3</b> est bloquée.",
    "att": {
     "3": [
      465,
      40
     ]
    },
    "def": {
     "X3": [
      345,
      135
     ]
    }
   },
   {
    "texte": "Passe courte de <b>1</b> à <b>3</b>.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tir à 3 points de <b>3</b>. Si <b>X4</b> change de joueuse, <b>4</b> roule au panier.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "fdm-cote-escalier": {
  "titre": "Remise de côté : le double écran",
  "contre": "fin de match",
  "resume": "La tireuse part de sous le panier et passe deux écrans de suite pour recevoir seule à 3 points.",
  "etapes": [
   {
    "texte": "<b>1</b> remet de côté. <b>3</b> (la tireuse) sous le panier à droite. <b>5</b> au milieu de la raquette, <b>4</b> au coude gauche, <b>2</b> à l'aile droite.",
    "att": {
     "1": [
      -6,
      280
     ],
     "3": [
      300,
      60
     ],
     "5": [
      250,
      130
     ],
     "4": [
      180,
      195
     ],
     "2": [
      440,
      250
     ]
    },
    "def": {
     "X1": [
      24,
      280
     ],
     "X3": [
      280,
      80
     ],
     "X5": [
      250,
      100
     ],
     "X4": [
      190,
      165
     ],
     "X2": [
      410,
      230
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>3</b> passe derrière l'écran de <b>5</b>. <b>X3</b> se cogne à l'écran.",
    "att": {
     "3": [
      205,
      120
     ]
    },
    "def": {
     "X3": [
      270,
      110
     ]
    }
   },
   {
    "texte": "<b>4</b> pose le 2e écran. <b>3</b> continue et sort à 3 points en haut à gauche.",
    "att": {
     "4": [
      165,
      235
     ],
     "3": [
      140,
      300
     ]
    },
    "def": {
     "X3": [
      210,
      150
     ],
     "X4": [
      185,
      205
     ]
    }
   },
   {
    "texte": "Passe de <b>1</b> à <b>3</b>, seule.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tir à 3 points de <b>3</b>.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "fdm-marteau": {
  "titre": "Le marteau (3 points du coin)",
  "contre": "fin de match",
  "resume": "La meneuse fonce sur la ligne de fond. Pendant que la défense l'aide, un écran libère la tireuse de l'autre côté.",
  "etapes": [
   {
    "texte": "<b>1</b> à l'aile droite avec le ballon. <b>2</b> dans le coin gauche, <b>4</b> près du panier à gauche, <b>3</b> à l'aile gauche, <b>5</b> au coude droit.",
    "att": {
     "1": [
      420,
      240
     ],
     "2": [
      40,
      40
     ],
     "4": [
      150,
      95
     ],
     "3": [
      90,
      270
     ],
     "5": [
      320,
      195
     ]
    },
    "def": {
     "X1": [
      395,
      215
     ],
     "X2": [
      70,
      50
     ],
     "X4": [
      175,
      90
     ],
     "X3": [
      110,
      240
     ],
     "X5": [
      300,
      170
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> fonce au panier par la ligne de fond. <b>X5</b> vient l'aider, <b>X2</b> se rapproche aussi.",
    "att": {
     "1": [
      360,
      75
     ]
    },
    "def": {
     "X1": [
      390,
      110
     ],
     "X5": [
      320,
      90
     ],
     "X2": [
      115,
      70
     ]
    }
   },
   {
    "texte": "<b>4</b> pose un écran sur <b>X2</b> (le « marteau »). <b>2</b> s'écarte vers l'aile.",
    "att": {
     "4": [
      100,
      75
     ],
     "2": [
      40,
      150
     ]
    },
    "def": {
     "X2": [
      120,
      80
     ],
     "X4": [
      150,
      95
     ]
    }
   },
   {
    "texte": "<b>1</b> passe par-dessus la défense à <b>2</b>, seule.",
    "att": {},
    "def": {},
    "ballon": 2
   },
   {
    "texte": "Tir à 3 points de <b>2</b>.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "fdm-isolation": {
  "titre": "Dernière attaque : l'isolation",
  "contre": "fin de match",
  "resume": "On donne le ballon à notre meilleure joueuse, les autres s'écartent. Elle attaque quand il reste environ 8 secondes.",
  "etapes": [
   {
    "texte": "<b>1</b> (notre meilleure joueuse) en haut. Les 4 autres s'écartent loin : deux dans les coins, deux sur les côtés.",
    "att": {
     "1": [
      250,
      330
     ],
     "2": [
      40,
      40
     ],
     "3": [
      460,
      40
     ],
     "4": [
      60,
      240
     ],
     "5": [
      440,
      240
     ]
    },
    "def": {
     "X1": [
      250,
      295
     ],
     "X2": [
      70,
      55
     ],
     "X3": [
      430,
      55
     ],
     "X4": [
      90,
      220
     ],
     "X5": [
      410,
      220
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> dribble sur place et regarde le chrono. On attaque à <b>8 secondes</b> : assez pour tirer, trop peu pour que l'autre équipe réponde.",
    "att": {},
    "def": {}
   },
   {
    "texte": "<b>1</b> attaque vers la droite. <b>X3</b> quitte le coin pour l'aider.",
    "att": {
     "1": [
      330,
      150
     ]
    },
    "def": {
     "X1": [
      305,
      130
     ],
     "X3": [
      345,
      95
     ]
    }
   },
   {
    "texte": "<b>3</b> est seule dans le coin : <b>1</b> lui passe. Si personne n'aide, <b>1</b> va au panier.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tir de <b>3</b> dans le coin.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "fdm-pnr-ecarte": {
  "titre": "Dernière attaque : pick and roll écarté",
  "contre": "fin de match",
  "resume": "Une grande pose l'écran pour la meneuse, les trois autres attendent loin à 3 points. On lit la défense : lay-up, passe à la grande ou passe au coin.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut. <b>2</b> et <b>3</b> dans les coins, <b>4</b> à l'aile gauche, <b>5</b> au haut à droite.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      40,
      40
     ],
     "3": [
      460,
      40
     ],
     "4": [
      55,
      250
     ],
     "5": [
      330,
      270
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      70,
      55
     ],
     "X3": [
      430,
      55
     ],
     "X4": [
      85,
      230
     ],
     "X5": [
      320,
      240
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> pose un écran à côté de <b>X1</b>.",
    "att": {
     "5": [
      280,
      290
     ]
    },
    "def": {
     "X5": [
      300,
      255
     ]
    }
   },
   {
    "texte": "<b>1</b> part à droite en frôlant l'écran. <b>X5</b> sort pour l'arrêter.",
    "att": {
     "1": [
      360,
      230
     ]
    },
    "def": {
     "X1": [
      265,
      315
     ],
     "X5": [
      350,
      205
     ]
    }
   },
   {
    "texte": "<b>5</b> roule au panier. <b>X3</b> quitte le coin pour arrêter <b>5</b>.",
    "att": {
     "5": [
      270,
      110
     ]
    },
    "def": {
     "X3": [
      320,
      95
     ],
     "X5": [
      340,
      200
     ]
    }
   },
   {
    "texte": "<b>3</b> est seule dans le coin : <b>1</b> lui passe.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tir à 3 points de <b>3</b>.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "fdm-garder-ballon": {
  "titre": "On mène : les 4 coins",
  "contre": "fin de match",
  "resume": "On écarte tout le terrain et on fait circuler le ballon pour user le chrono des 24 secondes. On ne tire que si c'est un lay-up seule.",
  "etapes": [
   {
    "texte": "<b>1</b> au milieu avec le ballon. <b>2</b> et <b>3</b> en haut près de la ligne du milieu, <b>4</b> et <b>5</b> dans les coins du bas.",
    "att": {
     "1": [
      250,
      260
     ],
     "2": [
      50,
      420
     ],
     "3": [
      450,
      420
     ],
     "4": [
      40,
      40
     ],
     "5": [
      460,
      40
     ]
    },
    "def": {
     "X1": [
      250,
      225
     ],
     "X2": [
      80,
      395
     ],
     "X3": [
      420,
      395
     ],
     "X4": [
      70,
      60
     ],
     "X5": [
      430,
      60
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à <b>2</b>. <b>1</b> reste au milieu pour la reprendre.",
    "att": {},
    "def": {
     "X2": [
      70,
      400
     ],
     "X1": [
      230,
      270
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> redonne à <b>1</b>. On protège le ballon : pas de dribble inutile, pas de passe risquée.",
    "att": {},
    "def": {
     "X1": [
      250,
      290
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>X5</b> monte trop pour couper la passe. <b>5</b> coupe dans son dos vers le panier.",
    "att": {
     "5": [
      275,
      80
     ]
    },
    "def": {
     "X5": [
      380,
      150
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>5</b>, seule : lay-up facile.",
    "att": {},
    "def": {},
    "ballon": 5
   },
   {
    "texte": "Lay-up de <b>5</b>. Sinon, on ressort le ballon et on recommence.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "fdm-defense-3pts": {
  "titre": "Défense : on mène de 3 points",
  "contre": "fin de match",
  "resume": "Le seul danger est le tir à 3 points. On colle les tireuses, on change sur les écrans et on laisse le lay-up si il le faut.",
  "etapes": [
   {
    "texte": "L'autre équipe attaque (ronds jaunes), il reste peu de temps. Nous défendons (carrés foncés).",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      40,
      40
     ],
     "3": [
      460,
      40
     ],
     "4": [
      130,
      230
     ],
     "5": [
      370,
      230
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      60,
      55
     ],
     "X3": [
      440,
      55
     ],
     "X4": [
      150,
      210
     ],
     "X5": [
      350,
      210
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> pose un écran pour libérer <b>3</b>.",
    "att": {
     "5": [
      420,
      90
     ]
    },
    "def": {
     "X5": [
      390,
      110
     ]
    }
   },
   {
    "texte": "On <b>change</b> : <b>X5</b> saute sur <b>3</b>, <b>X3</b> prend <b>5</b>. <b>3</b> n'est jamais seule.",
    "att": {
     "3": [
      440,
      230
     ]
    },
    "def": {
     "X5": [
      425,
      210
     ],
     "X3": [
      400,
      85
     ]
    }
   },
   {
    "texte": "La passe va à <b>3</b> : <b>X5</b> est déjà là, la main levée. Pas de tir à 3 points.",
    "att": {},
    "def": {
     "X5": [
      432,
      218
     ]
    },
    "ballon": 3
   },
   {
    "texte": "<b>3</b> doit dribbler vers le panier. Un panier à 2 points ne suffit pas à l'autre équipe.",
    "att": {
     "3": [
      330,
      110
     ]
    },
    "def": {
     "X5": [
      350,
      140
     ],
     "X3": [
      400,
      85
     ]
    },
    "tir": true
   }
  ]
 },
 "fdm-passe-longue": {
  "titre": "Moins de 4 secondes : la passe longue",
  "contre": "fin de match",
  "resume": "Remise en jeu sous le panier de l'autre équipe, tout le terrain à traverser. Une grande attrape la passe longue et remet tout de suite à une coupeuse.",
  "etapes": [
   {
    "texte": "<b>1</b> (bon bras) remet sous l'autre panier. <b>5</b> (la plus grande) au milieu, <b>2</b> et <b>3</b> sur les côtés, <b>4</b> près de <b>1</b>.",
    "att": {
     "1": [
      300,
      958
     ],
     "5": [
      250,
      700
     ],
     "2": [
      110,
      760
     ],
     "3": [
      390,
      760
     ],
     "4": [
      250,
      860
     ]
    },
    "def": {
     "X1": [
      300,
      915
     ],
     "X5": [
      250,
      640
     ],
     "X2": [
      130,
      700
     ],
     "X3": [
      370,
      700
     ],
     "X4": [
      250,
      820
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Au signal, <b>5</b> sprinte jusqu'à la ligne à 3 points d'en face. <b>2</b> et <b>3</b> courent aussi vers notre panier.",
    "att": {
     "5": [
      250,
      320
     ],
     "2": [
      90,
      360
     ],
     "3": [
      410,
      360
     ]
    },
    "def": {
     "X5": [
      250,
      380
     ],
     "X2": [
      110,
      420
     ],
     "X3": [
      390,
      420
     ]
    }
   },
   {
    "texte": "<b>1</b> lance la passe longue, haute, vers <b>5</b>.",
    "att": {},
    "def": {
     "X5": [
      250,
      350
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>5</b> attrape en sautant. <b>2</b> coupe vers le panier.",
    "att": {
     "2": [
      200,
      100
     ]
    },
    "def": {
     "X2": [
      150,
      220
     ]
    }
   },
   {
    "texte": "<b>5</b> passe à <b>2</b> sans dribbler.",
    "att": {},
    "def": {},
    "ballon": 2
   },
   {
    "texte": "Lay-up de <b>2</b> avant la sirène.",
    "att": {},
    "def": {},
    "tir": true
   }
  ],
  "terrain": "complet"
 }
});

/* ====== Paquet 3 : notre défense a un problème (2026-12-02) ====== */
Object.assign(JEUX, {
 "def-aide-recup": {
  "titre": "Aider, puis revenir",
  "contre": "défense : elles nous battent en 1 contre 1",
  "nous": "def",
  "resume": "Quand une coéquipière se fait battre, la plus proche du panier vient l'aider. Puis tout le monde revient à sa joueuse.",
  "etapes": [
   {
    "texte": "Ballon à l'aile droite (<b>2</b>). Les défenseuses loin du ballon (<b>X3</b>, <b>X5</b>) se placent <b>dans la raquette</b>, prêtes à aider.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      285,
      295
     ],
     "X2": [
      405,
      215
     ],
     "X3": [
      165,
      195
     ],
     "X4": [
      430,
      65
     ],
     "X5": [
      185,
      85
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> bat <b>X2</b> et fonce vers le panier.",
    "att": {
     "2": [
      330,
      110
     ]
    },
    "def": {
     "X2": [
      385,
      165
     ]
    }
   },
   {
    "texte": "<b>X5</b> glisse dans la raquette et coupe la route : c'est <b>l'aide</b>. <b>X3</b> descend surveiller <b>5</b>.",
    "att": {},
    "def": {
     "X5": [
      300,
      85
     ],
     "X3": [
      120,
      110
     ]
    }
   },
   {
    "texte": "<b>2</b> passe à <b>5</b> dans le coin. <b>X3</b> sort sur elle, la main levée.",
    "att": {},
    "def": {
     "X3": [
      75,
      65
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>X5</b> revient au milieu, <b>X2</b> rattrape <b>2</b>. Chacune a retrouvé une joueuse : pas de tir facile.",
    "att": {},
    "def": {
     "X5": [
      200,
      95
     ],
     "X2": [
      315,
      130
     ]
    }
   }
  ]
 },
 "def-closeout": {
  "titre": "Sortir sur la tireuse",
  "contre": "défense : elles nous battent en 1 contre 1",
  "nous": "def",
  "resume": "Quand le ballon arrive à notre joueuse, on court vite, puis on finit en petits pas, la main levée, sans sauter.",
  "etapes": [
   {
    "texte": "Ballon en haut (<b>1</b>). <b>X3</b> aide au milieu, loin de <b>3</b>.",
    "att": {
     "1": [
      250,
      320
     ],
     "3": [
      70,
      240
     ],
     "2": [
      430,
      240
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X3": [
      160,
      200
     ],
     "X2": [
      405,
      215
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à <b>3</b>. <b>X3</b> part en courant <b>pendant que le ballon vole</b>.",
    "att": {},
    "def": {
     "X3": [
      110,
      222
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Les derniers pas : <b>petits pas</b>, fesses basses, <b>main levée</b> devant le ballon. On ne saute pas.",
    "att": {},
    "def": {
     "X3": [
      95,
      225
     ]
    }
   },
   {
    "texte": "<b>3</b> ne peut pas tirer, elle dribble : <b>X3</b> reste devant elle et la pousse vers l'aide.",
    "att": {
     "3": [
      120,
      150
     ]
    },
    "def": {
     "X3": [
      140,
      128
     ]
    }
   }
  ]
 },
 "def-ligne-de-fond": {
  "titre": "Fermer le milieu",
  "contre": "défense : elles nous battent en 1 contre 1",
  "nous": "def",
  "resume": "On empêche la porteuse d'aller au milieu, là où toutes ses coéquipières peuvent l'aider. On l'envoie vers la ligne de fond, où une aide l'attend.",
  "etapes": [
   {
    "texte": "<b>X2</b> se place un peu <b>du côté du milieu</b> de <b>2</b>.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      285,
      295
     ],
     "X2": [
      395,
      225
     ],
     "X3": [
      165,
      195
     ],
     "X4": [
      430,
      65
     ],
     "X5": [
      185,
      85
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> ne peut pas aller au milieu : elle part vers la ligne de fond. <b>X2</b> glisse avec elle.",
    "att": {
     "2": [
      440,
      120
     ]
    },
    "def": {
     "X2": [
      415,
      110
     ]
    }
   },
   {
    "texte": "<b>X5</b> arrive pour l'arrêter près de la ligne de fond : <b>2</b> est coincée entre deux défenseuses et la ligne.",
    "att": {},
    "def": {
     "X5": [
      380,
      75
     ]
    }
   },
   {
    "texte": "<b>2</b> doit repasser en arrière à <b>1</b>. Tout le monde revient à sa place.",
    "att": {},
    "def": {
     "X5": [
      190,
      85
     ],
     "X2": [
      405,
      140
     ]
    },
    "ballon": 1
   }
  ]
 },
 "def-pnr-changer": {
  "titre": "Changer de joueuse",
  "contre": "défense : leur pick and roll fait mal",
  "nous": "def",
  "resume": "Sur l'écran, les deux défenseuses s'échangent leurs joueuses. Simple et sûr quand elles ont à peu près la même taille.",
  "etapes": [
   {
    "texte": "<b>1</b> a le ballon en haut, <b>5</b> vient poser un écran.",
    "att": {
     "1": [
      250,
      320
     ],
     "5": [
      330,
      270
     ],
     "2": [
      440,
      230
     ],
     "3": [
      60,
      240
     ],
     "4": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X5": [
      315,
      240
     ],
     "X2": [
      415,
      205
     ],
     "X3": [
      150,
      200
     ],
     "X4": [
      150,
      80
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> s'arrête à côté de <b>X1</b>. <b>X5</b> crie : « <b>Change !</b> »",
    "att": {
     "5": [
      282,
      292
     ]
    },
    "def": {
     "X5": [
      305,
      262
     ]
    }
   },
   {
    "texte": "<b>1</b> passe l'écran : <b>X5</b> saute devant elle. <b>X1</b> prend <b>5</b>.",
    "att": {
     "1": [
      350,
      240
     ]
    },
    "def": {
     "X5": [
      335,
      215
     ],
     "X1": [
      270,
      270
     ]
    }
   },
   {
    "texte": "<b>5</b> roule vers le panier : <b>X1</b> court <b>devant elle</b>, du côté du panier.",
    "att": {
     "5": [
      280,
      140
     ]
    },
    "def": {
     "X1": [
      272,
      115
     ],
     "X5": [
      335,
      215
     ]
    }
   },
   {
    "texte": "Personne n'est seule : <b>1</b> doit repasser le ballon.",
    "att": {},
    "def": {},
    "ballon": 2
   }
  ]
 },
 "def-pnr-sortir": {
  "titre": "Sortir fort sur la porteuse",
  "contre": "défense : leur pick and roll fait mal",
  "nous": "def",
  "resume": "La défenseuse de la grande sort très fort devant la porteuse pour la faire reculer, le temps que sa coéquipière revienne.",
  "etapes": [
   {
    "texte": "<b>1</b> a le ballon, <b>5</b> vient poser l'écran.",
    "att": {
     "1": [
      250,
      320
     ],
     "5": [
      330,
      270
     ],
     "2": [
      440,
      230
     ],
     "3": [
      60,
      240
     ],
     "4": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X5": [
      315,
      240
     ],
     "X2": [
      415,
      205
     ],
     "X3": [
      150,
      200
     ],
     "X4": [
      150,
      80
     ]
    },
    "ballon": 1
   },
   {
    "texte": "L'écran est posé à côté de <b>X1</b>.",
    "att": {
     "5": [
      282,
      292
     ]
    },
    "def": {
     "X5": [
      305,
      262
     ]
    }
   },
   {
    "texte": "<b>1</b> passe l'écran. <b>X5</b> sort <b>très fort</b> devant elle : <b>1</b> doit s'écarter loin du panier. <b>X1</b> passe <b>par-dessus</b> l'écran.",
    "att": {
     "1": [
      360,
      260
     ]
    },
    "def": {
     "X5": [
      365,
      225
     ],
     "X1": [
      310,
      290
     ]
    }
   },
   {
    "texte": "<b>X1</b> a rattrapé <b>1</b>. <b>X5</b> retourne vite sur <b>5</b>, qui roule. <b>X4</b> l'aide un instant.",
    "att": {
     "5": [
      280,
      150
     ]
    },
    "def": {
     "X1": [
      350,
      235
     ],
     "X5": [
      290,
      175
     ],
     "X4": [
      230,
      110
     ]
    }
   },
   {
    "texte": "Tout le monde a retrouvé sa joueuse.",
    "att": {},
    "def": {
     "X5": [
      275,
      125
     ],
     "X4": [
      150,
      80
     ]
    },
    "ballon": 2
   }
  ]
 },
 "def-pnr-en-bas": {
  "titre": "Rester en bas",
  "contre": "défense : leur pick and roll fait mal",
  "nous": "def",
  "resume": "La grande défenseuse recule près du panier. On laisse un tir à 2 points de loin, mais on ferme le lay-up.",
  "etapes": [
   {
    "texte": "<b>1</b> a le ballon, <b>5</b> vient poser l'écran.",
    "att": {
     "1": [
      250,
      320
     ],
     "5": [
      330,
      270
     ],
     "2": [
      440,
      230
     ],
     "3": [
      60,
      240
     ],
     "4": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X5": [
      315,
      240
     ],
     "X2": [
      415,
      205
     ],
     "X3": [
      150,
      200
     ],
     "X4": [
      150,
      80
     ]
    },
    "ballon": 1
   },
   {
    "texte": "L'écran est posé. <b>X5</b> recule près de la ligne des lancers francs.",
    "att": {
     "5": [
      282,
      292
     ]
    },
    "def": {
     "X5": [
      290,
      175
     ]
    }
   },
   {
    "texte": "<b>1</b> passe l'écran et fonce. <b>X1</b> court derrière elle, collée.",
    "att": {
     "1": [
      330,
      210
     ]
    },
    "def": {
     "X1": [
      345,
      240
     ],
     "X5": [
      295,
      165
     ]
    }
   },
   {
    "texte": "<b>X5</b> est entre <b>1</b> et le panier : pas de lay-up. <b>X1</b> revient sur <b>1</b>. <b>5</b> roule, mais <b>X5</b> est déjà en bas.",
    "att": {
     "5": [
      300,
      230
     ]
    },
    "def": {
     "X1": [
      330,
      225
     ],
     "X5": [
      300,
      150
     ]
    }
   },
   {
    "texte": "<b>1</b> doit tirer de loin, avec une main devant elle.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "def-poste-devant": {
  "titre": "Jouer devant la grande",
  "contre": "défense : leur grande domine sous le panier",
  "nous": "def",
  "resume": "On se place entre le ballon et leur grande : elle ne peut pas recevoir. Une coéquipière derrière surveille le lob.",
  "etapes": [
   {
    "texte": "Leur grande (<b>5</b>) se place près du panier. Le ballon est en haut.",
    "att": {
     "1": [
      250,
      320
     ],
     "3": [
      75,
      230
     ],
     "5": [
      175,
      85
     ],
     "2": [
      430,
      240
     ],
     "4": [
      455,
      45
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X3": [
      100,
      210
     ],
     "X5": [
      190,
      110
     ],
     "X2": [
      405,
      215
     ],
     "X4": [
      330,
      80
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à <b>3</b>. <b>X5</b> passe <b>devant</b> <b>5</b>, entre elle et le ballon.",
    "att": {},
    "def": {
     "X5": [
      150,
      115
     ],
     "X3": [
      95,
      205
     ]
    },
    "ballon": 3
   },
   {
    "texte": "<b>X4</b> quitte le côté vide et se met <b>derrière</b> <b>5</b> : si le lob arrive, elle est là.",
    "att": {},
    "def": {
     "X4": [
      215,
      60
     ]
    }
   },
   {
    "texte": "<b>3</b> n'a pas de passe vers le panier : elle repasse à <b>1</b>. On a gagné.",
    "att": {},
    "def": {
     "X5": [
      190,
      110
     ],
     "X4": [
      330,
      80
     ],
     "X3": [
      100,
      210
     ]
    },
    "ballon": 1
   }
  ]
 },
 "def-poste-double": {
  "titre": "La prise à deux sur la grande",
  "contre": "défense : leur grande domine sous le panier",
  "nous": "def",
  "resume": "Quand leur grande reçoit près du panier, une deuxième défenseuse vient l'enfermer. Les autres couvrent les passes.",
  "etapes": [
   {
    "texte": "<b>3</b> passe à leur grande (<b>5</b>) près du panier.",
    "att": {
     "1": [
      250,
      320
     ],
     "3": [
      75,
      230
     ],
     "5": [
      175,
      85
     ],
     "2": [
      430,
      240
     ],
     "4": [
      455,
      45
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X3": [
      100,
      210
     ],
     "X5": [
      190,
      110
     ],
     "X2": [
      405,
      215
     ],
     "X4": [
      330,
      80
     ]
    },
    "ballon": 3
   },
   {
    "texte": "<b>5</b> reçoit, dos au panier. <b>X5</b> est derrière elle.",
    "att": {},
    "def": {},
    "ballon": 5
   },
   {
    "texte": "<b>X3</b> lâche <b>3</b> et vient enfermer <b>5</b> avec <b>X5</b> : les bras en l'air, sans toucher.",
    "att": {},
    "def": {
     "X3": [
      160,
      125
     ],
     "X5": [
      200,
      100
     ]
    }
   },
   {
    "texte": "<b>X1</b> se place entre <b>1</b> et <b>3</b>, prête pour la passe qui sort. <b>X4</b> protège le panier.",
    "att": {},
    "def": {
     "X1": [
      170,
      270
     ],
     "X4": [
      255,
      80
     ]
    }
   },
   {
    "texte": "<b>5</b> ressort vers <b>3</b> : <b>X1</b> sort dessus, <b>X3</b> remonte sur <b>1</b>. Tout le monde a retrouvé une joueuse.",
    "att": {},
    "def": {
     "X1": [
      112,
      200
     ],
     "X3": [
      250,
      270
     ],
     "X5": [
      190,
      110
     ],
     "X4": [
      330,
      80
     ]
    },
    "ballon": 3
   }
  ]
 },
 "def-tireuse-refuser": {
  "titre": "Refuser la passe à la tireuse",
  "contre": "défense : leur tireuse est en feu",
  "nous": "def",
  "resume": "On se place dans la ligne de passe, la main devant : la tireuse ne reçoit pas le ballon. Si elle coupe dans notre dos, on se retourne et on la suit.",
  "etapes": [
   {
    "texte": "<b>2</b> est leur tireuse. <b>X2</b> met <b>la main et un pied</b> dans la ligne de passe.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      385,
      255
     ],
     "X3": [
      165,
      195
     ],
     "X4": [
      430,
      65
     ],
     "X5": [
      185,
      85
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> coupe dans le dos de <b>X2</b>, vers le panier. <b>X2</b> tourne la tête vers elle et la suit.",
    "att": {
     "2": [
      300,
      75
     ]
    },
    "def": {
     "X2": [
      315,
      110
     ]
    }
   },
   {
    "texte": "<b>X5</b> est déjà dans la raquette : la passe est fermée. <b>2</b> ressort à l'aile.",
    "att": {
     "2": [
      440,
      250
     ]
    },
    "def": {
     "X2": [
      395,
      260
     ],
     "X5": [
      230,
      95
     ]
    }
   },
   {
    "texte": "<b>X2</b> est encore dans la ligne de passe. <b>1</b> doit passer ailleurs.",
    "att": {},
    "def": {
     "X5": [
      185,
      85
     ]
    },
    "ballon": 3
   }
  ]
 },
 "def-tireuse-ecran": {
  "titre": "Suivre la tireuse dans les écrans",
  "contre": "défense : leur tireuse est en feu",
  "nous": "def",
  "resume": "Quand la tireuse sort d'un écran, on passe par-dessus, collée à elle, comme son ombre. On ne passe jamais en dessous.",
  "etapes": [
   {
    "texte": "<b>2</b>, la tireuse, est dans le coin. <b>4</b> va lui poser un écran.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      460,
      45
     ],
     "4": [
      330,
      200
     ],
     "3": [
      70,
      240
     ],
     "5": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      430,
      60
     ],
     "X4": [
      320,
      170
     ],
     "X3": [
      165,
      195
     ],
     "X5": [
      185,
      85
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>4</b> pose l'écran. <b>X2</b> reste <b>collée</b> à <b>2</b>, dans son dos.",
    "att": {
     "4": [
      410,
      130
     ]
    },
    "def": {
     "X4": [
      380,
      120
     ],
     "X2": [
      445,
      75
     ]
    }
   },
   {
    "texte": "<b>2</b> sort à l'aile. <b>X2</b> passe <b>par-dessus</b> l'écran, sur ses talons. <b>X4</b> gêne <b>2</b> une seconde.",
    "att": {
     "2": [
      430,
      250
     ]
    },
    "def": {
     "X2": [
      420,
      215
     ],
     "X4": [
      400,
      175
     ]
    }
   },
   {
    "texte": "La passe arrive : <b>X2</b> est là, la main levée. Pas de tir.",
    "att": {},
    "def": {
     "X2": [
      410,
      225
     ],
     "X4": [
      330,
      160
     ]
    },
    "ballon": 2
   }
  ]
 },
 "def-rebond-boxer": {
  "titre": "Boxer pour le rebond",
  "contre": "défense : elles prennent tous les rebonds",
  "nous": "def",
  "resume": "Au tir, chacune trouve sa joueuse, la touche et se met entre elle et le panier, le dos contre elle. Ensuite seulement, on va chercher le ballon.",
  "etapes": [
   {
    "texte": "L'autre équipe attaque.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      330,
      110
     ],
     "5": [
      170,
      110
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      405,
      215
     ],
     "X3": [
      100,
      215
     ],
     "X4": [
      310,
      135
     ],
     "X5": [
      190,
      135
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> tire.",
    "att": {},
    "def": {},
    "tir": true
   },
   {
    "texte": "<b>On boxe</b> : chacune se retourne, touche sa joueuse, et se met entre elle et le panier, le dos contre elle.",
    "att": {
     "1": [
      250,
      290
     ],
     "2": [
      400,
      200
     ],
     "3": [
      100,
      200
     ],
     "4": [
      320,
      130
     ],
     "5": [
      180,
      130
     ]
    },
    "def": {
     "X1": [
      250,
      250
     ],
     "X2": [
      380,
      180
     ],
     "X3": [
      120,
      180
     ],
     "X4": [
      305,
      108
     ],
     "X5": [
      195,
      108
     ]
    }
   },
   {
    "texte": "Leurs joueuses sont bloquées loin du panier : le rebond est pour nous.",
    "att": {},
    "def": {
     "X4": [
      290,
      85
     ],
     "X5": [
      215,
      85
     ]
    }
   }
  ]
 },
 "def-dans-le-dos": {
  "titre": "Voir le ballon et sa joueuse",
  "contre": "défense : elles coupent dans notre dos",
  "nous": "def",
  "resume": "Loin du ballon, on se place pour voir en même temps le ballon et sa joueuse (les bras pointés vers les deux). Si elle coupe, on lui barre la route.",
  "etapes": [
   {
    "texte": "Ballon à l'aile droite. <b>X3</b> est loin du ballon : elle se place dans la raquette, un bras vers le ballon, un bras vers <b>3</b>.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      285,
      295
     ],
     "X2": [
      405,
      215
     ],
     "X3": [
      165,
      195
     ],
     "X4": [
      430,
      65
     ],
     "X5": [
      185,
      85
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>3</b> coupe vers le panier, dans le dos de <b>X3</b>.",
    "att": {
     "3": [
      200,
      150
     ]
    },
    "def": {
     "X3": [
      180,
      165
     ]
    }
   },
   {
    "texte": "<b>X3</b> l'a vue : elle se met sur son chemin, du côté du ballon. <b>3</b> est bousculée hors de sa route.",
    "att": {
     "3": [
      215,
      120
     ]
    },
    "def": {
     "X3": [
      240,
      140
     ]
    }
   },
   {
    "texte": "Pas de passe possible : <b>2</b> repasse à <b>1</b>.",
    "att": {},
    "def": {},
    "ballon": 1
   }
  ]
 }
});
JEUX["fdm-defense-3pts"].nous = "def";

/* ====== Paquet 4 : nos défenses à nous (2026-12-02) ====== */
Object.assign(JEUX, {
 "nd-hh-placement": {
  "titre": "Homme à homme : où se placer",
  "contre": "notre défense : homme à homme",
  "nous": "def",
  "resume": "Sur la porteuse : collée. À une passe : dans la ligne de passe. À deux passes : dans la raquette pour aider. On bouge pendant que le ballon vole.",
  "etapes": [
   {
    "texte": "Ballon en haut. <b>X1</b> collée à la porteuse. <b>X2</b> et <b>X3</b> (à une passe) dans la ligne de passe. <b>X4</b> et <b>X5</b> (loin) près de la raquette.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      45,
      45
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      400,
      255
     ],
     "X3": [
      100,
      255
     ],
     "X4": [
      380,
      90
     ],
     "X5": [
      120,
      90
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à <b>2</b>. <b>X2</b> colle la porteuse. <b>X1</b> saute vers le ballon. <b>X4</b> refuse la passe au coin. <b>X3</b> et <b>X5</b> descendent dans la raquette.",
    "att": {},
    "def": {
     "X2": [
      405,
      215
     ],
     "X1": [
      300,
      280
     ],
     "X4": [
      430,
      75
     ],
     "X3": [
      175,
      180
     ],
     "X5": [
      195,
      85
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Passe au coin à <b>4</b>. <b>X4</b> colle. <b>X2</b> refuse la passe de retour. <b>X1</b>, <b>X3</b> et <b>X5</b> se rapprochent du panier.",
    "att": {},
    "def": {
     "X4": [
      432,
      65
     ],
     "X2": [
      420,
      210
     ],
     "X1": [
      265,
      235
     ],
     "X3": [
      195,
      150
     ],
     "X5": [
      230,
      80
     ]
    },
    "ballon": 4
   },
   {
    "texte": "Retour en haut : tout le monde reprend sa place du début. La règle : <b>on bouge pendant que le ballon vole</b>, pas après.",
    "att": {},
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      400,
      255
     ],
     "X3": [
      100,
      255
     ],
     "X4": [
      380,
      90
     ],
     "X5": [
      120,
      90
     ]
    },
    "ballon": 1
   }
  ]
 },
 "nd-hh-piege-coin": {
  "titre": "Le piège dans le coin",
  "contre": "notre défense : homme à homme",
  "nous": "def",
  "resume": "Quand le ballon va dans le coin, on enferme la porteuse à deux contre la ligne de fond et la ligne de côté. Les autres coupent les passes proches.",
  "etapes": [
   {
    "texte": "Ballon au coin (<b>4</b>). Placement homme à homme normal.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      45,
      45
     ]
    },
    "def": {
     "X4": [
      432,
      65
     ],
     "X2": [
      420,
      210
     ],
     "X1": [
      265,
      235
     ],
     "X3": [
      195,
      150
     ],
     "X5": [
      230,
      80
     ]
    },
    "ballon": 4
   },
   {
    "texte": "<b>X2</b> lâche <b>2</b> et vient enfermer <b>4</b> avec <b>X4</b> : bras en l'air, pieds contre ses pieds, sans toucher.",
    "att": {},
    "def": {
     "X2": [
      435,
      105
     ],
     "X4": [
      415,
      55
     ]
    }
   },
   {
    "texte": "<b>X1</b> file couper la passe vers <b>2</b>. <b>X3</b> remonte couvrir <b>1</b>. <b>X5</b> protège le panier.",
    "att": {},
    "def": {
     "X1": [
      395,
      225
     ],
     "X3": [
      255,
      280
     ],
     "X5": [
      270,
      85
     ]
    }
   },
   {
    "texte": "<b>4</b> est coincée : elle doit lancer une passe haute et lente. On l'intercepte, ou elle perd le ballon.",
    "att": {},
    "def": {}
   }
  ]
 },
 "nd-zone-23": {
  "titre": "Notre zone 2-3",
  "contre": "notre défense : zone",
  "nous": "def",
  "resume": "Deux devant, trois derrière. Chacune garde une partie du terrain et glisse avec le ballon. Très bonne contre une équipe qui tire mal de loin.",
  "etapes": [
   {
    "texte": "Ballon en haut. <b>X1</b> et <b>X2</b> devant, <b>X3</b>, <b>X4</b> et <b>X5</b> derrière. Bras levés.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      175,
      85
     ]
    },
    "def": {
     "X1": [
      200,
      260
     ],
     "X2": [
      300,
      260
     ],
     "X3": [
      130,
      120
     ],
     "X4": [
      250,
      90
     ],
     "X5": [
      370,
      120
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à l'aile droite. <b>X2</b> sort sur le ballon. <b>X1</b> ferme le milieu. Les trois de derrière glissent vers le ballon.",
    "att": {},
    "def": {
     "X2": [
      400,
      225
     ],
     "X1": [
      260,
      220
     ],
     "X5": [
      405,
      125
     ],
     "X4": [
      300,
      90
     ],
     "X3": [
      195,
      100
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Passe au coin. <b>X5</b> sort sur le ballon. <b>X4</b> se met devant le poste bas. <b>X3</b> garde le panier. <b>X2</b> recule pour couper la passe de retour.",
    "att": {},
    "def": {
     "X5": [
      432,
      65
     ],
     "X4": [
      335,
      80
     ],
     "X3": [
      240,
      95
     ],
     "X2": [
      390,
      200
     ],
     "X1": [
      275,
      215
     ]
    },
    "ballon": 4
   },
   {
    "texte": "Retour en haut, et <b>5</b> monte au milieu de la zone. <b>X4</b> monte la toucher, <b>X1</b> et <b>X2</b> reviennent en haut.",
    "att": {
     "5": [
      250,
      195
     ]
    },
    "def": {
     "X4": [
      250,
      165
     ],
     "X1": [
      200,
      260
     ],
     "X2": [
      300,
      260
     ],
     "X5": [
      370,
      120
     ],
     "X3": [
      130,
      120
     ]
    },
    "ballon": 1
   }
  ]
 },
 "nd-zone-32": {
  "titre": "Notre zone 3-2",
  "contre": "notre défense : zone",
  "nous": "def",
  "resume": "Trois devant, deux derrière. Elle gêne les tireuses de loin et pousse l'autre équipe à passer par les côtés.",
  "etapes": [
   {
    "texte": "Ballon en haut. <b>X1</b> sur le ballon, <b>X2</b> et <b>X3</b> aux ailes, <b>X4</b> et <b>X5</b> près du panier.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      175,
      85
     ]
    },
    "def": {
     "X1": [
      250,
      280
     ],
     "X2": [
      375,
      220
     ],
     "X3": [
      125,
      220
     ],
     "X4": [
      325,
      95
     ],
     "X5": [
      175,
      105
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à l'aile droite. <b>X2</b> sort. <b>X1</b> recule vers le coude. <b>X4</b> glisse côté ballon, <b>X5</b> au milieu, <b>X3</b> descend.",
    "att": {},
    "def": {
     "X2": [
      405,
      225
     ],
     "X1": [
      305,
      225
     ],
     "X4": [
      360,
      100
     ],
     "X5": [
      250,
      90
     ],
     "X3": [
      170,
      175
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Passe au coin. <b>X4</b> sort. <b>X5</b> devant le poste bas côté ballon. <b>X3</b> descend garder le panier. <b>X2</b> coupe la passe de retour.",
    "att": {},
    "def": {
     "X4": [
      432,
      65
     ],
     "X5": [
      320,
      80
     ],
     "X3": [
      215,
      95
     ],
     "X2": [
      395,
      200
     ],
     "X1": [
      300,
      230
     ]
    },
    "ballon": 4
   },
   {
    "texte": "Retour en haut : chacune revient à sa place du départ.",
    "att": {},
    "def": {
     "X1": [
      250,
      280
     ],
     "X2": [
      375,
      220
     ],
     "X3": [
      125,
      220
     ],
     "X4": [
      325,
      95
     ],
     "X5": [
      175,
      105
     ]
    },
    "ballon": 1
   }
  ]
 },
 "nd-zone-131": {
  "titre": "Notre zone 1-3-1 et son piège",
  "contre": "notre défense : zone",
  "nous": "def",
  "resume": "Une devant, trois au milieu, une derrière. Elle invite la passe au coin, puis on y piège la porteuse.",
  "etapes": [
   {
    "texte": "Ballon en haut. <b>X1</b> devant, <b>X3</b>, <b>X5</b> et <b>X2</b> en ligne au milieu, <b>X4</b> derrière.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      175,
      85
     ]
    },
    "def": {
     "X1": [
      250,
      290
     ],
     "X3": [
      130,
      200
     ],
     "X5": [
      250,
      180
     ],
     "X2": [
      370,
      200
     ],
     "X4": [
      250,
      80
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à l'aile droite. <b>X2</b> sort. <b>X1</b> coupe la passe de retour en haut. <b>X5</b> glisse côté ballon, <b>X4</b> au poste bas, <b>X3</b> descend.",
    "att": {},
    "def": {
     "X2": [
      405,
      225
     ],
     "X1": [
      320,
      280
     ],
     "X5": [
      300,
      170
     ],
     "X4": [
      330,
      80
     ],
     "X3": [
      190,
      115
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Passe au coin : <b>le piège</b>. <b>X4</b> sort, <b>X2</b> descend : <b>4</b> est enfermée. <b>X1</b> coupe la passe vers <b>2</b>, <b>X5</b> et <b>X3</b> gardent le panier.",
    "att": {},
    "def": {
     "X4": [
      425,
      48
     ],
     "X2": [
      448,
      88
     ],
     "X1": [
      400,
      225
     ],
     "X5": [
      320,
      95
     ],
     "X3": [
      235,
      100
     ]
    },
    "ballon": 4
   },
   {
    "texte": "<b>4</b> doit lancer une passe haute : c'est le moment d'intercepter.",
    "att": {},
    "def": {}
   }
  ]
 },
 "nd-presse-1211": {
  "titre": "Notre presse 1-2-1-1",
  "contre": "notre défense : presse",
  "nous": "def",
  "resume": "On presse tout le terrain après un panier. Dès la première passe, on enferme la porteuse contre la ligne de côté.",
  "etapes": [
   {
    "texte": "Après notre panier, l'autre équipe remet en jeu (en haut). <b>X1</b> gêne la passeuse, <b>X2</b> et <b>X3</b> devant les receveuses, <b>X4</b> au milieu, <b>X5</b> loin derrière.",
    "att": {
     "1": [
      250,
      -15
     ],
     "2": [
      120,
      90
     ],
     "3": [
      380,
      90
     ],
     "4": [
      250,
      250
     ],
     "5": [
      250,
      600
     ]
    },
    "def": {
     "X1": [
      250,
      25
     ],
     "X2": [
      130,
      140
     ],
     "X3": [
      370,
      140
     ],
     "X4": [
      250,
      300
     ],
     "X5": [
      250,
      520
     ]
    },
    "ballon": 1
   },
   {
    "texte": "La remise va à <b>2</b>. <b>Piège</b> : <b>X2</b> bloque la ligne de côté, <b>X1</b> arrive de l'autre côté.",
    "att": {},
    "def": {
     "X2": [
      110,
      135
     ],
     "X1": [
      160,
      85
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Les autres coupent les passes : <b>X4</b> la passe le long de la ligne, <b>X3</b> la passe au milieu, <b>X5</b> la passe longue.",
    "att": {
     "1": [
      250,
      25
     ]
    },
    "def": {
     "X4": [
      140,
      260
     ],
     "X3": [
      260,
      190
     ],
     "X5": [
      180,
      480
     ]
    }
   },
   {
    "texte": "<b>2</b> est enfermée : passe ratée, ballon perdu, ou elle bloque 5 secondes. Si la passe sort quand même, tout le monde court revenir en défense.",
    "att": {},
    "def": {}
   }
  ],
  "terrain": "complet"
 },
 "nd-presse-221": {
  "titre": "Notre presse 2-2-1",
  "contre": "notre défense : presse",
  "nous": "def",
  "resume": "Plus prudente : on laisse la remise, puis on piège la porteuse près de la ligne du milieu, le long de la ligne de côté.",
  "etapes": [
   {
    "texte": "L'autre équipe remet en jeu. <b>X1</b> et <b>X2</b> devant, <b>X3</b> et <b>X4</b> près de la ligne du milieu, <b>X5</b> derrière.",
    "att": {
     "1": [
      250,
      -15
     ],
     "2": [
      150,
      80
     ],
     "3": [
      380,
      120
     ],
     "4": [
      250,
      400
     ],
     "5": [
      250,
      650
     ]
    },
    "def": {
     "X1": [
      190,
      200
     ],
     "X2": [
      310,
      200
     ],
     "X3": [
      130,
      420
     ],
     "X4": [
      370,
      420
     ],
     "X5": [
      250,
      640
     ]
    },
    "ballon": 1
   },
   {
    "texte": "La remise va à <b>2</b>. <b>X1</b> la laisse avancer, mais seulement le long de la ligne de côté. <b>1</b> entre sur le terrain.",
    "att": {
     "1": [
      250,
      40
     ]
    },
    "def": {},
    "ballon": 2
   },
   {
    "texte": "<b>2</b> dribble le long de la ligne. Près de la ligne du milieu : <b>piège</b> de <b>X1</b> (derrière) et <b>X3</b> (devant).",
    "att": {
     "2": [
      70,
      430
     ]
    },
    "def": {
     "X1": [
      105,
      400
     ],
     "X3": [
      75,
      475
     ],
     "X2": [
      220,
      330
     ],
     "X4": [
      160,
      560
     ],
     "X5": [
      280,
      700
     ]
    }
   },
   {
    "texte": "<b>X2</b> coupe la passe au milieu, <b>X4</b> la passe le long de la ligne, <b>X5</b> garde le panier. <b>2</b> est coincée : la ligne du milieu et la ligne de côté l'enferment aussi.",
    "att": {},
    "def": {}
   }
  ],
  "terrain": "complet"
 }
});

/* ====== Paquet 5 : défenses spéciales (2026-12-02) ====== */
Object.assign(JEUX, {
 "spe-box-ecrans": {
  "titre": "Box-and-one : libérer notre meilleure joueuse",
  "contre": "contre une box-and-one",
  "resume": "Une défenseuse colle notre meilleure joueuse (2), les quatre autres font une boîte. On lui fait passer deux écrans : la boîte doit sortir, et ça ouvre un trou.",
  "etapes": [
   {
    "texte": "<b>2</b> (notre meilleure) est sous le panier, <b>X2</b> collée à elle. Les 4 autres défenseuses forment une <b>boîte</b> (carré).",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      250,
      60
     ],
     "3": [
      60,
      240
     ],
     "4": [
      335,
      120
     ],
     "5": [
      400,
      200
     ]
    },
    "def": {
     "X2": [
      262,
      88
     ],
     "X1": [
      190,
      235
     ],
     "X3": [
      310,
      235
     ],
     "X4": [
      190,
      105
     ],
     "X5": [
      310,
      105
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>4</b> pose un écran sur <b>X2</b>. <b>2</b> part à droite en le frôlant.",
    "att": {
     "4": [
      300,
      95
     ],
     "2": [
      360,
      140
     ]
    },
    "def": {
     "X2": [
      275,
      80
     ],
     "X4": [
      190,
      105
     ],
     "X5": [
      315,
      115
     ]
    }
   },
   {
    "texte": "<b>5</b> pose le 2e écran. <b>2</b> sort à l'aile droite. <b>X2</b> est restée derrière.",
    "att": {
     "5": [
      400,
      195
     ],
     "2": [
      440,
      265
     ]
    },
    "def": {
     "X2": [
      382,
      172
     ],
     "X5": [
      320,
      115
     ]
    }
   },
   {
    "texte": "Passe à <b>2</b>. <b>X3</b> doit quitter la boîte pour l'arrêter.",
    "att": {},
    "def": {
     "X3": [
      405,
      250
     ]
    },
    "ballon": 2
   },
   {
    "texte": "La boîte a un trou au coude droit : <b>4</b> y monte et reçoit.",
    "att": {
     "4": [
      305,
      195
     ]
    },
    "def": {
     "X4": [
      250,
      150
     ]
    },
    "ballon": 4
   },
   {
    "texte": "Tir de <b>4</b>, seule au coude. (Si <b>X3</b> n'est pas sortie, c'est <b>2</b> qui tire.)",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "spe-box-trous": {
  "titre": "Box-and-one : attaquer les trous",
  "contre": "contre une box-and-one",
  "resume": "On se place dans les trous de la boîte (au milieu en haut, aux ailes, dans les coins). Deux défenseuses doivent sortir sur une seule : une coéquipière est seule.",
  "etapes": [
   {
    "texte": "<b>2</b> (notre meilleure) va dans le coin et emmène <b>X2</b> loin. Les autres se placent <b>entre</b> les défenseuses de la boîte.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      460,
      45
     ],
     "3": [
      60,
      220
     ],
     "4": [
      250,
      175
     ],
     "5": [
      440,
      220
     ]
    },
    "def": {
     "X2": [
      432,
      60
     ],
     "X1": [
      190,
      240
     ],
     "X3": [
      310,
      240
     ],
     "X4": [
      190,
      105
     ],
     "X5": [
      310,
      105
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> dribble droit dans le trou, entre <b>X1</b> et <b>X3</b>. Les deux viennent l'arrêter.",
    "att": {
     "1": [
      250,
      265
     ]
    },
    "def": {
     "X1": [
      220,
      245
     ],
     "X3": [
      280,
      245
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>3</b>, seule à l'aile : <b>X1</b> ne peut pas être à deux endroits.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tir de <b>3</b>. Si <b>X4</b> sort sur elle, <b>4</b> plonge au panier pour la passe.",
    "att": {},
    "def": {
     "X4": [
      120,
      180
     ]
    },
    "tir": true
   }
  ]
 },
 "spe-triangle": {
  "titre": "Triangle-and-two : faire tirer les autres",
  "contre": "contre une triangle-and-two",
  "resume": "Deux défenseuses collent nos deux meilleures (1 et 2), trois font un triangle près du panier. Les tirs de loin des autres sont libres : on s'en sert.",
  "etapes": [
   {
    "texte": "<b>X1</b> colle <b>1</b>, <b>X2</b> colle <b>2</b>. <b>X3</b>, <b>X4</b> et <b>X5</b> forment un <b>triangle</b> dans la raquette. <b>3</b> et <b>4</b> attendent loin, à 3 points.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      440,
      250
     ],
     "3": [
      60,
      250
     ],
     "4": [
      50,
      50
     ],
     "5": [
      370,
      75
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      415,
      230
     ],
     "X3": [
      250,
      185
     ],
     "X4": [
      190,
      95
     ],
     "X5": [
      310,
      95
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> vient poser un écran pour <b>1</b> : nos deux meilleures jouent ensemble, et <b>X1</b> et <b>X2</b> ont du travail.",
    "att": {
     "2": [
      285,
      300
     ]
    },
    "def": {
     "X2": [
      300,
      270
     ]
    }
   },
   {
    "texte": "<b>1</b> attaque à gauche. <b>X3</b>, la pointe du triangle, doit sortir l'arrêter.",
    "att": {
     "1": [
      180,
      240
     ]
    },
    "def": {
     "X1": [
      230,
      290
     ],
     "X3": [
      180,
      205
     ]
    }
   },
   {
    "texte": "Personne ne garde <b>3</b> : passe, et tir à 3 points.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tir de <b>3</b>. Si <b>X4</b> sort sur elle, c'est <b>4</b> dans le coin qui est libre.",
    "att": {},
    "def": {
     "X4": [
      120,
      180
     ]
    },
    "tir": true
   }
  ]
 },
 "spe-piege-mi": {
  "titre": "Sortir d'un piège à mi-terrain",
  "contre": "contre un piège à mi-terrain",
  "resume": "Elles attendent notre meneuse près de la ligne du milieu pour l'enfermer à deux. On place une joueuse au milieu : la passe au milieu casse le piège.",
  "etapes": [
   {
    "texte": "<b>1</b> passe la ligne du milieu par la droite. La défense attend en 1-3-1.",
    "att": {
     "1": [
      440,
      445
     ],
     "2": [
      450,
      250
     ],
     "3": [
      60,
      300
     ],
     "4": [
      180,
      80
     ],
     "5": [
      170,
      200
     ]
    },
    "def": {
     "X1": [
      390,
      405
     ],
     "X2": [
      430,
      330
     ],
     "X5": [
      250,
      250
     ],
     "X3": [
      110,
      280
     ],
     "X4": [
      250,
      90
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>Le piège</b> : <b>X1</b> et <b>X2</b> enferment <b>1</b> contre les lignes. <b>1</b> garde son dribble ou le ballon haut, sans paniquer.",
    "att": {},
    "def": {
     "X1": [
      410,
      430
     ],
     "X2": [
      460,
      405
     ]
    }
   },
   {
    "texte": "<b>5</b> monte au milieu, dans le trou laissé par le piège. <b>1</b> lui passe par-dessus.",
    "att": {
     "5": [
      270,
      340
     ]
    },
    "def": {
     "X5": [
      255,
      285
     ],
     "X3": [
      160,
      300
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>5</b> se retourne : la défense est à 4 contre 5. <b>X3</b> vient sur elle, donc <b>3</b> est seule.",
    "att": {},
    "def": {
     "X3": [
      215,
      320
     ]
    },
    "ballon": 3
   },
   {
    "texte": "<b>3</b> attaque le panier ou tire. Le piège nous a donné un panier facile.",
    "att": {
     "3": [
      150,
      120
     ]
    },
    "def": {
     "X4": [
      210,
      100
     ]
    },
    "tir": true
   }
  ]
 },
 "spe-changent-poste": {
  "titre": "Elles changent : notre grande contre une petite",
  "contre": "contre une défense qui change sur les écrans",
  "resume": "Quand elles changent sur l'écran, une petite défenseuse se retrouve sur notre grande. Notre grande va près du panier et on lui donne le ballon.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut. <b>5</b>, notre grande, vient poser l'écran.",
    "att": {
     "1": [
      250,
      320
     ],
     "5": [
      330,
      260
     ],
     "2": [
      440,
      230
     ],
     "3": [
      60,
      240
     ],
     "4": [
      50,
      50
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X5": [
      315,
      235
     ],
     "X2": [
      415,
      210
     ],
     "X3": [
      90,
      225
     ],
     "X4": [
      80,
      60
     ]
    },
    "ballon": 1
   },
   {
    "texte": "L'écran est posé. <b>1</b> le frôle et part à droite : elles <b>changent</b>. <b>X5</b> (la grande) prend <b>1</b>, <b>X1</b> (la petite) prend <b>5</b>.",
    "att": {
     "5": [
      282,
      292
     ],
     "1": [
      360,
      240
     ]
    },
    "def": {
     "X5": [
      345,
      215
     ],
     "X1": [
      275,
      260
     ]
    }
   },
   {
    "texte": "<b>5</b> fonce près du panier et se met <b>devant</b> <b>X1</b>, en la bloquant avec son dos.",
    "att": {
     "5": [
      300,
      100
     ]
    },
    "def": {
     "X1": [
      272,
      125
     ]
    }
   },
   {
    "texte": "<b>1</b> lui passe à terre, du côté où <b>X1</b> n'est pas.",
    "att": {},
    "def": {},
    "ballon": 5
   },
   {
    "texte": "<b>5</b> se retourne et marque : la petite est trop petite.",
    "att": {
     "5": [
      275,
      75
     ]
    },
    "def": {
     "X1": [
      255,
      100
     ]
    },
    "tir": true
   }
  ]
 },
 "spe-changent-glisse": {
  "titre": "Elles changent trop tôt : l'écran qui file",
  "contre": "contre une défense qui change sur les écrans",
  "resume": "Si les défenseuses changent avant même l'écran, la poseuse d'écran ne s'arrête pas : elle file tout de suite vers le panier.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut. <b>5</b> monte poser un écran.",
    "att": {
     "1": [
      250,
      320
     ],
     "5": [
      330,
      220
     ],
     "2": [
      440,
      230
     ],
     "3": [
      60,
      240
     ],
     "4": [
      50,
      50
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X5": [
      315,
      195
     ],
     "X2": [
      415,
      210
     ],
     "X3": [
      90,
      225
     ],
     "X4": [
      80,
      60
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Les deux défenseuses sautent déjà pour changer : <b>X5</b> monte vers <b>1</b>, <b>X1</b> attend <b>5</b>.",
    "att": {
     "5": [
      290,
      270
     ]
    },
    "def": {
     "X5": [
      290,
      300
     ],
     "X1": [
      240,
      260
     ]
    }
   },
   {
    "texte": "<b>5</b> ne pose pas l'écran : elle <b>file</b> vers le panier. Plus personne n'est devant elle.",
    "att": {
     "5": [
      280,
      110
     ]
    },
    "def": {
     "X1": [
      215,
      235
     ]
    }
   },
   {
    "texte": "Passe de <b>1</b> à <b>5</b>.",
    "att": {},
    "def": {},
    "ballon": 5
   },
   {
    "texte": "Lay-up de <b>5</b>.",
    "att": {
     "5": [
      265,
      75
     ]
    },
    "def": {},
    "tir": true
   }
  ]
 },
 "spe-refus-dos": {
  "titre": "Elles refusent la passe : la coupe dans le dos",
  "contre": "contre une défense qui refuse les passes",
  "resume": "Quand la défenseuse se met devant notre joueuse pour bloquer la passe, son dos est ouvert. Notre joueuse coupe derrière elle vers le panier.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut. <b>X2</b> se met devant <b>2</b> pour bloquer la passe.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      60,
      240
     ],
     "4": [
      50,
      50
     ],
     "5": [
      450,
      50
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      395,
      265
     ],
     "X3": [
      90,
      225
     ],
     "X4": [
      80,
      60
     ],
     "X5": [
      420,
      65
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> fait un pas vers le ballon, comme pour le demander.",
    "att": {
     "2": [
      410,
      270
     ]
    },
    "def": {
     "X2": [
      380,
      280
     ]
    }
   },
   {
    "texte": "Puis elle <b>coupe dans le dos</b> de <b>X2</b>, vers le panier.",
    "att": {
     "2": [
      300,
      90
     ]
    },
    "def": {
     "X2": [
      360,
      230
     ]
    }
   },
   {
    "texte": "Passe à terre de <b>1</b>, devant <b>2</b>.",
    "att": {},
    "def": {},
    "ballon": 2
   },
   {
    "texte": "Lay-up.",
    "att": {
     "2": [
      265,
      70
     ]
    },
    "def": {
     "X2": [
      320,
      150
     ]
    },
    "tir": true
   }
  ]
 },
 "spe-refus-poste-haut": {
  "titre": "Elles refusent tout : la passe par le haut",
  "contre": "contre une défense qui refuse les passes",
  "resume": "Quand toutes nos joueuses sont refusées, notre grande monte au coude (en haut de la raquette). Elle reçoit, et celle qui est refusée coupe dans le dos.",
  "etapes": [
   {
    "texte": "Toutes les défenseuses bloquent les passes aux ailes.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      50,
      50
     ],
     "5": [
      175,
      90
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      395,
      265
     ],
     "X3": [
      105,
      265
     ],
     "X4": [
      80,
      60
     ],
     "X5": [
      195,
      115
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> monte au coude droit et reçoit.",
    "att": {
     "5": [
      310,
      200
     ]
    },
    "def": {
     "X5": [
      290,
      175
     ]
    },
    "ballon": 5
   },
   {
    "texte": "Au moment où <b>5</b> reçoit, <b>2</b> coupe dans le dos de <b>X2</b>.",
    "att": {
     "2": [
      310,
      85
     ]
    },
    "def": {
     "X2": [
      370,
      220
     ]
    }
   },
   {
    "texte": "<b>5</b> se retourne et passe à <b>2</b>.",
    "att": {},
    "def": {},
    "ballon": 2
   },
   {
    "texte": "Lay-up.",
    "att": {
     "2": [
      268,
      70
     ]
    },
    "def": {},
    "tir": true
   }
  ]
 },
 "presse-221": {
  "titre": "Casser une presse 2-2-1",
  "contre": "pour casser une presse",
  "resume": "La 2-2-1 piège près de la ligne du milieu, le long de la ligne de côté. On passe au milieu avant que le piège se ferme, puis on attaque vite.",
  "etapes": [
   {
    "texte": "<b>1</b> remet le ballon. La défense attend en 2-2-1 : deux devant, deux au milieu, une derrière.",
    "att": {
     "1": [
      250,
      958
     ],
     "2": [
      130,
      860
     ],
     "3": [
      380,
      860
     ],
     "5": [
      250,
      700
     ],
     "4": [
      420,
      420
     ]
    },
    "def": {
     "X1": [
      190,
      760
     ],
     "X2": [
      310,
      760
     ],
     "X3": [
      130,
      560
     ],
     "X4": [
      370,
      560
     ],
     "X5": [
      250,
      330
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> reçoit et dribble le long de la ligne de côté.",
    "att": {
     "2": [
      110,
      680
     ],
     "1": [
      250,
      900
     ]
    },
    "def": {
     "X1": [
      150,
      720
     ],
     "X3": [
      110,
      600
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>X1</b> et <b>X3</b> arrivent pour le piège. <b>Avant</b> qu'il se ferme, <b>2</b> passe à <b>5</b>, au milieu.",
    "att": {
     "5": [
      250,
      620
     ]
    },
    "def": {
     "X1": [
      130,
      700
     ],
     "X3": [
      110,
      625
     ],
     "X2": [
      290,
      680
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>5</b> se retourne et passe loin devant à <b>4</b>.",
    "att": {
     "4": [
      420,
      360
     ]
    },
    "def": {
     "X4": [
      390,
      520
     ],
     "X5": [
      300,
      300
     ]
    },
    "ballon": 4
   },
   {
    "texte": "<b>4</b> attaque le panier, <b>3</b> court l'aider. Lay-up.",
    "att": {
     "4": [
      300,
      90
     ],
     "3": [
      130,
      300
     ]
    },
    "def": {
     "X5": [
      280,
      130
     ]
    },
    "tir": true
   }
  ],
  "terrain": "complet"
 }
});

/* ====== Paquet 6 : contre-attaque et repli (2026-12-02) ====== */
Object.assign(JEUX, {
 "ca-sortie-rebond": {
  "titre": "Du rebond au lay-up",
  "contre": "contre-attaque",
  "resume": "On prend le rebond, passe de sortie sur le côté, et on court dans trois couloirs : gauche, milieu, droite. Le ballon arrive avant la défense.",
  "etapes": [
   {
    "texte": "<b>5</b> prend le rebond sous notre panier (en bas). Nous attaquons le panier du haut.",
    "att": {
     "5": [
      270,
      850
     ],
     "4": [
      210,
      820
     ],
     "1": [
      380,
      800
     ],
     "2": [
      100,
      760
     ],
     "3": [
      330,
      720
     ]
    },
    "def": {
     "X5": [
      300,
      880
     ],
     "X4": [
      190,
      870
     ],
     "X1": [
      380,
      760
     ],
     "X2": [
      120,
      720
     ],
     "X3": [
      300,
      700
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>5</b> se tourne vers le côté et fait la <b>passe de sortie</b> à <b>1</b>.",
    "att": {
     "1": [
      450,
      720
     ]
    },
    "def": {
     "X1": [
      400,
      700
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>Trois couloirs</b> : <b>1</b> dribble au milieu, <b>2</b> sprinte à gauche, <b>3</b> à droite. Elles restent larges.",
    "att": {
     "1": [
      250,
      500
     ],
     "2": [
      60,
      450
     ],
     "3": [
      440,
      450
     ],
     "4": [
      230,
      700
     ],
     "5": [
      280,
      760
     ]
    },
    "def": {
     "X1": [
      250,
      420
     ],
     "X2": [
      150,
      500
     ],
     "X3": [
      340,
      520
     ],
     "X4": [
      210,
      650
     ],
     "X5": [
      300,
      700
     ]
    }
   },
   {
    "texte": "<b>1</b> s'arrête en haut de la raquette. <b>2</b> et <b>3</b> continuent tout droit vers le panier.",
    "att": {
     "1": [
      250,
      300
     ],
     "2": [
      60,
      180
     ],
     "3": [
      440,
      180
     ],
     "4": [
      230,
      520
     ],
     "5": [
      280,
      600
     ]
    },
    "def": {
     "X1": [
      250,
      240
     ],
     "X2": [
      180,
      380
     ],
     "X3": [
      330,
      400
     ],
     "X4": [
      220,
      470
     ],
     "X5": [
      300,
      540
     ]
    }
   },
   {
    "texte": "<b>3</b> coupe vers le panier. <b>1</b> lui passe.",
    "att": {
     "3": [
      320,
      100
     ]
    },
    "def": {
     "X1": [
      275,
      185
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Lay-up de <b>3</b>, avant que la défense soit revenue.",
    "att": {
     "3": [
      275,
      72
     ]
    },
    "def": {},
    "tir": true
   }
  ],
  "terrain": "complet"
 },
 "ca-3c2": {
  "titre": "Le 3 contre 2",
  "contre": "contre-attaque",
  "resume": "Trois attaquantes contre deux défenseuses : la meneuse au milieu attire une défenseuse, et on passe à celle qui est seule.",
  "etapes": [
   {
    "texte": "<b>1</b> arrive au milieu avec le ballon, <b>2</b> et <b>3</b> sur les côtés. Deux défenseuses : une en haut, une sous le panier.",
    "att": {
     "1": [
      250,
      440
     ],
     "2": [
      70,
      420
     ],
     "3": [
      430,
      420
     ]
    },
    "def": {
     "X1": [
      250,
      300
     ],
     "X2": [
      250,
      110
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> dribble jusqu'à la ligne des lancers francs. <b>X1</b> doit l'arrêter. <b>2</b> et <b>3</b> courent, larges.",
    "att": {
     "1": [
      250,
      255
     ],
     "2": [
      70,
      200
     ],
     "3": [
      430,
      200
     ]
    },
    "def": {
     "X1": [
      250,
      220
     ],
     "X2": [
      250,
      100
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>3</b>. <b>X2</b> sort sur elle.",
    "att": {},
    "def": {
     "X2": [
      380,
      150
     ]
    },
    "ballon": 3
   },
   {
    "texte": "<b>2</b> coupe au panier : <b>3</b> lui passe de l'autre côté. <b>X1</b> arrive trop tard.",
    "att": {
     "2": [
      190,
      90
     ]
    },
    "def": {
     "X1": [
      240,
      170
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Lay-up de <b>2</b>.",
    "att": {
     "2": [
      230,
      68
     ]
    },
    "def": {},
    "tir": true
   }
  ]
 },
 "ca-2c1": {
  "titre": "Le 2 contre 1",
  "contre": "contre-attaque",
  "resume": "Deux attaquantes contre une défenseuse : on reste écartées, la porteuse attaque le panier pour obliger la défenseuse à choisir.",
  "etapes": [
   {
    "texte": "<b>1</b> et <b>2</b> arrivent ensemble. <b>X1</b> est seule pour défendre.",
    "att": {
     "1": [
      160,
      440
     ],
     "2": [
      370,
      440
     ]
    },
    "def": {
     "X1": [
      250,
      180
     ]
    },
    "ballon": 1
   },
   {
    "texte": "On reste <b>écartées</b> : au moins la largeur de la raquette entre les deux.",
    "att": {
     "1": [
      180,
      230
     ],
     "2": [
      350,
      200
     ]
    },
    "def": {
     "X1": [
      250,
      140
     ]
    }
   },
   {
    "texte": "<b>1</b> attaque le panier franchement. <b>X1</b> doit venir l'arrêter.",
    "att": {
     "1": [
      205,
      135
     ]
    },
    "def": {
     "X1": [
      220,
      105
     ]
    }
   },
   {
    "texte": "<b>2</b> est seule : passe.",
    "att": {
     "2": [
      315,
      95
     ]
    },
    "def": {},
    "ballon": 2
   },
   {
    "texte": "Lay-up de <b>2</b>. (Si <b>X1</b> reste sur <b>2</b>, c'est <b>1</b> qui marque.)",
    "att": {
     "2": [
      275,
      72
     ]
    },
    "def": {},
    "tir": true
   }
  ]
 },
 "ca-traineuse": {
  "titre": "La traîneuse",
  "contre": "contre-attaque",
  "resume": "Quand la défense est revenue sous le panier, la 4e ou la 5e joueuse qui arrive en retard (la traîneuse) est souvent seule en haut.",
  "etapes": [
   {
    "texte": "La contre-attaque arrive, mais trois défenseuses sont revenues près du panier. <b>5</b> arrive derrière.",
    "att": {
     "1": [
      250,
      300
     ],
     "2": [
      60,
      130
     ],
     "3": [
      440,
      130
     ],
     "5": [
      250,
      465
     ]
    },
    "def": {
     "X1": [
      250,
      240
     ],
     "X2": [
      140,
      110
     ],
     "X3": [
      360,
      110
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> dribble vers la droite et emmène <b>X1</b>. <b>5</b> arrive en haut, au milieu.",
    "att": {
     "1": [
      390,
      270
     ],
     "5": [
      250,
      320
     ]
    },
    "def": {
     "X1": [
      365,
      245
     ]
    }
   },
   {
    "texte": "<b>1</b> passe en arrière à <b>5</b>, seule.",
    "att": {},
    "def": {},
    "ballon": 5
   },
   {
    "texte": "<b>5</b> tire, ou fonce au panier si une défenseuse sort trop vite.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "ca-apres-panier": {
  "titre": "Courir même après leur panier",
  "contre": "contre-attaque",
  "resume": "Quand l'autre équipe marque, elle se relâche. On remet vite le ballon et on court : souvent un panier facile.",
  "etapes": [
   {
    "texte": "L'autre équipe vient de marquer dans notre panier (en bas). <b>5</b> prend vite le ballon derrière la ligne de fond.",
    "att": {
     "5": [
      250,
      958
     ],
     "1": [
      380,
      880
     ],
     "2": [
      100,
      800
     ],
     "3": [
      400,
      760
     ],
     "4": [
      250,
      700
     ]
    },
    "def": {
     "X1": [
      300,
      820
     ],
     "X2": [
      150,
      780
     ],
     "X3": [
      380,
      700
     ],
     "X4": [
      230,
      640
     ],
     "X5": [
      260,
      860
     ]
    },
    "ballon": 5
   },
   {
    "texte": "Remise tout de suite à <b>1</b>. <b>4</b> sprinte vers l'autre panier, <b>2</b> et <b>3</b> courent sur les côtés.",
    "att": {
     "4": [
      250,
      300
     ],
     "2": [
      80,
      420
     ],
     "3": [
      430,
      450
     ]
    },
    "def": {
     "X4": [
      195,
      540
     ],
     "X2": [
      150,
      620
     ],
     "X3": [
      380,
      580
     ],
     "X1": [
      350,
      800
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> lance la passe longue à <b>4</b>.",
    "att": {},
    "def": {},
    "ballon": 4
   },
   {
    "texte": "Lay-up de <b>4</b> : la défense n'est pas encore revenue.",
    "att": {
     "4": [
      265,
      80
     ]
    },
    "def": {
     "X4": [
      250,
      380
     ]
    },
    "tir": true
   }
  ],
  "terrain": "complet"
 },
 "rep-repli": {
  "titre": "Le repli : revenir en défense",
  "contre": "repli défensif",
  "resume": "Quand on perd le ballon, on sprinte vers notre panier en regardant le ballon. La plus proche arrête le ballon, une autre protège le panier.",
  "etapes": [
   {
    "texte": "Nous attaquions en bas. L'autre équipe prend le rebond (<b>5</b>) et va attaquer le panier du haut.",
    "att": {
     "5": [
      290,
      880
     ],
     "1": [
      250,
      740
     ],
     "2": [
      90,
      760
     ],
     "3": [
      420,
      760
     ],
     "4": [
      210,
      830
     ]
    },
    "def": {
     "X1": [
      250,
      700
     ],
     "X2": [
      100,
      800
     ],
     "X3": [
      400,
      800
     ],
     "X4": [
      200,
      860
     ],
     "X5": [
      300,
      860
     ]
    },
    "ballon": 5
   },
   {
    "texte": "Passe de sortie à <b>1</b>. <b>X1</b>, la plus proche, saute devant elle pour <b>arrêter le ballon</b>. Les autres sprintent.",
    "att": {
     "1": [
      400,
      680
     ]
    },
    "def": {
     "X1": [
      380,
      640
     ],
     "X2": [
      130,
      520
     ],
     "X3": [
      380,
      540
     ],
     "X4": [
      250,
      600
     ],
     "X5": [
      300,
      660
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>X4</b> court jusqu'à notre panier pour le <b>protéger</b>. Les autres reviennent en regardant le ballon par-dessus l'épaule.",
    "att": {
     "1": [
      380,
      450
     ],
     "2": [
      90,
      350
     ],
     "3": [
      420,
      350
     ],
     "4": [
      250,
      500
     ],
     "5": [
      300,
      650
     ]
    },
    "def": {
     "X1": [
      360,
      420
     ],
     "X4": [
      250,
      120
     ],
     "X2": [
      120,
      250
     ],
     "X3": [
      380,
      280
     ],
     "X5": [
      260,
      350
     ]
    }
   },
   {
    "texte": "On parle : « <b>J'ai la 2 !</b> » Chacune trouve une joueuse, et on défend normalement.",
    "att": {
     "1": [
      390,
      330
     ],
     "2": [
      80,
      230
     ],
     "3": [
      440,
      200
     ],
     "4": [
      250,
      380
     ],
     "5": [
      280,
      520
     ]
    },
    "def": {
     "X1": [
      370,
      300
     ],
     "X2": [
      105,
      215
     ],
     "X3": [
      415,
      185
     ],
     "X5": [
      250,
      345
     ],
     "X4": [
      270,
      480
     ]
    }
   }
  ],
  "nous": "def",
  "terrain": "complet"
 },
 "rep-2c1": {
  "titre": "Défendre un 2 contre 1",
  "contre": "repli défensif",
  "resume": "Seule contre deux : on protège le panier, on fait semblant d'aller sur le ballon pour la ralentir, et on gagne du temps pour la coéquipière qui revient.",
  "etapes": [
   {
    "texte": "Deux attaquantes arrivent. <b>X1</b> est seule, <b>X2</b> revient en courant.",
    "att": {
     "1": [
      150,
      440
     ],
     "2": [
      370,
      440
     ]
    },
    "def": {
     "X1": [
      250,
      180
     ],
     "X2": [
      250,
      465
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>X1</b> reste dans la raquette, entre les deux. Elle fait <b>semblant</b> d'aller vers le ballon pour faire hésiter <b>1</b>.",
    "att": {
     "1": [
      190,
      260
     ],
     "2": [
      360,
      220
     ]
    },
    "def": {
     "X1": [
      235,
      150
     ],
     "X2": [
      290,
      330
     ]
    }
   },
   {
    "texte": "<b>1</b> attaque : <b>X1</b> l'arrête devant le panier. <b>X2</b> arrive.",
    "att": {
     "1": [
      210,
      140
     ]
    },
    "def": {
     "X1": [
      222,
      112
     ],
     "X2": [
      320,
      230
     ]
    }
   },
   {
    "texte": "La passe va à <b>2</b> : <b>X2</b> est là pour la gêner. Chaque seconde gagnée a sauvé un lay-up.",
    "att": {
     "2": [
      340,
      130
     ]
    },
    "def": {
     "X2": [
      325,
      150
     ]
    },
    "ballon": 2
   }
  ],
  "nous": "def"
 },
 "rep-3c2": {
  "titre": "Défendre un 3 contre 2",
  "contre": "repli défensif",
  "resume": "Deux défenseuses l'une derrière l'autre : celle du haut arrête le ballon, celle du bas prend la première passe, et celle du haut descend protéger le panier.",
  "etapes": [
   {
    "texte": "Trois attaquantes arrivent. <b>X1</b> en haut, <b>X2</b> sous le panier.",
    "att": {
     "1": [
      250,
      440
     ],
     "2": [
      70,
      420
     ],
     "3": [
      430,
      420
     ]
    },
    "def": {
     "X1": [
      250,
      280
     ],
     "X2": [
      250,
      100
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>X1</b> arrête le ballon à la ligne des lancers francs. <b>X2</b> reste sous le panier.",
    "att": {
     "1": [
      250,
      260
     ],
     "2": [
      70,
      200
     ],
     "3": [
      430,
      200
     ]
    },
    "def": {
     "X1": [
      250,
      225
     ],
     "X2": [
      250,
      100
     ]
    }
   },
   {
    "texte": "Passe à <b>3</b> : <b>X2</b> sort sur elle. <b>X1</b> descend <b>protéger le panier</b>.",
    "att": {},
    "def": {
     "X2": [
      395,
      170
     ],
     "X1": [
      255,
      110
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Passe à <b>2</b> : <b>X1</b> sort sur elle, <b>X2</b> redescend. Pas de lay-up : elles doivent encore passer, et nos coéquipières arrivent.",
    "att": {
     "2": [
      140,
      150
     ]
    },
    "def": {
     "X1": [
      170,
      125
     ],
     "X2": [
      275,
      105
     ]
    },
    "ballon": 2
   }
  ],
  "nous": "def"
 }
});

/* ====== Paquet 7 : remises en jeu, lancers francs, entre-deux (2026-12-02) ====== */
Object.assign(JEUX, {
 "rj-fond-ligne": {
  "titre": "Sous le panier : la ligne",
  "contre": "remise en jeu sous le panier",
  "resume": "Quatre joueuses en ligne à la hauteur des lancers francs. Au signal, chacune part dans une direction ; un écran libère notre grande vers le panier.",
  "etapes": [
   {
    "texte": "<b>1</b> remet. Les 4 autres sont <b>en ligne</b> à la hauteur des lancers francs.",
    "att": {
     "1": [
      310,
      -20
     ],
     "2": [
      130,
      190
     ],
     "3": [
      210,
      190
     ],
     "4": [
      290,
      190
     ],
     "5": [
      370,
      190
     ]
    },
    "def": {
     "X1": [
      300,
      12
     ],
     "X2": [
      140,
      160
     ],
     "X3": [
      215,
      160
     ],
     "X4": [
      290,
      160
     ],
     "X5": [
      365,
      160
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Au signal : <b>2</b> file au coin gauche, <b>3</b> recule en haut (sécurité), <b>4</b> pose un écran sur <b>X5</b>.",
    "att": {
     "2": [
      40,
      40
     ],
     "3": [
      250,
      320
     ],
     "4": [
      345,
      172
     ]
    },
    "def": {
     "X2": [
      75,
      60
     ],
     "X3": [
      250,
      285
     ],
     "X4": [
      315,
      150
     ],
     "X5": [
      365,
      160
     ]
    }
   },
   {
    "texte": "<b>5</b> coupe vers le panier. <b>X5</b> est restée derrière l'écran.",
    "att": {
     "5": [
      285,
      55
     ]
    },
    "def": {
     "X5": [
      350,
      120
     ]
    },
    "ballon": 5
   },
   {
    "texte": "Lay-up de <b>5</b>. Si c'est fermé : <b>2</b> au coin, ou <b>3</b> en haut.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "rj-fond-retour": {
  "titre": "Sous le panier : la passeuse revient",
  "contre": "remise en jeu sous le panier",
  "resume": "On remet à une joueuse en sécurité, puis la passeuse entre sur le terrain, passe un écran et reçoit seule près du panier. Sa défenseuse regarde souvent le ballon.",
  "etapes": [
   {
    "texte": "<b>1</b> remet. Carré : <b>4</b> et <b>5</b> près du panier, <b>2</b> et <b>3</b> aux coudes.",
    "att": {
     "1": [
      310,
      -20
     ],
     "2": [
      190,
      190
     ],
     "3": [
      310,
      190
     ],
     "4": [
      310,
      75
     ],
     "5": [
      190,
      75
     ]
    },
    "def": {
     "X1": [
      300,
      12
     ],
     "X2": [
      200,
      165
     ],
     "X3": [
      300,
      165
     ],
     "X4": [
      288,
      98
     ],
     "X5": [
      212,
      98
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> remonte en haut et reçoit la remise, sans danger.",
    "att": {
     "2": [
      250,
      300
     ]
    },
    "def": {
     "X2": [
      250,
      265
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>1</b> entre sur le terrain par la droite. <b>4</b> pose un écran sur <b>X1</b>.",
    "att": {
     "1": [
      360,
      25
     ],
     "4": [
      335,
      60
     ]
    },
    "def": {
     "X1": [
      345,
      45
     ],
     "X4": [
      300,
      85
     ]
    }
   },
   {
    "texte": "<b>1</b> coupe derrière l'écran, vers le milieu. <b>X1</b> est bloquée. <b>2</b> lui passe.",
    "att": {
     "1": [
      255,
      65
     ]
    },
    "def": {
     "X1": [
      370,
      35
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Lay-up de <b>1</b>.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "rj-fond-ascenseur": {
  "titre": "Sous le panier : les portes de l'ascenseur",
  "contre": "remise en jeu sous le panier",
  "resume": "Notre tireuse part de sous le panier et passe entre deux coéquipières, qui se referment derrière elle comme des portes. Tir à 3 points en haut.",
  "etapes": [
   {
    "texte": "<b>1</b> remet. <b>4</b> et <b>5</b> aux coudes, <b>3</b> (la tireuse) sous le panier, <b>2</b> dans le coin droit.",
    "att": {
     "1": [
      310,
      -20
     ],
     "4": [
      205,
      200
     ],
     "5": [
      295,
      200
     ],
     "3": [
      230,
      70
     ],
     "2": [
      460,
      40
     ]
    },
    "def": {
     "X1": [
      300,
      12
     ],
     "X4": [
      205,
      170
     ],
     "X5": [
      295,
      170
     ],
     "X3": [
      250,
      95
     ],
     "X2": [
      432,
      60
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>3</b> monte et passe <b>entre</b> <b>4</b> et <b>5</b>.",
    "att": {
     "3": [
      250,
      215
     ]
    },
    "def": {
     "X3": [
      250,
      175
     ]
    }
   },
   {
    "texte": "<b>4</b> et <b>5</b> se <b>referment</b> derrière elle : <b>X3</b> est bloquée. <b>3</b> continue jusqu'en haut.",
    "att": {
     "4": [
      232,
      228
     ],
     "5": [
      268,
      228
     ],
     "3": [
      250,
      310
     ]
    },
    "def": {
     "X3": [
      250,
      195
     ],
     "X4": [
      210,
      195
     ],
     "X5": [
      290,
      195
     ]
    }
   },
   {
    "texte": "Passe de <b>1</b> à <b>3</b>.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tir à 3 points de <b>3</b>.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "rj-cote-securite": {
  "titre": "De côté : remettre sans perdre le ballon",
  "contre": "remise en jeu de côté",
  "resume": "Quand on veut juste remettre le ballon en sécurité : un écran libère la meneuse, et la grande sert de deuxième choix.",
  "etapes": [
   {
    "texte": "<b>1</b> remet de côté. <b>2</b> (la meneuse) près de la raquette, refusée par <b>X2</b>. <b>5</b> un peu plus haut.",
    "att": {
     "1": [
      -6,
      330
     ],
     "2": [
      140,
      210
     ],
     "5": [
      140,
      330
     ],
     "3": [
      430,
      250
     ],
     "4": [
      320,
      80
     ]
    },
    "def": {
     "X1": [
      24,
      330
     ],
     "X2": [
      125,
      240
     ],
     "X5": [
      165,
      310
     ],
     "X3": [
      405,
      230
     ],
     "X4": [
      300,
      95
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> descend poser un écran sur <b>X2</b>.",
    "att": {
     "5": [
      130,
      260
     ]
    },
    "def": {
     "X5": [
      160,
      285
     ]
    }
   },
   {
    "texte": "<b>2</b> remonte vers le ballon en frôlant l'écran et reçoit.",
    "att": {
     "2": [
      80,
      390
     ]
    },
    "def": {
     "X2": [
      108,
      222
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>1</b> entre sur le terrain. Si <b>2</b> avait été refusée, <b>5</b> se retourne vers le ballon : c'est le 2e choix.",
    "att": {
     "1": [
      40,
      300
     ],
     "5": [
      150,
      230
     ]
    },
    "def": {
     "X1": [
      60,
      280
     ],
     "X5": [
      175,
      225
     ]
    }
   }
  ]
 },
 "rj-cote-x": {
  "titre": "De côté : le croisement",
  "contre": "remise en jeu de côté",
  "resume": "Deux joueuses l'une au-dessus de l'autre partent en même temps et se croisent : une vers le ballon, une vers le panier. Les défenseuses se gênent.",
  "etapes": [
   {
    "texte": "<b>1</b> remet de côté. <b>2</b> et <b>3</b> l'une au-dessus de l'autre, près de la raquette.",
    "att": {
     "1": [
      -6,
      330
     ],
     "2": [
      200,
      160
     ],
     "3": [
      200,
      250
     ],
     "4": [
      450,
      45
     ],
     "5": [
      430,
      250
     ]
    },
    "def": {
     "X1": [
      24,
      330
     ],
     "X2": [
      225,
      150
     ],
     "X3": [
      225,
      240
     ],
     "X4": [
      425,
      65
     ],
     "X5": [
      405,
      230
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Au signal, elles <b>se croisent</b> : <b>2</b> monte vers le ballon, <b>3</b> descend vers le panier.",
    "att": {
     "2": [
      90,
      370
     ],
     "3": [
      215,
      75
     ]
    },
    "def": {
     "X2": [
      170,
      210
     ],
     "X3": [
      215,
      190
     ]
    }
   },
   {
    "texte": "Les deux défenseuses se sont gênées : <b>3</b> est seule près du panier. Passe.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Lay-up de <b>3</b>. Sinon, la passe va à <b>2</b>.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "lf-ils-tirent": {
  "titre": "Leurs lancers francs : notre placement",
  "contre": "lancers francs",
  "resume": "Nous prenons les premières places près du panier (et une 3e place). Quand le ballon quitte les mains de la tireuse, chacune boxe une joueuse.",
  "etapes": [
   {
    "texte": "Elles tirent. <b>X4</b> et <b>X5</b> aux <b>premières places</b>, <b>X3</b> à la 3e place à gauche. <b>X1</b> et <b>X2</b> derrière la ligne à 3 points.",
    "att": {
     "1": [
      250,
      210
     ],
     "4": [
      150,
      115
     ],
     "5": [
      350,
      115
     ],
     "2": [
      430,
      300
     ],
     "3": [
      80,
      330
     ]
    },
    "def": {
     "X4": [
      150,
      75
     ],
     "X5": [
      350,
      75
     ],
     "X3": [
      150,
      155
     ],
     "X1": [
      250,
      300
     ],
     "X2": [
      400,
      320
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> tire.",
    "att": {},
    "def": {},
    "tir": true
   },
   {
    "texte": "Le ballon part : <b>X4</b> et <b>X5</b> passent devant leur joueuse, <b>X3</b> boxe la tireuse.",
    "att": {
     "4": [
      160,
      130
     ],
     "5": [
      340,
      130
     ],
     "1": [
      250,
      215
     ]
    },
    "def": {
     "X4": [
      190,
      105
     ],
     "X5": [
      310,
      105
     ],
     "X3": [
      235,
      180
     ]
    }
   },
   {
    "texte": "Le rebond est pour nous. <b>X1</b> et <b>X2</b> partent déjà vers l'autre panier pour la contre-attaque.",
    "att": {},
    "def": {
     "X1": [
      250,
      400
     ],
     "X2": [
      430,
      420
     ]
    }
   }
  ],
  "nous": "def"
 },
 "lf-on-tire": {
  "titre": "Nos lancers francs : notre placement",
  "contre": "lancers francs",
  "resume": "Nos grandes aux 2es places pour se battre au rebond. Les deux autres restent derrière, prêtes à revenir en défense.",
  "etapes": [
   {
    "texte": "<b>1</b> tire. <b>4</b> et <b>5</b> aux <b>2es places</b>. <b>2</b> et <b>3</b> derrière la ligne à 3 points.",
    "att": {
     "1": [
      250,
      210
     ],
     "4": [
      150,
      115
     ],
     "5": [
      350,
      115
     ],
     "2": [
      430,
      300
     ],
     "3": [
      80,
      330
     ]
    },
    "def": {
     "X4": [
      150,
      75
     ],
     "X5": [
      350,
      75
     ],
     "X3": [
      150,
      155
     ],
     "X1": [
      250,
      300
     ],
     "X2": [
      400,
      320
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> tire.",
    "att": {},
    "def": {},
    "tir": true
   },
   {
    "texte": "<b>4</b> et <b>5</b> passent par le milieu de la raquette pour aller chercher le rebond. <b>2</b> et <b>3</b> reculent tout de suite.",
    "att": {
     "4": [
      200,
      95
     ],
     "5": [
      300,
      95
     ],
     "2": [
      400,
      430
     ],
     "3": [
      110,
      430
     ]
    },
    "def": {
     "X4": [
      170,
      85
     ],
     "X5": [
      330,
      85
     ]
    }
   },
   {
    "texte": "Panier réussi ou pas : on ne laisse jamais de contre-attaque facile. Si c'est réussi, on se place pour défendre (ou presser).",
    "att": {},
    "def": {}
   }
  ]
 },
 "entre-deux": {
  "titre": "L'entre-deux du début",
  "contre": "entre-deux",
  "resume": "Notre sauteuse tape le ballon vers une coéquipière placée devant. Deux joueuses devant, deux derrière pour ne pas laisser de panier facile si on perd.",
  "etapes": [
   {
    "texte": "Entre-deux au rond central. Nous attaquons le panier du haut. <b>5</b> saute, <b>1</b> et <b>2</b> sont devant, <b>3</b> et <b>4</b> derrière.",
    "att": {
     "5": [
      250,
      495
     ],
     "1": [
      185,
      405
     ],
     "2": [
      315,
      405
     ],
     "3": [
      185,
      545
     ],
     "4": [
      315,
      545
     ]
    },
    "def": {
     "X5": [
      250,
      445
     ],
     "X1": [
      250,
      380
     ],
     "X2": [
      380,
      470
     ],
     "X3": [
      120,
      470
     ],
     "X4": [
      250,
      590
     ]
    }
   },
   {
    "texte": "<b>5</b> tape le ballon vers <b>1</b>, devant elle.",
    "att": {},
    "def": {},
    "ballon": 1
   },
   {
    "texte": "<b>1</b> et <b>2</b> foncent vers notre panier tout de suite.",
    "att": {
     "1": [
      200,
      230
     ],
     "2": [
      350,
      170
     ]
    },
    "def": {
     "X1": [
      230,
      280
     ],
     "X2": [
      370,
      320
     ],
     "X3": [
      150,
      400
     ]
    }
   },
   {
    "texte": "Passe à <b>2</b>, qui coupe au panier.",
    "att": {
     "2": [
      300,
      90
     ]
    },
    "def": {
     "X2": [
      350,
      220
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Lay-up de <b>2</b>. (Si on perd l'entre-deux, <b>3</b> et <b>4</b> sont déjà derrière pour défendre.)",
    "att": {},
    "def": {},
    "tir": true
   }
  ],
  "terrain": "complet"
 }
});

/* ====== Paquet 8 : on ne marque plus (2026-12-02) ====== */
Object.assign(JEUX, {
 "om-grande-dehors": {
  "titre": "Sortir leur grande de la raquette",
  "contre": "contre une grande qui bloque la raquette",
  "resume": "Notre grande monte poser un écran loin du panier. Leur grande doit la suivre : la raquette est vide pour notre meneuse.",
  "etapes": [
   {
    "texte": "Leur grande (<b>X5</b>) reste sous le panier et bloque tout. Notre <b>5</b> est près d'elle.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      190,
      80
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      405,
      220
     ],
     "X3": [
      95,
      225
     ],
     "X4": [
      430,
      60
     ],
     "X5": [
      215,
      100
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> monte tout en haut poser un écran pour <b>1</b>. <b>X5</b> doit la suivre loin du panier.",
    "att": {
     "5": [
      285,
      302
     ]
    },
    "def": {
     "X5": [
      300,
      262
     ]
    }
   },
   {
    "texte": "<b>1</b> frôle l'écran et fonce à droite. <b>X1</b> est bloquée. <b>La raquette est vide.</b>",
    "att": {
     "1": [
      320,
      170
     ]
    },
    "def": {
     "X1": [
      255,
      292
     ]
    }
   },
   {
    "texte": "Lay-up de <b>1</b>. Si <b>X5</b> redescend vite, <b>5</b> est seule en haut pour tirer.",
    "att": {
     "1": [
      272,
      75
     ]
    },
    "def": {
     "X5": [
      285,
      200
     ]
    },
    "tir": true
   }
  ]
 },
 "om-penetre-passe": {
  "titre": "Pénétrer et passer à la grande",
  "contre": "contre une grande qui bloque la raquette",
  "resume": "Quand leur grande sort pour arrêter notre meneuse, notre grande, cachée près de la ligne de fond, est seule.",
  "etapes": [
   {
    "texte": "Notre <b>5</b> se cache près de la ligne de fond, à droite. <b>4</b> dans le coin gauche.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      40,
      45
     ],
     "5": [
      360,
      55
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      405,
      220
     ],
     "X3": [
      95,
      225
     ],
     "X4": [
      75,
      60
     ],
     "X5": [
      315,
      85
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> fonce dans la raquette. <b>X5</b> monte pour l'arrêter.",
    "att": {
     "1": [
      265,
      165
     ]
    },
    "def": {
     "X1": [
      262,
      215
     ],
     "X5": [
      275,
      120
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>5</b>, seule derrière.",
    "att": {
     "5": [
      330,
      55
     ]
    },
    "def": {},
    "ballon": 5
   },
   {
    "texte": "<b>5</b> marque tout près du panier.",
    "att": {
     "5": [
      290,
      60
     ]
    },
    "def": {},
    "tir": true
   }
  ]
 },
 "om-poste-bas": {
  "titre": "Donner le ballon près du panier",
  "contre": "quand on rate nos tirs de loin",
  "resume": "Quand les tirs de loin ne rentrent pas, on va chercher des paniers faciles : notre grande bloque sa défenseuse avec son dos et reçoit près du panier.",
  "etapes": [
   {
    "texte": "<b>5</b> se place près du panier à gauche, <b>X5</b> derrière elle.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      180,
      85
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      405,
      220
     ],
     "X3": [
      95,
      225
     ],
     "X4": [
      430,
      60
     ],
     "X5": [
      205,
      108
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à <b>3</b>. <b>5</b> se fait <b>large</b> et bloque <b>X5</b> avec son dos, une main levée vers le ballon.",
    "att": {},
    "def": {
     "X3": [
      100,
      210
     ],
     "X5": [
      205,
      112
     ]
    },
    "ballon": 3
   },
   {
    "texte": "<b>3</b> passe à <b>5</b>, à terre, du côté où <b>X5</b> n'est pas.",
    "att": {},
    "def": {},
    "ballon": 5
   },
   {
    "texte": "<b>5</b> pivote vers la ligne de fond et marque.",
    "att": {
     "5": [
      215,
      65
     ]
    },
    "def": {
     "X5": [
      220,
      100
     ]
    },
    "tir": true
   }
  ]
 },
 "om-haut-bas": {
  "titre": "La passe du haut vers le bas",
  "contre": "quand on rate nos tirs de loin",
  "resume": "Une grande en haut de la raquette, une grande près du panier. Celle du haut reçoit, et passe à celle du bas, qui bloque sa défenseuse.",
  "etapes": [
   {
    "texte": "<b>4</b> en haut de la raquette, <b>5</b> près du panier à droite.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      250,
      195
     ],
     "5": [
      300,
      85
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      405,
      220
     ],
     "X3": [
      95,
      225
     ],
     "X4": [
      250,
      165
     ],
     "X5": [
      282,
      112
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à <b>4</b>. <b>5</b> bloque <b>X5</b> avec son dos, du côté du panier.",
    "att": {},
    "def": {
     "X5": [
      270,
      118
     ],
     "X4": [
      250,
      170
     ]
    },
    "ballon": 4
   },
   {
    "texte": "<b>4</b> lance une passe haute et douce par-dessus <b>X5</b>.",
    "att": {
     "5": [
      295,
      80
     ]
    },
    "def": {},
    "ballon": 5
   },
   {
    "texte": "<b>5</b> attrape et marque.",
    "att": {
     "5": [
      270,
      70
     ]
    },
    "def": {},
    "tir": true
   }
  ]
 },
 "om-venir-ballon": {
  "titre": "Aller chercher le ballon",
  "contre": "quand on perd trop de ballons",
  "resume": "Beaucoup de ballons perdus viennent de passes attendues sur place. La receveuse court vers le ballon, l'attrape à deux mains et le protège.",
  "etapes": [
   {
    "texte": "<b>X2</b> guette la passe pour l'intercepter.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      70,
      240
     ],
     "4": [
      460,
      45
     ],
     "5": [
      190,
      85
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      400,
      260
     ],
     "X3": [
      95,
      225
     ],
     "X4": [
      430,
      60
     ],
     "X5": [
      212,
      105
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> <b>court vers le ballon</b> et le demande, la main tendue : <b>X2</b> reste derrière elle.",
    "att": {
     "2": [
      365,
      290
     ]
    },
    "def": {
     "X2": [
      390,
      270
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> attrape à deux mains, <b>pivote</b> et protège le ballon avec son corps. Elle regarde le panier.",
    "att": {},
    "def": {
     "X2": [
      380,
      255
     ]
    }
   },
   {
    "texte": "Passe à terre à <b>4</b> dans le coin : une passe courte et sûre.",
    "att": {},
    "def": {
     "X4": [
      440,
      70
     ]
    },
    "ballon": 4
   }
  ]
 },
 "om-espacement": {
  "titre": "S'écarter pour respirer",
  "contre": "quand on perd trop de ballons",
  "resume": "Quand nos joueuses sont trop proches, une défenseuse peut en garder deux et couper les passes. On s'écarte, puis on passe et on coupe.",
  "etapes": [
   {
    "texte": "<b>Trop serrées</b> : les défenseuses sont toutes proches du ballon.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      330,
      265
     ],
     "3": [
      170,
      265
     ],
     "4": [
      300,
      175
     ],
     "5": [
      200,
      175
     ]
    },
    "def": {
     "X1": [
      250,
      285
     ],
     "X2": [
      320,
      235
     ],
     "X3": [
      180,
      235
     ],
     "X4": [
      290,
      150
     ],
     "X5": [
      210,
      150
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>On s'écarte</b> : 4 à 5 mètres entre chaque joueuse. Les défenseuses doivent s'écarter aussi.",
    "att": {
     "2": [
      435,
      240
     ],
     "3": [
      65,
      240
     ],
     "4": [
      455,
      45
     ],
     "5": [
      180,
      85
     ]
    },
    "def": {
     "X2": [
      413,
      217
     ],
     "X3": [
      87,
      217
     ],
     "X4": [
      423,
      46
     ],
     "X5": [
      209,
      71
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>, puis coupe vers le panier.",
    "att": {
     "1": [
      280,
      150
     ]
    },
    "def": {
     "X1": [
      270,
      200
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> lui redonne le ballon : lay-up. Avec de l'espace, les passes sont faciles.",
    "att": {
     "1": [
      268,
      78
     ]
    },
    "def": {
     "X1": [
      250,
      52
     ]
    },
    "ballon": 1,
    "tir": true
   }
  ]
 },
 "z23-milieu": {
  "titre": "Contre la 2-3 : la passe au milieu",
  "contre": "contre une zone 2-3",
  "resume": "Le trou de la zone 2-3 est en haut de la raquette. Une joueuse s'y place : quand elle reçoit, toute la zone se resserre sur elle.",
  "etapes": [
   {
    "texte": "Ballon à l'aile droite. La zone glisse de ce côté. <b>4</b> attend dans le coin gauche.",
    "att": {
     "1": [
      250,
      330
     ],
     "2": [
      430,
      250
     ],
     "3": [
      70,
      250
     ],
     "4": [
      120,
      50
     ],
     "5": [
      330,
      60
     ]
    },
    "def": {
     "X2": [
      400,
      230
     ],
     "X1": [
      270,
      235
     ],
     "X5": [
      410,
      130
     ],
     "X4": [
      305,
      95
     ],
     "X3": [
      185,
      110
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>4</b> monte <b>au milieu</b>, dans le trou de la zone, et reçoit.",
    "att": {
     "4": [
      245,
      190
     ]
    },
    "def": {},
    "ballon": 4
   },
   {
    "texte": "<b>X4</b> monte l'arrêter. <b>4</b> se retourne : <b>5</b> est seule près du panier.",
    "att": {},
    "def": {
     "X4": [
      250,
      150
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>5</b> marque. (Si personne ne monte, c'est <b>4</b> qui tire.)",
    "att": {
     "5": [
      290,
      65
     ]
    },
    "def": {},
    "tir": true
   }
  ]
 },
 "z23-ligne-de-fond": {
  "titre": "Contre la 2-3 : la course sous la zone",
  "contre": "contre une zone 2-3",
  "resume": "Une tireuse court sous la zone, d'un coin à l'autre. Un écran bloque la défenseuse du bas : elle est seule dans le coin.",
  "etapes": [
   {
    "texte": "<b>3</b> dans le coin gauche, <b>5</b> près du panier à droite, <b>4</b> en haut de la raquette.",
    "att": {
     "1": [
      250,
      320
     ],
     "2": [
      430,
      240
     ],
     "3": [
      40,
      45
     ],
     "4": [
      250,
      200
     ],
     "5": [
      330,
      80
     ]
    },
    "def": {
     "X1": [
      185,
      262
     ],
     "X2": [
      315,
      262
     ],
     "X3": [
      100,
      125
     ],
     "X4": [
      250,
      85
     ],
     "X5": [
      400,
      125
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe à <b>2</b>. La zone glisse vers la droite.",
    "att": {},
    "def": {
     "X2": [
      400,
      225
     ],
     "X1": [
      265,
      240
     ],
     "X5": [
      410,
      130
     ],
     "X4": [
      290,
      90
     ],
     "X3": [
      170,
      100
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>3</b> court <b>sous la zone</b> vers le coin droit. <b>5</b> pose un écran sur <b>X5</b>.",
    "att": {
     "3": [
      460,
      45
     ],
     "5": [
      395,
      105
     ]
    },
    "def": {
     "X5": [
      380,
      125
     ],
     "X3": [
      230,
      85
     ]
    }
   },
   {
    "texte": "Passe de <b>2</b> à <b>3</b>, seule dans le coin.",
    "att": {},
    "def": {},
    "ballon": 3
   },
   {
    "texte": "Tir de <b>3</b>.",
    "att": {},
    "def": {},
    "tir": true
   }
  ]
 },
 "z131-coins": {
  "titre": "Contre la 1-3-1 : la passe d'un coin à l'autre",
  "contre": "contre une zone 1-3-1",
  "resume": "La 1-3-1 a une seule joueuse derrière : elle ne peut pas garder les deux coins. Quand elle sort d'un côté, l'autre coin est libre.",
  "etapes": [
   {
    "texte": "Deux joueuses en haut (<b>1</b> et <b>2</b>), une dans chaque coin (<b>3</b> et <b>4</b>), <b>5</b> près du panier.",
    "att": {
     "1": [
      170,
      310
     ],
     "2": [
      330,
      310
     ],
     "3": [
      40,
      45
     ],
     "4": [
      460,
      45
     ],
     "5": [
      250,
      120
     ]
    },
    "def": {
     "X1": [
      250,
      290
     ],
     "X3": [
      120,
      200
     ],
     "X5": [
      250,
      180
     ],
     "X2": [
      380,
      200
     ],
     "X4": [
      250,
      75
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Passe au coin gauche, à <b>3</b>. <b>X4</b>, la seule de derrière, court sur elle. <b>X3</b> descend pour piéger.",
    "att": {},
    "def": {
     "X4": [
      75,
      70
     ],
     "X3": [
      90,
      120
     ],
     "X5": [
      200,
      160
     ],
     "X1": [
      160,
      250
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Avant le piège, <b>3</b> lance la passe <b>par-dessus</b>, jusqu'au coin opposé : personne n'y est.",
    "att": {},
    "def": {},
    "ballon": 4
   },
   {
    "texte": "Tir de <b>4</b>. Si <b>X2</b> descend sur elle, <b>5</b> est seule près du panier.",
    "att": {},
    "def": {
     "X2": [
      400,
      140
     ]
    },
    "tir": true
   }
  ]
 }
});

/* ====== Corrections du réviseur (2026-12-02) ====== */
JEUX["def-dans-le-dos"].etapes[2].texte = "<b>X3</b> l'a vue : elle se met sur son chemin, du côté du ballon. <b>3</b> se cogne à elle et doit faire le tour : elle perd du temps.";
JEUX["presse-milieu"].etapes[0].texte = "Remise en jeu sous le panier qu'on défend : <b>1</b> remet. <b>2 et 3</b> se démarquent, <b>5 se place au milieu</b>, 4 part loin devant.";
JEUX["fdm-passe-longue"].etapes[1].texte = "Au signal, <b>5</b> sprinte jusqu'à la ligne à 3 points d'en face. <b>2</b> et <b>3</b> courent aussi vers le panier qu'on attaque.";
JEUX["ca-sortie-rebond"].etapes[0].texte = "<b>5</b> prend le rebond sous le panier qu'on défend (en bas). Nous attaquons le panier du haut.";
JEUX["ca-apres-panier"].etapes[0].texte = "L'autre équipe vient de marquer dans le panier qu'on défend (en bas). <b>5</b> prend vite le ballon derrière la ligne de fond.";
JEUX["rep-repli"].resume = "Quand on perd le ballon, on sprinte vers le panier qu'on défend en regardant le ballon. La plus proche arrête le ballon, une autre protège le panier.";
JEUX["rep-repli"].etapes[2].texte = "<b>X4</b> court jusqu'au panier qu'on défend pour le <b>protéger</b>. Les autres reviennent en regardant le ballon par-dessus l'épaule.";
JEUX["entre-deux"].etapes[2].texte = "<b>1</b> et <b>2</b> foncent vers le panier qu'on attaque tout de suite.";
JEUX["nd-presse-221"].etapes[2].texte = "<b>2</b> dribble le long de la ligne. Juste après la ligne du milieu : <b>piège</b> de <b>X1</b> (derrière) et <b>X3</b> (devant).";
JEUX["nd-presse-221"].etapes[3].texte = "<b>X2</b> coupe la passe au milieu, <b>X4</b> la passe le long de la ligne, <b>X5</b> garde le panier. <b>2</b> est coincée : elle n'a plus le droit de revenir en arrière (retour en zone), et la ligne de côté l'enferme aussi.";
JEUX["fdm-passe-longue"].resume = "Remise en jeu sous le panier de l'autre équipe, tout le terrain à traverser. Une grande attrape la passe longue et remet tout de suite à une coupeuse. Seulement s'il ne reste plus de temps mort : avec un temps mort dans les 2 dernières minutes, on remet le ballon en zone avant.";
JEUX["fdm-isolation"].etapes[1].texte = "<b>1</b> dribble sur place et regarde le chrono. On attaque à <b>8 secondes</b> : assez pour tirer et prendre le rebond ; il restera très peu de temps à l'autre équipe.";
JEUX["fdm-marteau"].etapes[0].texte = "<b>1</b> à l'aile droite avec le ballon. <b>2</b> (la tireuse) à l'aile gauche, de l'autre côté. <b>4</b> près du panier à gauche, <b>5</b> au coude droit, <b>3</b> en haut.";
JEUX["fdm-marteau"].etapes[1].texte = "<b>1</b> fonce au panier par la ligne de fond. <b>X5</b> vient l'aider, et <b>X2</b> descend aussi dans la raquette en regardant le ballon.";
JEUX["fdm-marteau"].etapes[2].texte = "<b>4</b> pose un écran dans le dos de <b>X2</b> (le « marteau »). <b>2</b> recule de l'aile jusqu'au coin, derrière la ligne des 3 points.";
JEUX["def-aide-recup"].etapes[4].texte = "<b>X5</b> remonte prendre <b>3</b>, laissée seule par <b>X3</b>. <b>X2</b> rattrape <b>2</b>. Chacune a retrouvé une joueuse : pas de tir facile.";
JEUX["lf-ils-tirent"].etapes[2].texte = "Le ballon part : <b>X4</b> et <b>X5</b> se tournent et boxent la joueuse à côté d'elles, <b>X3</b> boxe la tireuse.";
JEUX["nd-hh-piege-coin"].etapes[1].texte = "<b>X2</b> lâche <b>2</b> et vient enfermer <b>4</b> avec <b>X4</b> : genou contre genou, bras en l'air, sans toucher <b>4</b>.";
JEUX["nd-presse-1211"].etapes[3].texte = "<b>2</b> est enfermée : passe ratée, ballon perdu, ou elle garde le ballon 5 secondes, serrée : c'est une violation. Si la passe sort quand même, tout le monde court revenir en défense.";
JEUX["lf-on-tire"].etapes[0].texte = "<b>1</b> à la ligne des lancers francs. <b>4</b> et <b>5</b> aux <b>2es places</b>. <b>2</b> et <b>3</b> derrière la ligne à 3 points.";
JEUX["fdm-defense-3pts"].resume = "Le seul danger est le tir à 3 points. On colle les tireuses, on change sur les écrans et on laisse le lay-up s'il le faut.";
JEUX["fdm-defense-3pts"].etapes[3].texte = "La passe va à <b>3</b> : <b>X5</b> est déjà là, la main levée. Pas de tir à 3 points. Jamais de faute sur la tireuse : ce serait 3 lancers francs.";
JEUX["hh-horns"].etapes[3].texte = "<b>5</b> roule vers le panier. <b>4</b> s'écarte vers le haut pour faire de la place.";
JEUX["fdm-pnr-ecarte"].etapes[0].texte = "<b>1</b> en haut. <b>2</b> et <b>3</b> dans les coins, <b>4</b> à l'aile gauche, <b>5</b> en haut à droite.";
JEUX["fdm-isolation"].etapes[4].texte = "Tir à 3 points de <b>3</b>, seule dans le coin.";
JEUX["z23-ligne-de-fond"].etapes[4].texte = "Tir à 3 points de <b>3</b>.";
JEUX["spe-triangle"].etapes[4].texte = "Tir à 3 points de <b>3</b>. Si <b>X4</b> sort sur elle, c'est <b>4</b> dans le coin qui est libre.";
JEUX["spe-box-trous"].etapes[3].texte = "Tir à 3 points de <b>3</b>. Si <b>X4</b> sort sur elle, <b>4</b> plonge au panier pour la passe.";
JEUX["z23-ligne-de-fond"].resume = "Une tireuse court sous la zone, d'un coin à l'autre. Un écran bloque la défenseuse du bas : la tireuse est seule dans le coin.";
JEUX["spe-piege-mi"].etapes[1].texte = "<b>Le piège</b> : <b>X1</b> et <b>X2</b> enferment <b>1</b> contre les lignes. <b>1</b> ne s'arrête pas de dribbler trop tôt ; si elle s'arrête : ballon haut, et elle pivote, sans paniquer.";
JEUX["om-penetre-passe"].resume = "Quand leur grande sort pour arrêter notre meneuse, notre grande, cachée près de la ligne de fond (juste à côté de la raquette, jamais 3 secondes dedans), est seule.";
JEUX["om-poste-bas"].resume = "Quand les tirs de loin ne rentrent pas, on va chercher des paniers faciles : notre grande bloque sa défenseuse avec son dos et reçoit près du panier. Attention : jamais plus de 3 secondes dans la raquette.";
JEUX["def-ligne-de-fond"].etapes[0].texte = "<b>X2</b> se décale un peu <b>vers le milieu du terrain</b>, devant <b>2</b>.";
JEUX["nd-zone-23"].etapes[3].texte = "Retour en haut, et <b>5</b> monte au milieu de la zone. <b>X4</b> monte la gêner, <b>X1</b> et <b>X2</b> reviennent en haut.";
JEUX["fdm-marteau"].etapes[0].att["2"] = [55, 200];
JEUX["fdm-marteau"].etapes[0].def["X2"] = [82, 185];
JEUX["fdm-marteau"].etapes[0].att["3"] = [250, 330];
JEUX["fdm-marteau"].etapes[0].def["X3"] = [250, 298];
JEUX["fdm-marteau"].etapes[1].def["X2"] = [125, 145];
JEUX["fdm-marteau"].etapes[2].att["2"] = [22, 62];
JEUX["fdm-marteau"].etapes[2].att["4"] = [88, 118];
JEUX["fdm-marteau"].etapes[2].def["X2"] = [118, 140];
JEUX["fdm-marteau"].etapes[2].def["X4"] = [125, 100];
JEUX["def-aide-recup"].etapes[4].def["X5"] = [100, 215];
JEUX["nd-presse-221"].etapes[2].att["2"] = [70, 505];
JEUX["nd-presse-221"].etapes[2].def["X1"] = [100, 470];
JEUX["nd-presse-221"].etapes[2].def["X3"] = [75, 550];

/* ====== Phrase courte par jeu, pour les temps morts (2026-12-02) ====== */
JEUX["positions"].court = "1 en haut, 2 et 3 aux ailes, 4 et 5 près du panier : on s'écarte.";
JEUX["zone32-milieu"].court = "Une joueuse au milieu de leur zone : elle reçoit et se retourne.";
JEUX["zone32-hautbas"].court = "Une en haut, une en bas : celle du haut passe à celle du bas.";
JEUX["zone32-coin"].court = "On attire la zone d'un côté, le coin opposé est libre.";
JEUX["zone32-transition"].court = "On court avant que la zone soit placée !";
JEUX["zone23-postehaut"].court = "Une meneuse entre leurs deux du haut, une joueuse au milieu.";
JEUX["zone23-coincourt"].court = "Une joueuse sur la ligne de fond, entre le coin et la raquette.";
JEUX["zone23-renversement"].court = "Le ballon change de côté plus vite que leur zone.";
JEUX["presse-milieu"].court = "Une joueuse au milieu : la passe au milieu casse la presse.";
JEUX["presse-retour"].court = "Piégée ? On redonne à la passeuse et on change de côté.";
JEUX["zone131-coins"].court = "Passe au coin : leur seule joueuse du bas doit courir.";
JEUX["zone131-fond"].court = "Une joueuse court derrière la zone, d'un coin court à l'autre.";
JEUX["remise-box"].court = "En carré : l'écran libère une joueuse au panier.";
JEUX["remise-stack"].court = "En file, et au « go ! » tout le monde part.";
JEUX["ex-layup-2files"].court = "Lay-up, je prends mon rebond, je change de file.";
JEUX["ex-mikan"].court = "Droite, gauche, sans laisser tomber le ballon.";
JEUX["ex-slalom"].court = "Je change de main à chaque cône, puis lay-up.";
JEUX["ex-tt-zigzag"].court = "Je glisse sans croiser les pieds, je reste devant.";
JEUX["ex-coupe-v"].court = "Vers le panier, puis je remonte vite vers le ballon.";
JEUX["ex-donne-va"].court = "Je passe, je coupe, je reçois.";
JEUX["ex-tt-huit"].court = "Je passe et je cours derrière celle qui a reçu.";
JEUX["ex-tt-3c2"].court = "Défense : celle du haut arrête le ballon, celle du bas prend la passe.";
JEUX["ex-shell"].court = "À chaque passe, toutes les défenseuses bougent.";
JEUX["ex-closeout"].court = "Sprint, petits pas, main haute.";
JEUX["ex-pick-roll"].court = "Écran, puis je roule vers le panier.";
JEUX["ex-ecran-bas"].court = "Je descends poser l'écran, elle monte recevoir.";
JEUX["ex-cercle-blocage"].court = "Je touche, je bloque, je tiens 3 secondes.";
JEUX["ex-singe"].court = "On passe sans dribbler, avec une feinte.";
JEUX["ex-etoile"].court = "Je passe en face et je cours à sa place.";
JEUX["ex-autour-monde"].court = "Panier réussi = j'avance au prochain endroit.";
JEUX["ex-tt-navette"].court = "Je touche chaque ligne et je reviens.";
JEUX["ex-agilite"].court = "Droite, gauche, milieu : le plus vite possible.";
JEUX["ex-1c1-aile"].court = "Triple menace, une feinte, et je pars vite.";
JEUX["ex-penetre-passe"].court = "J'attire l'aide, je passe à celle qui est seule.";
JEUX["ex-drop-step"].court = "Je sens la défenseuse et je pars de l'autre côté.";
JEUX["ex-handoff"].court = "Je donne de main à main et je deviens l'écran.";
JEUX["ex-flare"].court = "L'écran me libère, je m'écarte pour le 3 points.";
JEUX["ex-2c1"].court = "La porteuse attaque tout droit : la défenseuse doit choisir.";
JEUX["ex-backdoor"].court = "Elle me refuse trop ? Je coupe dans son dos.";
JEUX["hh-horns"].court = "Deux grandes aux coudes : écran pour la meneuse, l'autre s'écarte.";
JEUX["hh-ucla"].court = "Passe à l'aile, et la meneuse coupe en frôlant l'écran.";
JEUX["hh-flex"].court = "L'écran au panier : elle traverse sous le panier.";
JEUX["hh-passe-va"].court = "Je passe, je coupe, une coéquipière prend ma place.";
JEUX["hh-pnr-coin"].court = "Pick and roll : si le coin aide, passe au coin.";
JEUX["hh-pick-pop"].court = "L'écran, puis la grande recule et tire.";
JEUX["hh-hand-off"].court = "La grande donne de main à main et devient l'écran.";
JEUX["hh-ascenseur"].court = "Elle passe entre les deux, les portes se ferment.";
JEUX["hh-iso"].court = "Ballon à notre meilleure, tout le monde s'écarte.";
JEUX["hh-croise"].court = "Écran croisé : notre pivot arrive seule au panier.";
JEUX["hh-stagger"].court = "Deux écrans de suite pour notre tireuse.";
JEUX["fdm-cote-retour"].court = "La passeuse redonne vite et reprend tout de suite pour le 3.";
JEUX["fdm-cote-lob"].court = "Écran dans le dos de sa défenseuse, et lob à la grande.";
JEUX["fdm-fond-coin"].court = "La tireuse descend au coin, passe courte, tir à 3.";
JEUX["fdm-cote-escalier"].court = "Deux écrans de suite, notre tireuse sort seule à 3 points.";
JEUX["fdm-marteau"].court = "La meneuse fonce sur la ligne de fond, l'écran libère le coin.";
JEUX["fdm-isolation"].court = "Ballon à notre meilleure, on attaque à 8 secondes.";
JEUX["fdm-pnr-ecarte"].court = "Pick and roll, les trois autres loin : on lit la défense.";
JEUX["fdm-garder-ballon"].court = "On mène : les 4 coins, on fait circuler, lay-up seulement.";
JEUX["fdm-defense-3pts"].court = "On mène de 3 : on colle les tireuses, on change, aucune faute sur un tir à 3.";
JEUX["fdm-passe-longue"].court = "La grande court, attrape la passe longue et remet tout de suite.";
JEUX["def-aide-recup"].court = "On aide, puis tout le monde revient sur une joueuse.";
JEUX["def-closeout"].court = "Sprint, petits pas, main haute, on ne saute pas.";
JEUX["def-ligne-de-fond"].court = "Fermez le milieu, envoyez-la vers la ligne de fond.";
JEUX["def-pnr-changer"].court = "Sur l'écran : « Change ! »";
JEUX["def-pnr-sortir"].court = "La grande sort fort, puis tout le monde revient.";
JEUX["def-pnr-en-bas"].court = "Notre grande reste en bas, pas de lay-up.";
JEUX["def-poste-devant"].court = "Devant leur grande, une coéquipière derrière pour le lob.";
JEUX["def-poste-double"].court = "Leur grande reçoit ? On l'enferme à deux.";
JEUX["def-tireuse-refuser"].court = "Main et pied dans la ligne de passe : elle ne reçoit pas.";
JEUX["def-tireuse-ecran"].court = "Par-dessus l'écran, collée à elle comme son ombre.";
JEUX["def-rebond-boxer"].court = "Au tir : on touche, on boxe, puis on prend le ballon.";
JEUX["def-dans-le-dos"].court = "Voir le ballon ET sa joueuse.";
JEUX["nd-hh-placement"].court = "Collée au ballon, dans la ligne de passe, ou dans la raquette.";
JEUX["nd-hh-piege-coin"].court = "Ballon au coin : on l'enferme à deux.";
JEUX["nd-zone-23"].court = "Zone 2-3 : bras levés, on glisse à chaque passe.";
JEUX["nd-zone-32"].court = "Zone 3-2 : on gêne les tireuses, on glisse avec le ballon.";
JEUX["nd-zone-131"].court = "Zone 1-3-1 : on piège au coin.";
JEUX["nd-presse-1211"].court = "Presse 1-2-1-1 : piège dès la première passe.";
JEUX["nd-presse-221"].court = "Presse 2-2-1 : on piège juste après la ligne du milieu.";
JEUX["spe-box-ecrans"].court = "Deux écrans pour libérer notre meilleure : la boîte doit sortir.";
JEUX["spe-box-trous"].court = "On se place dans les trous de la boîte et on tire sans peur.";
JEUX["spe-triangle"].court = "Les autres sont seules : on tire.";
JEUX["spe-piege-mi"].court = "Une joueuse au milieu : la passe au milieu casse le piège.";
JEUX["spe-changent-poste"].court = "Une petite sur notre grande ? Ballon à la grande, près du panier.";
JEUX["spe-changent-glisse"].court = "Elles changent trop tôt ? La poseuse file au panier.";
JEUX["spe-refus-dos"].court = "Elle te refuse ? Coupe dans son dos.";
JEUX["spe-refus-poste-haut"].court = "Tout est refusé : la grande monte au coude, on coupe dans le dos.";
JEUX["presse-221"].court = "Passe au milieu avant le piège, puis on attaque vite.";
JEUX["ca-sortie-rebond"].court = "Rebond, passe sur le côté, trois couloirs !";
JEUX["ca-3c2"].court = "La meneuse au milieu, les deux autres larges.";
JEUX["ca-2c1"].court = "On s'écarte, et la porteuse attaque le panier.";
JEUX["ca-traineuse"].court = "La défense est revenue ? La traîneuse arrive seule en haut.";
JEUX["ca-apres-panier"].court = "Leur panier ? Remise vite, on court !";
JEUX["rep-repli"].court = "On sprinte en regardant le ballon : une arrête le ballon, une protège le panier.";
JEUX["rep-2c1"].court = "Seule contre deux : protège le panier et gagne du temps.";
JEUX["rep-3c2"].court = "Une en haut sur le ballon, une en bas sur la première passe.";
JEUX["rj-fond-ligne"].court = "En ligne, au signal : l'écran libère la grande au panier.";
JEUX["rj-fond-retour"].court = "On remet en sécurité, la passeuse revient au panier.";
JEUX["rj-fond-ascenseur"].court = "La tireuse passe entre les deux, les portes se ferment, 3 points.";
JEUX["rj-cote-securite"].court = "L'écran libère la meneuse, la grande est le 2e choix.";
JEUX["rj-cote-x"].court = "Au signal, on se croise : une vers le ballon, une au panier.";
JEUX["lf-ils-tirent"].court = "Premières places, et au tir on boxe.";
JEUX["lf-on-tire"].court = "Les grandes au rebond, les deux autres reculent.";
JEUX["entre-deux"].court = "Tape vers l'avant, deux devant, deux derrière.";
JEUX["om-grande-dehors"].court = "Notre grande monte : leur grande sort, la raquette est vide.";
JEUX["om-penetre-passe"].court = "Leur grande aide ? Passe à notre grande sur la ligne de fond.";
JEUX["om-poste-bas"].court = "Ballon près du panier : la grande bloque avec son dos.";
JEUX["om-haut-bas"].court = "La grande du haut passe à celle du bas.";
JEUX["om-venir-ballon"].court = "Va chercher le ballon, deux mains, pivote.";
JEUX["om-espacement"].court = "Écartez-vous ! Quatre à cinq mètres entre vous.";
JEUX["z23-milieu"].court = "Une joueuse au milieu de la zone, elle reçoit et se retourne.";
JEUX["z23-ligne-de-fond"].court = "La tireuse court sous la zone jusqu'au coin.";
JEUX["z131-coins"].court = "Passe au coin, puis passe par-dessus jusqu'à l'autre coin.";

/* ====== Exercices par position (2026-12-17) : 4 par poste ====== */
Object.assign(JEUX, {
 "ex-p1-pression": {
  "titre": "Monter le ballon sous pression",
  "contre": "exercice — meneuse (1)",
  "terrain": "complet",
  "resume": "Une contre une sur tout le terrain : la meneuse protège le ballon, recule s'il le faut, puis accélère.",
  "etapes": [
   {
    "texte": "<b>1</b> part de la ligne de fond avec le ballon. <b>X1</b> met la pression.",
    "att": {
     "1": [
      250,
      915
     ]
    },
    "def": {
     "X1": [
      250,
      868
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Dribble bas, le corps entre le ballon et <b>X1</b>. On avance d'un côté.",
    "att": {
     "1": [
      130,
      770
     ]
    },
    "def": {
     "X1": [
      165,
      735
     ]
    }
   },
   {
    "texte": "<b>X1</b> coupe la route : un dribble de recul, tête levée.",
    "att": {
     "1": [
      145,
      815
     ]
    },
    "def": {
     "X1": [
      135,
      750
     ]
    }
   },
   {
    "texte": "Changement de main et accélération de l'autre côté.",
    "att": {
     "1": [
      350,
      620
     ]
    },
    "def": {
     "X1": [
      285,
      650
     ]
    }
   },
   {
    "texte": "On passe le milieu du terrain en moins de 8 secondes, puis on change de rôle.",
    "att": {
     "1": [
      350,
      420
     ]
    },
    "def": {
     "X1": [
      300,
      465
     ]
    }
   }
  ],
  "court": "Ballon protégé, tête levée : je recule, je change de main, j'accélère."
 },
 "ex-p1-piege": {
  "titre": "Sortir d'un piège",
  "contre": "exercice — meneuse (1)",
  "resume": "Deux défenseuses arrivent sur la porteuse : elle garde son dribble, recule et passe vite.",
  "etapes": [
   {
    "texte": "<b>1</b> dribble près de la ligne de côté. <b>X1</b> et <b>X2</b> arrivent pour la piéger.",
    "att": {
     "1": [
      90,
      370
     ],
     "2": [
      270,
      390
     ]
    },
    "def": {
     "X1": [
      120,
      330
     ],
     "X2": [
      205,
      375
     ]
    },
    "ballon": 1
   },
   {
    "texte": "Le piège se ferme. <b>1</b> garde son dribble et recule de deux pas.",
    "att": {
     "1": [
      110,
      435
     ]
    },
    "def": {
     "X1": [
      85,
      380
     ],
     "X2": [
      150,
      385
     ]
    }
   },
   {
    "texte": "<b>2</b> s'éloigne et montre ses mains. Passe vite, hors du piège.",
    "att": {
     "2": [
      340,
      405
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>X1</b> et <b>X2</b> sont battues : <b>2</b> attaque tout de suite le panier.",
    "att": {
     "2": [
      285,
      215
     ]
    },
    "def": {
     "X1": [
      130,
      340
     ],
     "X2": [
      215,
      320
     ]
    }
   }
  ],
  "court": "Je garde mon dribble, je recule, je passe hors du piège."
 },
 "ex-p1-penetre-coin": {
  "titre": "Pénétrer et passer au coin",
  "contre": "exercice — meneuse (1)",
  "resume": "La meneuse attaque la raquette ; quand l'aide arrive, elle passe à la tireuse dans le coin.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>3</b> dans le coin gauche. <b>X3</b> défend <b>3</b>.",
    "att": {
     "1": [
      250,
      340
     ],
     "3": [
      22,
      50
     ]
    },
    "def": {
     "X1": [
      250,
      300
     ],
     "X3": [
      90,
      85
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> bat <b>X1</b> et entre dans la raquette.",
    "att": {
     "1": [
      200,
      170
     ]
    },
    "def": {
     "X1": [
      245,
      215
     ]
    }
   },
   {
    "texte": "<b>X3</b> quitte le coin pour aider.",
    "def": {
     "X3": [
      178,
      108
     ]
    }
   },
   {
    "texte": "<b>1</b> s'arrête sur deux pieds et passe à <b>3</b>.",
    "ballon": 3
   },
   {
    "texte": "<b>3</b> tire à 3 points tout de suite. On change de rôle.",
    "def": {
     "X3": [
      85,
      85
     ]
    },
    "tir": true
   }
  ],
  "court": "Je pénètre, l'aide vient, je passe au coin."
 },
 "ex-p1-lire-pnr": {
  "titre": "Lire le pick and roll",
  "contre": "exercice — meneuse (1)",
  "resume": "La meneuse passe l'écran en regardant la défenseuse de la grande : c'est elle qui dit quoi faire.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>5</b> au coude. <b>X1</b> défend <b>1</b>, <b>X5</b> défend <b>5</b>.",
    "att": {
     "1": [
      250,
      350
     ],
     "5": [
      330,
      190
     ]
    },
    "def": {
     "X1": [
      250,
      312
     ],
     "X5": [
      320,
      155
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> monte poser l'écran sur <b>X1</b>.",
    "att": {
     "5": [
      288,
      318
     ]
    },
    "def": {
     "X5": [
      310,
      262
     ]
    }
   },
   {
    "texte": "<b>1</b> frôle l'écran et regarde <b>X5</b> : est-ce qu'elle sort ou qu'elle recule ?",
    "att": {
     "1": [
      370,
      295
     ]
    },
    "def": {
     "X1": [
      305,
      352
     ],
     "X5": [
      400,
      258
     ]
    }
   },
   {
    "texte": "<b>X5</b> sort sur <b>1</b> : <b>5</b> file au panier et reçoit.",
    "att": {
     "5": [
      270,
      110
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>5</b> finit au panier. Si <b>X5</b> avait reculé, <b>1</b> tirait.",
    "att": {
     "5": [
      262,
      82
     ]
    },
    "def": {
     "X5": [
      345,
      205
     ]
    },
    "tir": true
   }
  ],
  "court": "Leur grande sort : je passe. Elle recule : je tire."
 },
 "ex-p2-tir-ecran": {
  "titre": "Tir après un écran",
  "contre": "exercice — arrière (2)",
  "resume": "La tireuse part du panier, frôle l'écran et tire dès la réception.",
  "etapes": [
   {
    "texte": "<b>2</b> près du panier, <b>X2</b> sur elle. <b>5</b> prête à poser un écran, <b>1</b> en haut avec le ballon.",
    "att": {
     "1": [
      250,
      345
     ],
     "2": [
      130,
      60
     ],
     "5": [
      135,
      165
     ]
    },
    "def": {
     "X2": [
      150,
      92
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> frôle l'écran, épaule contre épaule. <b>X2</b> reste prise derrière <b>5</b>.",
    "att": {
     "2": [
      70,
      250
     ]
    },
    "def": {
     "X2": [
      155,
      132
     ]
    }
   },
   {
    "texte": "Passe de <b>1</b>. <b>2</b> reçoit, les pieds déjà tournés vers le panier.",
    "ballon": 2
   },
   {
    "texte": "Tir tout de suite. 10 tirs, puis on change de côté.",
    "tir": true
   }
  ],
  "court": "Je frôle l'écran, pieds prêts, je tire tout de suite."
 },
 "ex-p2-mouvement": {
  "titre": "Réception et tir en mouvement",
  "contre": "exercice — arrière (2)",
  "resume": "La tireuse se déplace d'une place à l'autre : réception, deux pieds au sol, tir.",
  "etapes": [
   {
    "texte": "La coach (C) a un ballon près du panier. <b>2</b> attend dans le coin droit.",
    "att": {
     "2": [
      478,
      50
     ],
     "C": [
      250,
      105
     ]
    },
    "def": {},
    "ballon": "C"
   },
   {
    "texte": "<b>2</b> monte à l'aile en courant, les mains prêtes.",
    "att": {
     "2": [
      440,
      240
     ]
    }
   },
   {
    "texte": "Passe de la coach : deux pieds au sol, genoux pliés.",
    "ballon": 2
   },
   {
    "texte": "Tir, et on garde la main en l'air.",
    "tir": true
   },
   {
    "texte": "C reprend le rebond. <b>2</b> file en haut et recommence. 5 places, 2 tirs à chaque place.",
    "att": {
     "2": [
      250,
      335
     ]
    },
    "ballon": "C"
   }
  ],
  "court": "Je cours, deux pieds au sol, je tire."
 },
 "ex-p2-feinte": {
  "titre": "Feinte de tir et départ",
  "contre": "exercice — arrière (2)",
  "resume": "La défenseuse arrive vite sur le tir : on feinte, puis on part à côté d'elle.",
  "etapes": [
   {
    "texte": "<b>2</b> reçoit à l'aile. <b>X2</b> arrive vite sur elle.",
    "att": {
     "2": [
      430,
      235
     ]
    },
    "def": {
     "X2": [
      340,
      165
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Feinte de tir : <b>X2</b> se relève ou saute.",
    "def": {
     "X2": [
      402,
      208
     ]
    }
   },
   {
    "texte": "Un grand pas et un long dribble, juste à côté de <b>X2</b>.",
    "att": {
     "2": [
      345,
      260
     ]
    },
    "def": {
     "X2": [
      420,
      215
     ]
    }
   },
   {
    "texte": "Arrêt sur deux pieds et tir à mi-distance. Si la route est libre, on va au panier.",
    "att": {
     "2": [
      300,
      185
     ]
    },
    "def": {
     "X2": [
      375,
      225
     ]
    },
    "tir": true
   }
  ],
  "court": "Je feinte, elle se relève, je pars."
 },
 "ex-p2-defendre": {
  "titre": "Défendre la tireuse",
  "contre": "exercice — arrière (2)",
  "nous": "def",
  "resume": "Suivre une tireuse autour d'un écran, sans lui laisser un tir facile.",
  "etapes": [
   {
    "texte": "<b>2</b> veut se libérer pour tirer. <b>X2</b> reste à un bras de distance.",
    "att": {
     "1": [
      250,
      345
     ],
     "2": [
      320,
      65
     ],
     "5": [
      345,
      165
     ]
    },
    "def": {
     "X2": [
      305,
      98
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> passe derrière l'écran de <b>5</b> : <b>X2</b> la suit de près, par le même chemin.",
    "att": {
     "2": [
      445,
      245
     ]
    },
    "def": {
     "X2": [
      420,
      200
     ]
    }
   },
   {
    "texte": "Passe à <b>2</b> : <b>X2</b> arrive la main haute, sans sauter.",
    "def": {
     "X2": [
      412,
      218
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> part en dribble : <b>X2</b> glisse et reste entre elle et le panier.",
    "att": {
     "2": [
      390,
      130
     ]
    },
    "def": {
     "X2": [
      350,
      115
     ]
    }
   }
  ],
  "court": "Je reste collée, main haute, sans sauter."
 },
 "ex-p3-triple": {
  "titre": "Triple menace à l'aile",
  "contre": "exercice — ailière (3)",
  "resume": "On reçoit face au panier et on choisit : tir, dribble ou passe.",
  "etapes": [
   {
    "texte": "<b>3</b> près de la raquette, <b>X3</b> sur elle. <b>1</b> en haut avec le ballon.",
    "att": {
     "1": [
      250,
      345
     ],
     "3": [
      140,
      130
     ]
    },
    "def": {
     "X3": [
      165,
      155
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>3</b> sort vite à l'aile et reçoit.",
    "att": {
     "3": [
      65,
      240
     ]
    },
    "def": {
     "X3": [
      125,
      195
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Face au panier, ballon protégé, genoux pliés : tir, dribble ou passe ?",
    "def": {
     "X3": [
      95,
      212
     ]
    }
   },
   {
    "texte": "<b>X3</b> est trop près : <b>3</b> part en dribble. Si <b>X3</b> est loin, <b>3</b> tire.",
    "att": {
     "3": [
      135,
      90
     ]
    },
    "def": {
     "X3": [
      130,
      160
     ]
    }
   },
   {
    "texte": "Fin au panier. On change de côté.",
    "att": {
     "3": [
      215,
      72
     ]
    },
    "def": {
     "X3": [
      175,
      115
     ]
    },
    "tir": true
   }
  ],
  "court": "Face au panier : je tire, je dribble ou je passe."
 },
 "ex-p3-coupe": {
  "titre": "Couper au panier",
  "contre": "exercice — ailière (3)",
  "resume": "L'ailière endort sa défenseuse, puis coupe dans son dos.",
  "etapes": [
   {
    "texte": "<b>1</b> a le ballon, <b>3</b> à l'aile. <b>X3</b> regarde le ballon.",
    "att": {
     "1": [
      250,
      345
     ],
     "3": [
      65,
      240
     ]
    },
    "def": {
     "X3": [
      130,
      235
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>3</b> fait quelques pas vers le ballon, lentement.",
    "att": {
     "3": [
      115,
      275
     ]
    },
    "def": {
     "X3": [
      175,
      262
     ]
    }
   },
   {
    "texte": "Changement de vitesse : <b>3</b> coupe dans le dos de <b>X3</b>.",
    "att": {
     "3": [
      190,
      115
     ]
    },
    "def": {
     "X3": [
      195,
      215
     ]
    }
   },
   {
    "texte": "Passe à terre de <b>1</b>, dans sa course.",
    "att": {
     "1": [
      220,
      345
     ]
    },
    "def": {
     "X3": [
      235,
      200
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Lay-up, sans dribble si possible.",
    "att": {
     "3": [
      225,
      75
     ]
    },
    "tir": true
   }
  ],
  "court": "Lentement vers le ballon, puis vite dans son dos."
 },
 "ex-p3-aile-ca": {
  "titre": "Courir l'aile en contre-attaque",
  "contre": "exercice — ailière (3)",
  "terrain": "complet",
  "resume": "L'ailière sprinte large, près de la ligne, puis coupe au panier.",
  "etapes": [
   {
    "texte": "<b>5</b> a pris le rebond. <b>1</b> se démarque, <b>3</b> est prête à courir.",
    "att": {
     "1": [
      400,
      800
     ],
     "3": [
      110,
      810
     ],
     "5": [
      260,
      850
     ]
    },
    "def": {},
    "ballon": 5
   },
   {
    "texte": "Première passe à <b>1</b>. <b>3</b> sprinte large, près de la ligne de côté.",
    "att": {
     "3": [
      35,
      500
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> avance au milieu. <b>3</b> reste large jusqu'à la ligne à 3 points.",
    "att": {
     "1": [
      270,
      390
     ],
     "3": [
      45,
      235
     ]
    }
   },
   {
    "texte": "<b>3</b> coupe vers le panier et reçoit dans sa course.",
    "att": {
     "3": [
      180,
      110
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Lay-up. On revient par l'autre côté.",
    "att": {
     "3": [
      222,
      75
     ]
    },
    "tir": true
   }
  ],
  "court": "Je cours large, puis je coupe au panier."
 },
 "ex-p3-aide": {
  "titre": "Aide et retour en défense",
  "contre": "exercice — ailière (3)",
  "nous": "def",
  "resume": "L'ailière aide contre la pénétration, puis retourne vite sur sa joueuse.",
  "etapes": [
   {
    "texte": "Ballon à l'aile droite. <b>X3</b> est dans la raquette, prête à aider.",
    "att": {
     "2": [
      430,
      240
     ],
     "3": [
      60,
      240
     ]
    },
    "def": {
     "X2": [
      398,
      212
     ],
     "X3": [
      215,
      150
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> bat <b>X2</b> : <b>X3</b> sort l'arrêter avant le panier.",
    "att": {
     "2": [
      335,
      135
     ]
    },
    "def": {
     "X2": [
      392,
      172
     ],
     "X3": [
      295,
      112
     ]
    }
   },
   {
    "texte": "<b>2</b> passe à <b>3</b> : <b>X3</b> repart tout de suite.",
    "def": {
     "X3": [
      205,
      135
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Petits pas à la fin, une main haute : pas de tir facile.",
    "def": {
     "X3": [
      95,
      212
     ]
    }
   }
  ],
  "court": "J'aide, je repars, main haute."
 },
 "ex-p4-pick-pop": {
  "titre": "Écran, puis tir à distance",
  "contre": "exercice — ailière forte (4)",
  "resume": "Après l'écran, la grande s'écarte au lieu de courir au panier.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>4</b> au coude gauche. <b>X1</b> défend <b>1</b>, <b>X4</b> défend <b>4</b>.",
    "att": {
     "1": [
      250,
      350
     ],
     "4": [
      170,
      190
     ]
    },
    "def": {
     "X1": [
      250,
      312
     ],
     "X4": [
      180,
      155
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>4</b> monte poser l'écran, pieds larges, sans bouger.",
    "att": {
     "4": [
      212,
      315
     ]
    },
    "def": {
     "X4": [
      200,
      262
     ]
    }
   },
   {
    "texte": "<b>1</b> part en dribble du côté de l'écran. <b>X1</b> et <b>X4</b> la suivent.",
    "att": {
     "1": [
      120,
      285
     ]
    },
    "def": {
     "X1": [
      178,
      338
     ],
     "X4": [
      135,
      235
     ]
    }
   },
   {
    "texte": "<b>4</b> s'écarte, mains prêtes, et reçoit.",
    "att": {
     "4": [
      335,
      310
     ]
    },
    "ballon": 4
   },
   {
    "texte": "Tir, les pieds vers le panier. Si <b>X4</b> revient vite : feinte et départ.",
    "def": {
     "X4": [
      270,
      255
     ]
    },
    "tir": true
   }
  ],
  "court": "Je pose l'écran, je m'écarte, je tire."
 },
 "ex-p4-haut-bas": {
  "titre": "Passe du haut vers le bas",
  "contre": "exercice — ailière forte (4)",
  "resume": "Deux grandes jouent ensemble : celle du haut passe à celle du bas.",
  "etapes": [
   {
    "texte": "<b>1</b> à l'aile avec le ballon. <b>4</b> et <b>5</b> près du panier, une de chaque côté.",
    "att": {
     "1": [
      430,
      250
     ],
     "4": [
      170,
      110
     ],
     "5": [
      335,
      110
     ]
    },
    "def": {
     "X4": [
      195,
      135
     ],
     "X5": [
      318,
      140
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>4</b> monte à la ligne des lancers francs et reçoit.",
    "att": {
     "4": [
      245,
      195
     ]
    },
    "def": {
     "X4": [
      225,
      150
     ]
    },
    "ballon": 4
   },
   {
    "texte": "<b>4</b> se retourne face au panier. <b>5</b> prend position devant <b>X5</b>.",
    "att": {
     "5": [
      300,
      90
     ]
    },
    "def": {
     "X5": [
      328,
      70
     ]
    }
   },
   {
    "texte": "Passe de <b>4</b>, haute ou à terre, loin de <b>X5</b>.",
    "ballon": 5
   },
   {
    "texte": "<b>5</b> finit tout de suite.",
    "att": {
     "5": [
      278,
      72
     ]
    },
    "tir": true
   }
  ],
  "court": "4 en haut, 5 en bas : passe loin de la défenseuse."
 },
 "ex-p4-milieu-zone": {
  "titre": "Recevoir au milieu de la zone",
  "contre": "exercice — ailière forte (4)",
  "resume": "La grande monte dans le trou de la zone 2-3, reçoit, se retourne et choisit.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon. <b>4</b> part de la ligne de fond.",
    "att": {
     "1": [
      250,
      345
     ],
     "2": [
      440,
      240
     ],
     "3": [
      60,
      240
     ],
     "4": [
      180,
      50
     ]
    },
    "def": {
     "X1": [
      200,
      270
     ],
     "X2": [
      300,
      270
     ],
     "X3": [
      110,
      130
     ],
     "X4": [
      390,
      130
     ],
     "X5": [
      250,
      95
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>4</b> monte dans le trou, au milieu de la zone.",
    "att": {
     "4": [
      250,
      195
     ]
    }
   },
   {
    "texte": "Passe à <b>4</b> : réception sur deux pieds, ballon haut.",
    "ballon": 4
   },
   {
    "texte": "<b>4</b> se retourne vers le panier. La zone se resserre sur elle.",
    "def": {
     "X3": [
      155,
      185
     ],
     "X5": [
      250,
      145
     ],
     "X4": [
      335,
      150
     ]
    }
   },
   {
    "texte": "<b>X5</b> est montée : passe à <b>3</b>, qui a glissé au coin. Si <b>X5</b> reste en bas, <b>4</b> tire.",
    "att": {
     "3": [
      22,
      50
     ]
    },
    "ballon": 3
   }
  ],
  "court": "Au milieu, deux pieds, je me retourne, je choisis."
 },
 "ex-p4-rebond-sortie": {
  "titre": "Rebond et première passe",
  "contre": "exercice — ailière forte (4)",
  "resume": "Bloquer son adversaire, prendre le rebond, puis lancer la contre-attaque.",
  "etapes": [
   {
    "texte": "La coach (C) va tirer. <b>4</b> est entre <b>X4</b> et le panier. <b>1</b> attend à droite.",
    "att": {
     "C": [
      250,
      255
     ],
     "4": [
      205,
      130
     ],
     "1": [
      350,
      150
     ]
    },
    "def": {
     "X4": [
      190,
      168
     ]
    },
    "ballon": "C"
   },
   {
    "texte": "Au tir, <b>4</b> se retourne, touche <b>X4</b> avec son dos et la bloque.",
    "tir": true
   },
   {
    "texte": "<b>4</b> saute et prend le rebond à deux mains.",
    "att": {
     "4": [
      232,
      88
     ]
    },
    "def": {
     "X4": [
      200,
      150
     ]
    },
    "ballon": 4
   },
   {
    "texte": "<b>4</b> pivote vers la ligne de côté. <b>1</b> s'écarte et appelle le ballon.",
    "att": {
     "1": [
      440,
      190
     ]
    }
   },
   {
    "texte": "Première passe à <b>1</b>, vite et forte.",
    "ballon": 1
   }
  ],
  "court": "Je bloque, je prends, je passe vite au côté."
 },
 "ex-p5-position": {
  "titre": "Prendre position près du panier",
  "contre": "exercice — pivot (5)",
  "resume": "La pivot s'installe devant sa défenseuse et montre où elle veut le ballon.",
  "etapes": [
   {
    "texte": "<b>2</b> à l'aile avec le ballon. <b>5</b> descend vers le panier, <b>X5</b> veut lui couper la route.",
    "att": {
     "2": [
      430,
      240
     ],
     "5": [
      255,
      200
     ]
    },
    "def": {
     "X5": [
      268,
      158
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>5</b> met un pied devant <b>X5</b> et s'assoit sur elle, le dos large.",
    "att": {
     "5": [
      342,
      118
     ]
    },
    "def": {
     "X5": [
      320,
      88
     ]
    }
   },
   {
    "texte": "Une main montre la cible, loin de <b>X5</b>. On tient 2 secondes."
   },
   {
    "texte": "Passe de <b>2</b>, réception à deux mains, ballon au menton.",
    "ballon": 5
   }
  ],
  "court": "Je m'assois sur elle, je montre ma main."
 },
 "ex-p5-crochet": {
  "titre": "Le crochet",
  "contre": "exercice — pivot (5)",
  "resume": "Un dribble vers le milieu, l'épaule vers le panier, puis un tir à une main.",
  "etapes": [
   {
    "texte": "<b>5</b> a le ballon près du panier, dos au panier. <b>X5</b> derrière elle.",
    "att": {
     "5": [
      338,
      125
     ]
    },
    "def": {
     "X5": [
      315,
      98
     ]
    },
    "ballon": 5
   },
   {
    "texte": "Un dribble vers le milieu, l'épaule contre <b>X5</b>.",
    "att": {
     "5": [
      285,
      135
     ]
    },
    "def": {
     "X5": [
      285,
      98
     ]
    }
   },
   {
    "texte": "Appui sur le pied le plus près du panier, l'autre genou monte."
   },
   {
    "texte": "Bras tendu, petit crochet. 10 de chaque main.",
    "tir": true
   }
  ],
  "court": "Épaule vers le panier, bras tendu, petit crochet."
 },
 "ex-p5-roll": {
  "titre": "Écran, puis course au panier",
  "contre": "exercice — pivot (5)",
  "resume": "La pivot pose un écran solide, pivote et court au panier, la main levée.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon, <b>5</b> au coude droit. <b>X1</b> défend <b>1</b>, <b>X5</b> défend <b>5</b>.",
    "att": {
     "1": [
      250,
      350
     ],
     "5": [
      330,
      190
     ]
    },
    "def": {
     "X1": [
      250,
      312
     ],
     "X5": [
      320,
      155
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>5</b> pose l'écran : pieds larges, bras contre le corps, immobile.",
    "att": {
     "5": [
      212,
      318
     ]
    },
    "def": {
     "X5": [
      205,
      262
     ]
    }
   },
   {
    "texte": "<b>1</b> passe l'écran. <b>5</b> pivote et garde <b>X1</b> dans son dos.",
    "att": {
     "1": [
      110,
      285
     ]
    },
    "def": {
     "X1": [
      185,
      345
     ],
     "X5": [
      105,
      235
     ]
    }
   },
   {
    "texte": "<b>5</b> court au panier, la main levée, et reçoit.",
    "att": {
     "5": [
      228,
      110
     ]
    },
    "ballon": 5
   },
   {
    "texte": "Elle finit sans dribble.",
    "att": {
     "5": [
      236,
      82
     ]
    },
    "tir": true
   }
  ],
  "court": "Écran immobile, je pivote, je cours main levée."
 },
 "ex-p5-proteger": {
  "titre": "Protéger le panier",
  "contre": "exercice — pivot (5)",
  "nous": "def",
  "resume": "La pivot quitte sa joueuse pour fermer la route du panier, sans faire de faute.",
  "etapes": [
   {
    "texte": "<b>X5</b> défend <b>5</b> et garde un œil sur le ballon.",
    "att": {
     "1": [
      250,
      345
     ],
     "5": [
      340,
      110
     ]
    },
    "def": {
     "X1": [
      250,
      305
     ],
     "X5": [
      305,
      118
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> bat <b>X1</b> : <b>X5</b> quitte <b>5</b> et ferme la route.",
    "att": {
     "1": [
      225,
      195
     ]
    },
    "def": {
     "X1": [
      270,
      235
     ],
     "X5": [
      242,
      105
     ]
    }
   },
   {
    "texte": "Bras en haut, saut vertical, sans frapper.",
    "att": {
     "1": [
      232,
      148
     ]
    },
    "tir": true
   },
   {
    "texte": "Après le tir, <b>X5</b> se retourne et bloque <b>5</b> pour le rebond.",
    "att": {
     "5": [
      318,
      98
     ]
    },
    "def": {
     "X5": [
      288,
      85
     ]
    }
   }
  ],
  "court": "Je ferme la route, bras en haut, sans frapper."
 }
});

/* ====== Améliorations d'après les guides USA Basketball et FIBA (2026-12-17), dans nos mots ====== */
{
  const dire = (id, n, t) => { JEUX[id].etapes[n].texte = t; }, fiche = (id, resume, court) => { JEUX[id].resume = resume; JEUX[id].court = court; };
  // 1. Sortir d'un piège : reculer PUIS changer de main
  JEUX["ex-p1-piege"].etapes.splice(2, 0, { texte: "Changement de main, bas et rapide : <b>1</b> s'échappe de l'autre côté.", att: { "1": [190, 440] }, def: { X1: [105, 395], X2: [165, 390] } });
  fiche("ex-p1-piege", "Deux défenseuses arrivent sur la porteuse : elle garde son dribble, recule, change de main pour s'échapper et passe vite.", "Je recule, je change de main, je passe hors du piège.");
  // 2. Le crochet
  dire("ex-p5-crochet", 2, "Appui sur le pied le plus près du panier. Le ballon monte à l'épaule, loin de <b>X5</b>.");
  dire("ex-p5-crochet", 3, "On saute droit et on lâche le ballon en haut, comme un tir normal : pas de grand cercle avec le bras. 10 de chaque main.");
  fiche("ex-p5-crochet", "Un dribble vers le milieu, l'épaule vers le panier, ballon à l'épaule, puis un tir à une main en sautant droit. Pas de grand cercle avec le bras.", "Ballon à l'épaule, je saute droit, je lâche en haut.");
  // 3. Prendre position
  dire("ex-p5-position", 3, "Passe de <b>2</b> : j'attrape à deux mains, ballon au menton, je regarde où est <b>X5</b>.");
  fiche("ex-p5-position", "La pivot s'installe devant sa défenseuse et montre où elle veut le ballon. À la réception : attraper, ballon au menton, regarder où est la défense.", "J'attrape, ballon au menton, je regarde.");
  // 4. Tir après un écran
  JEUX["ex-p2-tir-ecran"].etapes.splice(1, 0, { texte: "D'abord un pas du côté opposé, pour tromper <b>X2</b>.", att: { "2": [165, 45] }, def: { X2: [172, 80] } });
  dire("ex-p2-tir-ecran", 2, "<b>2</b> repart, basse, l'épaule à la hauteur de la hanche de <b>5</b>. <b>X2</b> reste prise derrière.");
  fiche("ex-p2-tir-ecran", "La tireuse fait un pas du côté opposé, frôle l'écran en restant basse et tire dès la réception.", "Un pas à l'opposé, je frôle l'écran, mains prêtes, je tire.");
  // 5. Lire le pick and roll
  dire("ex-p1-lire-pnr", 2, "<b>1</b> frôle l'écran avec l'idée de marquer, et regarde <b>X5</b> : est-ce qu'elle sort ou qu'elle recule ?");
  dire("ex-p1-lire-pnr", 3, "<b>X5</b> sort sur <b>1</b> : <b>5</b> file au panier et reçoit, souvent une passe à terre.");
  fiche("ex-p1-lire-pnr", "La meneuse passe l'écran pour marquer d'abord. Elle regarde la défenseuse de la grande, qui lui dit quoi faire : si elle sort, passe à terre ; si elle recule, tir.", "Je pense à marquer. Leur grande sort : je passe. Elle recule : je tire.");
  // 6. Écran, puis course au panier
  dire("ex-p5-roll", 1, "<b>5</b> court poser l'écran, puis s'arrête net : pieds larges, bras contre le corps, immobile.");
  fiche("ex-p5-roll", "La pivot court poser l'écran (c'est plus dur à défendre), s'arrête net, pivote et court au panier, la main levée.", "Je cours, je m'arrête net, je pivote, main levée.");
  // 7. Aide et retour en défense
  dire("ex-p3-aide", 3, "Sprint sur les trois quarts du chemin, puis petits pas pour freiner, poids en arrière, bras en haut : pas de tir facile.");
  fiche("ex-p3-aide", "L'ailière aide contre la pénétration, puis retourne sur sa joueuse : sprint sur les trois quarts du chemin, petits pas à la fin, bras en haut.", "J'aide, je sprinte, petits pas, bras en haut.");
}

/* ====== Un départ, deux fins : zone ou homme à homme (2026-12-17) ====== */
{
  const att = { "1": [250, 330], "2": [415, 215], "3": [85, 215], "4": [180, 110], "5": [280, 190] };
  JEUX["deux-fins-homme"] = {
    titre: "Un départ, deux fins : « Écran ! » (homme à homme)", contre: "zone ou homme à homme : un jeu pour les deux",
    resume: "1 passe et coupe jusqu'au coin. Son défenseur le suit : c'est homme à homme, donc écran de 5 pour 2.",
    court: "1 est suivi : « Écran ! » 5 bloque pour 2, puis court au panier.",
    etapes: [
      { texte: "Départ : <b>1</b> en haut, <b>2</b> et <b>3</b> aux ailes, <b>4</b> près du panier, <b>5</b> à la ligne des lancers francs.", att, def: { X1: [250, 300], X2: [385, 190], X3: [118, 190], X4: [205, 92], X5: [272, 160] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b>.", att: {}, def: { X1: [258, 285] }, ballon: 2 },
      { texte: "<b>1</b> coupe vers le panier. On regarde son défenseur.", att: { "1": [335, 120] }, def: { X1: [312, 135] } },
      { texte: "<b>1</b> finit dans le coin droit. <b>X1</b> le suit jusqu'au bout : <b>homme à homme</b>. Le banc crie « Écran ! »", att: { "1": [458, 55] }, def: { X1: [425, 65] } },
      { texte: "<b>5</b> pose l'écran sur <b>X2</b>. <b>4</b> sort dans le coin gauche pour libérer le panier.", att: { "5": [358, 208], "4": [45, 55] }, def: { X5: [335, 175], X4: [78, 68] } },
      { texte: "<b>2</b> dribble en frôlant l'écran : <b>X2</b> est bloqué. <b>X5</b> sort sur <b>2</b>.", att: { "2": [285, 222] }, def: { X2: [385, 232], X5: [275, 185] } },
      { texte: "<b>5</b> court au panier et reçoit. (Si <b>X5</b> reste avec lui, c'est <b>2</b> qui attaque le panier.)", att: { "5": [325, 100] }, def: { X2: [330, 225] }, ballon: 5 },
      { texte: "Panier de <b>5</b>.", att: { "5": [275, 72] }, def: { X5: [285, 140] }, tir: true }] };
  JEUX["deux-fins-zone"] = {
    titre: "Un départ, deux fins : « Milieu ! » (zone)", contre: "zone ou homme à homme : un jeu pour les deux",
    resume: "Même départ. Personne ne suit 1 jusqu'au coin : c'est une zone, donc passe à 5 au milieu.",
    court: "1 n'est pas suivi : « Milieu ! » Passe à 5, qui trouve le joueur libre.",
    etapes: [
      { texte: "Le même départ, exactement. En face, une zone 2-3.", att, def: { X1: [210, 235], X2: [305, 235], X3: [125, 130], X5: [250, 110], X4: [375, 130] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b>. La zone glisse vers le ballon.", att: {}, def: { X2: [385, 195], X1: [235, 225], X4: [385, 110] }, ballon: 2 },
      { texte: "<b>1</b> coupe vers le panier. On regarde : <b>X1</b> ne le suit pas.", att: { "1": [335, 120] }, def: {} },
      { texte: "<b>1</b> finit dans le coin droit. <b>X1</b> est resté en haut : c'est une <b>zone</b>. Le banc crie « Milieu ! » <b>X4</b> sort vers le coin.", att: { "1": [458, 55] }, def: { X4: [425, 80] } },
      { texte: "<b>2</b> passe à <b>5</b>, au milieu de la zone. Si personne ne vient, <b>5</b> tire.", att: {}, def: { X1: [222, 220] }, ballon: 5 },
      { texte: "<b>X5</b> monte sur <b>5</b> : <b>4</b> est libre sous le panier et reçoit.", att: { "4": [195, 75] }, def: { X5: [298, 158] }, ballon: 4 },
      { texte: "Panier de <b>4</b>. (Si <b>X3</b> descend sur lui, <b>3</b> est libre à l'aile gauche. <b>1</b> attend aussi dans le coin.)", att: { "4": [222, 68] }, def: { X3: [140, 100] }, tir: true }] };
}

/* ====== 18 exercices d'après les plans de pratique Jr. NBA (2026-12-17), dans nos mots ====== */
{
  const ajoute = (id, titre, genre, resume, court, etapes, plus) => { JEUX[id] = Object.assign({ titre, contre: "exercice — " + genre, resume, court, etapes }, plus || {}); };
  const e = (texte, att, def, ballon, tir) => { const o = { texte, att: att || {}, def: def || {} }; if (ballon) o.ballon = ballon; if (tir) o.tir = true; return o; };
  const A5 = { 1: [250, 310], 2: [420, 230], 3: [80, 230], 4: [55, 60], 5: [330, 120] }, D5 = { X1: [250, 278], X2: [390, 205], X3: [112, 205], X4: [90, 72], X5: [300, 98] };
  /* --- Techniques --- */
  ajoute("ex-j-bataille", "Bataille de dribble", "dribble", "Deux par deux, chacun dribble son ballon et essaie de toucher le genou de l'autre. Un point par touche, on change de partenaire chaque minute.", "Je dribble bas, tête levée, et je touche son genou.", [
    e("<b>1</b> et <b>2</b> face à face. Les deux ont un ballon et dribblent.", { 1: [215, 260], 2: [300, 260] }, {}, 1),
    e("<b>1</b> attaque : il avance la main libre vers le genou de <b>2</b>.", { 1: [262, 255], 2: [330, 235] }),
    e("<b>2</b> recule en gardant son dribble, puis contourne <b>1</b>.", { 2: [290, 180], 1: [285, 235] }),
    e("<b>1</b> touche le genou : un point. Après une minute, on change de partenaire.", { 1: [262, 200] }),
    e("Plus dur : seulement avec la main faible.")]);
  ajoute("ex-j-dernier", "Dernier dribbleur", "dribble", "Tout le monde dribble dans un espace. On protège son ballon et on pousse celui des autres dehors. L'espace rapetisse.", "Je protège mon ballon avec mon corps, tête levée.", [
    e("Tous dans la ligne de 3 points, chacun avec son ballon.", { 1: [150, 200], 2: [250, 240], 3: [350, 200], 4: [190, 110], 5: [320, 100] }, {}, 2),
    e("<b>3</b> pousse le ballon de <b>5</b> dehors, sans lâcher le sien.", { 3: [335, 130] }),
    e("<b>5</b> sort et continue à dribbler sur le côté, pour ne pas attendre.", { 5: [480, 120] }),
    e("On rapetisse l'espace : seulement la raquette.", { 1: [200, 160], 2: [250, 175], 3: [300, 130], 4: [205, 90] }),
    e("<b>1</b> et <b>4</b> perdent leur ballon. Il reste <b>2</b> et <b>3</b> : le dernier qui dribble gagne.", { 1: [40, 180], 4: [40, 90] })]);
  ajoute("ex-j-evasion", "L'évasion", "dribble", "Les dribbleurs partent de la raquette et doivent passer la ligne de 3 points. Les défenseurs glissent devant eux, sans voler le ballon.", "Je change de direction et j'accélère pour sortir.", [
    e("<b>1</b>, <b>2</b> et <b>3</b> dans la raquette, avec un ballon chacun. Les défenseurs sur la ligne de 3 points.", { 1: [250, 170], 2: [300, 120], 3: [200, 120] }, { X1: [250, 272], X2: [405, 190], X3: [95, 190] }, 1),
    e("<b>1</b> part à gauche. <b>X1</b> glisse devant lui.", { 1: [190, 225] }, { X1: [185, 262] }),
    e("Changement de main : <b>1</b> repart à droite.", { 1: [270, 232] }, { X1: [215, 262] }),
    e("Il accélère et passe la ligne : il est libre !", { 1: [315, 320] }, { X1: [260, 270] }),
    e("<b>1</b> pose son ballon et devient défenseur. On continue jusqu'au dernier dribbleur.", { 1: [320, 265] })]);
  ajoute("ex-j-pret", "Qui est prêt ?", "passe", "Le passeur a le dos tourné. Il saute, se retourne et passe au coéquipier qui le regarde avec les mains prêtes.", "Mains prêtes et yeux sur le passeur : c'est toi qui reçois.", [
    e("En triangle. <b>1</b> a le ballon, dos tourné aux deux autres. <b>X1</b> attend sur le côté.", { 1: [250, 310], 2: [165, 190], 3: [335, 190] }, { X1: [460, 300] }, 1),
    e("Sans parler, <b>2</b> et <b>3</b> décident qui sera prêt. C'est <b>3</b> : il lève les mains et regarde <b>1</b>."),
    e("<b>1</b> saute, se retourne, voit <b>3</b>, fait un pas et passe.", { 1: [262, 290] }, {}, 3),
    e("<b>3</b> tourne le dos à son tour. On recommence.", { 1: [250, 310] }),
    e("Plus dur : <b>X1</b> entre et couvre un des deux. On passe à l'autre.", {}, { X1: [185, 215] }, 1)]);
  ajoute("ex-j-tir-passe", "Tir ou passe", "tir", "Deux tireurs et un défenseur. Libre, on tire. Si le défenseur arrive, on fait la passe de plus.", "Libre : je tire. Il arrive : je passe.", [
    e("<b>1</b> et <b>2</b> aux coins de la ligne des lancers francs. <b>X1</b> sous le panier lance le ballon à <b>1</b>, puis court.", { 1: [170, 190], 2: [330, 190] }, { X1: [250, 85] }, 1),
    e("<b>X1</b> arrive vite sur <b>1</b>.", {}, { X1: [192, 165] }),
    e("<b>1</b> n'est pas libre : il fait la passe de plus à <b>2</b>.", {}, {}, 2),
    e("<b>2</b> est libre : il tire tout de suite.", {}, { X1: [265, 172] }, 0, true),
    e("On change de défenseur. La décision doit être rapide : tirer ou passer, sans dribble.")]);
  ajoute("ex-j-golf", "Golf aux lancers francs", "lancers francs", "Dix lancers chacun, deux à la fois. Parfait, sans toucher l'anneau : -2. Réussi : -1. Raté : +1. Le plus petit score gagne.", "Parfait -2, réussi -1, raté +1 : le plus petit score gagne.", [
    e("<b>1</b> à la ligne. Les autres au rebond.", { 1: [250, 195], 2: [345, 120], 3: [155, 120] }, {}, 1),
    e("Parfait, sans toucher l'anneau : <b>-2</b>. Réussi : <b>-1</b>. Raté : <b>+1</b>.", {}, {}, 0, true),
    e("Après deux lancers, on tourne : <b>2</b> vient tirer.", { 2: [250, 195], 1: [155, 120], 3: [345, 120] }, {}, 2),
    e("Dix lancers chacun. Comme au golf, le plus petit score gagne.", {}, {}, 0, true)]);
  /* --- Jeu d'équipe --- */
  ajoute("ex-j-3c1", "3 contre 1 : pénètre et passe", "attaque", "Un joueur attaque le panier, les deux autres trouvent l'espace libre. Le défenseur en couvre un : la passe va à l'autre.", "J'attaque, je regarde le défenseur, je passe à l'autre.", [
    e("<b>1</b> en haut, <b>2</b> et <b>3</b> aux ailes. <b>X1</b> au milieu.", { 1: [250, 315], 2: [415, 230], 3: [85, 230] }, { X1: [250, 190] }, 1),
    e("<b>1</b> passe à <b>2</b>.", {}, {}, 2),
    e("<b>2</b> attaque le panier. <b>1</b> et <b>3</b> bougent pour rester visibles.", { 2: [330, 125], 1: [320, 300], 3: [60, 80] }, {}),
    e("<b>X1</b> choisit de couvrir <b>1</b> : <b>3</b> est donc libre dans le coin.", {}, { X1: [300, 255] }, 3),
    e("<b>3</b> tire. Ne dis pas aux autres où aller : laisse-les trouver l'espace.", {}, {}, 0, true)]);
  ajoute("ex-j-remplace", "Passe, coupe et remplace", "coupes", "À trois contre trois : on passe, on coupe au panier, un autre prend la place. Au sifflet, on joue pour vrai.", "Je passe, je coupe, quelqu'un prend ma place.", [
    e("<b>1</b> en haut avec le ballon. Les défenseurs suivent, sans voler le ballon.", { 1: [250, 310], 2: [415, 215], 3: [85, 215] }, { X1: [250, 278], X2: [382, 192], X3: [120, 192] }, 1),
    e("<b>1</b> passe à <b>2</b>.", {}, {}, 2),
    e("<b>1</b> coupe au panier, mains prêtes.", { 1: [262, 105] }, { X1: [240, 135] }),
    e("<b>3</b> monte prendre la place de <b>1</b>, et <b>1</b> sort à l'aile vide.", { 3: [250, 310], 1: [85, 215] }, { X3: [250, 275], X1: [120, 195] }),
    e("<b>2</b> passe à <b>3</b>. Même chose de l'autre côté.", {}, {}, 3),
    e("Le coach siffle : c'est un vrai match, 3 contre 3, jusqu'au panier ou à l'arrêt.")]);
  ajoute("ex-j-3c2-2c1", "3 contre 2, puis 2 contre 1", "transition", "Trois attaquent contre deux. Ensuite, les deux défenseurs repartent dans l'autre sens contre celui qui a tiré.", "J'ai tiré : je reviens vite défendre.", [
    e("<b>1</b>, <b>2</b> et <b>3</b> partent d'en haut. <b>4</b> et <b>5</b> défendent le panier du bas.", { 1: [250, 120], 2: [430, 120], 3: [70, 120], 4: [250, 690], 5: [250, 820] }, {}, 1),
    e("Attaque rapide : <b>1</b> au milieu, les deux autres bien écartés.", { 1: [250, 620], 2: [430, 650], 3: [70, 650] }),
    e("<b>4</b> sort sur <b>1</b>, qui passe à <b>2</b>. Un seul tir permis.", { 4: [255, 655], 5: [330, 830], 2: [400, 790] }, {}, 2),
    e("<b>2</b> a tiré. <b>5</b> prend le ballon et <b>4</b> court : ils attaquent en haut.", { 5: [330, 660], 4: [160, 560], 2: [300, 560] }, {}, 5),
    e("2 contre 1 : seul <b>2</b> est revenu défendre.", { 5: [345, 230], 4: [140, 200], 2: [270, 140] }),
    e("<b>2</b> va sur <b>5</b> : passe à <b>4</b>, panier. <b>1</b> et <b>3</b> sont restés en bas : ce sont les prochains défenseurs.", { 2: [320, 185], 4: [205, 80] }, {}, 4),
    e("<b>4</b> marque. Trois nouveaux joueurs partent.", {}, {}, 0, true)], { terrain: "complet" });
  ajoute("ex-j-shell-vrai", "Shell drill : 5 passes, puis on joue", "défense", "Quatre contre quatre. L'attaque fait cinq passes et la défense se replace à chaque fois. Ensuite, on joue pour vrai.", "Je bouge pendant la passe, pas après.", [
    e("Quatre attaquants écartés, quatre défenseurs. Pas d'écran : seulement passes et coupes.", { 1: [175, 290], 2: [325, 290], 3: [445, 120], 4: [55, 120] }, { X1: [185, 255], X2: [300, 235], X3: [330, 130], X4: [190, 130] }, 1),
    e("Passe 1 : toute la défense se déplace en même temps.", {}, { X2: [318, 255], X1: [205, 235], X3: [385, 140], X4: [215, 125] }, 2),
    e("Passe 2, dans le coin : <b>X3</b> sort, les autres aident vers la raquette.", {}, { X3: [415, 112], X2: [330, 200], X1: [245, 190], X4: [245, 110] }, 3),
    e("Passes 3 et 4 : le ballon revient en haut et change de côté.", {}, { X1: [185, 255], X2: [270, 220], X3: [270, 125], X4: [130, 145] }, 1),
    e("Passe 5, à <b>4</b> : maintenant, c'est pour vrai !", {}, { X4: [85, 115], X1: [170, 205], X3: [240, 105] }, 4),
    e("<b>4</b> attaque, <b>X3</b> aide, tout le monde bloque au rebond. On change d'équipe à chaque attaque.", { 4: [135, 85] }, { X4: [110, 70], X3: [175, 85] })]);
  ajoute("ex-j-retard", "Retard en défense", "transition", "Le défenseur du joueur qui reçoit doit aller toucher la ligne du milieu. Les autres défendent à 2 contre 3 en attendant.", "On attaque vite, avant qu'il revienne.", [
    e("3 contre 3. Le coach <b>C</b> a le ballon.", { C: [250, 430], 1: [250, 310], 2: [415, 220], 3: [85, 220] }, { X1: [250, 235], X2: [345, 170], X3: [155, 170] }, "C"),
    e("Le coach passe à <b>2</b>. Son défenseur, <b>X2</b>, doit aller toucher la ligne du milieu.", {}, { X2: [375, 455] }, 2),
    e("3 contre 2 : <b>2</b> attaque tout de suite. <b>X1</b> vient l'arrêter.", { 2: [335, 160] }, { X1: [300, 150], X3: [195, 125] }),
    e("Passe à <b>1</b>, qui est libre. <b>X2</b> revient en courant.", { 1: [255, 250] }, { X2: [330, 320] }, 1),
    e("<b>1</b> tire avant le retour. La première équipe à 5 paniers gagne.", {}, { X2: [290, 270] }, 0, true)]);
  ajoute("ex-j-50", "Course à 50 passes", "passe", "Cinq contre cinq, sans dribble, sans écran et sans tir. On compte les passes. La première équipe à 50 gagne.", "Je passe et je bouge : on compte à voix haute.", [
    e("5 contre 5. L'attaque compte à voix haute. Pas de dribble, pas de tir.", A5, D5, 1),
    e("Un ! <b>2</b> se démarque et reçoit.", { 2: [430, 260] }, {}, 2),
    e("Deux ! <b>5</b> vient aider. <b>1</b> coupe pour libérer la place.", { 5: [345, 185], 1: [200, 130] }, { X5: [320, 160], X1: [215, 160] }, 5),
    e("Trois ! <b>3</b> monte en haut et reçoit.", { 3: [215, 300] }, { X3: [190, 265] }, 3),
    e("Si la défense touche le ballon, il est à elle. On garde son compte : la prochaine fois, on repart de 3.", {}, { X3: [178, 288] })]);
  /* --- Défis et matchs --- */
  ajoute("ex-j-numeros", "Les numéros", "défis et matchs", "Chaque équipe de trois a un numéro. Le coach lance le ballon et crie deux numéros. Le premier qui l'attrape met son équipe en attaque.", "Mon numéro : je cours au ballon !", [
    e("Les équipes attendent sur la ligne du fond. Le coach <b>C</b> a le ballon.", { C: [250, 400], 1: [60, 18], 2: [100, 18], 3: [140, 18] }, { X1: [360, 18], X2: [400, 18], X3: [440, 18] }, "C"),
    e("« 2 et 5 ! » Le ballon est lancé. Les deux équipes courent.", { 1: [215, 250], 2: [120, 190], 3: [90, 120] }, { X1: [290, 235], X2: [350, 180], X3: [390, 120] }, 1),
    e("<b>1</b> l'attrape en premier : son équipe attaque, l'autre défend.", { 1: [250, 310], 2: [415, 215], 3: [85, 215] }, { X1: [250, 272], X2: [380, 190], X3: [120, 190] }),
    e("3 contre 3, un seul tir.", { 2: [300, 95], 1: [265, 300] }, { X2: [335, 125], X1: [255, 262] }, 2),
    e("Panier : un point. La première équipe à 5 gagne. Mélange les numéros.", {}, {}, 0, true)]);
  ajoute("ex-j-continu", "3 contre 3 en continu", "défis et matchs", "Une équipe attaque, une équipe attend à chaque panier. Tu marques : un point, et tu repars attaquer de l'autre côté. La défense gagne : c'est elle qui repart.", "On marque : on garde le ballon et on repart.", [
    e("<b>1</b>, <b>2</b> et <b>3</b> au milieu avec le ballon. Une équipe défend chaque panier.", { 1: [250, 470], 2: [420, 470], 3: [80, 470] }, { X1: [250, 690], X2: [370, 770], X3: [130, 770], X4: [250, 250], X5: [370, 170], X6: [130, 170] }, 1),
    e("Ils attaquent en bas, 3 contre 3.", { 1: [250, 640], 2: [420, 740], 3: [80, 740] }, { X1: [250, 675] }),
    e("<b>1</b> passe à <b>2</b>, qui marque : un point !", { 2: [300, 850] }, { X2: [345, 825] }, 2),
    e("Ils gardent le ballon et repartent vers l'autre panier.", { 1: [250, 420], 2: [420, 450], 3: [80, 430] }, {}, 1),
    e("Nouvelle défense. Si elle arrête l'attaque, c'est elle qui repart.", { 1: [250, 300], 2: [420, 210], 3: [140, 95] }, { X4: [250, 265], X6: [180, 150] }, 3),
    e("Panier. Compte les points pendant 8 à 10 minutes.", {}, {}, 0, true)], { terrain: "complet" });
  ajoute("ex-j-roi", "Le roi du terrain", "défis et matchs", "Petit tournoi à 3 contre 3 sur plusieurs paniers. Gagner sur le terrain du roi vaut 3 points. Quand ce match finit, tous les matchs finissent.", "Reste le roi : 3 points par victoire.", [
    e("En haut, le terrain du roi. En bas, un autre match se joue en même temps.", { 1: [250, 290], 2: [410, 200], 3: [90, 200], 4: [250, 650], 5: [410, 740], 6: [90, 740] }, { X1: [250, 250], X2: [370, 170], X3: [130, 170], X4: [250, 690], X5: [370, 770], X6: [130, 770] }, 1),
    e("Match court sur le terrain du roi.", { 2: [300, 90] }, { X2: [335, 115] }, 2),
    e("Panier : <b>1</b>, <b>2</b> et <b>3</b> gagnent 3 points et restent rois. L'autre match s'arrête aussi.", {}, {}, 0, true),
    e("L'équipe qui mène en bas (<b>4</b>, <b>5</b>, <b>6</b>) monte les affronter. Les perdants descendent.", { 1: [250, 250], 2: [370, 170], 3: [130, 170], 4: [250, 290], 5: [410, 200], 6: [90, 200] }, { X1: [250, 650], X2: [410, 740], X3: [90, 740] }, 4),
    e("On joue 10 minutes. L'équipe avec le plus de points gagne.")], { terrain: "complet" });
  ajoute("ex-j-sans-dribble", "Match sans dribble", "défis et matchs", "Cinq contre cinq, passes et coupes seulement. Un dribble, et le ballon change d'équipe.", "Pas de dribble : je passe et je coupe.", [
    e("5 contre 5, dribble interdit. Match en 3 paniers.", A5, D5, 1),
    e("<b>1</b> passe à <b>2</b> et coupe au panier.", { 1: [235, 130] }, { X1: [225, 165] }, 2),
    e("<b>3</b> remplace <b>1</b> en haut. <b>1</b> sort dans le coin droit.", { 3: [250, 310], 1: [455, 55] }, { X3: [245, 270], X1: [420, 75] }),
    e("<b>2</b> passe à <b>3</b>. <b>4</b> voit le panier vide et coupe.", { 4: [205, 85] }, { X4: [145, 85] }, 3),
    e("Passe à <b>4</b>, qui est libre.", {}, {}, 4),
    e("Panier ! Sans dribble, il faut bouger pour recevoir.", {}, {}, 0, true)]);
  ajoute("ex-j-4-passes", "Quatre passes avant de tirer", "défis et matchs", "Cinq contre cinq. Aucun tir avant la quatrième passe. Match en 4 paniers.", "Quatre passes, puis le bon tir.", [
    e("5 contre 5. On compte les passes à voix haute.", A5, D5, 1),
    e("Une : à l'aile.", {}, { X2: [388, 212] }, 2),
    e("Deux : à l'intérieur.", { 5: [325, 110] }, { X5: [298, 92] }, 5),
    e("Trois : on ressort en haut.", {}, { X1: [255, 270] }, 1),
    e("Quatre : de l'autre côté. Maintenant, on peut tirer.", { 3: [95, 205] }, { X3: [165, 165] }, 3),
    e("<b>3</b> est libre : il tire. Si le tir n'est pas bon, on continue à passer.", {}, {}, 0, true)]);
  ajoute("ex-j-fin-match", "Fin de match", "défis et matchs", "Cinq contre cinq avec un score et un temps donnés par le coach. Les joueurs apprennent à décider sous pression.", "Le score, le temps, le ballon : on sait ce qu'on veut.", [
    e("Le coach annonce : « On mène de 1, il reste 45 secondes, ballon à nous. »", A5, D5, 1),
    e("Pas de tir pressé : passes sûres, loin de la défense.", { 2: [430, 255] }, { X2: [400, 230] }, 2),
    e("Attention au chrono des tirs : à 8 secondes, on attaque. <b>2</b> redonne à <b>1</b>.", { 1: [255, 320] }, { X1: [252, 285] }, 1),
    e("<b>5</b> pose un écran, <b>1</b> attaque le panier.", { 5: [290, 280], 1: [335, 170] }, { X1: [280, 245], X5: [310, 140] }),
    e("<b>X5</b> sort : passe à <b>5</b> qui court au panier.", { 5: [265, 100] }, { X5: [318, 148] }, 5),
    e("Panier. Ensuite, défense sans faute ! Change la situation : « on perd de 2, il reste 2 min 30 ».", {}, {}, 0, true)]);
}

/* ====== 12 exercices : rebond, défense, passe et vitesse (2026-12-17), d'après les leçons de Tiny et les guides FIBA / USA Basketball, dans nos mots ====== */
{
  const ajoute = (id, titre, genre, resume, court, etapes, plus) => { JEUX[id] = Object.assign({ titre, contre: "exercice — " + genre, resume, court, etapes }, plus || {}); };
  const e = (texte, att, def, ballon, tir) => { const o = { texte, att: att || {}, def: def || {} }; if (ballon) o.ballon = ballon; if (tir) o.tir = true; return o; };
  const D = { nous: "def" }, G = { terrain: "complet" };
  /* --- Rebond --- */
  ajoute("ex-r-defensif", "Rebond défensif", "rebond", "Un contre un près du panier. Le coach tire : on bloque son joueur, puis on prend le ballon. Trois rebonds de suite pour sortir.", "Je le touche, je le bloque, je prends le ballon.", [
    e("Le coach <b>C</b> a le ballon. <b>1</b> est entre <b>X1</b> et le panier.", { C: [250, 330], 1: [300, 150] }, { X1: [330, 190] }, "C"),
    e("Le coach tire. <b>1</b> fait un pas vers <b>X1</b> et le touche avec l'avant-bras, sans pousser.", { 1: [315, 165] }, {}, 0, true),
    e("<b>X1</b> veut contourner : <b>1</b> pivote, le garde dans son dos, saute et prend le ballon à deux mains.", { 1: [298, 108] }, { X1: [325, 135] }, 1),
    e("Ballon au menton, coudes ouverts. Trois rebonds de suite, puis on change de rôle.")]);
  ajoute("ex-r-offensif", "Rebond offensif", "rebond", "Un joueur à l'aile doit contourner le défenseur qui le bloque. Un tir raté tombe souvent du côté opposé.", "Je feinte, je passe à côté, je vais au ballon.", [
    e("Le coach <b>C</b> tire de la gauche. <b>1</b> est à l'aile droite, <b>X1</b> doit le bloquer.", { C: [110, 250], 1: [400, 215] }, { X1: [365, 185] }, "C"),
    e("<b>1</b> feinte vers le milieu. <b>X1</b> le suit.", { 1: [365, 240] }, { X1: [335, 205] }),
    e("Le coach tire. <b>1</b> repart de l'autre côté et passe à côté de <b>X1</b>.", { 1: [395, 150] }, { X1: [352, 175] }, 0, true),
    e("Il arrive le premier du côté opposé au tir et prend le ballon.", { 1: [312, 85] }, { X1: [335, 128] }, 1),
    e("Il remonte tout de suite au panier. Ensuite, on change de rôle.", {}, {}, 0, true)]);
  ajoute("ex-r-superman", "Superman au rebond", "rebond", "Seul avec un ballon : on le lance contre la planche, on traverse la raquette et on l'attrape au plus haut. Dix fois sans l'échapper.", "Je lance, je traverse, je l'attrape en haut.", [
    e("<b>1</b> est à gauche de la raquette avec le ballon.", { 1: [165, 95] }, {}, 1),
    e("Il le lance haut contre la planche, pour qu'il tombe de l'autre côté.", {}, {}, 0, true),
    e("Il traverse la raquette et l'attrape au plus haut, à deux mains.", { 1: [335, 95] }, {}, 1),
    e("Il le relance tout de suite contre la planche.", {}, {}, 0, true),
    e("Retour à gauche. Dix fois sans laisser tomber le ballon.", { 1: [165, 95] }, {}, 1)], { cones: [[165, 135], [335, 135]] });
  ajoute("ex-r-zone", "Rebond en zone", "rebond", "Cinq en zone contre cinq. Au tir, chacun bloque l'attaquant le plus proche. Un point par rebond pour la défense, deux points pour l'attaque.", "Je trouve un joueur, je le bloque, puis le ballon.", [
    e("Nous sommes en zone 2-3. Le coach <b>C</b> a le ballon.", { C: [250, 400], 1: [250, 315], 2: [420, 235], 3: [80, 235], 4: [305, 168], 5: [195, 168] }, { X1: [200, 225], X2: [300, 225], X3: [350, 110], X4: [150, 110], X5: [250, 110] }, "C"),
    e("Le coach tire. Chacun trouve l'attaquant le plus proche. <b>X3</b> et <b>X4</b> bloquent les deux à l'intérieur.", {}, { X1: [120, 215], X2: [380, 215], X3: [295, 137], X4: [205, 137] }, 0, true),
    e("Les attaquants foncent, mais ils sont bloqués. <b>X5</b> prend le rebond.", { 2: [370, 180], 3: [130, 180], 1: [250, 240] }, { X1: [152, 157], X2: [348, 157], X5: [250, 92] }, "X5"),
    e("Défense : 1 point. Si l'attaque prend le rebond : 2 points. Le coach tire ensuite d'un autre endroit.")], D);
  /* --- Défense --- */
  ajoute("ex-d-poste", "Défendre le poste bas", "défense", "Un contre un près du panier. On gêne la passe en se plaçant devant ou sur le côté, et on bouge à chaque passe.", "Le ballon bouge, mes pieds bougent.", [
    e("<b>1</b> a le ballon en haut. <b>X5</b> est sur le côté de <b>5</b>, un bras devant lui.", { 1: [250, 320], 2: [420, 215], 5: [340, 110] }, { X5: [318, 134] }, 1),
    e("Passe à <b>2</b> à l'aile. <b>X5</b> bouge ses pieds pour rester entre le ballon et <b>5</b>.", {}, { X5: [360, 138] }, 2),
    e("<b>2</b> descend vers le coin. <b>X5</b> passe devant <b>5</b>, sans perdre le contact.", { 2: [455, 85] }, { X5: [373, 101] }),
    e("<b>5</b> reçoit quand même. <b>X5</b> se place derrière lui, mains hautes.", { 2: [420, 215] }, { X5: [315, 87] }, 5),
    e("On gêne le tir sans faute, puis on bloque au rebond. On change de rôle après 3 essais.", {}, {}, 0, true)], D);
  ajoute("ex-d-pnr", "Défendre le pick and roll", "défense", "Deux contre deux. On choisit une façon de défendre et on la garde 5 fois. Ici : sortir fort, puis revenir.", "On parle tôt : je sors, je reviens !", [
    e("<b>1</b> a le ballon, <b>5</b> vient poser l'écran. <b>X5</b> crie : « Écran ! »", { 1: [250, 320], 5: [340, 265] }, { X1: [250, 285], X5: [322, 235] }, 1),
    e("L'écran est posé à côté de <b>X1</b>.", { 5: [283, 290] }, { X5: [305, 260] }),
    e("<b>1</b> part. <b>X5</b> sort fort devant lui. <b>X1</b> passe par-dessus l'écran.", { 1: [360, 262] }, { X5: [365, 226], X1: [318, 298] }),
    e("<b>X1</b> a rattrapé <b>1</b>. <b>X5</b> revient vite sur <b>5</b>, qui court au panier.", { 5: [285, 150] }, { X1: [350, 230], X5: [300, 120] }),
    e("Cinq fois pareil. Ensuite, une autre façon : changer de joueur, ou rester en bas.")], D);
  ajoute("ex-d-repli", "Repli défensif", "défense", "Cinq contre cinq. Au coup de sifflet, l'équipe qui attaque laisse le ballon et revient défendre en courant.", "Sifflet : je cours, je protège le panier d'abord.", [
    e("Nous attaquons en haut, 5 contre 5.", { 1: [250, 310], 2: [420, 230], 3: [80, 230], 4: [330, 115], 5: [170, 115] }, { X1: [250, 275], X2: [385, 205], X3: [115, 205], X4: [320, 82], X5: [180, 82] }, 1),
    e("Sifflet ! Le ballon est à <b>X1</b>. Tout le monde revient en courant.", { 1: [250, 520], 2: [340, 440], 3: [140, 340], 4: [330, 260], 5: [170, 260] }, { X1: [250, 400], X2: [430, 380], X3: [70, 380], X4: [350, 200], X5: [150, 200] }, "X1"),
    e("Le premier (<b>1</b>) protège le panier. Le deuxième (<b>2</b>) arrête le ballon.", { 1: [250, 850], 2: [250, 655], 3: [130, 590], 4: [330, 520], 5: [170, 500] }, { X1: [250, 610], X2: [430, 650], X3: [70, 660], X4: [360, 440], X5: [130, 430] }),
    e("Les autres trouvent chacun un joueur, en parlant.", { 3: [105, 770], 4: [390, 765], 5: [185, 690], 1: [270, 830] }, { X3: [70, 750], X2: [430, 745], X4: [340, 640], X5: [160, 650] }),
    e("Passe à <b>X2</b> : <b>4</b> est déjà là. Panier ou arrêt, puis on recommence.", { 4: [398, 775] }, {}, "X2")], G);
  ajoute("ex-d-rotation", "Les rotations en défense", "défense", "Quatre contre quatre. Un attaquant passe son défenseur : l'aide arrive, et tous les autres tournent d'une place.", "Il aide, je prends le sien. Tout le monde tourne !", [
    e("<b>2</b> a le ballon. Chaque défenseur voit son joueur et le ballon.", { 1: [175, 290], 2: [325, 290], 3: [445, 110], 4: [55, 110] }, { X2: [322, 255], X1: [215, 235], X3: [390, 130], X4: [195, 120] }, 2),
    e("<b>2</b> passe <b>X2</b> et attaque. <b>X3</b> quitte <b>3</b> pour l'arrêter.", { 2: [362, 190] }, { X2: [328, 222], X3: [358, 152] }),
    e("<b>X4</b> vient du côté loin pour protéger le panier. <b>X1</b> descend vers <b>4</b>.", {}, { X4: [290, 95], X1: [150, 165] }),
    e("<b>2</b> passe à <b>3</b> : <b>X4</b> sort sur lui. <b>X1</b> prend <b>4</b>, <b>X2</b> court prendre <b>1</b>.", {}, { X4: [412, 102], X1: [95, 125], X2: [200, 250] }, 3),
    e("Chacun a tourné d'une place, et personne n'est libre. On recommence de l'autre côté.")], D);
  /* --- Passe et vitesse --- */
  ajoute("ex-v-sortie", "Passe de sortie après rebond", "passe", "On prend le rebond, on se tourne vers l'extérieur et on passe au meneur, qui part en dribble. Puis on court.", "Rebond, menton, je regarde dehors, je passe.", [
    e("Le coach <b>C</b> va tirer. <b>5</b> est près du panier, <b>1</b> attend à droite.", { C: [250, 250], 5: [200, 125], 1: [360, 165] }, {}, "C"),
    e("Le coach tire.", {}, {}, 0, true),
    e("<b>5</b> prend le rebond à deux mains et ramène le ballon sous le menton.", { 5: [275, 95] }, {}, 5),
    e("Il regarde vers la ligne de côté, loin de la foule, et pivote. <b>1</b> s'écarte et appelle.", { 1: [450, 220] }),
    e("Passe de sortie à <b>1</b>, vite et forte.", {}, {}, 1),
    e("<b>1</b> part en dribble au milieu. <b>5</b> court dans le couloir. On change de côté.", { 1: [270, 560], 5: [430, 500] })], G);
  ajoute("ex-v-zone", "Passe contre la zone", "passe", "Cinq attaquants autour d'une zone, sans dribble. On passe vite, puis on envoie le ballon par-dessus, de l'autre côté. Tir après 4 passes.", "Le ballon va plus vite que la zone.", [
    e("Cinq attaquants bien écartés autour d'une zone 2-3. Pas de dribble.", { 1: [250, 320], 2: [430, 230], 3: [70, 230], 4: [455, 50], 5: [45, 50] }, { X1: [210, 215], X2: [290, 215], X3: [370, 110], X4: [130, 110], X5: [250, 110] }, 1),
    e("Passe 1, à l'aile : la zone glisse à droite.", {}, { X2: [393, 213], X1: [260, 205], X3: [385, 105], X5: [290, 105], X4: [180, 110] }, 2),
    e("Passe 2, au coin : la zone glisse encore.", {}, { X3: [423, 68], X5: [335, 90], X2: [370, 180], X1: [270, 180], X4: [220, 100] }, 4),
    e("Passe 3, retour à l'aile.", {}, { X2: [395, 212], X3: [390, 95], X5: [300, 105] }, 2),
    e("Passe 4, par-dessus la zone, haute et forte, jusqu'à <b>3</b>. La zone est en retard.", {}, { X1: [215, 205], X4: [150, 150], X5: [255, 110] }, 3),
    e("<b>3</b> est libre : il tire.", {}, { X4: [112, 195] }, 0, true)]);
  ajoute("ex-v-onze", "Le onze en contre-attaque", "transition", "Onze joueurs, sans arrêt. Trois attaquent contre deux. Celui qui prend le ballon repart avec les deux qui attendent sur les côtés.", "Je prends le ballon, et on repart à trois !", [
    e("<b>1</b>, <b>2</b>, <b>3</b> attaquent en haut. Deux défenseurs à chaque panier, et deux joueurs sur les côtés de chaque moitié.", { 1: [250, 490], 2: [400, 500], 3: [100, 500], 4: [30, 300], 5: [470, 300], 6: [30, 640], 7: [470, 640] }, { X1: [250, 220], X2: [250, 95], X3: [250, 720], X4: [250, 850] }, 1),
    e("3 contre 2 : <b>1</b> au milieu, les deux autres écartés. <b>X1</b> arrête le ballon.", { 1: [250, 285], 2: [400, 185], 3: [100, 185] }, { X1: [250, 248] }),
    e("<b>1</b> passe à <b>2</b>. <b>X2</b> sort sur lui.", {}, { X2: [362, 150], X1: [240, 165] }, 2),
    e("<b>2</b> tire.", {}, {}, 0, true),
    e("<b>X2</b> prend le ballon. <b>4</b> et <b>5</b>, sur les côtés, partent avec lui.", { 4: [60, 390], 5: [440, 390] }, { X2: [290, 100] }, "X2"),
    e("Ils attaquent à trois contre <b>X3</b> et <b>X4</b>. <b>6</b> et <b>7</b> attendent leur tour.", { 4: [100, 745], 5: [400, 745] }, { X2: [250, 625], X3: [250, 665] }),
    e("En haut, les quatre qui restent reprennent les places : deux en défense, deux sur les côtés.", { 1: [250, 220], 2: [470, 300], 3: [30, 300] }, { X1: [250, 95] })], G);
  ajoute("ex-v-2c2", "2 contre 2 sur demi-terrain", "attaque", "On travaille le donne et va, l'écran et l'aide en défense. Premier à 5 paniers, et on change souvent de partenaire.", "Je passe et je bouge, jamais arrêté.", [
    e("<b>1</b> en haut avec le ballon, <b>2</b> à l'aile.", { 1: [250, 310], 2: [410, 220] }, { X1: [250, 275], X2: [378, 193] }, 1),
    e("<b>1</b> passe à <b>2</b>.", {}, {}, 2),
    e("Donne et va : <b>1</b> coupe au panier. S'il est libre, il reçoit. Ici, <b>X1</b> le suit.", { 1: [270, 105] }, { X1: [262, 138] }),
    e("Pas libre ? <b>1</b> revient poser un écran sur <b>X2</b>.", { 1: [345, 208] }, { X1: [318, 172] }),
    e("<b>2</b> passe l'écran en dribble. <b>X1</b> doit aider : <b>1</b> court au panier.", { 2: [280, 255], 1: [315, 105] }, { X1: [280, 215], X2: [325, 245] }),
    e("Passe à <b>1</b>, seul sous le panier.", { 1: [290, 88] }, {}, 1),
    e("Panier ! Premier à 5. Change les paires souvent.", {}, {}, 0, true)]);
}

/* ====== Fiches des 75 exercices (2026-12-17) : [joueurs, minutes, à surveiller, plus facile, plus dur] ======
   D'après USA Basketball, FIBA et Jr. NBA quand ils en parlent, dans nos mots ; le reste est écrit par Claude. */
{
  const F = {
    "ex-layup-2files": ["6 et plus", 8, "Arriver trop vite et lancer fort sur la planche.", "Sans dribble, à un pas du panier.", "Main gauche, puis avec un défenseur qui court derrière."],
    "ex-mikan": ["1", 3, "Baisser le ballon sous les épaules entre deux tirs.", "Sans chrono, un côté à la fois.", "Compter les paniers en 30 secondes, ou finir dos au panier."],
    "ex-slalom": ["1 et plus", 6, "Regarder le ballon au lieu de devant.", "Le même changement de main à chaque cône, en marchant.", "Deux ballons, ou un départ toutes les 3 secondes pour se faire poursuivre."],
    "ex-tt-zigzag": ["2", 6, "Croiser les pieds ou se relever en glissant.", "À demi-vitesse, jusqu'au milieu seulement.", "L'attaquant joue pour vrai après le milieu."],
    "ex-coupe-v": ["3", 5, "Courir à la même vitesse : le défenseur suit facilement.", "Sans défenseur.", "Le défenseur refuse vraiment la passe : s'il triche, on coupe dans son dos."],
    "ex-donne-va": ["2 et plus", 6, "Regarder sa passe au lieu de couper tout de suite.", "Sans défenseur, en marchant puis en courant.", "2 contre 2, panier permis seulement sur un donne et va."],
    "ex-tt-huit": ["3", 6, "Courir devant celui qui reçoit, au lieu de passer derrière lui.", "Sur la moitié du terrain, en trottinant.", "Finir en 5 passes ou moins, puis revenir en 2 contre 1."],
    "ex-tt-3c2": ["5", 8, "Les trois attaquants trop collés au milieu.", "Les défenseurs marchent.", "Deux passes maximum avant le tir."],
    "ex-shell": ["8", 10, "Bouger après la passe, au lieu de pendant la passe.", "Les attaquants attendent 2 secondes avant chaque passe.", "Ajouter une pénétration, puis jouer pour vrai."],
    "ex-closeout": ["2", 6, "Arriver trop vite et se faire dépasser.", "L'attaquant tient le ballon sans bouger.", "Un contre un complet, 2 dribbles maximum."],
    "ex-pick-roll": ["4", 8, "Partir avant que l'écran soit arrêté.", "2 contre 0, sans défenseur.", "Les défenseurs choisissent : changer, sortir ou rester en bas."],
    "ex-ecran-bas": ["4", 7, "Le coupeur passe trop loin de l'écran.", "Sans défenseur.", "Le défenseur triche : il faut lire et couper ailleurs."],
    "ex-cercle-blocage": ["7", 4, "Se retourner sans toucher son joueur.", "2 secondes de blocage, sans courir.", "5 secondes, ou l'attaquant a le droit de feinter."],
    "ex-singe": ["3", 5, "Passer sans feinter, droit dans les mains du défenseur.", "Le défenseur garde les mains dans le dos.", "3 secondes maximum avec le ballon."],
    "ex-etoile": ["5 et plus", 5, "Faire une passe molle, ou rester debout après sa passe.", "Passer sans courir.", "Deux ballons, ou 20 passes sans l'échapper."],
    "ex-autour-monde": ["1 et plus", 8, "Tirer de trop loin et perdre sa technique.", "Se rapprocher jusqu'à réussir souvent.", "Deux paniers de suite pour avancer."],
    "ex-tt-navette": ["1 et plus", 5, "Tourner sans toucher la ligne.", "Jusqu'au milieu seulement.", "Avec un ballon, en dribblant."],
    "ex-agilite": ["1 et plus", 5, "Se relever avant de changer de direction.", "Cônes plus proches, à demi-vitesse.", "En glissant, ou en partant au signal du coach."],
    "ex-1c1-aile": ["2", 6, "Dribbler sur place avant d'attaquer.", "Le défenseur garde les mains dans le dos.", "Un seul dribble, ou 5 secondes pour tirer."],
    "ex-penetre-passe": ["4", 7, "Décider de passer avant d'avoir regardé l'aide.", "L'aide vient toujours.", "L'aide choisit de venir ou non : il faut lire."],
    "ex-drop-step": ["3", 6, "Dribbler avant d'avoir senti le défenseur.", "Sans défenseur : le coach dit le côté.", "Le défenseur change de côté au dernier moment."],
    "ex-handoff": ["3", 6, "Les deux joueurs trop loin l'un de l'autre.", "Sans défenseur.", "2 contre 2 : si le défenseur triche, on garde le ballon et on attaque."],
    "ex-flare": ["4", 7, "La passe part trop tard.", "Sans défenseur, tir plus proche.", "Le défenseur passe l'écran : il faut couper au panier."],
    "ex-2c1": ["3", 6, "Passer trop tôt, avant que le défenseur choisisse.", "Le défenseur reste dans la raquette.", "Une seule passe permise."],
    "ex-backdoor": ["3", 6, "Couper lentement, ou sans montrer la main.", "Le défenseur refuse toujours la passe.", "Le défenseur choisit : refuser ou reculer."],
    "ex-p1-pression": ["2", 6, "Tourner le dos au jeu et ne plus rien voir.", "Défenseur à demi-vitesse.", "Deux défenseurs, l'un après l'autre."],
    "ex-p1-piege": ["4", 6, "Arrêter son dribble dans le piège.", "Les deux défenseurs arrivent en marchant.", "Le receveur est défendu aussi."],
    "ex-p1-penetre-coin": ["4", 6, "Sauter sans savoir où passer.", "L'aide vient toujours.", "L'aide feinte de venir : finir ou passer."],
    "ex-p1-lire-pnr": ["4", 8, "Regarder son propre défenseur au lieu du défenseur de l'écran.", "Le coach dit d'avance ce que fait la défense.", "La défense change de façon à chaque fois."],
    "ex-p2-tir-ecran": ["4", 7, "Se relever en passant l'écran.", "Sans défenseur, tir près du panier.", "Lire le défenseur : tir, coupe au panier ou dribble."],
    "ex-p2-mouvement": ["2", 8, "Recevoir les pieds tournés vers la passe, pas vers le panier.", "S'arrêter à chaque place avant de recevoir.", "Compter les paniers en 2 minutes."],
    "ex-p2-feinte": ["2", 6, "Feinter trop vite : le défenseur n'y croit pas.", "Le défenseur saute toujours.", "Le défenseur choisit de sauter ou non."],
    "ex-p2-defendre": ["4", 6, "Regarder le ballon et perdre son joueur.", "Le tireur court à demi-vitesse.", "Deux écrans de suite."],
    "ex-p3-triple": ["3", 6, "Dribbler tout de suite, sans regarder.", "Le coach dit le choix à voix haute.", "3 secondes pour décider."],
    "ex-p3-coupe": ["3", 5, "Couper sans changer de vitesse.", "Sans défenseur.", "Le défenseur peut aussi reculer : alors on remonte recevoir."],
    "ex-p3-aile-ca": ["3", 6, "Courir vers le ballon au lieu de rester large.", "Sans rebond : le coach lance le ballon au meneur.", "Un défenseur revient en courant."],
    "ex-p3-aide": ["4", 6, "Revenir debout, sans freiner.", "L'attaque attend 2 secondes avant de passer.", "Jouer pour vrai après la passe."],
    "ex-p4-pick-pop": ["4", 7, "S'écarter avant que le porteur soit passé.", "2 contre 0.", "Choisir : s'écarter ou courir au panier, selon le défenseur."],
    "ex-p4-haut-bas": ["4", 7, "Forcer la passe quand le défenseur est devant.", "Un seul défenseur, en bas.", "3 secondes pour passer."],
    "ex-p4-milieu-zone": ["8", 8, "Recevoir dos au jeu et dribbler.", "La zone bouge en marchant.", "Décider en 2 secondes."],
    "ex-p4-rebond-sortie": ["3", 6, "Baisser le ballon après le rebond.", "Sans adversaire.", "Un deuxième défenseur gêne la passe."],
    "ex-p5-position": ["3", 6, "Se tenir debout : on se fait pousser.", "Le défenseur reste derrière.", "Le défenseur passe devant : il faut reprendre sa place."],
    "ex-p5-crochet": ["1 ou 2", 5, "Lancer le ballon de côté, avec un grand cercle du bras.", "Sans dribble, à un pas du panier.", "Main faible, avec un défenseur qui lève les bras."],
    "ex-p5-roll": ["4", 7, "Courir au panier en tournant le dos au ballon.", "Sans défenseur.", "Un troisième défenseur aide : il faut repasser dehors."],
    "ex-p5-proteger": ["4", 6, "Frapper vers le bas et faire une faute.", "L'attaquant avance à demi-vitesse.", "L'attaquant peut aussi passer à 5."],
    "ex-j-bataille": ["2 et plus", 6, "Regarder son ballon et oublier l'autre.", "Toucher l'épaule au lieu du genou.", "Seulement avec la main faible."],
    "ex-j-dernier": ["5 et plus", 8, "Ceux qui sortent attendent sans rien faire : donne-leur un dribble à pratiquer.", "Un grand espace, sans pousser les ballons au début.", "Seulement avec la main faible, dans le cercle du milieu."],
    "ex-j-evasion": ["6 et plus", 6, "Foncer dans le défenseur sans changer de direction.", "Moins de défenseurs.", "8 secondes pour sortir."],
    "ex-j-pret": ["3", 6, "Passer avant d'avoir vu les mains du coéquipier.", "Le receveur dit « ici ! ».", "Un quatrième joueur défend l'un des deux."],
    "ex-j-tir-passe": ["3", 6, "Prendre trop de temps pour décider.", "Le défenseur part de plus loin.", "Trois passes maximum, depuis le coin et l'aile."],
    "ex-j-golf": ["2 et plus", 6, "Changer sa routine à chaque lancer.", "Se rapprocher d'un grand pas.", "Par équipes de deux, avec du bruit autour."],
    "ex-j-3c1": ["4", 7, "Les deux autres restent sur place pendant l'attaque.", "Le défenseur annonce qui il couvre.", "Ajouter un deuxième, puis un troisième défenseur."],
    "ex-j-remplace": ["6", 7, "Couper sans regarder le ballon ni montrer la main.", "À trois, sans défenseur.", "Le coach siffle plus tôt : on joue pour vrai."],
    "ex-j-3c2-2c1": ["5 et plus", 8, "Le tireur regarde son tir au lieu de revenir défendre.", "Sur la moitié du terrain, 3 contre 2 seulement.", "Deux passes maximum à l'aller."],
    "ex-j-shell-vrai": ["8", 10, "Arrêter de parler quand le jeu devient réel.", "Trois passes, en marchant.", "Panier permis seulement après une pénétration et une passe."],
    "ex-j-retard": ["6", 7, "Attendre au lieu d'attaquer vite à 3 contre 2.", "Le défenseur fait aussi un tour sur lui-même avant de revenir.", "3 dribbles maximum par joueur."],
    "ex-j-50": ["10", 8, "Rester debout après sa passe.", "Course à 20 passes, 5 contre 4.", "Interdit de redonner à celui qui vient de passer."],
    "ex-j-numeros": ["6 et plus", 8, "Courir tous au ballon sans se placer.", "2 contre 2.", "Crier trois numéros : deux équipes contre une."],
    "ex-j-continu": ["9 et plus", 10, "Ne pas se replacer après un panier.", "8 secondes de pause entre les attaques.", "Maximum 10 secondes par attaque."],
    "ex-j-roi": ["12 et plus", 10, "Des équipes pas égales : change les joueurs au besoin.", "Des matchs à 2 contre 2.", "Interdit de dribbler plus de deux fois."],
    "ex-j-sans-dribble": ["10", 7, "Tout le monde court vers le ballon.", "Un dribble permis.", "4 secondes maximum avec le ballon."],
    "ex-j-4-passes": ["10", 7, "Faire des passes inutiles juste pour compter.", "Deux passes.", "Le ballon doit toucher la raquette avant le tir."],
    "ex-j-fin-match": ["10", 12, "Oublier les fautes, les temps morts ou le chrono.", "Une minute à jouer, score égal.", "On perd de 3, il reste 20 secondes, aucun temps mort."],
    "ex-r-defensif": ["3", 6, "Regarder le ballon et oublier de toucher son joueur.", "L'attaquant reste sur place.", "2 contre 2."],
    "ex-r-offensif": ["3", 6, "Pousser dans le dos : c'est une faute.", "Le défenseur reste immobile.", "Le défenseur sait quand le tir part, pas l'attaquant."],
    "ex-r-superman": ["1", 3, "Lancer trop bas, sans avoir le temps de traverser.", "Un seul côté, sans traverser.", "Dix fois sans que le ballon descende sous le menton."],
    "ex-r-zone": ["10", 8, "Rester dans sa zone sans bloquer personne.", "Les attaquants marchent vers le panier.", "Deux rebonds de suite pour changer de rôle."],
    "ex-d-poste": ["4", 7, "Tendre le bras par-dessus le joueur au lieu de bouger ses pieds.", "Passes lentes autour.", "L'attaquant peut changer de côté de la raquette."],
    "ex-d-pnr": ["4", 8, "Ne pas parler avant l'écran.", "En marchant, sans tir.", "L'attaque peut refaire un écran tout de suite."],
    "ex-d-repli": ["10", 8, "Courir vers son joueur au lieu du panier d'abord.", "3 contre 3.", "Celui qui avait le ballon touche la ligne du fond avant de revenir."],
    "ex-d-rotation": ["8", 10, "Deux défenseurs vont sur le même joueur.", "En marchant, le coach dit les places.", "L'attaque fait une passe de plus : il faut tourner encore."],
    "ex-v-sortie": ["2 et plus", 6, "Passer vers le milieu, où il y a du monde.", "Le coach lance le ballon au rebondeur.", "Un défenseur gêne la passe de sortie."],
    "ex-v-zone": ["10", 8, "Faire une passe sautée molle : elle est interceptée.", "La zone bouge en marchant.", "La zone peut voler le ballon."],
    "ex-v-onze": ["11", 10, "Ceux sur les côtés partent trop tard.", "Seulement 3 contre 2 à chaque panier, avec une pause.", "La première action doit être une passe, puis deux passes maximum."],
    "ex-v-2c2": ["4", 8, "Rester arrêté après sa passe.", "Sans écran : donne et va seulement.", "3 dribbles maximum par équipe."]
  };
  for (const id in F) { const [joueurs, minutes, erreur, facile, dur] = F[id]; JEUX[id].fiche = { joueurs, minutes, erreur, facile, dur }; }
}

/* ====== Basket européen (2026-12-17) : 4 jeux + 1 exercice ====== */
Object.assign(JEUX, {
  "eu-espagnol": { titre: "Le pick and roll espagnol", contre: "contre une défense homme à homme",
    resume: "Un pick and roll, plus un écran dans le dos de la défenseuse du pivot. La 3e joueuse ressort ensuite pour tirer.",
    etapes: [
      { texte: "<b>1</b> a le ballon en haut, <b>5</b> est près d'elle, <b>3</b> attend dans la raquette. <b>2</b> et <b>4</b> restent dans les coins.", att: { 1: [250, 330], 2: [460, 45], 3: [250, 150], 4: [40, 45], 5: [345, 300] }, def: { X1: [250, 295], X2: [425, 52], X3: [250, 115], X4: [75, 52], X5: [325, 268] }, ballon: 1 },
      { texte: "<b>5</b> vient poser l'écran sur <b>X1</b>.", att: { 5: [286, 300] }, def: { X5: [302, 262] } },
      { texte: "<b>1</b> attaque à droite. <b>X5</b> recule pour l'arrêter. En même temps, <b>3</b> monte poser un écran <b>dans le dos de X5</b>.", att: { 1: [355, 245], 3: [300, 178] }, def: { X1: [300, 335], X5: [322, 207], X3: [272, 140] } },
      { texte: "<b>5</b> court vers le panier. <b>X5</b> est bloquée par <b>3</b> : <b>X3</b> doit choisir. Si elle reste avec <b>3</b>, <b>1</b> passe à <b>5</b>.", att: { 5: [245, 125] }, def: { X3: [250, 88], X1: [368, 285] } },
      { texte: "<b>X3</b> a pris <b>5</b> ? Alors <b>3</b> ressort derrière la ligne : elle est seule. <b>1</b> lui passe le ballon.", att: { 3: [225, 300] }, def: { X5: [318, 200] }, ballon: 3 },
      { texte: "Tir à 3 points de <b>3</b>.", def: { X5: [262, 262] }, tir: true }
    ], court: "Écran, écran dans le dos, puis on ressort tirer." },
  "eu-def-espagnol": { titre: "Défendre le pick and roll espagnol", contre: "défense : leur pick and roll fait mal", nous: "def",
    resume: "X3 voit venir l'écran dans le dos : elle prévient, puis X3 et X5 échangent leurs joueuses.",
    etapes: [
      { texte: "<b>1</b> a le ballon, <b>5</b> va poser l'écran. Attention à <b>3</b>, seule dans la raquette : c'est le signe du jeu espagnol.", att: { 1: [250, 330], 2: [460, 45], 3: [250, 150], 4: [40, 45], 5: [345, 300] }, def: { X1: [250, 295], X2: [425, 52], X3: [250, 115], X4: [75, 52], X5: [325, 268] }, ballon: 1 },
      { texte: "<b>5</b> pose l'écran. <b>X5</b> recule tout de suite d'un pas.", att: { 5: [286, 300] }, def: { X5: [310, 245] } },
      { texte: "<b>3</b> monte dans le dos de <b>X5</b>. <b>X3</b> crie : « <b>Dos ! Change !</b> »", att: { 1: [355, 245], 3: [300, 178] }, def: { X1: [380, 275], X5: [325, 212], X3: [270, 140] } },
      { texte: "<b>5</b> court vers le panier : <b>X3</b> la prend et reste <b>entre elle et le panier</b>. <b>X1</b> revient devant <b>1</b>.", att: { 5: [245, 135] }, def: { X3: [248, 98], X1: [345, 208], X5: [296, 214] } },
      { texte: "<b>3</b> ressort pour tirer : <b>X5</b> sort avec elle, la main haute.", att: { 3: [225, 300] }, def: { X5: [236, 264] } },
      { texte: "Tout le monde a quelqu'un. <b>X2</b> et <b>X4</b> n'ont pas quitté leurs tireuses dans les coins.", def: {} }
    ], court: "Dos ! Change ! X3 prend le pivot, X5 sort sur la tireuse." },
  "eu-passe-courte": { titre: "Le pivot s'arrête au milieu (short roll)", contre: "contre une défense homme à homme",
    resume: "Elles sortent à deux sur la porteuse ? Le pivot s'arrête aux lancers francs, reçoit, et on joue à 4 contre 3.",
    etapes: [
      { texte: "<b>1</b> en haut avec le ballon, <b>5</b> prête pour l'écran. <b>2</b> et <b>3</b> dans les coins, <b>4</b> à l'aile.", att: { 1: [250, 330], 2: [460, 45], 3: [40, 45], 4: [70, 230], 5: [345, 300] }, def: { X1: [250, 295], X2: [425, 52], X3: [75, 52], X4: [105, 208], X5: [325, 268] }, ballon: 1 },
      { texte: "<b>5</b> pose l'écran.", att: { 5: [286, 300] }, def: { X5: [308, 264] } },
      { texte: "<b>1</b> sort de l'écran : <b>X1</b> et <b>X5</b> sautent à deux sur elle. <b>1</b> garde son dribble et recule d'un pas.", att: { 1: [365, 290] }, def: { X5: [380, 253], X1: [334, 314] } },
      { texte: "<b>5</b> ne court pas jusqu'au panier : elle <b>s'arrête aux lancers francs</b>, les mains prêtes. <b>1</b> passe entre les deux.", att: { 5: [255, 195] }, ballon: 5 },
      { texte: "On est 4 contre 3. <b>5</b> se tourne et attaque : <b>X3</b> quitte le coin pour protéger le panier.", att: { 5: [250, 160] }, def: { X3: [238, 108], X1: [310, 270], X5: [335, 225] } },
      { texte: "<b>5</b> passe dans le coin : <b>3</b> est seule. Si personne ne vient, <b>5</b> finit au panier.", ballon: 3 },
      { texte: "Tir à 3 points du coin de <b>3</b>.", def: { X3: [115, 72] }, tir: true }
    ], court: "Elles sont deux sur le ballon : pivot au milieu, 4 contre 3." },
  "eu-def-barcelone": { titre: "Changer, puis se resserrer (Barcelone)", contre: "défense : leur pick and roll fait mal", nous: "def",
    resume: "Quand il reste peu de temps pour tirer : on change sur l'écran, puis les trois autres ferment la raquette.",
    etapes: [
      { texte: "Il reste peu de temps au chrono de tir. <b>1</b> a le ballon, <b>5</b> arrive pour l'écran.", att: { 1: [250, 330], 2: [460, 80], 3: [40, 80], 4: [70, 250], 5: [345, 300] }, def: { X1: [250, 295], X2: [420, 85], X3: [85, 85], X4: [110, 225], X5: [325, 268] }, ballon: 1 },
      { texte: "L'écran est posé. <b>X5</b> crie : « <b>Change !</b> »", att: { 5: [286, 300] }, def: { X5: [308, 264] } },
      { texte: "<b>X5</b> prend <b>1</b>. <b>X1</b> prend <b>5</b> et reste <b>du côté du ballon</b> pour gêner la passe.", att: { 1: [365, 265], 5: [275, 125] }, def: { X5: [346, 232], X1: [300, 152] } },
      { texte: "« <b>Serrez !</b> » <b>X2</b> et <b>X3</b> descendent de chaque côté du panier, <b>X4</b> ferme le coin de la raquette, loin du ballon.", def: { X2: [345, 100], X3: [185, 85], X4: [185, 190] } },
      { texte: "<b>1</b> attaque : la raquette est pleine. Elle doit tirer de loin, par-dessus <b>X5</b>, ou repasser.", att: { 1: [352, 222] }, def: { X5: [334, 190] } },
      { texte: "Elle passe à <b>4</b> ? <b>X4</b> ressort sur elle, la main haute, et les autres glissent vers le ballon.", def: { X4: [108, 222], X3: [150, 95], X2: [315, 85] }, ballon: 4 }
    ], court: "On change, on serre la raquette, on laisse le tir de loin." },
  "ex-demarquer": { titre: "Se démarquer sans écran (3 contre 3)", contre: "exercice — coupes",
    resume: "3 contre 3, écrans interdits : pour recevoir le ballon, il faut feinter, couper et remplacer.",
    etapes: [
      { texte: "3 contre 3 sur un demi-terrain. <b>1</b> a le ballon, <b>2</b> et <b>3</b> sont aux ailes. Les écrans sont interdits.", att: { 1: [250, 320], 2: [430, 220], 3: [70, 220] }, def: { X1: [250, 285], X2: [395, 225], X3: [125, 200] }, ballon: 1 },
      { texte: "<b>2</b> marche vers le panier pour attirer <b>X2</b>...", att: { 2: [360, 150] }, def: { X2: [330, 165] } },
      { texte: "... puis ressort d'un coup, les mains prêtes : elle est libre. <b>1</b> lui passe le ballon.", att: { 2: [440, 235] }, def: { X2: [380, 200] }, ballon: 2 },
      { texte: "<b>1</b> ne regarde pas sa passe : elle coupe tout de suite vers le panier, devant <b>X1</b>.", att: { 1: [290, 120] }, def: { X1: [245, 150], X2: [396, 234] } },
      { texte: "<b>3</b> remplace <b>1</b> en haut. Il y a toujours quelqu'un à qui passer.", att: { 3: [225, 315] }, def: { X3: [215, 265] } },
      { texte: "<b>1</b> est libre : passe et lay-up. Sinon, on passe en haut à <b>3</b> et on recommence.", att: { 1: [280, 80] }, def: { X1: [240, 115] }, ballon: 1, tir: true }
    ], court: "Je feinte, je ressors. Je passe, je coupe.",
    fiche: { joueurs: "6", minutes: 8, erreur: "Rester arrêté et demander le ballon avec la main.", facile: "Les défenseurs suivent sans voler le ballon.", dur: "Sans dribble, et 4 passes avant de tirer." } }
});

/* ====== 12 exercices d'Europe et de la FIBA (2026-12-17) ====== */
{
  const N = {
  "ex-e-porte": { titre: "1 contre 1 avec la porte", contre: "exercice — un contre un",
    resume: "Je passe et je coupe. Le défenseur doit passer par la porte de cônes avant de défendre : il arrive en retard.",
    cones: [[160, 250], [215, 250]],
    etapes: [
      { texte: "<b>1</b> a le ballon en haut, <b>X1</b> devant. <b>2</b> et <b>3</b> sont des passeurs. Deux cônes font une porte.", att: { 1: [250, 330], 2: [420, 230], 3: [70, 230] }, def: { X1: [250, 290] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b>. <b>X1</b> doit courir par la porte.", def: { X1: [188, 235] }, ballon: 2 },
      { texte: "<b>1</b> coupe tout de suite vers le panier, les yeux sur le ballon, la main en cible.", att: { 1: [305, 150] }, def: { X1: [232, 165] } },
      { texte: "<b>2</b> lui redonne le ballon.", att: { 1: [295, 118] }, def: { X1: [243, 120] }, ballon: 1 },
      { texte: "<b>1</b> finit au panier. S'il marque, le même défenseur reste. S'il rate, il devient défenseur.", att: { 1: [278, 78] }, def: { X1: [232, 92] }, tir: true }
    ], court: "Je passe, je coupe, je montre ma main.", fiche: { joueurs: "4", minutes: 8, erreur: "Regarder sa passe au lieu de couper tout de suite.", facile: "Le défenseur part plus tard.", dur: "Un 2e défenseur attend près du panier." } },
  "ex-e-tire-passe": { titre: "2 contre 1 : tire ou passe", contre: "exercice — attaque",
    resume: "Le défenseur choisit qui il garde, et il peut feinter. Les deux attaquants lisent : je suis libre, je tire ; il vient sur moi, je passe.",
    etapes: [
      { texte: "<b>X1</b> part avec le ballon. <b>1</b> et <b>2</b> attendent derrière la ligne des 3 points.", att: { 1: [105, 248], 2: [395, 248] }, def: { X1: [250, 120] }, ballon: "X1" },
      { texte: "<b>X1</b> passe à <b>1</b>, puis choisit : ici, il sort sur <b>1</b>.", def: { X1: [145, 205] }, ballon: 1 },
      { texte: "<b>1</b> voit le défenseur arriver : il passe à <b>2</b>.", ballon: 2 },
      { texte: "<b>2</b> est libre : il tire. <b>1</b> court au rebond.", att: { 1: [205, 110] }, def: { X1: [250, 215] }, tir: true },
      { texte: "<b>1</b> prend le rebond et marque : c'est lui le prochain défenseur. On enchaîne sans arrêt.", ballon: 1 }
    ], court: "Libre, je tire. Il vient, je passe.", fiche: { joueurs: "3", minutes: 6, erreur: "Décider avant d'avoir regardé le défenseur.", facile: "Le défenseur ne feinte pas.", dur: "Si le défenseur touche le ballon ou le porteur : 2 points en moins." } },
  "ex-e-lire-retour": { titre: "Lire le défenseur qui arrive", contre: "exercice — un contre un",
    resume: "Le défenseur arrive en retard. Il est loin : je reçois et je tire. Il arrive trop vite : j'attaque. Il coupe la passe : je pars dans son dos.",
    etapes: [
      { texte: "<b>X1</b> a le ballon en haut, <b>2</b> et <b>3</b> sont aux ailes.", att: { 2: [420, 240], 3: [75, 240] }, def: { X1: [250, 330] }, ballon: "X1" },
      { texte: "<b>X1</b> attaque vers le panier en dribble.", def: { X1: [250, 175] } },
      { texte: "Il passe à <b>2</b>, qui devient passeur. <b>X1</b> doit ressortir derrière la ligne des 3 points avant de défendre <b>3</b>.", def: { X1: [185, 300] }, ballon: 2 },
      { texte: "<b>3</b> regarde <b>X1</b> : ici, il se met devant la passe.", def: { X1: [125, 250] } },
      { texte: "<b>3</b> part donc dans son dos vers le panier. (Si <b>X1</b> était loin, <b>3</b> restait dehors pour tirer.)", att: { 3: [185, 110] }, def: { X1: [135, 195] } },
      { texte: "<b>2</b> passe à <b>3</b>.", ballon: 3 },
      { texte: "Lay-up.", att: { 3: [225, 78] }, def: { X1: [165, 130] }, tir: true }
    ], court: "Loin, je tire. Trop vite, j'attaque. Devant, dans son dos.", fiche: { joueurs: "3", minutes: 8, erreur: "Choisir avant de regarder où est le défenseur.", facile: "Le coach dit au défenseur quoi faire.", dur: "Un seul dribble permis après avoir reçu." } },
  "ex-e-trois-choix": { titre: "2 contre 2 : trois choix", contre: "exercice — attaque",
    resume: "À chaque ballon, l'attaque choisit : s'écarter pour laisser la place, faire un écran, ou passer et couper.",
    etapes: [
      { texte: "2 contre 2. Trois choix : <b>s'écarter</b>, <b>faire un écran</b>, ou <b>passer et couper</b>.", att: { 1: [250, 330], 2: [410, 250] }, def: { X1: [250, 290], X2: [375, 222] }, ballon: 1 },
      { texte: "Exemple : <b>2</b> choisit l'écran.", att: { 2: [287, 300] }, def: { X2: [305, 260] } },
      { texte: "<b>1</b> passe tout près de l'écran. Les deux défenseurs vont sur lui.", att: { 1: [355, 235] }, def: { X1: [330, 277], X2: [374, 196] } },
      { texte: "<b>2</b> court au panier et reçoit.", att: { 2: [265, 112] }, ballon: 2 },
      { texte: "Lay-up. Au ballon suivant, l'attaque essaie un autre choix.", att: { 2: [265, 82] }, def: { X2: [315, 140] }, tir: true }
    ], court: "Je m'écarte, je fais écran, ou je coupe. Je choisis.", fiche: { joueurs: "4", minutes: 8, erreur: "Faire toujours le même choix.", facile: "Le coach annonce le choix.", dur: "Le défenseur n'a pas le droit de passer derrière l'écran : il change ou il passe devant." } },
  "ex-e-sans-dribble": { titre: "2 contre 1 sans dribble, tout le terrain", contre: "exercice — passe", terrain: "complet",
    resume: "Deux attaquants traversent le terrain contre un défenseur, seulement avec des passes et des courses.",
    etapes: [
      { texte: "<b>X1</b> donne le ballon pour commencer. But : marquer à l'autre panier, sans aucun dribble.", att: { 1: [170, 830], 2: [330, 830] }, def: { X1: [250, 745] }, ballon: "X1" },
      { texte: "<b>X1</b> passe à <b>1</b>.", ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b> : maintenant, <b>X1</b> peut défendre.", def: { X1: [275, 730] }, ballon: 2 },
      { texte: "Après sa passe, <b>1</b> court devant.", att: { 1: [150, 610] }, def: { X1: [285, 715] } },
      { texte: "<b>2</b> passe à <b>1</b>, puis court à son tour.", ballon: 1 },
      { texte: "<b>2</b> choisit l'espace libre.", att: { 2: [355, 400] }, def: { X1: [225, 470] } },
      { texte: "<b>1</b> passe devant lui et repart.", ballon: 2 },
      { texte: "<b>1</b> court vers le panier et reçoit.", att: { 1: [185, 130] }, def: { X1: [330, 270] }, ballon: 1 },
      { texte: "Lay-up.", att: { 1: [222, 78] }, def: { X1: [280, 170] }, tir: true }
    ], court: "Je passe et je cours devant.", fiche: { joueurs: "3", minutes: 6, erreur: "Rester arrêté après sa passe.", facile: "Un dribble permis par joueur.", dur: "3 contre 3, toujours sans dribble." } },
  "ex-e-roue": { titre: "La roue : passe et coupe", contre: "exercice — coupes",
    resume: "Sans défense : on reçoit, on passe, on coupe, et le suivant prend la place. Le ballon ne s'arrête pas.",
    etapes: [
      { texte: "<b>1</b>, <b>2</b> et <b>3</b> autour des 3 points. <b>4</b> et <b>5</b> attendent près de la ligne de fond.", att: { 1: [85, 235], 2: [250, 325], 3: [415, 235], 4: [145, 55], 5: [95, 40] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b>.", ballon: 2 },
      { texte: "<b>1</b> coupe vers le panier, les yeux sur le ballon. <b>4</b> sort prendre sa place.", att: { 1: [235, 120], 4: [85, 235] } },
      { texte: "<b>2</b> passe à <b>3</b>. <b>1</b> retourne dans la file.", att: { 1: [145, 55] }, ballon: 3 },
      { texte: "<b>2</b> coupe à son tour, la main en cible. <b>4</b> monte en haut, <b>5</b> sort à l'aile.", att: { 2: [285, 125], 4: [250, 325], 5: [85, 235] } },
      { texte: "<b>3</b> passe à <b>2</b> dans sa course.", ballon: 2 },
      { texte: "Lay-up. On repart de l'autre côté.", att: { 2: [270, 80] }, tir: true }
    ], court: "Je passe, je coupe, je regarde le ballon.", fiche: { joueurs: "5 et plus", minutes: 6, erreur: "Couper en tournant le dos au ballon.", facile: "En marchant, puis au petit trot.", dur: "Un défenseur sort sur un des passeurs." } },
  "ex-e-carres": { titre: "3 contre 3 dans les carrés", contre: "exercice — coupes",
    resume: "Le demi-terrain est partagé en 4 carrés. Jamais deux coéquipiers dans le même : il faut bouger et garder l'espace.",
    cones: [[250, 235], [12, 235], [488, 235], [250, 455]],
    etapes: [
      { texte: "3 contre 3, quatre carrés marqués par des cônes. Un seul attaquant par carré.", att: { 1: [140, 320], 2: [360, 320], 3: [390, 130] }, def: { X1: [165, 280], X2: [350, 280], X3: [352, 118] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b>.", ballon: 2 },
      { texte: "Le carré en haut à gauche est vide : <b>1</b> y coupe, devant <b>X1</b>.", att: { 1: [175, 145] }, def: { X1: [130, 175], X2: [375, 283] } },
      { texte: "<b>2</b> passe à <b>1</b>.", ballon: 1 },
      { texte: "<b>1</b> a passé, puis coupé : il a le droit de tirer.", att: { 1: [215, 85] }, def: { X1: [172, 120] }, tir: true }
    ], court: "Un carré, un joueur. Je passe, je coupe.", fiche: { joueurs: "6", minutes: 8, erreur: "Courir vers le ballon et se retrouver à deux dans un carré.", facile: "Sans voler le ballon.", dur: "Avec deux ballons en même temps." } },
  "ex-e-4portes": { titre: "4 contre 4 avec les portes", contre: "exercice — coupes",
    resume: "Quand on passe depuis une porte, le défenseur doit passer dedans avant de défendre. L'attaque coupe et remplace.",
    cones: [[212, 335], [288, 335], [42, 245], [118, 245]],
    etapes: [
      { texte: "4 contre 4. Deux portes de cônes : en haut et à l'aile gauche.", att: { 1: [250, 335], 2: [425, 240], 3: [80, 245], 4: [458, 60] }, def: { X1: [250, 292], X2: [392, 215], X3: [120, 205], X4: [420, 65] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b> depuis la porte.", ballon: 2 },
      { texte: "<b>1</b> coupe vers le panier. <b>X1</b> doit d'abord passer dans la porte : il est en retard.", att: { 1: [290, 160] }, def: { X1: [250, 335], X2: [385, 248] } },
      { texte: "<b>3</b> remplace <b>1</b> en haut. <b>2</b> passe à <b>1</b>, qui est libre.", att: { 1: [282, 110], 3: [215, 330] }, def: { X1: [275, 225], X3: [180, 275] }, ballon: 1 },
      { texte: "Lay-up. Si la coupe est fermée, <b>2</b> passe en haut à <b>3</b> et on continue.", att: { 1: [268, 78] }, def: { X1: [275, 150] }, tir: true }
    ], court: "Passe, coupe, remplace.", fiche: { joueurs: "8", minutes: 10, erreur: "Personne ne remplace celui qui coupe.", facile: "3 contre 3 avec une seule porte.", dur: "Les paniers après une coupe comptent double, sans dribble." } },
  "ex-e-gagne": { titre: "Gagne ta défense", contre: "exercice — défis et matchs",
    resume: "Il faut marquer 2 fois de suite pour gagner le droit de défendre. Et seule l'équipe qui défend peut faire des points.",
    etapes: [
      { texte: "L'équipe jaune attaque. Elle doit marquer <b>2 fois de suite</b>. Ses paniers ne donnent pas de points.", att: { 1: [250, 335], 2: [420, 240], 3: [80, 240] }, def: { X1: [250, 295], X2: [385, 212], X3: [115, 212] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>2</b>.", ballon: 2 },
      { texte: "<b>2</b> attaque et marque : <b>1 sur 2</b>.", att: { 2: [310, 95] }, def: { X2: [350, 125] }, tir: true },
      { texte: "On redonne le ballon à l'équipe jaune.", att: { 2: [420, 240] }, def: { X2: [385, 212] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>3</b>.", ballon: 3 },
      { texte: "<b>3</b> marque : <b>2 sur 2</b>. L'équipe jaune a gagné le droit de défendre.", att: { 3: [190, 95] }, def: { X3: [150, 125] }, tir: true },
      { texte: "Les foncés attaquent, les jaunes défendent. Si les jaunes prennent le ballon et marquent en contre-attaque : <b>1 point</b>. Premier à 5.", att: { 1: [250, 295], 2: [385, 212], 3: [115, 212] }, def: { X1: [250, 335], X2: [420, 240], X3: [80, 240] }, ballon: "X1" }
    ], court: "Deux paniers de suite, et on gagne la défense.", fiche: { joueurs: "6 à 10", minutes: 12, erreur: "Oublier de revenir en défense après un tir raté.", facile: "Un seul panier suffit pour aller défendre.", dur: "5 contre 5, l'attaque a 14 secondes pour tirer." } },
  "ex-f-21": { titre: "Le 21 par équipes", contre: "exercice — tir",
    resume: "Deux équipes tirent de leur place. Panier : 2 points. Rebond attrapé avant que le ballon touche le sol : un 2e tir à 1 point.",
    etapes: [
      { texte: "Deux équipes, une file de chaque côté, un ou deux ballons par équipe.", att: { 1: [172, 205], 2: [152, 250], 3: [132, 295], 4: [328, 205], 5: [348, 250], 6: [368, 295] }, ballon: 1 },
      { texte: "<b>1</b> tire de sa place : panier = <b>2 points</b>.", tir: true },
      { texte: "Il court au rebond. <b>2</b> avance et se prépare.", att: { 1: [215, 98], 2: [172, 205], 3: [152, 250] }, ballon: 1 },
      { texte: "Ballon attrapé avant qu'il touche le sol ? Il tire encore : <b>1 point</b>.", tir: true },
      { texte: "<b>1</b> retourne dans la file, c'est à <b>2</b>. Première équipe à 21 (11 pour les plus jeunes).", att: { 1: [132, 295] }, ballon: 2 }
    ], court: "Je tire, je suis mon tir, je saute au rebond.", fiche: { joueurs: "4 et plus", minutes: 6, erreur: "Regarder son tir au lieu de courir au rebond.", facile: "Tirer plus près, et jouer jusqu'à 11.", dur: "Tirer de plus loin, ou de la main faible pour le 2e tir." } },
  "ex-f-crocodile": { titre: "Le crocodile", contre: "exercice — tir",
    resume: "Celui qui rate va sur la ligne de fond, près du crocodile. Chaque panier sauve un coéquipier.",
    etapes: [
      { texte: "Une file devant le panier, un ballon chacun si possible.", att: { 1: [250, 190], 2: [250, 235], 3: [250, 280], 4: [250, 325] }, ballon: 1 },
      { texte: "<b>1</b> tire... et rate.", tir: true },
      { texte: "Il va sur la ligne de fond, près du crocodile. C'est à <b>2</b>.", att: { 1: [110, 14], 2: [250, 190], 3: [250, 235], 4: [250, 280] }, ballon: 2 },
      { texte: "<b>2</b> tire et marque : il sauve <b>1</b> !", tir: true },
      { texte: "<b>1</b> et <b>2</b> retournent dans la file. Si tout le monde est sur la ligne, le crocodile gagne.", att: { 1: [250, 325], 2: [250, 280], 3: [250, 190], 4: [250, 235] }, ballon: 3 }
    ], court: "Je marque, je sauve un ami !", fiche: { joueurs: "4 et plus", minutes: 6, erreur: "Tirer trop vite parce qu'on est pressé.", facile: "Tirer tout près du panier.", dur: "Deux équipes, la première à 10 paniers." } },
  "ex-f-relais": { titre: "Le relais dribble et tir", contre: "exercice — tir",
    resume: "Trois équipes : on dribble, on s'arrête, on tire, on revient et on passe au suivant.",
    etapes: [
      { texte: "Trois équipes derrière leur ligne, un ballon par équipe. (Le dessin suit le ballon de <b>1</b>.)", att: { 1: [100, 370], 2: [100, 415], 3: [250, 370], 4: [250, 415], 5: [400, 370], 6: [400, 415] }, ballon: 1 },
      { texte: "Les premiers dribblent vers le panier et s'arrêtent sur deux pieds.", att: { 1: [165, 165], 3: [250, 185], 5: [335, 165] } },
      { texte: "On tire. Raté ? Encore deux essais, pas plus.", tir: true },
      { texte: "On reprend son ballon.", att: { 1: [205, 95], 3: [250, 105], 5: [295, 95] }, ballon: 1 },
      { texte: "On revient en dribblant.", att: { 1: [110, 275], 3: [250, 275], 5: [390, 275] } },
      { texte: "Passe au suivant, et c'est reparti. L'équipe avec le plus de paniers gagne.", att: { 2: [100, 370], 4: [250, 370], 6: [400, 370] }, ballon: 2 }
    ], court: "Je m'arrête sur deux pieds, puis je tire.", fiche: { joueurs: "6 et plus", minutes: 6, erreur: "Tirer en courant, sans s'arrêter.", facile: "Tirer d'aussi près qu'on veut.", dur: "Aller en dribblant de la main faible." } }
  };
  Object.assign(JEUX, N);
}

/* ====== Idées du Canada et de l'Allemagne (2026-12-17) ====== */
Object.assign(JEUX, {
  "ex-l-deux-pieds": { titre: "Le lay-up sur deux pieds", contre: "exercice — lay-ups",
    resume: "On attaque le panier, on s'arrête sur deux pieds et on monte fort. Plus solide quand un défenseur est proche.",
    etapes: [
      { texte: "<b>1</b> part de l'aile avec le ballon. <b>X1</b> attend près du panier, les bras hauts.", att: { 1: [400, 240], 2: [440, 280] }, def: { X1: [235, 125] }, ballon: 1 },
      { texte: "Un ou deux dribbles forts vers le panier.", att: { 1: [325, 140] }, def: { X1: [250, 110] } },
      { texte: "<b>1</b> saute un peu et retombe sur <b>deux pieds en même temps</b>, genoux pliés, ballon au menton.", att: { 1: [293, 92] }, def: { X1: [256, 98] } },
      { texte: "Il monte droit, le ballon loin du défenseur, et vise le carré de la planche.", tir: true },
      { texte: "Il prend son rebond et passe à <b>2</b>. Faire ensuite l'autre côté.", att: { 1: [275, 40], 2: [400, 240] }, def: { X1: [215, 100] }, ballon: 2 }
    ], court: "Deux pieds, genoux pliés, je monte fort.", fiche: { joueurs: "3 et plus", minutes: 6, erreur: "Tomber vers l'avant au lieu de monter droit.", facile: "Sans défenseur, un seul dribble.", dur: "Le défenseur donne un léger contact avec un coussin." } },
  "ex-l-renverse": { titre: "Le lay-up renversé", contre: "exercice — lay-ups",
    resume: "Le défenseur ferme un côté : on passe sous le panier et on marque de l'autre côté. Le cercle protège le ballon.",
    etapes: [
      { texte: "<b>1</b> part du coin droit avec le ballon. <b>X1</b> est dans la raquette.", att: { 1: [430, 75], 2: [465, 115] }, def: { X1: [265, 150] }, ballon: 1 },
      { texte: "<b>1</b> dribble le long de la ligne de fond.", att: { 1: [330, 32] }, def: { X1: [300, 100] } },
      { texte: "<b>X1</b> ferme ce côté : <b>1</b> continue <b>sous le panier</b>, la tête levée vers le cercle.", att: { 1: [208, 30] }, def: { X1: [285, 88] } },
      { texte: "De l'autre côté, il pose le ballon doucement sur la planche.", tir: true },
      { texte: "Rebond, et passe à <b>2</b>. Faire aussi en partant du coin gauche.", att: { 1: [215, 75], 2: [430, 75] }, def: { X1: [265, 150] }, ballon: 2 }
    ], court: "Je passe dessous, je regarde le cercle, je pose doucement.", fiche: { joueurs: "3 et plus", minutes: 6, erreur: "Baisser la tête et perdre le panier des yeux.", facile: "Commencer juste sous le panier, sans dribble.", dur: "Le joueur choisit le côté selon le défenseur." } },
  "ex-l-lancer-pression": { titre: "Le lancer franc sous pression", contre: "exercice — lancers francs",
    resume: "« On perd de 1, il ne reste plus de temps. » Un joueur tire 2 lancers, toute l'équipe attend le résultat.",
    etapes: [
      { texte: "Le coach annonce : « On perd de <b>1 point</b>, zéro seconde. » <b>1</b> a 2 lancers.", att: { 1: [250, 200], 2: [152, 100], 3: [348, 100], 4: [152, 145], 5: [348, 145] }, ballon: 1 },
      { texte: "<b>1</b> fait sa routine : toujours les mêmes gestes, une respiration, les yeux sur le cercle. Premier lancer.", tir: true },
      { texte: "On lui redonne le ballon. Il refait <b>exactement</b> la même routine.", ballon: 1 },
      { texte: "Deuxième lancer. Un réussi : égalité. Deux réussis : l'équipe gagne.", tir: true },
      { texte: "Deux ratés ? Toute l'équipe, coach compris s'il veut, court jusqu'au milieu. Puis un autre tireur essaie.", att: { 1: [250, 420], 2: [90, 420], 3: [410, 420], 4: [170, 420], 5: [330, 420] }, ballon: 1 }
    ], court: "Ma routine, je respire, je tire.", fiche: { joueurs: "5 et plus", minutes: 6, erreur: "Aller plus vite que d'habitude et oublier sa routine.", facile: "Chacun tire 2 lancers sans annoncer de score.", dur: "Tirer juste après un sprint, quand on est fatigué." } },
  "ex-a-un-pour-deux": { titre: "Un défenseur ne garde pas deux joueurs", contre: "exercice — attaque",
    resume: "Deux attaquants bien écartés contre un seul défenseur de leur côté : il doit choisir, et on passe à l'autre.",
    etapes: [
      { texte: "<b>1</b> a le ballon. À gauche, <b>3</b> et <b>4</b> sont bien écartés. <b>X3</b> est seul pour les deux.", att: { 1: [250, 325], 3: [75, 240], 4: [42, 55] }, def: { X1: [264, 285], X3: [125, 140] }, ballon: 1 },
      { texte: "<b>X3</b> choisit <b>3</b>.", def: { X3: [112, 212] } },
      { texte: "<b>1</b> passe donc à <b>4</b>.", ballon: 4 },
      { texte: "<b>4</b> est libre : il tire.", def: { X3: [95, 110] }, tir: true },
      { texte: "On recommence. Cette fois, <b>X3</b> choisit <b>4</b>.", def: { X3: [85, 75] }, ballon: 1 },
      { texte: "<b>1</b> passe à <b>3</b>.", ballon: 3 },
      { texte: "<b>3</b> tire. S'ils étaient collés, <b>X3</b> aurait gardé les deux !", def: { X3: [112, 190] }, tir: true }
    ], court: "On s'écarte : il ne peut pas nous garder tous les deux.", fiche: { joueurs: "5", minutes: 7, erreur: "Se rapprocher de son coéquipier pour demander le ballon.", facile: "Le défenseur montre tout de suite son choix.", dur: "Le défenseur a le droit de feinter." } }
});

/* ====== Jeux de mouvement complets (2026-12-17), sans défense dessinée pour bien voir le mouvement ======
   Places : T haut, H haut-gauche/droite, A aile, C coin, B poste bas, P poste haut ; G gauche, D droite. */
{
  const P = { T:[250,312], HG:[170,306], HD:[330,306], AG:[75,225], AD:[425,225], CG:[40,52], CD:[460,52], BG:[178,92], BD:[322,92], PH:[250,190] };
  const jeu = (titre, resume, court, etapes, complet) => ({ titre, contre: "jeu de mouvement", resume, court, complet,
    etapes: etapes.map(([texte, places, ballon, tir]) => { const e = { texte: texte.replace(/\*(.+?)\*/g, "<b>$1</b>"), att: {} };
      for (const k in places || {}) e.att[k] = typeof places[k] === "string" ? P[places[k]] : places[k];
      if (ballon) e.ballon = ballon; if (tir) e.tir = true; return e; }) });
  Object.assign(JEUX, {
  "mv-5dehors": jeu("5 dehors : on lit et on choisit", "Les 5 joueurs derrière la ligne des 3 points. Après chaque passe, on choisit : couper, ou faire un écran loin du ballon. Personne n'a de poste fixe.",
    "Je passe : je coupe, ou je fais écran loin. Les autres remplissent.", [
    ["*1* en haut avec le ballon, *2* et *3* aux ailes, *4* et *5* dans les coins. La raquette est vide.", { 1:"T", 2:"AD", 3:"AG", 4:"CD", 5:"CG" }, 1],
    ["*1* passe à *2*.", 0, 2],
    ["Choix n° 1 : *1 coupe* fort vers le panier, la main en cible. Libre ? On lui donne le ballon.", { 1:[272,105] }],
    ["Pas libre : *1* sort dans le coin vide. *3* monte en haut, *5* monte à l'aile.", { 1:"CG", 3:"T", 5:"AG" }],
    ["Le ballon revient en haut : *2* passe à *3*.", 0, 3],
    ["Puis de l'autre côté : *3* passe à *5*.", 0, 5],
    ["Choix n° 2 : *3* va faire un *écran loin du ballon* pour *2*.", { 3:[388,222] }],
    ["*2* frôle l'écran et coupe au panier. *3* se retourne vers le ballon et remonte.", { 2:[285,110], 3:"HD" }],
    ["*5* passe à *2*.", { 2:[250,105] }, 2],
    ["Lay-up. Pas libre ? *2* sort, on remplit les places, et on recommence.", { 2:[262,76] }, 0, 1]
    ], { famille:"Mouvement libre", niveau:"débutant", equipe:["petite","tireurs"],
      regles:["Toujours 5 places : haut, 2 ailes, 2 coins.","Après ta passe, tu bouges. Jamais debout à regarder.","Le plus proche remplit la place vide.","Tu reçois : regarde le panier avant de passer."],
      si:["Le défenseur refuse la passe : coupe dans son dos.","Le défenseur recule : approche-toi et tire.","La raquette est vide : attaque en dribble."],
      enseigner:["Sans défense : passer et couper seulement.","On ajoute : remplir la place vide.","On ajoute la coupe dans le dos, puis l'écran loin du ballon.","3 contre 3, puis 5 contre 5 sans dribble."] }),
  "mv-cercle": jeu("Le cercle", "Comme le 5 dehors, mais sans choix à faire : on passe, on coupe, et tout le monde avance d'une place. Parfait pour commencer.",
    "Passe, coupe, avance d'une place.", [
    ["*1* en haut, *2* et *3* aux ailes, *4* et *5* dans les coins.", { 1:"T", 2:"AD", 3:"AG", 4:"CD", 5:"CG" }, 1],
    ["*1* passe à *2*.", 0, 2],
    ["*1* coupe au panier.", { 1:[268,105] }],
    ["*1* sort dans le coin gauche. *3* et *5* avancent d'une place.", { 1:"CG", 3:"T", 5:"AG" }],
    ["*2* passe en haut à *3*.", 0, 3],
    ["*3* passe à *5*, de l'autre côté.", 0, 5],
    ["*3* coupe au panier.", { 3:[232,105] }],
    ["*3* sort dans le coin droit. *2* et *4* avancent d'une place. On est revenu au départ !", { 3:"CD", 2:"T", 4:"AD" }],
    ["On continue : *5* passe à *2*.", 0, 2],
    ["*2* passe à *4* et se prépare à couper.", 0, 4],
    ["*2* coupe : son défenseur dort, il est libre.", { 2:[280,112] }],
    ["*4* passe à *2*.", 0, 2],
    ["Lay-up.", { 2:[266,76] }, 0, 1]
    ], { famille:"Mouvement libre", niveau:"débutant", equipe:["petite"],
      regles:["Passe, coupe, avance d'une place.","Celui qui coupe sort toujours dans le coin vide, loin du ballon.","On coupe en regardant le ballon.","On ne s'arrête jamais au milieu de la raquette."],
      si:["La passe en haut est refusée : celui d'en haut coupe dans le dos, le suivant monte.","L'aile est refusée : elle coupe dans le dos et le coin monte."],
      enseigner:["En marchant, sans ballon : seulement tourner.","Avec le ballon, sans défense.","Avec des défenseurs qui ne volent pas le ballon.","Quand c'est facile, passer au « 5 dehors »."] }),
  "mv-4dehors": jeu("4 dehors et 1 dedans", "Quatre joueurs autour, un pivot près du panier. Le ballon tourne dehors, on cherche le pivot, et il change de côté avec le ballon.",
    "Le ballon tourne, on regarde le pivot d'abord.", [
    ["*1* et *2* en haut, *3* et *4* aux ailes, *5* au poste bas.", { 1:"HG", 2:"HD", 3:"AG", 4:"AD", 5:"BD" }, 1],
    ["*1* passe à *2*.", 0, 2],
    ["*2* passe à *4* sur l'aile. *4* regarde *d'abord le pivot*.", 0, 4],
    ["*2* coupe devant le pivot, vers le panier.", { 2:[255,130] }],
    ["Pas libre : *2* sort à l'aile gauche. *1* et *3* avancent d'une place.", { 2:"AG", 1:"HD", 3:"HG" }],
    ["On change de côté : *4* passe à *1*.", 0, 1],
    ["*1* passe à *3*. Le pivot traverse la raquette et *suit le ballon*.", { 5:"BG" }, 3],
    ["*3* passe à *2* sur l'aile.", 0, 2],
    ["*2* passe au pivot, placé entre son défenseur et le ballon.", 0, 5],
    ["*5* marque. Si un 2e défenseur vient, il ressort le ballon à un tireur.", { 5:[222,74] }, 0, 1]
    ], { famille:"Mouvement libre", niveau:"apprentissage", equipe:["pivot","tireurs"],
      regles:["Le pivot va toujours du côté du ballon.","Quand le ballon est à l'aile, on regarde le pivot d'abord.","Après une passe vers l'aile, on coupe.","Les 4 de dehors restent bien écartés."],
      si:["Le défenseur passe devant le pivot : passe haute, ou on change de côté vite.","Ils sont deux sur le pivot : il ressort le ballon dehors.","La raquette est bouchée : le pivot monte au poste haut."],
      enseigner:["4 dehors sans pivot : passer, couper, remplir.","On ajoute le pivot qui suit le ballon.","Passe au pivot, puis la passe dehors.","5 contre 5 : le ballon doit toucher le pivot avant le tir."] }),
  "mv-3dehors": jeu("3 dehors et 2 dedans", "Trois joueurs dehors, deux grands près du panier qui se font des écrans. Pour une équipe qui a deux bons joueurs intérieurs.",
    "Dehors, écran loin. Dedans, les grands s'aident.", [
    ["*1* en haut, *2* et *3* aux ailes, *4* et *5* au poste bas.", { 1:"T", 2:"AD", 3:"AG", 4:"BG", 5:"BD" }, 1],
    ["*1* passe à *2*. *2* regarde *5* tout de suite.", 0, 2],
    ["*1* va faire un écran loin du ballon pour *3*.", { 1:[122,250] }],
    ["*3* monte en haut, *1* prend sa place à l'aile.", { 3:"T", 1:"AG" }],
    ["*5* traverse et fait un écran pour *4*.", { 5:[215,100] }],
    ["*4* coupe vers le ballon. *5* monte au poste haut.", { 4:"BD", 5:"PH" }],
    ["*4* est libre ? *2* lui passe. Sinon, le ballon change de côté : *2* passe à *3*.", 0, 3],
    ["*3* passe à *1*.", 0, 1],
    ["*5* plonge du poste haut vers le panier, côté ballon.", { 5:[192,105] }],
    ["*1* passe à *5*.", 0, 5],
    ["*5* marque. *4* est placé pour le rebond.", { 5:[222,76], 4:[300,80] }, 0, 1]
    ], { famille:"Mouvement libre", niveau:"apprentissage", equipe:["pivot"],
      regles:["Un grand en bas, un grand en haut : jamais collés.","Dehors : après ta passe, écran loin du ballon.","On attend l'écran avant de couper.","Deux grands au rebond à chaque tir."],
      si:["Ils changent sur l'écran : celui qui a fait l'écran va au ballon.","Leur défense reste dans la raquette : les joueurs de dehors doivent tirer.","Les grands sont lents : utilise plutôt le 4 dehors."],
      enseigner:["Les 3 de dehors seuls : passe et écran loin.","Les 2 grands seuls : écran, coupe, poste haut.","On met les deux ensemble, sans défense.","5 contre 5 : deux changements de côté avant de tirer."] }),
  "mv-dribble": jeu("L'attaque en dribble (dribble drive)", "Presque pas d'écrans : tout le monde s'écarte, on attaque en dribble, et on passe dès que l'aide arrive. Lay-up ou 3 points.",
    "J'attaque. L'aide vient, je passe. Le suivant attaque.", [
    ["*1* et *5* en haut, *2* et *3* tout au fond des coins, *4* près du panier, du côté *sans* ballon.", { 1:"HD", 5:"HG", 2:"CD", 3:"CG", 4:"BG" }, 1],
    ["*1* attaque le grand espace, jusqu'au panier si personne ne vient.", { 1:[318,135] }],
    ["Le défenseur du coin vient aider : *1* passe à *2*. Libre, *2* tire à 3 points.", 0, 2],
    ["*1* ressort tout de suite à l'aile. *5* se place en haut.", { 1:"AD", 5:"T" }],
    ["On court vers *2* ? Il attaque le long de la ligne de fond. *4* monte au milieu.", { 2:[350,55], 4:[250,165] }],
    ["La défense ferme : *2* passe dans le *coin opposé*, à *3*.", 0, 3],
    ["*3* attaque à son tour.", { 3:[160,105], 2:"CD" }],
    ["L'aide arrive : petite passe à *4*, seul devant le panier.", { 4:[240,128] }, 4],
    ["*4* marque.", { 4:[248,88] }, 0, 1]
    ], { famille:"Mouvement libre", niveau:"compétition", equipe:["petite","tireurs"],
      regles:["Attaque pour marquer, pas pour faire joli.","Tu as passé après avoir pénétré : ressors vite.","Le grand reste du côté sans ballon.","Les coins restent au fond : c'est ce qui ouvre la route."],
      si:["Personne n'aide : lay-up.","Le coin aide : passe au coin.","Le grand aide : petite passe à notre grand.","Ils reculent tous dans la raquette : on tire de loin."],
      enseigner:["1 contre 1 depuis le haut.","2 contre 2 : attaquer, passer au coin.","3 contre 3 avec un grand.","Il faut au moins deux joueurs qui battent leur défenseur en dribble."] }),
  "mv-swing": jeu("Le Swing", "Un mouvement qui se répète : coupe au panier sur un écran, le ballon change de côté, puis une autre coupe sous le panier. Tout le monde passe dedans et dehors.",
    "Aile, coupe. En haut, on change de côté. On coupe encore.", [
    ["*1* et *4* en haut, *3* et *2* aux ailes, *5* au poste bas du côté du ballon.", { 1:"HD", 4:"HG", 3:"AD", 2:"AG", 5:"BD" }, 1],
    ["*1* passe à *3*. *3* regarde *5* d'abord.", 0, 3],
    ["*5* monte faire un écran dans le dos du défenseur de *1*.", { 5:[318,235] }],
    ["*1* coupe au panier en frôlant *5*. Libre ? *3* lui passe.", { 1:[322,98] }],
    ["*5* ressort en haut. *3* lui passe.", { 5:"HD" }, 5],
    ["De l'autre côté, *4* fait un écran pour *2*, qui s'écarte pour tirer.", { 4:[118,245], 2:[62,180] }],
    ["*4* remonte en haut. *5* lui passe : le ballon a changé de côté.", { 4:"HG", 2:"AG" }, 4],
    ["*1* remonte faire un écran pour *3*.", { 1:[385,188] }],
    ["*3* coupe sous le panier vers le ballon.", { 3:[195,98] }],
    ["*1* vient au milieu : deux joueurs libres pour *4*.", { 1:[275,170] }],
    ["*4* passe à *3*.", 0, 3],
    ["Lay-up. Pas libre ? *4* passe à *2* sur l'aile et le même mouvement repart à gauche.", { 3:[225,76] }, 0, 1]
    ], { famille:"Mouvement qui se répète", niveau:"compétition", equipe:["pivot"],
      regles:["Ballon à l'aile : on regarde le poste bas d'abord.","Aile, puis haut, puis l'autre côté : le ballon ne dort jamais.","Chaque changement de côté donne une coupe.","Tout le monde apprend à jouer dos au panier."],
      si:["Ils passent sous l'écran : le coupeur s'arrête et tire.","La passe en haut est refusée : coupe dans le dos.","Ils suivent le coupeur à deux : celui qui a fait l'écran est libre."],
      enseigner:["Première moitié seule : coupe sur l'écran.","Deuxième moitié seule : coupe sous le panier.","On enchaîne sans défense, 2 tours.","5 contre 5 : pas de tir avant un changement de côté."] }),
  "mv-shuffle": jeu("Le Shuffle", "Trois joueurs d'un côté, une longue coupe vers le panier derrière un écran, puis tout recommence de l'autre côté avec d'autres rôles.",
    "Le ballon change de côté, on coupe sur l'écran.", [
    ["*1* à l'aile gauche avec le ballon, *5* au poste haut gauche, *4* et *2* en haut, *3* à droite.", { 1:[78,235], 5:[178,192], 4:[168,312], 2:[300,312], 3:[405,150] }, 1],
    ["*1* passe à *2*. *3* sort à l'aile.", { 3:"AD" }, 2],
    ["*2* passe à *3*.", 0, 3],
    ["*5* fait un écran. *1* coupe dessus ou dessous, il choisit.", { 5:[148,205], 1:[170,160] }],
    ["*1* arrive près du panier, côté ballon. Libre ? *3* lui passe.", { 1:[315,95] }],
    ["*5* fait un 2e écran, pour *4*, qui coupe au bout des lancers francs.", { 5:[200,270], 4:[318,192] }],
    ["Rien ? *2* descend faire un écran pour *5*.", { 2:[170,235] }],
    ["*5* sort en haut, *2* va à l'aile gauche, *1* ressort à droite.", { 5:[200,314], 2:"AG", 1:[332,314] }],
    ["*3* passe à *5*. On a la même forme, *de l'autre côté* !", 0, 5],
    ["*5* passe à *2*.", 0, 2],
    ["Maintenant c'est *4* qui fait l'écran, et *3* qui coupe.", { 4:[352,205], 3:[330,155] }],
    ["*3* arrive près du panier, côté ballon.", { 3:[190,98] }],
    ["*2* passe à *3*.", 0, 3],
    ["Lay-up.", { 3:[225,76] }, 0, 1]
    ], { famille:"Mouvement qui se répète", niveau:"compétition", equipe:["petite"],
      regles:["Le coupeur choisit : par-dessus ou par-dessous l'écran.","Celui qui a fait l'écran en fait un deuxième.","À chaque tour, les rôles changent : tout le monde apprend tout.","On attend que le ballon soit à l'aile pour couper."],
      si:["La passe en haut est refusée : passe au joueur du poste haut.","Le défenseur passe devant l'écran : coupe dans son dos.","Ils changent de joueur : celui qui fait l'écran se tourne vers le ballon."],
      enseigner:["La coupe et l'écran, à 3 joueurs.","On ajoute le 2e écran.","Un côté complet, puis l'autre.","Demande beaucoup de pratique : compte plusieurs semaines."] }),
  "mv-roue": jeu("La Roue (Wheel)", "Une coupe sous le panier à chaque changement de côté, et deux joueurs qui se croisent pour remplir les places. Donne beaucoup de lay-ups.",
    "Aile : coupe sous le panier. Les deux autres se croisent.", [
    ["*1* en haut, *2* et *3* aux ailes, *4* au poste bas gauche, *5* au poste haut.", { 1:"T", 2:"AD", 3:"AG", 4:"BG", 5:[300,190] }, 1],
    ["*1* passe à *2*.", 0, 2],
    ["*3* coupe sous le panier en frôlant l'écran de *4*. Libre ? *2* lui passe.", { 3:[325,88] }],
    ["*1* descend, *4* monte : ils se croisent, épaule contre épaule.", { 1:[165,200], 4:[205,215] }],
    ["*4* arrive en haut, *1* ressort à l'aile gauche.", { 4:"T", 1:"AG" }],
    ["*2* passe à *4*.", 0, 4],
    ["*4* passe à *1*. *2* descend vers la ligne de fond.", { 2:[420,110] }, 1],
    ["*2* coupe sous le panier en frôlant l'écran de *3*.", { 2:[178,88] }],
    ["*4* et *3* se croisent à leur tour.", { 4:[370,212], 3:[345,165] }],
    ["*3* va en haut, *4* à l'aile droite : on a la même forme qu'au départ.", { 3:"T", 4:"AD" }],
    ["*1* passe à *2*, libre sous le panier.", 0, 2],
    ["Lay-up. Pas libre ? Le ballon repart en haut et la roue tourne encore.", { 2:[220,74] }, 0, 1]
    ], { famille:"Mouvement qui se répète", niveau:"apprentissage", equipe:["petite"],
      regles:["Ballon à l'aile : l'autre aile coupe sous le panier.","Les deux autres se croisent, épaule contre épaule.","Le coupeur reste sous le panier : c'est lui le prochain écran.","Patience : le panier vient souvent après 2 ou 3 changements de côté."],
      si:["La passe en haut est refusée : celui d'en haut coupe, l'autre le remplace.","La passe à l'aile est refusée : on y va en dribble.","Ils changent sur l'écran : l'écraneur se tourne vers le ballon."],
      enseigner:["À 4 joueurs, sans pivot, en marchant.","À 4, sans s'arrêter, jusqu'à ne plus réfléchir.","On ajoute le 5e joueur au poste haut.","5 contre 5 : 3 changements de côté avant de tirer."] }),
  "mv-pnr": jeu("Le pick and roll en continu", "Un pick and roll à droite. Rien ? Le ballon change de côté et on en refait un à gauche, tout de suite, avec un autre grand.",
    "Écran, je regarde. Rien ? L'autre côté, écran encore.", [
    ["*1* et *4* en haut, *3* et *2* aux ailes, *5* au poste bas gauche.", { 1:"HG", 4:"HD", 3:"AD", 2:"AG", 5:"BG" }, 1],
    ["*1* passe à *4*, puis descend dans le coin.", { 1:"CG" }, 4],
    ["*4* passe à *3*.", 0, 3],
    ["*4* suit sa passe et fait un écran pour *3*.", { 4:[385,240] }],
    ["*3* passe l'écran en dribble. *5* monte derrière la ligne des 3 points.", { 3:[322,255], 5:"HG" }],
    ["*4* court au panier. *3* peut tirer, attaquer ou lui passer.", { 4:[305,105] }],
    ["Rien ? *3* passe à *5*.", 0, 5],
    ["*2* coupe jusqu'au coin opposé. *1* monte prendre sa place.", { 2:"CD", 1:"AG", 3:"AD" }],
    ["*5* passe à *1*.", 0, 1],
    ["*5* suit sa passe : *même chose à gauche*.", { 5:[115,240] }],
    ["*1* passe l'écran. *4* monte derrière la ligne.", { 1:[178,255], 4:"HD" }],
    ["*5* court au panier.", { 5:[200,108] }],
    ["*1* passe à *5*.", 0, 5],
    ["Lay-up. Sinon, *1* passe à *4* et on repart à droite.", { 5:[226,76] }, 0, 1]
    ], { famille:"Mouvement qui se répète", niveau:"compétition", equipe:["pivot","tireurs"],
      regles:["Un grand fait l'écran, l'autre monte : toujours en même temps.","Celui qui fait l'écran court au panier, face au ballon.","On regarde dans l'ordre : panier, pivot, autre côté.","On ne force pas : un autre écran arrive."],
      si:["Ils sortent à deux sur le ballon : le pivot s'arrête aux lancers francs.","Ils passent sous l'écran : tir.","Ils changent de joueur : le grand va au panier contre un petit."],
      enseigner:["Le pick and roll à 2, des deux côtés.","À 3, avec la passe au grand qui monte.","Les deux côtés sans défense.","5 contre 5, le coach dit comment défendre l'écran."] })
  });
}

/* ====== 4 nouveaux jeux contre l'homme à homme (2026-12-19) : floppy, zipper, Iverson, pistol ====== */
Object.assign(JEUX, {
 "hh-floppy": {
  "titre": "Le floppy (la tireuse choisit son côté)",
  "contre": "contre une défense homme à homme",
  "resume": "Notre tireuse part de sous le panier. D'un côté un écran seul, de l'autre un double écran : elle choisit le côté libre.",
  "court": "Notre tireuse part de sous le panier et choisit son côté.",
  "etapes": [
   {
    "texte": "<b>2</b> (notre tireuse) sous le panier. <b>4</b> seule au poste bas à gauche. <b>5</b> et <b>3</b> côte à côte à droite : le double écran. <b>1</b> en haut avec le ballon.",
    "att": {
     "1": [
      250,
      312
     ],
     "2": [
      250,
      30
     ],
     "4": [
      178,
      95
     ],
     "5": [
      315,
      100
     ],
     "3": [
      350,
      100
     ]
    },
    "def": {
     "X1": [
      250,
      280
     ],
     "X2": [
      250,
      68
     ],
     "X4": [
      200,
      120
     ],
     "X5": [
      300,
      130
     ],
     "X3": [
      375,
      128
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> regarde sa défenseuse et choisit : ici, elle sort derrière le double écran de <b>5</b> et <b>3</b>. <b>X2</b> se cogne aux deux écrans.",
    "att": {
     "2": [
      430,
      205
     ]
    },
    "def": {
     "X2": [
      335,
      150
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>, seule à l'aile droite.",
    "att": {},
    "def": {
     "X2": [
      380,
      175
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Tir à 3 points de <b>2</b>.",
    "att": {},
    "def": {
     "X2": [
      405,
      190
     ]
    },
    "tir": true
   }
  ],
  "complet": {
   "famille": "Jeux rapides",
   "niveau": "compétition",
   "equipe": [
    "tireurs"
   ],
   "regles": [
    "La tireuse part de sous le panier et regarde sa défenseuse avant de choisir.",
    "Les écrans restent plantés et regardent la tireuse.",
    "Elle frôle l'écran et sort les mains prêtes, face au panier.",
    "Le côté qu'elle ne prend pas recule pour laisser de la place."
   ],
   "si": [
    "Sa défenseuse la suit de près : elle tourne autour de l'écran et coupe vers le panier.",
    "Sa défenseuse triche vers le double écran : elle part de l'autre côté, vers l'écran seul.",
    "Ils changent de joueuse sur l'écran : la grande qui a fait l'écran va au poste bas contre une petite."
   ],
   "enseigner": [
    "La tireuse seule : partir de sous le panier vers chaque côté, avec la passe.",
    "On ajoute les écrans, sans défense.",
    "Une défenseuse sur la tireuse : elle lit et choisit son côté.",
    "5 contre 5."
   ]
  }
 },
 "hh-zipper": {
  "titre": "La fermeture éclair (zipper)",
  "contre": "contre une défense homme à homme",
  "resume": "Notre joueuse au poste bas monte tout droit derrière un écran, comme une fermeture éclair, et reçoit le ballon en haut.",
  "court": "Elle monte tout droit sur l'écran, on lui passe en haut.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon. <b>2</b> au poste bas à gauche, <b>4</b> au coude gauche. <b>5</b> au poste bas à droite, <b>3</b> à l'aile droite.",
    "att": {
     "1": [
      250,
      312
     ],
     "2": [
      178,
      92
     ],
     "4": [
      170,
      195
     ],
     "5": [
      322,
      92
     ],
     "3": [
      425,
      225
     ]
    },
    "def": {
     "X1": [
      250,
      280
     ],
     "X2": [
      205,
      108
     ],
     "X4": [
      195,
      210
     ],
     "X5": [
      300,
      110
     ],
     "X3": [
      400,
      205
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> dribble vers l'aile droite. <b>3</b> descend dans le coin pour lui laisser la place.",
    "att": {
     "1": [
      400,
      265
     ],
     "3": [
      460,
      55
     ]
    },
    "def": {
     "X1": [
      380,
      245
     ],
     "X3": [
      435,
      80
     ]
    }
   },
   {
    "texte": "<b>4</b> descend poser un écran sur <b>X2</b>. <b>2</b> monte tout droit jusqu'en haut : la fermeture éclair. <b>X2</b> reste coincée.",
    "att": {
     "4": [
      185,
      145
     ],
     "2": [
      235,
      312
     ]
    },
    "def": {
     "X2": [
      200,
      112
     ],
     "X4": [
      212,
      165
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>, seule en haut.",
    "att": {},
    "def": {
     "X2": [
      225,
      240
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Tir à 3 points de <b>2</b>. Si on lui ferme le tir, elle attaque le panier.",
    "att": {},
    "def": {
     "X2": [
      232,
      270
     ]
    },
    "tir": true
   }
  ],
  "complet": {
   "famille": "Jeux rapides",
   "niveau": "apprentissage",
   "equipe": [],
   "regles": [
    "La coupeuse commence collée à sa défenseuse, au poste bas.",
    "L'écran se fait vers le bas, sans bouger une fois posé.",
    "La coupe monte tout droit et vite, comme une fermeture éclair.",
    "La passe arrive quand elle sort de l'écran."
   ],
   "si": [
    "Sa défenseuse passe devant l'écran : elle redescend dans son dos vers le panier.",
    "Ils changent de joueuse sur l'écran : la grande qui a fait l'écran va au poste bas contre une petite.",
    "Personne ne vient : tir à 3 points, ou elle attaque le panier."
   ],
   "enseigner": [
    "La coupe seule, sans défense, des deux côtés.",
    "Avec l'écran et la passe.",
    "Une défenseuse sur la coupeuse : elle lit.",
    "5 contre 5, puis on enchaîne avec un pick and roll."
   ]
  }
 },
 "hh-iverson": {
  "titre": "La coupe Iverson",
  "contre": "contre une défense homme à homme",
  "resume": "Notre joueuse traverse le terrain d'une aile à l'autre en frôlant deux écrans posés aux coudes, et reçoit le ballon de l'autre côté.",
  "court": "Elle traverse au-dessus des deux coudes, on lui passe à l'aile.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon. <b>4</b> au coude gauche, <b>5</b> au coude droit. <b>2</b> à l'aile droite, <b>3</b> dans le coin gauche.",
    "att": {
     "1": [
      250,
      312
     ],
     "4": [
      170,
      190
     ],
     "5": [
      330,
      190
     ],
     "2": [
      425,
      225
     ],
     "3": [
      40,
      55
     ]
    },
    "def": {
     "X1": [
      250,
      280
     ],
     "X4": [
      185,
      160
     ],
     "X5": [
      315,
      160
     ],
     "X2": [
      400,
      205
     ],
     "X3": [
      65,
      78
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> traverse le terrain en frôlant <b>5</b> puis <b>4</b>, juste au-dessus des coudes. <b>X2</b> se cogne aux écrans.",
    "att": {
     "2": [
      75,
      225
     ]
    },
    "def": {
     "X2": [
      350,
      220
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>, seule à l'aile gauche.",
    "att": {},
    "def": {
     "X2": [
      205,
      235
     ]
    },
    "ballon": 2
   },
   {
    "texte": "Tir à 3 points de <b>2</b>. Si on lui ferme le tir, elle attaque le panier.",
    "att": {},
    "def": {
     "X2": [
      120,
      225
     ]
    },
    "tir": true
   }
  ],
  "complet": {
   "famille": "Jeux rapides",
   "niveau": "apprentissage",
   "equipe": [
    "petite"
   ],
   "regles": [
    "Les deux grandes restent plantées aux coudes : si elles bougent, c'est une faute.",
    "La coupeuse passe au-dessus des écrans, épaule contre épaule.",
    "Elle part quand la meneuse est prête à passer.",
    "Elle arrive sur l'aile face au panier, prête à tirer ou à attaquer."
   ],
   "si": [
    "Sa défenseuse passe sous les écrans : tir tout de suite.",
    "Sa défenseuse la suit de près : elle attaque le panier.",
    "Ils changent de joueuse : la grande qui a fait l'écran roule vers le panier."
   ],
   "enseigner": [
    "La coupe sans défense, des deux côtés.",
    "Avec la passe, au bon moment.",
    "Avec la défenseuse de la coupeuse.",
    "5 contre 5, puis on enchaîne avec un pick and roll de la grande."
   ]
  }
 },
 "hh-pistol": {
  "titre": "Le pistolet (pistol)",
  "contre": "contre une défense homme à homme",
  "resume": "Tout de suite en arrivant, sur le côté : relais de la main à la main entre la meneuse et l'arrière, puis pick and roll avec la grande.",
  "court": "Relais avec 2 sur le côté, puis pick and roll avec 4.",
  "etapes": [
   {
    "texte": "Début de l'attaque, sans attendre. <b>1</b> arrive avec le ballon du côté droit. <b>2</b> dans le coin droit, <b>4</b> arrive en haut. <b>5</b> au poste bas à gauche, <b>3</b> à l'aile gauche.",
    "att": {
     "1": [
      385,
      300
     ],
     "2": [
      460,
      55
     ],
     "4": [
      250,
      335
     ],
     "5": [
      178,
      92
     ],
     "3": [
      75,
      225
     ]
    },
    "def": {
     "X1": [
      365,
      272
     ],
     "X2": [
      438,
      80
     ],
     "X4": [
      250,
      300
     ],
     "X5": [
      205,
      108
     ],
     "X3": [
      100,
      210
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>2</b> monte de son coin. <b>1</b> dribble vers elle et lui donne le ballon de la main à la main : <b>1</b> fait écran sur <b>X2</b>.",
    "att": {
     "1": [
      400,
      245
     ],
     "2": [
      435,
      210
     ]
    },
    "def": {
     "X1": [
      380,
      265
     ],
     "X2": [
      452,
      185
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>1</b> descend dans le coin droit. <b>4</b> vient poser un écran pour <b>2</b>.",
    "att": {
     "1": [
      460,
      55
     ],
     "4": [
      400,
      250
     ]
    },
    "def": {
     "X1": [
      438,
      80
     ],
     "X4": [
      372,
      272
     ]
    }
   },
   {
    "texte": "<b>2</b> attaque le milieu en frôlant l'écran de <b>4</b>. <b>X4</b> sort sur elle, et <b>4</b> roule vers le panier.",
    "att": {
     "2": [
      300,
      255
     ],
     "4": [
      300,
      120
     ]
    },
    "def": {
     "X2": [
      420,
      238
     ],
     "X4": [
      318,
      282
     ],
     "X5": [
      255,
      135
     ]
    }
   },
   {
    "texte": "<b>2</b> passe à <b>4</b>, qui roule vers le panier.",
    "att": {},
    "def": {},
    "ballon": 4
   },
   {
    "texte": "Lay-up de <b>4</b>.",
    "att": {
     "4": [
      278,
      78
     ]
    },
    "def": {
     "X5": [
      235,
      105
     ]
    },
    "tir": true
   }
  ],
  "complet": {
   "famille": "Jeux rapides",
   "niveau": "apprentissage",
   "equipe": [
    "petite"
   ],
   "regles": [
    "On le joue tout de suite, avant que la défense soit placée.",
    "1, 2 et 4 du même côté, les deux autres écartées de l'autre côté.",
    "Le relais : 1 s'arrête sur deux pieds, ballon protégé, et devient un écran.",
    "Après le relais, 4 arrive vite pour le pick and roll."
   ],
   "si": [
    "X2 passe devant pour couper le relais : 2 coupe dans son dos vers le panier.",
    "Ils viennent à deux sur 2 : passe à 4 qui roule, ou à 1 dans le coin.",
    "Personne ne sort sur 2 : elle va au panier ou elle tire."
   ],
   "enseigner": [
    "Le relais à 2, sans défense, des deux côtés.",
    "On ajoute l'écran de 4 et la roulade.",
    "3 contre 3 du même côté.",
    "5 contre 5, juste après une contre-attaque."
   ]
  }
 }
});

/* ====== 4 nouveaux jeux contre la zone (2026-12-19) : surcharge, écran dans le dos, trous, deux meneuses ====== */
Object.assign(JEUX, {
 "zone23-surcharge": {
  "titre": "La surcharge (3 contre 2 sur un côté)",
  "contre": "contre une zone 2-3",
  "resume": "On met trois joueuses du même côté contre deux défenseuses du bas de la zone : une ou l'autre se retrouve seule, souvent au coin court.",
  "court": "Trois de notre côté contre deux : on cherche le coin court.",
  "etapes": [
   {
    "texte": "<b>1</b> en haut avec le ballon. À droite : <b>2</b> à l'aile, <b>3</b> dans le coin, <b>5</b> au coin court (entre le coin et la raquette). <b>4</b> au poste haut. Trois attaquantes à droite contre deux défenseuses.",
    "att": {
     "1": [
      250,
      330
     ],
     "2": [
      425,
      225
     ],
     "3": [
      460,
      55
     ],
     "5": [
      365,
      58
     ],
     "4": [
      250,
      200
     ]
    },
    "def": {
     "X1": [
      190,
      270
     ],
     "X2": [
      310,
      270
     ],
     "X3": [
      110,
      120
     ],
     "X5": [
      250,
      80
     ],
     "X4": [
      390,
      120
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>. <b>X2</b> sort sur elle, <b>X1</b> glisse au milieu.",
    "att": {},
    "def": {
     "X2": [
      398,
      245
     ],
     "X1": [
      250,
      262
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>2</b> passe à <b>3</b> dans le coin. <b>X4</b> sort sur <b>3</b> : <b>5</b> est seule au coin court.",
    "att": {},
    "def": {
     "X4": [
      435,
      78
     ]
    },
    "ballon": 3
   },
   {
    "texte": "<b>3</b> passe à <b>5</b>. <b>X5</b> doit sortir sur elle : <b>4</b> coupe au panier depuis le poste haut.",
    "att": {
     "4": [
      262,
      112
     ]
    },
    "def": {
     "X5": [
      330,
      78
     ]
    },
    "ballon": 5
   },
   {
    "texte": "<b>5</b> passe à <b>4</b> : lay-up.",
    "att": {
     "4": [
      255,
      75
     ]
    },
    "def": {},
    "ballon": 4,
    "tir": true
   }
  ],
  "complet": {
   "famille": "Contre une zone",
   "niveau": "apprentissage",
   "equipe": [
    "pivot"
   ],
   "regles": [
    "Trois joueuses du même côté : aile, coin et coin court.",
    "Les passes sont rapides : la zone doit courir plus vite que le ballon.",
    "La joueuse du poste haut coupe au panier quand la défenseuse du milieu sort.",
    "Une joueuse reste de l'autre côté pour la passe de secours."
   ],
   "si": [
    "La défenseuse du bas reste au coin court : le coin est seul, tir.",
    "La zone glisse toute de notre côté : renverse vite le ballon de l'autre côté.",
    "La défenseuse du milieu ne sort pas : tir du coin court."
   ],
   "enseigner": [
    "Les places et les passes, sans défense.",
    "Contre 2 défenseuses du bas seulement.",
    "Contre la zone au complet, en marchant.",
    "5 contre 5."
   ]
  }
 },
 "zone23-ecran": {
  "titre": "L'écran dans le dos de la zone",
  "contre": "contre une zone 2-3",
  "resume": "Le ballon est d'un côté. De l'autre, une joueuse pose un écran dans le dos de la défenseuse du bas, et on lance une longue passe à notre tireuse dans le coin.",
  "court": "Écran dans le dos de la zone, longue passe au coin.",
  "etapes": [
   {
    "texte": "<b>1</b> à l'aile gauche avec le ballon. <b>2</b> en haut à droite, <b>3</b> dans le coin droit (notre tireuse). <b>4</b> au poste haut, <b>5</b> au poste bas gauche. La zone glisse vers le ballon.",
    "att": {
     "1": [
      75,
      225
     ],
     "2": [
      330,
      306
     ],
     "3": [
      460,
      55
     ],
     "4": [
      250,
      200
     ],
     "5": [
      178,
      92
     ]
    },
    "def": {
     "X1": [
      102,
      212
     ],
     "X2": [
      250,
      258
     ],
     "X3": [
      110,
      145
     ],
     "X5": [
      205,
      82
     ],
     "X4": [
      355,
      108
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>4</b> descend poser un écran dans le dos de <b>X4</b>, entre elle et le coin. <b>X4</b> ne la voit pas venir.",
    "att": {
     "4": [
      410,
      88
     ]
    },
    "def": {}
   },
   {
    "texte": "<b>1</b> lance une longue passe par-dessus la zone, à deux mains, à <b>3</b>, seule dans le coin.",
    "att": {},
    "def": {
     "X4": [
      378,
      112
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Tir à 3 points de <b>3</b>.",
    "att": {},
    "def": {},
    "tir": true
   }
  ],
  "complet": {
   "famille": "Contre une zone",
   "niveau": "compétition",
   "equipe": [
    "tireurs"
   ],
   "regles": [
    "Le ballon d'un côté, l'écran de l'autre : la zone regarde le ballon.",
    "L'écran se pose dans le dos de la défenseuse, entre elle et la tireuse, sans bouger.",
    "La longue passe : à deux mains, au-dessus de la tête.",
    "La tireuse attend dans le coin, les mains prêtes."
   ],
   "si": [
    "Une défenseuse du haut court au coin : passe à la joueuse qui a fait l'écran, sous le panier.",
    "La défenseuse contourne l'écran : la tireuse feinte et attaque la ligne de fond.",
    "La passe est fermée : on renverse par le haut, puis on recommence."
   ],
   "enseigner": [
    "La longue passe à deux mains, sans défense.",
    "L'écran dans le dos d'une défenseuse qui regarde le ballon.",
    "Contre la zone au complet, en marchant.",
    "5 contre 5."
   ]
  }
 },
 "zone23-trous": {
  "titre": "Attaquer les trous de la zone",
  "contre": "contre une zone 2-3",
  "resume": "Chaque joueuse se place entre deux défenseuses. On dribble dans le trou : deux défenseuses viennent, et une coéquipière est seule.",
  "court": "On dribble entre deux défenseuses, puis on passe à celle qui est seule.",
  "etapes": [
   {
    "texte": "Chaque joueuse se place dans un trou, entre deux défenseuses. <b>1</b> en haut, juste entre <b>X1</b> et <b>X2</b>. <b>2</b> et <b>3</b> aux ailes, <b>4</b> dans le coin gauche, <b>5</b> au poste bas droit.",
    "att": {
     "1": [
      250,
      330
     ],
     "2": [
      75,
      225
     ],
     "3": [
      425,
      225
     ],
     "4": [
      40,
      55
     ],
     "5": [
      322,
      92
     ]
    },
    "def": {
     "X1": [
      190,
      270
     ],
     "X2": [
      310,
      270
     ],
     "X3": [
      110,
      120
     ],
     "X5": [
      250,
      80
     ],
     "X4": [
      390,
      120
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> dribble dans le trou entre <b>X1</b> et <b>X2</b>. Les deux viennent sur elle.",
    "att": {
     "1": [
      250,
      250
     ]
    },
    "def": {
     "X1": [
      212,
      255
     ],
     "X2": [
      288,
      255
     ]
    }
   },
   {
    "texte": "<b>1</b> s'arrête sur deux pieds et passe à <b>3</b>, seule à l'aile droite. <b>X4</b> sort sur elle.",
    "att": {},
    "def": {
     "X4": [
      405,
      185
     ]
    },
    "ballon": 3
   },
   {
    "texte": "<b>3</b> attaque à son tour le trou entre <b>X2</b> et <b>X4</b>. <b>X5</b> vient l'aider : <b>5</b> est seule.",
    "att": {
     "3": [
      360,
      168
     ]
    },
    "def": {
     "X4": [
      395,
      172
     ],
     "X2": [
      318,
      222
     ],
     "X5": [
      312,
      130
     ]
    }
   },
   {
    "texte": "<b>3</b> passe à <b>5</b> : lay-up.",
    "att": {
     "5": [
      298,
      68
     ]
    },
    "def": {},
    "ballon": 5,
    "tir": true
   }
  ],
  "complet": {
   "famille": "Contre une zone",
   "niveau": "débutant",
   "equipe": [
    "petite"
   ],
   "regles": [
    "On se place entre deux défenseuses, jamais juste devant une.",
    "On dribble dans le trou pour attirer deux défenseuses.",
    "On s'arrête sur deux pieds avant de passer : pas de passage en force.",
    "Peu de dribbles : un ou deux, puis on passe."
   ],
   "si": [
    "Une seule défenseuse vient : continue jusqu'au panier.",
    "Les deux viennent : passe à celle qui est seule.",
    "La zone recule : tir de loin."
   ],
   "enseigner": [
    "Dribbler entre deux cônes, s'arrêter, passer.",
    "2 contre 2 : attirer les deux défenseuses.",
    "Contre la zone au complet, en marchant.",
    "5 contre 5."
   ]
  }
 },
 "zone131-deux-meneuses": {
  "titre": "Deux meneuses en haut",
  "contre": "contre une zone 1-3-1",
  "resume": "Contre la 1-3-1, on met deux joueuses en haut, une de chaque côté de la défenseuse du haut. Elle ne peut pas garder les deux.",
  "court": "Deux en haut contre leur une : une des deux est toujours seule.",
  "etapes": [
   {
    "texte": "<b>1</b> et <b>2</b> en haut, de chaque côté de <b>X1</b>. <b>4</b> au milieu, derrière <b>X3</b>. <b>3</b> dans le coin droit, <b>5</b> au poste bas gauche.",
    "att": {
     "1": [
      170,
      320
     ],
     "2": [
      330,
      320
     ],
     "4": [
      250,
      218
     ],
     "3": [
      460,
      55
     ],
     "5": [
      178,
      92
     ]
    },
    "def": {
     "X1": [
      250,
      300
     ],
     "X2": [
      110,
      200
     ],
     "X3": [
      250,
      180
     ],
     "X4": [
      390,
      200
     ],
     "X5": [
      250,
      70
     ]
    },
    "ballon": 1
   },
   {
    "texte": "<b>1</b> attaque le trou entre <b>X1</b> et <b>X2</b>. Les deux viennent sur elle.",
    "att": {
     "1": [
      175,
      255
     ]
    },
    "def": {
     "X1": [
      215,
      270
     ],
     "X2": [
      142,
      225
     ]
    }
   },
   {
    "texte": "<b>1</b> passe à <b>2</b>, seule en haut : <b>X1</b> est trop loin. <b>X4</b> monte sur elle.",
    "att": {},
    "def": {
     "X4": [
      360,
      268
     ]
    },
    "ballon": 2
   },
   {
    "texte": "<b>X4</b> a quitté le côté : <b>2</b> passe à <b>3</b> dans le coin. <b>X5</b> doit courir loin.",
    "att": {},
    "def": {
     "X5": [
      420,
      82
     ]
    },
    "ballon": 3
   },
   {
    "texte": "Tir de <b>3</b> dans le coin. Si <b>X5</b> arrive, <b>5</b> est seule sous le panier.",
    "att": {},
    "def": {},
    "tir": true
   }
  ],
  "complet": {
   "famille": "Contre une zone",
   "niveau": "apprentissage",
   "equipe": [
    "petite"
   ],
   "regles": [
    "Deux joueuses en haut, de chaque côté de la défenseuse du haut.",
    "Une joueuse au milieu, derrière la défenseuse du centre.",
    "On attaque le trou en dribblant pour attirer deux défenseuses.",
    "Les coins restent pleins : c'est là que la 1-3-1 est faible."
   ],
   "si": [
    "La défenseuse du haut reste au milieu : tir en haut.",
    "La défenseuse du bas sort au coin : passe sous le panier.",
    "Ils piègent dans le coin : passe vite au milieu."
   ],
   "enseigner": [
    "Les places et les passes, sans défense.",
    "2 contre 1 en haut : attirer la défenseuse du haut.",
    "Contre la 1-3-1 au complet, en marchant.",
    "5 contre 5."
   ]
  }
 }
});

/* ====== Espace « Jeux » : famille, niveau et type d'équipe de chaque jeu d'attaque ====== */
const JEUX_EQUIPE = (() => {
  const F = { "contre une défense homme à homme":["Jeux rapides","apprentissage"], "zone ou homme à homme : un jeu pour les deux":["Jeux rapides","apprentissage"],
    "contre une zone 2-3":["Contre une zone","apprentissage"], "contre une zone 3-2":["Contre une zone","apprentissage"], "contre une zone 1-3-1":["Contre une zone","apprentissage"],
    "pour casser une presse":["Contre une presse","apprentissage"], "contre-attaque":["Contre-attaque","débutant"],
    "remise en jeu sous le panier":["Remises en jeu","apprentissage"], "remise en jeu de côté":["Remises en jeu","apprentissage"], "fin de match":["Fin de match","compétition"] };
  const D = ["hh-passe-va","hh-iso","remise-stack","rj-fond-ligne","rj-cote-securite","presse-retour"], C = ["hh-ucla","hh-ascenseur","hh-stagger","hh-croise","eu-espagnol","eu-passe-courte","rj-fond-ascenseur","ca-traineuse"];
  const E = { petite:["hh-passe-va","hh-hand-off","ca-sortie-rebond","ca-apres-panier","hh-iso"], tireurs:["hh-pnr-coin","hh-pick-pop","hh-ascenseur","hh-stagger","eu-espagnol","zone23-renversement","zone32-coin","fdm-marteau"], pivot:["hh-croise","hh-horns","eu-passe-courte","zone32-hautbas","zone23-coincourt","hh-flex"] };
  const R = {};
  for (const id in JEUX) { const j = JEUX[id];
    if (j.complet) { R[id] = { famille:j.complet.famille, niveau:j.complet.niveau, equipe:j.complet.equipe }; continue; }
    const f = F[j.contre]; if (!f || j.nous === "def" || id === "fdm-defense-3pts") continue;
    R[id] = { famille:f[0], niveau: D.includes(id) ? "débutant" : C.includes(id) ? "compétition" : f[1], equipe:Object.keys(E).filter(k => E[k].includes(id)) }; }
  return R;
})();

/* ====== Vérification du 2026-12-17 : joueurs dessinés l'un sur l'autre, écartés ====== */
[["hh-horns",4,"X1",[315,250]],["hh-horns",4,"X5",[335,190]],["hh-horns",5,"X5",[350,185]],
 ["hh-pnr-coin",4,"X1",[312,248]],["hh-pnr-coin",4,"X5",[325,190]],["hh-hand-off",4,"X2",[412,262]],
 ["hh-stagger",2,"X2",[140,92]],["hh-stagger",2,"X4",[172,128]],["hh-stagger",3,"X2",[97,120]],["hh-stagger",4,"X2",[72,205]],
 ["fdm-defense-3pts",3,"X5",[418,204]],["fdm-defense-3pts",4,"X5",[420,203]],["fdm-defense-3pts",3,"X3",[388,72]],["fdm-defense-3pts",5,"X3",[388,72]],["def-pnr-en-bas",4,"X1",[312,182]],["nd-presse-221",1,"X5",[262,690]]
].forEach(([id, etape, qui, ou]) => { const e = JEUX[id].etapes[etape - 1]; (e.def = e.def || {})[qui] = ou; });

/* ====== Jeux rapides complétés : règles, adaptations, enseignement (2026-12-17) ====== */
{
  const C = {
  "hh-horns": [["Les deux grands aux coudes, les deux tireurs au fond des coins.","Le porteur attend que l'écran soit immobile avant de partir.","Il passe épaule contre épaule avec l'écran.","Un grand va au panier, l'autre s'écarte : jamais les deux au même endroit."],
    ["Ils sortent à deux sur le ballon : passe au grand qui s'écarte, il trouve celui qui est au panier.","Ils changent de joueur : notre grand va au panier contre un petit.","Le coin vient aider : passe au tireur du coin."],
    ["Apprendre les places, sans ballon.","Le pick and roll à 2, puis à 3 avec l'autre grand.","À 5 sans défense, des deux côtés.","5 contre 5 : le porteur dit tout haut ce qu'il a vu."]],
  "hh-ucla": [["Passe d'abord, coupe tout de suite après.","Le coupeur frôle le pivot : aucun espace entre les deux.","Le pivot reste immobile, les pieds écartés.","La passe part quand le coupeur dépasse l'écran."],
    ["Le défenseur passe derrière l'écran : le coupeur s'arrête et se prépare à tirer.","Le défenseur du pivot suit le coupeur : le pivot s'ouvre vers le ballon.","La coupe est fermée : le pivot va faire un écran à l'aile."],
    ["À 3 : meneur, ailier, pivot, sans défense.","Le coupeur choisit de passer à gauche ou à droite de l'écran.","On ajoute un défenseur sur le coupeur, puis sur le pivot.","5 contre 5, en finissant par un écran à l'aile si rien n'est libre."]],
  "hh-flex": [["On attend que le ballon soit à l'aile avant de couper.","Le coupeur frôle l'écran et montre sa main au passeur.","Celui qui fait l'écran se tourne ensuite vers le ballon.","Les joueurs de dehors doivent savoir tirer, sinon la raquette se bouche."],
    ["Ils changent sur l'écran : un petit garde notre grand, on lui donne le ballon près du panier.","Le défenseur passe devant l'écran : le coupeur passe de l'autre côté.","La passe en haut est refusée : on passe par le coin."],
    ["La coupe et l'écran, à 3 joueurs.","Les deux côtés, sans s'arrêter.","On ajoute la défense, qui n'a pas le droit de changer.","Puis la défense fait ce qu'elle veut."]],
  "hh-passe-va": [["Après ta passe, fais un pas à l'opposé, puis coupe fort.","Coupe entre ton défenseur et le ballon si tu peux, sinon dans son dos.","Montre ta main : c'est la cible.","Pas de ballon ? Sors dans un coin vide et un autre remplit ta place."],
    ["Le défenseur recule avec toi : arrête-toi et reviens tirer.","Il te colle : coupe dans son dos.","Un autre défenseur vient aider : passe à son joueur, il est libre."],
    ["À 2 : passe, coupe, reçois, lay-up.","À 3 : on ajoute celui qui remplit la place.","2 contre 2, puis 3 contre 3 sans dribble.","Quand c'est facile : « Le cercle », puis « 5 dehors »."]],
  "hh-pnr-coin": [["L'écran est immobile avant que le porteur parte.","Le porteur regarde le défenseur du coin : c'est lui qui décide.","Le tireur du coin reste au fond, prêt à tirer.","Au moins deux dribbles après l'écran pour séparer les défenseurs."],
    ["Le coin aide : passe au coin.","Le coin reste avec son joueur : passe au pivot qui court au panier.","Le défenseur passe sous l'écran : tir.","Ils sortent à deux : recule d'un pas et trouve le joueur libre."],
    ["Le pick and roll à 2, sans défense.","À 3 : le coach joue le défenseur du coin et choisit.","3 contre 3, d'un seul côté.","5 contre 5 : un point de plus si la bonne passe est faite."]],
  "hh-pick-pop": [["Celui qui fait l'écran doit être un bon tireur.","Il recule face au ballon, les mains prêtes.","Le porteur attaque vraiment : il doit attirer le grand.","La passe part tôt, avant que le défenseur revienne."],
    ["Le grand reste avec le tireur : le porteur va au panier.","Ils changent de joueur : le tireur va au panier contre un petit.","Le défenseur revient en courant sur le tireur : feinte de tir et dribble."],
    ["Écran, recul, tir : à 2, sans défense.","On ajoute le défenseur de l'écran : aide ou reste.","2 contre 2 des deux côtés.","On mélange : un coup il recule, un coup il va au panier."]],
  "hh-hand-off": [["Celui qui donne le ballon est arrêté, les pieds écartés.","Celui qui reçoit arrive vite et passe tout près.","Le ballon est donné, jamais lancé.","Après, celui qui a donné court au panier."],
    ["Le défenseur passe derrière : arrête-toi et tire.","Il court derrière toi : tourne le coin et attaque.","Il vient trop tôt : coupe dans son dos.","Les deux regardent le receveur : garde le ballon et va au panier."],
    ["Donner et recevoir en marchant, à 2.","En course, des deux côtés.","On ajoute un défenseur : le receveur choisit.","2 contre 2, avec la feinte de donner."]],
  "hh-ascenseur": [["Les deux grands laissent un trou juste assez large pour une personne.","Ils ferment la porte après le passage du tireur, pas avant.","Une fois la porte fermée, ils ne bougent plus : sinon, faute.","Le tireur sprinte et arrive les mains prêtes."],
    ["Le défenseur fait le tour : passe tout de suite, le tir est libre.","Le défenseur d'un grand sort sur le tireur : ce grand va au panier.","Le défenseur attend en haut : le tireur tourne et revient sous le panier."],
    ["Les deux grands et le tireur, en marchant.","On ajoute le passeur et le bon moment de la passe.","On ajoute le défenseur du tireur.","5 contre 5. À garder pour un tir important."]],
  "hh-iso": [["Le ballon va au bon joueur, contre le bon défenseur.","Les autres vident son côté et restent écartés.","Il attaque vite : deux ou trois dribbles, pas plus.","Les autres se préparent à recevoir."],
    ["Un 2e défenseur arrive : passe au joueur qu'il a laissé.","Le défenseur recule : tir.","Il colle : première marche forte vers le panier.","Rien après 3 secondes : on passe et on joue autre chose."],
    ["1 contre 1 depuis l'aile, 3 dribbles maximum.","2 contre 2 : si l'aide vient, on passe.","5 contre 5 sur un seul côté.","Change de joueur souvent : tout le monde doit apprendre à attaquer."]],
  "hh-croise": [["L'écran vise le défenseur du pivot, pas un espace vide.","Le pivot attend l'écran, puis le frôle.","Le pivot montre sa main du côté du ballon.","Celui qui a fait l'écran remonte vers les lancers francs."],
    ["Ils changent de joueur : celui qui a fait l'écran se tourne, il est libre.","Le défenseur passe devant : le pivot coupe par la ligne de fond.","Ils ferment la raquette : passe dehors à un tireur."],
    ["Les deux grands seuls, sans défense.","On ajoute le passeur à l'aile.","2 contre 2 dans la raquette avec un passeur.","5 contre 5 : un point de plus pour un panier du pivot."]],
  "hh-stagger": [["Les deux écrans ne sont pas collés : un bon pas entre les deux.","Le tireur attend, puis part d'un coup.","Il passe tout près de chaque écran.","Il arrive les pieds prêts, face au panier."],
    ["Le défenseur suit dans ton dos : tourne autour de l'écran et va au panier.","Il passe sous les écrans : écarte-toi et tire.","Ils changent de joueur : le 2e écran court au panier."],
    ["Le tireur et un seul écran.","On ajoute le 2e écran et le passeur.","Un défenseur sur le tireur : il suit ou il coupe, le tireur lit.","5 contre 5, pour deux tireurs différents."]],
  "deux-fins-homme": [["Le départ est toujours le même : l'autre équipe ne doit rien deviner.","Tout le monde regarde le défenseur de 1.","Il suit 1 jusqu'au coin : on crie « Écran ! »","5 attend que 2 soit prêt, puis court au panier."],
    ["Ils changent de joueur sur l'écran : 5 va au panier contre un petit.","Le coin vient aider : passe à 1, dans le coin.","Ils passent en zone : crie « Milieu ! » et joue l'autre fin."],
    ["Le départ seul, jusqu'au coin.","La fin « Écran ! » sans défense.","Le coach choisit homme à homme ou zone, l'équipe crie la bonne fin.","5 contre 5 : la défense change sans prévenir."]],
  "deux-fins-zone": [["Le départ est toujours le même.","Personne ne suit 1 : on crie « Milieu ! »","Le ballon va à 5, qui se tourne vers le panier.","Les autres restent écartés : la zone doit courir."],
    ["Le milieu est fermé : passe à 1, dans le coin.","5 est entouré : il trouve 4 sous le panier ou 3 à l'aile.","C'était une fausse zone : crie « Écran ! »"],
    ["Où se trouve 5 au milieu d'une zone, en marchant.","La passe à 5, puis ses trois choix : tirer, 4, 3.","Contre 5 défenseurs lents.","On mélange avec l'autre fin."]],
  "eu-espagnol": [["Tout est dans le bon moment : le 2e écran arrive quand le pivot part au panier.","Le porteur regarde le défenseur du pivot d'abord.","Celui qui fait l'écran dans le dos ressort tout de suite.","Les deux coins restent au fond."],
    ["Personne ne prend le pivot : passe au pivot.","Ils sont deux sur le pivot : passe au tireur qui ressort.","Ils changent de joueur : le pivot joue contre un petit.","Le défenseur voit venir l'écran : on ne le fait pas, on ressort directement."],
    ["D'abord, un bon pick and roll à 2.","À 3 : on ajoute l'écran dans le dos, en marchant.","3 contre 3 : le porteur choisit entre deux passes.","5 contre 5. Pas avant que le pick and roll simple soit solide."]],
  "eu-passe-courte": [["Le porteur recule d'un pas pour attirer les deux défenseurs.","Le pivot s'arrête aux lancers francs, face au panier.","La passe est rapide : dès que les deux défenseurs arrivent.","Le pivot décide vite : panier, coin ou aile."],
    ["Personne ne vient sur le pivot : il va au panier.","Le coin vient : passe au coin.","Ils ne sortent plus à deux : on joue le pick and roll normal.","La passe au pivot est fermée : passe à l'aile, qui la donne au pivot."],
    ["Le pivot reçoit au milieu et lit un seul défenseur.","4 contre 3 à partir de la ligne des lancers francs.","On ajoute le piège sur le porteur.","5 contre 5 : la défense doit sortir à deux."]]
  };
  for (const id in C) { const [regles, si, enseigner] = C[id]; JEUX[id].complet = { famille: JEUX_EQUIPE[id].famille, niveau: JEUX_EQUIPE[id].niveau, equipe: JEUX_EQUIPE[id].equipe, regles, si, enseigner }; }
}

/* ====== Les 36 autres jeux complétés : règles, adaptations, enseignement (2026-12-17) ====== */
{
  const C = {
  /* Contre une zone */
  "zone32-milieu": [["Les meneurs se placent dans les trous, pas devant un défenseur.","Le dribble attire deux défenseurs, puis on passe tout de suite.","Au milieu : on reçoit, on se tourne, on regarde le panier.","La ligne de fond part quand le ballon arrive au milieu."],
    ["Le milieu est fermé : passe à l'aile, puis au coin.","Personne ne monte sur le pivot : il tire.","Deux défenseurs sur le pivot : il trouve la ligne de fond ou une aile."],
    ["Montrer les trous de la zone, en marchant.","Le pivot reçoit et choisit : tirer ou passer.","5 contre 5 défenseurs lents.","5 contre 5 : le ballon touche le milieu avant chaque tir."]],
  "zone32-hautbas": [["Le joueur du haut se tourne vers le panier avant de passer.","Celui du bas bloque son défenseur avec son dos, sans le pousser.","Il montre sa main du côté libre.","Les trois autres restent loin pour garder de la place."],
    ["Le défenseur passe devant : lob par-dessus.","Le défenseur reste derrière : passe à terre.","Un autre vient aider : passe au coin de son côté."],
    ["À 2, sans défense : passe à terre, puis lob.","On ajoute le défenseur du bas.","2 contre 2 dans la raquette.","5 contre 5, avec la passe au coin si l'aide vient."]],
  "zone32-coin": [["On attire la zone d'un côté avant de renverser.","Feinte de passe d'abord, pour faire bouger la zone.","La passe longue est haute et rapide.","Le tireur du coin a les pieds prêts avant de recevoir."],
    ["Ils surveillent la passe longue : on passe par le haut, en deux passes.","Le défenseur du bas sort vite : passe au pivot, sous le panier.","Le tireur est collé : feinte de tir, un dribble."],
    ["La passe longue à 2, sans défense. Trop loin ? On fait deux passes.","Tir du coin après une passe longue.","On ajoute le défenseur du bas : tirer ou passer.","5 contre 5 : un changement de côté avant le tir."]],
  "zone32-transition": [["On court dès que le rebond est pris.","Le ballon au milieu, les autres très larges.","On attaque avant que le 3e défenseur revienne.","Pas de bon tir ? On garde le ballon et on joue contre la zone."],
    ["Ils reviennent vite : arrête et place l'attaque.","Le défenseur reste sur la passe : le porteur va au panier.","Les deux défenseurs reculent : tir court ou dribble jusqu'au bout."],
    ["3 contre 0, tout le terrain.","3 contre 2, avec un 3e défenseur qui revient en retard.","5 contre 5 : compter les paniers marqués avant que la zone soit placée."]],
  "zone23-postehaut": [["Un seul meneur en haut, entre les deux défenseurs.","Mets au milieu celui qui décide le mieux, pas toujours le plus grand.","Au milieu : on se tourne tout de suite vers le panier.","La ligne de fond coupe quand le défenseur du milieu monte."],
    ["Les deux du haut ferment le milieu : les ailes sont libres pour tirer.","Personne ne monte : tir au poste haut.","La ligne de fond est suivie : passe au coin."],
    ["Recevoir au milieu et se tourner, sans défense.","3 contre 3 : poste haut, ligne de fond, coin.","5 contre 5 défenseurs qui glissent en marchant.","5 contre 5 : un point de plus si le milieu touche le ballon."]],
  "zone23-coincourt": [["Le joueur du coin court reste près de la ligne de fond, pas dessus.","Il est face au panier quand il reçoit.","Le pivot plonge dès que le défenseur du milieu sort.","Passe rapide : la place se referme vite."],
    ["Personne ne sort : tir court ou dribble le long de la ligne.","Le pivot est suivi : passe à l'autre bout, à l'aile.","Ils piègent au coin court : ressors le ballon tout de suite."],
    ["À 3 : aile, coin court, pivot.","On ajoute le défenseur du milieu : il sort ou il reste.","Des deux côtés du panier.","5 contre 5."]],
  "zone23-renversement": [["Le ballon va plus vite que les joueurs : pas de dribble.","Chacun reçoit les pieds déjà tournés vers la prochaine passe.","Une feinte de passe fait bouger la zone.","Le tireur attend dans un trou, prêt à tirer."],
    ["Ils reviennent à temps : change encore de côté.","La passe du haut est refusée : passe par le poste haut.","Ils sortent trop fort sur le tireur : feinte et dribble dans le trou."],
    ["Faire le tour du terrain en passes, sans dribble.","Même chose en comptant les secondes.","5 contre 5 sans voler le ballon.","5 contre 5 : deux changements de côté avant le tir."]],
  "zone131-coins": [["Deux meneurs en haut, jamais un seul en face de leur premier défenseur.","On passe au coin avant qu'ils arrivent.","Celui du coin regarde tout de suite le panier.","Pas de dribble dans le coin : c'est un piège."],
    ["Le piège arrive trop vite : ressors à l'aile et change de côté.","Le pivot est suivi : passe au coin opposé, en passant par le haut.","Ils ne sortent pas au coin : tir."],
    ["Montrer où ils piègent : les quatre coins de leur moitié.","Passe au coin, passe au pivot, sans défense.","On ajoute le défenseur du bas, puis celui qui piège.","5 contre 5 : jamais plus de 2 secondes dans le coin."]],
  "zone131-fond": [["Le coureur part quand le ballon change de côté.","Il passe derrière la zone : ils ne le voient pas.","Il s'arrête face au ballon, les mains prêtes.","Feinte de passe avant de donner sous le panier."],
    ["Le défenseur du bas suit le coureur : le coin est libre pour tirer.","La passe est trop loin : passe d'abord au poste haut.","Ils changent de zone : regarde bien avant de rejouer."],
    ["Le coureur et le passeur, sans défense.","On ajoute le défenseur du bas : 2 contre 1.","La même chose de l'autre côté.","5 contre 5."]],
  "z23-milieu": [["Celui du coin monte au milieu quand la zone a glissé.","La passe arrive quand il est dans le trou, pas avant.","Il reçoit, se tourne, et regarde le pivot en premier.","Le pivot garde son défenseur dans son dos."],
    ["Le milieu est fermé : le coin qu'il a quitté est souvent mal gardé, change de côté.","Personne ne monte : tir.","Ils sont deux sur lui : passe à l'aile."],
    ["Le bon moment pour monter, sans défense.","3 contre 2 : passeur, milieu, pivot.","5 contre 5 défenseurs lents.","5 contre 5."]],
  "z23-ligne-de-fond": [["Le tireur court dès que le ballon part vers l'aile.","Il reste près de la ligne de fond, derrière la zone.","Le pivot fait l'écran immobile sur le défenseur du bas.","Le tireur arrive les pieds prêts."],
    ["Le défenseur contourne l'écran : passe vite au pivot, il est libre.","Le défenseur sort tôt : feinte de tir et dribble.","La passe au coin est coupée : on renverse, et il court de l'autre côté."],
    ["Course et tir du coin, sans défense.","On ajoute l'écran du pivot.","Le défenseur choisit : tirer ou donner au pivot.","5 contre 5, des deux côtés."]],
  "z131-coins": [["On passe avant que le piège se ferme.","La passe par-dessus est haute : les deux mains, sans la flotter.","Le coin opposé est prêt à tirer.","Le pivot reste visible près du panier."],
    ["La passe longue est surveillée : passe en haut, puis à l'autre coin.","Le défenseur du bas revient : le pivot est libre.","Ils ne piègent plus : tir ou dribble dans le trou."],
    ["La passe longue, à la bonne distance pour ton âge.","Deux passes par le haut, pour ceux qui ne lancent pas assez loin.","Le piège arrive au bout de 2 secondes.","5 contre 5."]],
  /* Presse */
  "presse-milieu": [["On casse une presse avec des passes, pas avec des dribbles.","Toujours un joueur au milieu, un derrière et un devant.","On passe avant que le piège se ferme.","Au milieu : on reçoit, on se tourne, on regarde loin."],
    ["Le milieu est fermé : passe en arrière et change de côté.","Ils refusent la remise : fais un écran pour le receveur.","Ils laissent un seul joueur derrière : attaque vite, à 3 contre 2."],
    ["Les places, en marchant.","La première passe contre 2 défenseurs.","5 contre 5, sans dribble avant la ligne du milieu.","5 contre 6 : après, le match paraît facile."]],
  "presse-retour": [["Celui qui remet entre tout de suite, derrière le ballon.","Le joueur piégé reste calme : ballon au menton, il pivote.","On passe en arrière avant d'être coincé.","Le changement de côté est rapide : une passe, deux au maximum."],
    ["La passe en arrière est refusée : passe au milieu.","Ils suivent le changement de côté : reviens au milieu.","On a 8 secondes pour passer la ligne du milieu : le coach les compte tout haut."],
    ["Pivoter et protéger le ballon contre deux défenseurs.","3 contre 2 : passe en arrière, puis de l'autre côté.","5 contre 5 sur la moitié du terrain qu'on défend.","5 contre 5, tout le terrain."]],
  "presse-221": [["Ne dribble pas longtemps le long de la ligne : elle aide leur piège.","Le pivot vient dans le trou entre leurs deux lignes.","La passe au milieu part avant le piège.","Après, on attaque : on ne s'arrête pas."],
    ["Le milieu est fermé : passe en arrière et change de côté.","Le dernier défenseur avance : passe longue, si ton joueur lance assez loin.","Ils reculent : monte le ballon tranquillement."],
    ["Montrer où le piège arrive.","2 contre 2 le long de la ligne, avec une aide au milieu.","5 contre 5 en commençant par la remise.","Ajouter la fin : 3 contre 2 jusqu'au panier."]],
  /* Contre-attaque */
  "ca-sortie-rebond": [["Le rebondeur tourne vers l'extérieur, jamais vers le milieu.","Le meneur vient chercher la passe sur le côté.","Trois couloirs : un au milieu, deux très larges.","On court en regardant par-dessus son épaule."],
    ["Ils gênent la première passe : un dribble vers le côté, puis passe.","Ils reviennent vite : on garde le ballon et on place l'attaque.","Le milieu est fermé : passe sur le côté."],
    ["Rebond et première passe, à 2.","3 contre 0, en trois couloirs.","3 contre 1, puis 3 contre 2.","5 contre 5 : un panier en contre-attaque vaut 3 points."]],
  "ca-3c2": [["Le ballon reste au milieu jusqu'aux lancers francs.","Les deux autres courent larges, puis coupent au panier.","Le porteur s'arrête aux lancers francs après sa passe.","Deux passes au maximum, puis on tire."],
    ["Personne n'arrête le porteur : il va au panier.","Le défenseur du bas sort : passe de l'autre côté.","Celui du haut ne recule pas : redonne le ballon en haut."],
    ["3 contre 0, pour les places.","3 contre 2 sur un demi-terrain.","3 contre 2, puis les deux défenseurs attaquent à 2 contre 1.","Ajouter un défenseur qui revient en retard."]],
  "ca-2c1": [["On reste écartés : le défenseur ne peut pas garder les deux.","Le porteur attaque pour marquer.","On passe seulement si le défenseur vient.","Une passe au maximum."],
    ["Le défenseur reste au milieu : va au panier.","Le défenseur vient sur le porteur : passe à terre.","Il fait semblant : ralentis un peu et oblige-le à choisir."],
    ["2 contre 0, en restant écartés.","2 contre 1, le défenseur choisit tout de suite.","2 contre 1, le défenseur a le droit de feinter.","2 contre 1 avec un défenseur qui revient par derrière."]],
  "ca-traineuse": [["Le 4e ou le 5e joueur arrive exprès en retard, au milieu.","Le porteur emmène le défenseur d'un côté.","Celui qui arrive appelle le ballon.","Il reçoit déjà prêt à tirer ou à foncer."],
    ["Un défenseur sort sur lui : il fonce au panier.","Personne ne sort : il tire.","Il est gardé : il fait un écran pour le porteur."],
    ["3 contre 0, avec un 4e qui arrive derrière.","4 contre 3.","Le coach crie « tir » ou « panier ».","5 contre 5 : regarder le joueur en retard avant d'arrêter la contre-attaque."]],
  "ca-apres-panier": [["Le même joueur remet toujours le ballon : pas de discussion.","Il peut courir derrière la ligne de fond, car ils viennent de marquer.","On part avant que le ballon touche le sol.","Passe longue seulement si elle est sûre."],
    ["Ils pressent la remise : passe courte et on casse la presse.","Le coureur est suivi : passe au meneur, au milieu.","Ils sont déjà revenus : on place l'attaque."],
    ["Remise en moins de 3 secondes après un panier.","On ajoute la première passe et les couloirs.","5 contre 0, avec un chrono.","5 contre 5 : après chaque panier reçu, on court."]],
  /* Remises en jeu */
  "remise-box": [["Celui qui remet crie le signal et a 5 secondes.","On attend l'écran avant de couper.","Toujours un joueur en haut, pour la passe de sécurité.","Après sa passe, celui qui remet entre sur le terrain."],
    ["Ils changent sur l'écran : celui qui a fait l'écran va au panier.","La coupe est fermée : passe en haut, sans forcer.","Ils sont en zone : écran sur le défenseur du milieu."],
    ["Les places et le signal.","Sans défense, en comptant 5 secondes.","Avec défense : celui qui remet dit ce qu'il voit.","Finir chaque pratique par deux remises."]],
  "remise-stack": [["Tout le monde part au même signal.","Chacun a une place : panier, deux coins, en haut.","Celui qui remet regarde le panier d'abord, puis les coins.","En haut, c'est la sécurité."],
    ["Ils se placent en zone : passe au coin.","Ils bloquent le panier : les coins sont libres.","Tout est fermé : passe en haut, ou temps mort avant les 5 secondes."],
    ["Les quatre courses, en marchant.","À pleine vitesse, au signal.","Avec défense.","Changer les places : chacun apprend les quatre."]],
  "rj-fond-ligne": [["Les quatre joueurs sont sur la même ligne et attendent le signal.","L'écran est posé avant que le pivot parte.","Le pivot montre sa main au passeur.","Un joueur recule en haut pour la sécurité."],
    ["Ils changent sur l'écran : celui qui a fait l'écran se tourne vers le panier.","Le pivot est suivi : passe au coin.","Tout est fermé : passe en haut."],
    ["Les places et le signal.","L'écran et la coupe, à 3.","À 5, sans défense, des deux côtés.","5 contre 5, 5 secondes pour remettre."]],
  "rj-fond-retour": [["On remet d'abord le ballon sans danger, en haut.","Celui qui remet entre tout de suite : souvent, son défenseur dort.","Il attend l'écran, puis coupe.","La passe arrive sur sa main, près du panier."],
    ["Son défenseur le suit : le joueur de l'écran va au panier.","La passe en haut est refusée : passe au grand près du panier.","La coupe est fermée : on joue l'attaque normale."],
    ["Remise et coupe, à 3.","On ajoute l'écran.","On ajoute le défenseur de celui qui remet.","5 contre 5."]],
  "rj-fond-ascenseur": [["Les deux grands laissent juste la place pour une personne.","Ils ferment après le passage, puis ne bougent plus.","Le tireur sprinte, puis s'arrête les pieds prêts.","Celui qui remet attend que le tireur soit sorti."],
    ["Le défenseur fait le tour : le tir est libre, passe vite.","Un grand défenseur sort sur le tireur : son joueur va au panier.","La passe est trop longue : passe au coin."],
    ["Les portes, en marchant.","Avec la passe, au bon moment.","Avec le défenseur du tireur.","5 contre 5. Garde-le pour un moment important."]],
  "rj-cote-securite": [["But n° 1 : ne pas perdre le ballon.","Le meneur vient vers le ballon, il ne l'attend pas.","L'écran vise le défenseur du meneur.","Celui qui a fait l'écran se tourne : c'est le 2e choix."],
    ["Ils changent sur l'écran : passe à celui qui a fait l'écran.","Ils refusent tout : un joueur coupe dans le dos vers le panier.","On arrive à 4 secondes : temps mort."],
    ["À 3, sans défense.","Compter 5 secondes tout haut.","3 contre 3.","5 contre 5 : un point pour chaque remise réussie."]],
  "rj-cote-x": [["Les deux joueurs se croisent épaule contre épaule.","Ils partent ensemble, au signal.","Celui qui remet regarde le panier d'abord.","Le ballon va à celui qui s'est vraiment libéré."],
    ["Ils changent de joueur : celui qui vient au ballon est souvent libre.","Le panier est fermé : passe vers le ballon.","Ils devinent le croisement : fais semblant et repars du même côté."],
    ["Le croisement à 2.","Avec celui qui remet.","2 contre 2, plus celui qui remet.","5 contre 5, des deux côtés du terrain."]],
  /* Fin de match */
  "fdm-cote-retour": [["Celui qui remet est un bon tireur.","Il entre tout de suite après sa passe.","Le pivot tient le ballon à deux mains et ne bouge pas.","On connaît le temps qui reste avant de jouer."],
    ["Son défenseur passe sous l'écran : tir.","Le défenseur le suit de près : il va au panier.","Ils changent de joueur : le pivot garde le ballon et attaque."],
    ["Remise, retour, tir : à 2.","On ajoute l'écran.","Avec défense et chrono à 6 secondes.","À la fin d'une pratique, quand ils sont fatigués."]],
  "fdm-cote-lob": [["L'écran arrive dans le dos, immobile, avec assez d'espace.","Le panier est vide : les autres s'écartent.","Le lob est haut, vers le panier, pas vers le joueur.","Le grand marque sans redescendre le ballon."],
    ["Leur grand reste derrière : passe directe au pivot.","Un défenseur attend sous le panier : passe au joueur qu'il a laissé.","Le lob n'est pas sûr : passe en haut et on joue vite."],
    ["Le lob à 2, sans défense, beaucoup de fois.","On ajoute l'écran.","On ajoute le défenseur du grand.","Seulement si ton passeur et ton grand sont prêts."]],
  "fdm-fond-coin": [["Le tireur attend l'écran, puis part d'un coup.","Il arrive au coin les pieds prêts, derrière la ligne.","La passe est courte et sur ses mains.","Attention à la ligne de côté : il y a peu de place."],
    ["Ils changent de joueur : celui qui a fait l'écran va au panier.","Le tireur est suivi : passe au panier ou en haut.","Le coin est fermé : feinte, un dribble, tir."],
    ["La course et le tir du coin.","Avec la passe de la ligne de fond.","Avec l'écran et un défenseur.","Avec un chrono à 3 secondes."]],
  "fdm-cote-escalier": [["Les deux écrans sont sur le chemin du tireur, séparés d'un bon pas.","Le tireur frôle chaque écran.","Il sort derrière la ligne des 3 points, les pieds prêts.","Le passeur attend le bon moment, sans dépasser 5 secondes."],
    ["Le défenseur le suit de près : il tourne vers le panier.","Ils changent sur le 2e écran : celui qui l'a fait va au panier.","Le tireur est fermé : passe à l'aile, côté ballon."],
    ["Le tireur et les deux écrans, sans ballon.","Avec la passe et le tir.","Avec le défenseur du tireur.","5 contre 5, chrono à 5 secondes."]],
  "fdm-marteau": [["Le porteur attaque vraiment la ligne de fond.","Le tireur part de l'aile, du côté opposé au ballon.","L'écran arrive quand son défenseur regarde le ballon.","Le tireur recule de l'aile jusqu'au coin, derrière la ligne des 3 points.","Le ballon voyage le long de la ligne de fond, ou par-dessus la défense."],
    ["Personne n'aide : lay-up.","Son défenseur reste avec le tireur : passe au pivot.","Ils changent sur l'écran : celui qui l'a fait va au panier."],
    ["La pénétration et la longue passe, à 2.","On ajoute l'écran, au bon moment.","3 contre 3.","5 contre 5. Passe difficile : pour des joueurs solides."]],
  "fdm-isolation": [["Le meilleur joueur a le ballon, les autres sont très loin.","On attaque à 8 secondes, pas avant.","Les joueurs des coins sont prêts à tirer.","Deux joueurs vont au rebond, les autres reviennent en défense."],
    ["Ils viennent à deux : passe tout de suite au joueur libre.","Le coin aide : passe au coin.","Ils changent de défenseur : attaque le plus lent."],
    ["1 contre 1 avec un chrono à 8 secondes.","Avec une aide du coin : marquer ou passer.","5 contre 5, score égal, 15 secondes.","Essayer plusieurs joueurs dans ce rôle."]],
  "fdm-pnr-ecarte": [["L'écran arrive vers 9 ou 10 secondes.","Le porteur attend que l'écran soit immobile.","Les trois autres sont loin, prêts à tirer.","On lit dans l'ordre : panier, pivot, coin."],
    ["Ils sortent à deux : passe au pivot au milieu, puis au joueur libre.","Ils changent de joueur : attaque le grand, ou donne au pivot.","Ils passent sous l'écran : tir."],
    ["Le pick and roll à 2, avec un chrono.","À 3, avec le coin.","5 contre 5, 12 secondes, score égal.","Changer le score : on perd de 1, on perd de 3."]],
  "fdm-garder-ballon": [["Signal : on lève 4 doigts.","Les 3 meilleurs avec le ballon en haut, les 2 autres dans les coins du bas.","On protège le ballon avant tout.","On attrape chaque passe à deux mains, en venant vers le ballon.","Lay-up sans défenseur, sinon on garde.","Avec un chrono de 24 secondes, il faudra quand même tirer : prépare un vrai tir pour la fin."],
    ["Ils refusent les passes : coupe dans le dos.","Ils viennent à deux : passe au milieu, puis à l'opposé.","Ils font des fautes : le ballon va à nos meilleurs tireurs de lancers francs."],
    ["Les places et les passes, sans dribble.","5 contre 5 : garder le ballon 20 secondes.","Avec un défenseur en plus.","Match : on mène de 4, il reste 1 minute."]],
  "fdm-passe-longue": [["Le chrono part quand un joueur touche le ballon sur le terrain.","Le plus grand vient vers le ballon et l'attrape en sautant.","Il donne tout de suite, sans dribbler.","Après un panier, celui qui remet peut courir derrière la ligne. Sinon, il reste presque sur place."],
    ["Ils sont deux sur le grand : passe au coureur sur le côté.","Il reste un temps mort : en fin de match, il peut faire avancer la remise. Demande à la table.","La passe longue est trop risquée : passe au milieu, puis tir."],
    ["La passe longue, pour trouver ton meilleur lanceur.","Attraper et donner, à 3.","Avec défense et un chrono à 3 secondes.","La refaire une fois par semaine, juste deux essais."]]
  };
  for (const id in C) { const [regles, si, enseigner] = C[id]; JEUX[id].complet = { famille: JEUX_EQUIPE[id].famille, niveau: JEUX_EQUIPE[id].niveau, equipe: JEUX_EQUIPE[id].equipe, regles, si, enseigner }; }
}

/* ====== 2e côté du terrain (2026-12-17) : règle = si l'action va d'un panier à l'autre, terrain:"complet" ======
   On attaque toujours le panier du haut. tir:"bas" = tir au panier du bas. */
{
  const suite = (id, debut, changer) => { const j = JEUX[id]; j.terrain = "complet"; changer && changer(j.etapes); j.etapes = [...debut, ...j.etapes]; };
  const bas = e => { for (const c of ["att", "def"]) for (const k in e[c] || {}) e[c][k] = [e[c][k][0], 940 - e[c][k][1]]; if (e.tir) e.tir = "bas"; };

  suite("ex-2c1", [
    { texte: "<b>1</b> et <b>2</b> partent de l'autre bout du terrain. <b>X1</b> attend plus haut. Un seul panier libre ? Partez du milieu.", att: { 1: [190, 840], 2: [370, 840] }, def: { X1: [250, 400] }, ballon: 1 }],
    e => { e[0].texte = "<b>1</b> dribble, <b>2</b> court à côté, bien écartée. <b>X1</b> recule pour protéger le panier."; });

  suite("ca-3c2", [
    { texte: "On vient de prendre le ballon en bas. Nous attaquons le panier du haut. <b>1</b> a le ballon, <b>2</b> et <b>3</b> partent sur les côtés.", att: { 1: [250, 800], 2: [120, 770], 3: [380, 770] }, def: { X1: [250, 560], X2: [250, 330] }, ballon: 1 }]);

  suite("ca-2c1", [
    { texte: "On vient de prendre le ballon en bas. <b>1</b> et <b>2</b> partent vite vers le panier du haut. <b>X1</b> recule.", att: { 1: [160, 800], 2: [370, 780] }, def: { X1: [250, 450] }, ballon: 1 }]);

  suite("ca-traineuse", [
    { texte: "<b>5</b> prend le rebond sous le panier qu'on défend (en bas). Nous attaquons le panier du haut.", att: { 1: [400, 800], 2: [80, 740], 3: [430, 690], 5: [270, 870] }, def: { X1: [350, 740], X2: [160, 680], X3: [340, 640] }, ballon: 5 },
    { texte: "<b>5</b> passe à <b>1</b>, sur le côté. La défense court déjà vers l'arrière.", att: { 1: [440, 740], 2: [60, 600], 3: [440, 570] }, def: { X1: [370, 620], X2: [150, 470], X3: [350, 450] }, ballon: 1 },
    { texte: "<b>1</b> dribble au milieu, <b>2</b> et <b>3</b> courent sur les côtés. <b>5</b> part en dernier : c'est la <b>traîneuse</b>.", att: { 1: [260, 530], 2: [60, 350], 3: [440, 350], 5: [260, 720] }, def: { X1: [260, 420], X2: [140, 260], X3: [360, 260] } }]);

  suite("rep-2c1", [
    { texte: "Elles viennent de prendre le ballon en bas et foncent vers le panier qu'on défend (en haut). <b>X1</b> est la seule revenue. <b>X2</b> est derrière elles et sprinte.", att: { 1: [160, 760], 2: [370, 750] }, def: { X1: [250, 400], X2: [280, 870] }, ballon: 1 }],
    e => { e[0].def.X2 = [270, 580]; });

  suite("rep-3c2", [
    { texte: "Elles viennent de prendre le ballon en bas et attaquent le panier qu'on défend (en haut). <b>X1</b> et <b>X2</b> reculent. <b>X3</b> est en retard et sprinte.", att: { 1: [250, 780], 2: [90, 750], 3: [410, 750] }, def: { X1: [250, 520], X2: [250, 300], X3: [310, 880] }, ballon: 1 }],
    e => { e[0].texte = "Trois attaquantes arrivent. <b>X1</b> en haut, <b>X2</b> sous le panier. <b>X3</b> revient en courant."; e[0].def.X3 = [310, 610]; e[1].def.X3 = [310, 440]; e[2].def.X3 = [300, 320];
      e[3].def.X3 = [265, 222]; e[3].texte = "Passe à <b>2</b> : <b>X1</b> sort sur elle, <b>X2</b> redescend. Pas de lay-up, et <b>X3</b> est revenue : on est <b>3 contre 3</b>."; });

  suite("zone32-transition", [
    { texte: "<b>5</b> prend le rebond sous le panier qu'on défend (en bas). Nous attaquons le panier du haut.", att: { 1: [400, 800], 2: [80, 740], 3: [430, 690], 4: [200, 850], 5: [290, 870] }, def: { X1: [340, 750], X2: [150, 690], X3: [360, 650], X4: [200, 540], X5: [300, 540] }, ballon: 5 },
    { texte: "<b>5</b> passe à <b>1</b>, sur le côté : <b>on court tout de suite</b>.", att: { 1: [440, 740], 2: [70, 600], 3: [440, 570], 4: [205, 730] }, def: { X1: [350, 620], X2: [150, 540], X3: [365, 520], X4: [205, 350], X5: [295, 350] }, ballon: 1 }],
    e => { e[0].texte = "<b>1</b> garde le ballon au milieu, <b>2</b> et <b>3</b> courent dans les couloirs. <b>4</b> et <b>5</b> suivent."; e[0].att[4] = [215, 570]; e[0].att[5] = [300, 630]; e[1].att[4] = [215, 420]; e[1].att[5] = [300, 480]; e[1].def.X1 = [295, 312]; });

  suite("ex-p4-rebond-sortie", [], e => { e.forEach(bas);
    e[0].texte = "La coach (C) va tirer au panier du bas. <b>4</b> est entre <b>X4</b> et le panier. <b>1</b> attend à droite.";
    e.push({ texte: "<b>1</b> dribble au milieu. <b>4</b> sprinte dans le couloir de gauche. <b>X4</b> essaie de revenir.", att: { 1: [270, 470], 4: [80, 480] }, def: { X4: [170, 580] } },
      { texte: "<b>1</b> s'arrête aux lancers francs. <b>4</b> continue vers le panier du haut.", att: { 1: [270, 230], 4: [95, 170] }, def: { X4: [165, 310] } },
      { texte: "<b>1</b> passe à <b>4</b>, qui coupe au panier.", att: { 4: [195, 95] }, def: { X4: [185, 200] }, ballon: 4 },
      { texte: "Lay-up de <b>4</b>. On repart de l'autre côté avec trois autres joueuses.", att: { 4: [225, 72] }, def: {}, tir: true }); });
  JEUX["lf-ils-tirent"].nomsDessous = ["X4", "X5"];   // prénom sous le carré, pour ne pas cacher un numéro
  JEUX["ex-p4-rebond-sortie"].resume = "Bloquer son adversaire, prendre le rebond, puis lancer la contre-attaque jusqu'à l'autre panier.";

  suite("lf-ils-tirent", [], e => { e.forEach(bas);
    e[0].texte = "Elles tirent au panier du bas. <b>X4</b> et <b>X5</b> aux <b>premières places</b>, <b>X3</b> à la 3e place à gauche. <b>X1</b> et <b>X2</b> derrière la ligne à 3 points.";
    e[2].texte += " <b>X5</b> prend le rebond."; e[2].ballon = "X5";
    e[3] = { texte: "Le rebond est pour nous. <b>X1</b> et <b>X2</b> partent déjà vers l'autre panier. <b>X5</b> passe à <b>X1</b>.", att: { 2: [400, 590] }, def: { X1: [310, 560], X2: [450, 440], X3: [130, 640] }, ballon: "X1" };
    e.push({ texte: "<b>X1</b> dribble au milieu, <b>X2</b> et <b>X3</b> courent sur les côtés. Une seule adversaire est revenue.", att: { 1: [270, 520], 2: [370, 400], 3: [250, 170], 4: [170, 690], 5: [330, 690] }, def: { X1: [250, 280], X2: [440, 190], X3: [70, 260], X4: [200, 640], X5: [310, 740] } },
      { texte: "<b>3</b> vient arrêter <b>X1</b> : passe à <b>X2</b>, qui coupe au panier.", att: { 3: [208, 248] }, def: { X2: [310, 95] }, ballon: "X2" },
      { texte: "Lay-up de <b>X2</b>.", att: {}, def: { X2: [280, 72] }, tir: true }); });
}




/* ====== Jeux de mouvement refaits (2026-12-19) : le ballon fait le tour, coins compris ; ⭐ écrites à la main ====== */
{
  const P = {"T": [250, 312], "HG": [170, 306], "HD": [330, 306], "AG": [75, 225], "AD": [425, 225], "CG": [40, 52], "CD": [460, 52], "BG": [178, 92], "BD": [322, 92], "PH": [250, 190]};
  JEUX["mv-cercle"].etapes = [{"texte": "<b>1</b> en haut, <b>2</b> et <b>3</b> aux ailes, <b>4</b> et <b>5</b> dans les coins.", "att": {"1": [250, 312], "2": [425, 225], "3": [75, 225], "4": [460, 52], "5": [40, 52]}, "ballon": 1}, {"texte": "<b>1</b> passe à <b>2</b>, à l'aile droite.", "att": {}, "ballon": 2}, {"texte": "<b>1</b> coupe au panier.", "att": {"1": [232, 105]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> coupe au panier : si elle est libre, <b>2</b> lui passe."}}, {"texte": "<b>1</b> sort dans le coin gauche. <b>3</b> et <b>5</b> avancent d'une place.", "att": {"3": [250, 312], "5": [75, 225], "1": [40, 52]}}, {"texte": "<b>2</b> passe à <b>4</b>, dans le coin droit.", "att": {}, "ballon": 4}, {"texte": "<b>2</b> coupe au panier.", "att": {"2": [268, 105]}, "attaque": {"qui": ["2"], "texte": "<b>2</b> coupe au panier : si elle est libre, <b>4</b> lui passe."}}, {"texte": "<b>2</b> sort dans le coin gauche. <b>3</b>, <b>5</b> et <b>1</b> avancent d'une place.", "att": {"3": [425, 225], "5": [250, 312], "1": [75, 225], "2": [40, 52]}}, {"texte": "<b>4</b> passe à <b>3</b>, à l'aile droite.", "att": {}, "ballon": 3}, {"texte": "<b>4</b> coupe au panier.", "att": {"4": [268, 105]}, "attaque": {"qui": ["4"], "texte": "<b>4</b> coupe au panier : si elle est libre, <b>3</b> lui passe."}}, {"texte": "<b>4</b> revient dans le coin droit.", "att": {"4": [460, 52]}}, {"texte": "<b>3</b> passe à <b>5</b>, en haut.", "att": {}, "ballon": 5}, {"texte": "<b>3</b> coupe au panier.", "att": {"3": [268, 105]}, "attaque": {"qui": ["3"], "texte": "<b>3</b> coupe au panier : si elle est libre, <b>5</b> lui passe."}}, {"texte": "<b>3</b> sort dans le coin droit. <b>4</b> avance d'une place.", "att": {"4": [425, 225], "3": [460, 52]}}, {"texte": "<b>5</b> passe à <b>1</b>, à l'aile gauche.", "att": {}, "ballon": 1}, {"texte": "<b>5</b> coupe au panier.", "att": {"5": [232, 105]}, "attaque": {"qui": ["5"], "texte": "<b>5</b> coupe au panier : si elle est libre, <b>1</b> lui passe."}}, {"texte": "<b>5</b> sort dans le coin droit. <b>4</b> et <b>3</b> avancent d'une place.", "att": {"4": [250, 312], "3": [425, 225], "5": [460, 52]}}, {"texte": "<b>1</b> passe à <b>2</b>, dans le coin gauche.", "att": {}, "ballon": 2}, {"texte": "<b>1</b> coupe au panier.", "att": {"1": [232, 105]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> coupe au panier : si elle est libre, <b>2</b> lui passe."}}, {"texte": "<b>1</b> sort dans le coin droit. <b>4</b>, <b>3</b> et <b>5</b> avancent d'une place.", "att": {"4": [75, 225], "3": [250, 312], "5": [425, 225], "1": [460, 52]}}, {"texte": "<b>2</b> passe à <b>4</b>, à l'aile gauche.", "att": {}, "ballon": 4}, {"texte": "<b>2</b> coupe au panier.", "att": {"2": [232, 105]}, "attaque": {"qui": ["2"], "texte": "<b>2</b> coupe au panier : si elle est libre, <b>4</b> lui passe."}}, {"texte": "<b>4</b> redonne à <b>2</b>, libre sous le panier.", "att": {"2": [240, 100]}, "ballon": 2}, {"texte": "Lay-up.", "att": {"2": [248, 76]}, "tir": true}];
  JEUX["mv-4dehors"].etapes = [{"texte": "<b>1</b> et <b>4</b> en haut, <b>2</b> et <b>3</b> aux ailes. <b>5</b> au poste bas, du côté opposé au ballon.", "att": {"1": [170, 306], "4": [330, 306], "2": [75, 225], "3": [425, 225], "5": [322, 92]}, "ballon": 1}, {"texte": "Règle n° 1 : <b>je passe, je coupe</b>. <b>1</b> passe à <b>2</b>, à l'aile gauche.", "att": {}, "ballon": 2}, {"texte": "<b>1</b> coupe jusqu'au panier.", "att": {"1": [240, 125]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> coupe au panier : si elle est libre, <b>2</b> lui passe."}}, {"texte": "Pas libre : on remplit les places. <b>4</b> glisse en haut à gauche, <b>3</b> monte en haut à droite, <b>1</b> ressort à l'aile droite. <b>5</b> reste au poste bas opposé.", "att": {"4": [170, 306], "3": [330, 306], "1": [425, 225]}}, {"texte": "Règle n° 2 : <b>on dribble vers moi, je coupe dans le dos</b>. <b>2</b> dribble vers <b>4</b> : <b>4</b> coupe au panier. <b>5</b> monte pour laisser la place sous le panier.", "att": {"2": [135, 272], "4": [230, 110], "5": [330, 190]}, "attaque": {"qui": ["4"], "texte": "<b>4</b> coupe dans le dos : si elle est libre, <b>2</b> lui passe."}}, {"texte": "Pas libre : <b>4</b> ressort à l'aile gauche, <b>2</b> garde la place en haut. <b>5</b> redescend au poste bas opposé.", "att": {"4": [75, 225], "2": [170, 306], "5": [322, 92]}}, {"texte": "<b>2</b> passe à <b>3</b>, en haut à droite. Le pivot <b>5</b> change de côté : toujours au poste bas opposé au ballon.", "att": {"5": [178, 92]}, "ballon": 3}, {"texte": "<b>2</b> coupe jusqu'au panier.", "att": {"2": [262, 125]}, "attaque": {"qui": ["2"], "texte": "<b>2</b> coupe au panier : si elle est libre, <b>3</b> lui passe."}}, {"texte": "Pas libre : <b>4</b> monte en haut à gauche, <b>2</b> ressort à l'aile gauche.", "att": {"4": [170, 306], "2": [75, 225]}}, {"texte": "<b>3</b> passe à <b>1</b>, à l'aile droite.", "att": {}, "ballon": 1}, {"texte": "<b>3</b> coupe jusqu'au panier.", "att": {"3": [262, 125]}, "attaque": {"qui": ["3"], "texte": "<b>3</b> coupe au panier : si elle est libre, <b>1</b> lui passe."}}, {"texte": "Pas libre : on remplit. <b>4</b> glisse en haut à droite, <b>2</b> monte en haut à gauche, <b>3</b> ressort à l'aile gauche.", "att": {"4": [330, 306], "2": [170, 306], "3": [75, 225]}}, {"texte": "Règle n° 3 : <b>une coéquipière attaque en dribble, on tourne dans le même sens</b>. <b>1</b> attaque la ligne de fond. <b>4</b> descend à l'aile derrière elle.", "att": {"1": [385, 95], "4": [425, 225]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> attaque la ligne de fond : si personne ne vient, lay-up."}}, {"texte": "L'aide arrive : <b>1</b> ressort le ballon à <b>4</b>, derrière elle.", "att": {}, "ballon": 4, "attaque": {"qui": ["4"], "texte": "<b>4</b> est seule derrière la pénétration : tir à 3 points."}}, {"texte": "Tir à 3 points de <b>4</b>. Raté ou pas libre ? On remplit les places et on recommence.", "att": {}, "tir": true}];
  JEUX["mv-3dehors"].etapes = [{"texte": "<b>1</b> en haut, <b>2</b> et <b>3</b> aux ailes, <b>4</b> et <b>5</b> au poste bas.", "att": {"1": [250, 312], "2": [425, 225], "3": [75, 225], "4": [178, 92], "5": [322, 92]}, "ballon": 1}, {"texte": "<b>1</b> passe à <b>2</b>. <b>2</b> regarde <b>5</b> tout de suite.", "att": {}, "ballon": 2, "attaque": {"qui": ["5"], "texte": "<b>5</b> peut recevoir au poste bas : <b>2</b> la regarde tout de suite."}}, {"texte": "<b>1</b> va faire un écran loin du ballon pour <b>3</b>.", "att": {"1": [110, 248]}}, {"texte": "<b>3</b> monte en haut en frôlant l'écran, <b>1</b> prend sa place à l'aile gauche.", "att": {"3": [250, 312], "1": [75, 225]}}, {"texte": "<b>5</b> traverse et fait un écran pour <b>4</b>.", "att": {"5": [215, 96]}}, {"texte": "<b>4</b> coupe vers le ballon, au poste bas droit. <b>5</b> monte au poste haut.", "att": {"4": [322, 92], "5": [250, 190]}, "attaque": {"qui": ["4"], "texte": "<b>4</b> sort de l'écran vers le ballon : elle peut recevoir."}}, {"texte": "<b>2</b> passe à <b>4</b>, au poste bas.", "att": {}, "ballon": 4}, {"texte": "Deux défenseuses viennent sur <b>4</b> : elle ressort le ballon à <b>3</b>, en haut.", "att": {}, "ballon": 3}, {"texte": "<b>3</b> passe à <b>1</b> : le ballon a changé de côté.", "att": {}, "ballon": 1}, {"texte": "<b>5</b> plonge du poste haut vers le panier, côté ballon.", "att": {"5": [178, 92]}, "attaque": {"qui": ["5"], "texte": "<b>5</b> plonge vers le panier : elle peut recevoir."}}, {"texte": "Pas libre ? <b>2</b> va faire un écran loin du ballon pour <b>3</b>.", "att": {"2": [292, 292]}}, {"texte": "<b>3</b> sort à l'aile droite, <b>2</b> monte en haut.", "att": {"3": [425, 225], "2": [250, 312]}}, {"texte": "<b>1</b> passe à <b>2</b>, en haut.", "att": {}, "ballon": 2}, {"texte": "<b>2</b> passe à <b>3</b>, à l'aile droite.", "att": {}, "ballon": 3, "attaque": {"qui": ["4"], "texte": "<b>4</b> est au poste bas, côté ballon : <b>3</b> la regarde."}}, {"texte": "<b>3</b> passe à <b>4</b>.", "att": {}, "ballon": 4}, {"texte": "<b>4</b> marque. <b>5</b> est placée pour le rebond.", "att": {"4": [292, 74]}, "tir": true}];
  JEUX["mv-dribble"].etapes = [{"texte": "<b>1</b> en haut avec le ballon, <b>5</b> en haut à droite, <b>2</b> et <b>3</b> tout au fond des coins, <b>4</b> près du panier, du côté sans ballon.", "att": {"1": [215, 312], "5": [330, 306], "2": [460, 52], "3": [40, 52], "4": [178, 92]}, "ballon": 1}, {"texte": "<b>1</b> attaque le grand espace en dribble, vers la droite du panier.", "att": {"1": [300, 150]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> attaque le grand espace, jusqu'au panier si personne ne vient."}}, {"texte": "La défenseuse du coin vient aider : <b>1</b> passe à <b>2</b>, dans le coin.", "att": {}, "ballon": 2, "attaque": {"qui": ["2"], "texte": "<b>2</b> est libre dans le coin : tir à 3 points."}}, {"texte": "<b>1</b> ressort tout de suite à l'aile droite. <b>5</b> se place en haut.", "att": {"1": [425, 225], "5": [250, 312]}}, {"texte": "On court vers <b>2</b> ? Elle attaque la ligne de fond en dribble. <b>4</b> monte au milieu.", "att": {"2": [385, 58], "4": [240, 135]}, "attaque": {"qui": ["2"], "texte": "<b>2</b> attaque la ligne de fond si on court vers elle."}}, {"texte": "La défense ferme : <b>2</b> passe dans le coin opposé, à <b>3</b>.", "att": {}, "ballon": 3}, {"texte": "<b>3</b> attaque à son tour, vers le milieu.", "att": {"3": [130, 150]}, "attaque": {"qui": ["3"], "texte": "<b>3</b> attaque à son tour."}}, {"texte": "L'aide arrive : <b>3</b> ressort le ballon à <b>5</b>, en haut.", "att": {}, "ballon": 5}, {"texte": "<b>3</b> revient dans le coin gauche, <b>2</b> dans le coin droit. <b>4</b> redescend près du panier.", "att": {"3": [40, 52], "2": [460, 52], "4": [178, 92]}}, {"texte": "<b>5</b> passe à <b>1</b>, à l'aile droite.", "att": {}, "ballon": 1}, {"texte": "<b>1</b> attaque le milieu en dribble.", "att": {"1": [290, 170]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> attaque le milieu : si personne ne vient, lay-up."}}, {"texte": "Le coin vient aider : <b>1</b> passe à <b>2</b>, dans le coin.", "att": {}, "ballon": 2, "attaque": {"qui": ["2"], "texte": "<b>2</b> est libre dans le coin : tir ou elle attaque."}}, {"texte": "<b>2</b> attaque la ligne de fond. L'aide arrive : petite passe à <b>4</b>, seule devant le panier.", "att": {"2": [370, 62]}, "ballon": 4, "attaque": {"qui": ["4"], "texte": "<b>4</b> est seule devant le panier."}}, {"texte": "<b>4</b> marque.", "att": {"4": [215, 74]}, "tir": true}];
  JEUX["mv-swing"].etapes = [{"texte": "<b>1</b> et <b>4</b> en haut, <b>2</b> et <b>3</b> aux ailes. <b>5</b> juste au-dessus du poste bas, à droite : <b>1</b>, <b>3</b> et <b>5</b> font un triangle du côté du ballon.", "att": {"1": [330, 306], "4": [170, 306], "3": [425, 225], "2": [75, 225], "5": [330, 112]}, "ballon": 1}, {"texte": "<b>1</b> passe à <b>3</b>, à l'aile. <b>3</b> regarde d'abord <b>5</b> au poste bas.", "att": {}, "ballon": 3, "attaque": {"qui": ["5"], "texte": "<b>5</b> est au poste bas : <b>3</b> la regarde d'abord."}}, {"texte": "Du côté sans ballon, <b>4</b> et <b>2</b> échangent leurs places en coupant fort vers le panier.", "att": {"4": [215, 130], "2": [285, 150]}}, {"texte": "<b>4</b> ressort à l'aile gauche, <b>2</b> monte en haut à gauche.", "att": {"4": [75, 225], "2": [170, 306]}}, {"texte": "<b>5</b> monte au coude et fait un écran dans le dos de la défenseuse de <b>1</b>.", "att": {"5": [330, 190]}}, {"texte": "<b>1</b> coupe au panier en frôlant l'écran (coupe UCLA).", "att": {"1": [290, 115]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> coupe au panier : si elle est libre, <b>3</b> lui passe."}}, {"texte": "Pas libre : <b>1</b> s'installe au poste bas. <b>5</b> ressort en haut.", "att": {"1": [322, 92], "5": [330, 306]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> est au poste bas : on peut lui passer."}}, {"texte": "<b>3</b> passe à <b>5</b>, en haut. De l'autre côté, <b>4</b> monte faire un écran pour <b>2</b>, qui s'écarte à l'aile.", "att": {"4": [170, 306], "2": [75, 225]}, "ballon": 5}, {"texte": "<b>5</b> passe à <b>4</b> : le ballon change de côté.", "att": {}, "ballon": 4}, {"texte": "<b>1</b> sort du poste bas et fait un écran dans le dos de la défenseuse de <b>3</b>.", "att": {"1": [400, 170]}}, {"texte": "<b>3</b> coupe au poste bas, côté ballon (coupe flex). <b>1</b> vient au milieu.", "att": {"3": [178, 92], "1": [250, 200]}, "attaque": {"qui": ["3", "1"], "texte": "<b>3</b> au poste bas et <b>1</b> au milieu peuvent recevoir."}}, {"texte": "<b>4</b> passe à <b>2</b>, à l'aile gauche.", "att": {}, "ballon": 2, "attaque": {"qui": ["3"], "texte": "<b>3</b> est au poste bas : <b>2</b> la regarde d'abord."}}, {"texte": "Du côté sans ballon, <b>5</b> et <b>1</b> échangent leurs places : <b>5</b> va à l'aile droite, <b>1</b> en haut à droite.", "att": {"5": [425, 225], "1": [330, 306]}}, {"texte": "<b>3</b> monte au coude et fait un écran dans le dos de la défenseuse de <b>4</b>.", "att": {"3": [170, 190]}}, {"texte": "<b>4</b> coupe au panier (coupe UCLA), puis s'installe au poste bas.", "att": {"4": [178, 92]}, "attaque": {"qui": ["4"], "texte": "<b>4</b> coupe au panier : si elle est libre, <b>2</b> lui passe."}}, {"texte": "<b>3</b> ressort en haut. <b>2</b> lui passe.", "att": {"3": [170, 306]}, "ballon": 3}, {"texte": "De l'autre côté, <b>5</b> monte faire un écran pour <b>1</b>, qui s'écarte à l'aile droite.", "att": {"5": [330, 306], "1": [425, 225]}}, {"texte": "<b>3</b> passe à <b>5</b>, en haut à droite.", "att": {}, "ballon": 5}, {"texte": "<b>4</b> sort du poste bas et fait un écran dans le dos de la défenseuse de <b>2</b>.", "att": {"4": [100, 170]}}, {"texte": "<b>2</b> coupe au poste bas, côté ballon (coupe flex). <b>4</b> vient au milieu.", "att": {"2": [322, 92], "4": [250, 200]}, "attaque": {"qui": ["2", "4"], "texte": "<b>2</b> au poste bas et <b>4</b> au milieu peuvent recevoir."}}, {"texte": "<b>5</b> passe à <b>2</b>, au poste bas.", "att": {}, "ballon": 2}, {"texte": "<b>2</b> marque. Pas libre ? On est revenu à la forme de départ, avec d'autres joueuses : on recommence.", "att": {"2": [290, 76]}, "tir": true}];
}
/* ====== ⭐ Shuffle, roue, pick and roll : version d'origine gardée (vérifiée sur le web le 2026-12-19) ====== */
JEUX["mv-shuffle"].etapes[4].attaque = {"qui": ["1"], "texte": "<b>1</b> arrive près du panier : si elle est libre, <b>3</b> lui passe."};
JEUX["mv-shuffle"].etapes[5].attaque = {"qui": ["4"], "texte": "<b>4</b> coupe au bout des lancers francs : elle peut recevoir."};
JEUX["mv-shuffle"].etapes[11].attaque = {"qui": ["3"], "texte": "<b>3</b> arrive près du panier : elle peut recevoir."};
JEUX["mv-roue"].etapes[2].attaque = {"qui": ["3"], "texte": "<b>3</b> coupe en frôlant l'écran : si elle est libre, <b>2</b> lui passe."};
JEUX["mv-roue"].etapes[7].attaque = {"qui": ["2"], "texte": "<b>2</b> coupe sous le panier : elle peut recevoir."};
JEUX["mv-roue"].etapes[10].attaque = {"qui": ["2"], "texte": "<b>2</b> est libre sous le panier."};
JEUX["mv-pnr"].etapes[4].attaque = {"qui": ["3"], "texte": "<b>3</b> passe l'écran : elle peut tirer ou attaquer."};
JEUX["mv-pnr"].etapes[5].attaque = {"qui": ["3", "4"], "texte": "<b>3</b> peut tirer ou attaquer, et <b>4</b> court au panier : on peut lui passer."};
JEUX["mv-pnr"].etapes[10].attaque = {"qui": ["1"], "texte": "<b>1</b> passe l'écran : elle peut tirer ou attaquer."};
JEUX["mv-pnr"].etapes[11].attaque = {"qui": ["1", "5"], "texte": "<b>1</b> peut tirer ou attaquer, et <b>5</b> court au panier : on peut lui passer."};
/* ====== 5 dehors révisé d'après le web (2026-12-19) : passe et coupe, ressortir du côté opposé, remplir vers le ballon, dribble vers moi = coupe dans le dos, pénétration = on tourne ====== */
JEUX["mv-5dehors"].etapes = [{"texte": "<b>1</b> en haut avec le ballon, <b>2</b> et <b>3</b> aux ailes, <b>4</b> et <b>5</b> dans les coins. Personne dans la raquette.", "att": {"1": [250, 312], "2": [425, 225], "3": [75, 225], "4": [460, 52], "5": [40, 52]}, "ballon": 1}, {"texte": "<b>1</b> passe à <b>2</b>, à l'aile droite.", "att": {}, "ballon": 2}, {"texte": "Règle n° 1 : <b>je passe, je coupe</b>. <b>1</b> coupe fort vers le panier, la main en cible.", "att": {"1": [268, 105]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> coupe au panier : si elle est libre, <b>2</b> lui passe."}}, {"texte": "Pas libre : <b>1</b> ressort <b>du côté opposé</b>, dans le coin gauche. <b>3</b> et <b>5</b> remplissent vers le ballon : <b>3</b> monte en haut, <b>5</b> monte à l'aile gauche.", "att": {"1": [40, 52], "3": [250, 312], "5": [75, 225]}}, {"texte": "<b>2</b> passe à <b>4</b>, dans le coin droit.", "att": {}, "ballon": 4}, {"texte": "<b>2</b> coupe au panier.", "att": {"2": [290, 108]}, "attaque": {"qui": ["2"], "texte": "<b>2</b> coupe au panier : si elle est libre, <b>4</b> lui passe."}}, {"texte": "Pas libre : <b>2</b> ressort de l'autre côté, dans le coin gauche. Tout le monde remplit vers le ballon : <b>3</b> à l'aile droite, <b>5</b> en haut, <b>1</b> à l'aile gauche.", "att": {"2": [40, 52], "3": [425, 225], "5": [250, 312], "1": [75, 225]}}, {"texte": "<b>4</b> passe à <b>3</b>, à l'aile droite.", "att": {}, "ballon": 3}, {"texte": "<b>4</b> coupe au panier.", "att": {"4": [300, 112]}, "attaque": {"qui": ["4"], "texte": "<b>4</b> coupe au panier : si elle est libre, <b>3</b> lui passe."}}, {"texte": "Pas libre : <b>4</b> remplit le coin vide, de son côté.", "att": {"4": [460, 52]}}, {"texte": "Le ballon change de côté : <b>3</b> passe à <b>5</b>, en haut.", "att": {}, "ballon": 5}, {"texte": "<b>3</b> coupe au panier.", "att": {"3": [268, 105]}, "attaque": {"qui": ["3"], "texte": "<b>3</b> coupe au panier : si elle est libre, <b>5</b> lui passe."}}, {"texte": "Pas libre : <b>3</b> ressort dans le coin droit. <b>4</b> monte à l'aile droite.", "att": {"3": [460, 52], "4": [425, 225]}}, {"texte": "Règle n° 2 : <b>on dribble vers moi, je coupe dans le dos</b>. <b>5</b> dribble vers <b>1</b> : <b>1</b> coupe au panier.", "att": {"5": [108, 236], "1": [228, 105]}, "attaque": {"qui": ["1"], "texte": "<b>1</b> coupe dans le dos : si elle est libre, <b>5</b> lui passe."}}, {"texte": "Pas libre : <b>1</b> ressort de l'autre côté, dans le coin droit. On remplit : <b>4</b> monte en haut, <b>3</b> à l'aile droite. <b>5</b> garde l'aile gauche.", "att": {"5": [75, 225], "1": [460, 52], "4": [250, 312], "3": [425, 225]}}, {"texte": "<b>5</b> passe à <b>2</b>, dans le coin gauche.", "att": {}, "ballon": 2}, {"texte": "<b>5</b> coupe au panier.", "att": {"5": [232, 108]}, "attaque": {"qui": ["5"], "texte": "<b>5</b> coupe au panier : si elle est libre, <b>2</b> lui passe."}}, {"texte": "Pas libre : <b>5</b> ressort dans le coin droit. On remplit vers le ballon : <b>4</b> à l'aile gauche, <b>3</b> en haut, <b>1</b> à l'aile droite.", "att": {"5": [460, 52], "4": [75, 225], "3": [250, 312], "1": [425, 225]}}, {"texte": "Règle n° 3 : <b>une coéquipière attaque en dribble, on tourne dans le même sens</b>. <b>2</b> attaque la ligne de fond. <b>4</b> descend dans le coin derrière elle.", "att": {"2": [150, 72], "4": [40, 52]}, "attaque": {"qui": ["2"], "texte": "<b>2</b> attaque la ligne de fond : si personne ne vient, lay-up."}}, {"texte": "L'aide arrive sur <b>2</b> : elle ressort le ballon à <b>4</b>, juste derrière elle.", "att": {}, "ballon": 4, "attaque": {"qui": ["4"], "texte": "<b>4</b> est seule dans le coin : tir à 3 points."}}, {"texte": "Tir à 3 points de <b>4</b>. Raté ou pas libre ? On remplit les 5 places et on recommence.", "att": {}, "tir": true}];
JEUX["mv-5dehors"].complet = Object.assign(JEUX["mv-5dehors"].complet || {}, {"famille": "Mouvement libre", "niveau": "débutant", "equipe": ["petite", "tireurs"], "regles": ["Toujours 5 places : en haut, 2 ailes, 2 coins. Personne dans la raquette.", "Je passe, je coupe au panier. Pas libre : je ressors du côté opposé.", "Les autres remplissent la place vide, vers le ballon, vite.", "Je reçois : je regarde le panier avant de passer."], "si": ["Ma défenseuse refuse la passe : je coupe dans son dos.", "Une coéquipière dribble vers moi : je coupe dans le dos.", "Une coéquipière attaque en dribble : on tourne dans le même sens, une joueuse vient derrière elle."], "enseigner": ["Sans défense : passer, couper, ressortir de l'autre côté.", "On ajoute : remplir la place vide vers le ballon.", "On ajoute la coupe dans le dos (on dribble vers moi), puis la pénétration.", "3 contre 3, puis 5 contre 5."]});
JEUX["mv-5dehors"].resume = "Les 5 joueuses derrière la ligne des 3 points. Je passe, je coupe au panier, puis je ressors du côté opposé. Les autres remplissent la place vide, vers le ballon. Personne n'a de poste fixe.";
JEUX["mv-5dehors"].court = "Je passe, je coupe, je ressors de l'autre côté. Les autres remplissent.";

/* ====== Vérifiés sur de vraies pages de coach (2026-12-19) ====== */
/* 3 dehors : Coach's Clipboard (youth 3-2 motion) + HoopsKing : écran loin du ballon, le poste côté ballon fait l'écran pour l'autre poste, puis va au coude */
JEUX["mv-3dehors"].etapes = [
 {texte:"<b>1</b> en haut, <b>2</b> et <b>3</b> aux ailes, <b>4</b> et <b>5</b> un peu au-dessus des postes bas.", att:{"1":[250,312],"2":[425,225],"3":[75,225],"4":[178,110],"5":[322,110]}, ballon:1},
 {texte:"<b>1</b> passe à <b>2</b>. <b>2</b> regarde <b>5</b>, le poste du côté du ballon.", att:{}, ballon:2, attaque:{qui:["5"],texte:"<b>5</b> est au poste côté ballon : <b>2</b> la regarde d'abord."}},
 {texte:"Ballon sur le côté : <b>1</b> va faire un écran loin du ballon pour <b>3</b>.", att:{"1":[110,248]}},
 {texte:"<b>3</b> monte en haut en frôlant l'écran. <b>1</b> reste à l'aile gauche.", att:{"3":[250,312],"1":[75,225]}, attaque:{qui:["3"],texte:"<b>3</b> sort de l'écran en haut : <b>2</b> peut lui passer."}},
 {texte:"<b>5</b>, le poste côté ballon, va faire un écran pour <b>4</b>.", att:{"5":[215,110]}},
 {texte:"<b>4</b> coupe au poste bas côté ballon. <b>5</b> monte au coude côté ballon.", att:{"4":[322,95],"5":[330,190]}, attaque:{qui:["4","5"],texte:"<b>4</b> au poste bas et <b>5</b> au coude peuvent recevoir."}},
 {texte:"<b>2</b> passe à <b>4</b>, au poste bas. <b>5</b> glisse au coude de l'autre côté pour lui laisser la place.", att:{"5":[170,190]}, ballon:4},
 {texte:"<b>4</b> attaque son adversaire seule à seule. Pas libre ? Elle ressort le ballon à <b>2</b>.", att:{}, ballon:2},
 {texte:"<b>2</b> passe à <b>3</b>, en haut.", att:{}, ballon:3},
 {texte:"<b>3</b> change le ballon de côté : elle passe à <b>1</b>, à l'aile gauche.", att:{}, ballon:1},
 {texte:"Ballon sur le côté gauche : <b>5</b> descend au poste bas côté ballon. On recommence les mêmes règles.", att:{"5":[178,95]}, attaque:{qui:["5"],texte:"<b>5</b> est au poste côté ballon : <b>1</b> peut lui passer."}},
 {texte:"<b>1</b> passe à <b>5</b>, qui marque. Pas libre ? Il n'y a pas de fin fixe : on continue avec les mêmes règles.", att:{"5":[215,76]}, ballon:5, tir:true},
];
/* Shuffle : Coach's Clipboard (Shuffle Offense) */
JEUX["mv-shuffle"].etapes[3].texte = "<b>5</b> fait un écran. <b>1</b> coupe en passant au-dessus de l'écran, ou dans le dos de sa défenseuse : elle choisit. <b>4</b> s'écarte, à la hauteur de <b>5</b>.";
JEUX["mv-shuffle"].etapes[3].att["4"] = [110,250];
JEUX["mv-shuffle"].etapes[4].texte = "<b>1</b> arrive près du panier. Libre ? <b>3</b> lui passe. Sinon, <b>3</b> peut aussi tirer ou attaquer.";
JEUX["mv-shuffle"].etapes[5].texte = "<b>5</b> fait un 2e écran, pour <b>4</b>, qui coupe au coude côté ballon.";
JEUX["mv-shuffle"].etapes[7].texte = "<b>5</b> sort en haut : c'est la nouvelle meneuse. <b>2</b> descend à l'aile gauche. <b>1</b> ressort en haut à droite.";
JEUX["mv-shuffle"].etapes[8].texte = "<b>3</b> passe à <b>5</b>, en haut. Même forme, de l'autre côté : <b>3</b> sera la 1re coupeuse, <b>4</b> fera l'écran.";
/* Roue : Wikipedia (Wheel offense) + HoopStudent */
JEUX["mv-roue"].etapes[2].texte = "<b>3</b> coupe sous le panier en frôlant l'écran de <b>4</b>, par la ligne de fond ou par-dessus, selon sa défenseuse. Libre ? <b>2</b> lui passe.";
JEUX["mv-roue"].etapes[11].texte = "Lay-up. Pas libre ? On a la même forme, mais de l'autre côté : la roue repart.";
/* Pick and roll : Coach's Clipboard (continuité, Andy Enfield) + Hooper University */
JEUX["mv-pnr"].etapes[5].texte = "<b>4</b> roule au panier en s'ouvrant vers le ballon. <b>3</b> peut tirer, attaquer ou lui passer.";
JEUX["mv-pnr"].etapes[7].texte = "<b>5</b> fait semblant de passer à <b>2</b> : <b>2</b> traverse jusqu'au coin opposé. <b>1</b> monte prendre sa place à l'aile.";
JEUX["mv-pnr"].etapes[11].texte = "<b>5</b> roule au panier en s'ouvrant vers le ballon.";

/* ====== Exercices corrigés après la révision (2026-12-19) ====== */
JEUX["ex-j-3c1"].etapes[2].texte = "<b>2</b> attaque le panier. <b>1</b> et <b>3</b> bougent pour rester visibles : <b>3</b> glisse au coin.";
JEUX["ex-j-3c1"].etapes[3].texte = "<b>X1</b> vient arrêter <b>2</b> : <b>3</b>, au coin, est donc libre. <b>2</b> lui passe.";
JEUX["ex-j-3c1"].etapes[3].def = {"X1":[318,150]};
JEUX["ex-j-numeros"].etapes[0].texte = "Les équipes attendent sur la ligne du fond : chaque joueuse a un numéro. Le coach <b>C</b> a le ballon.";
JEUX["ex-j-numeros"].etapes[1].texte = "Le coach crie trois numéros (« 1, 2, 3 ! ») et lance le ballon. Seules les joueuses appelées courent, dans les deux équipes.";
JEUX["ex-j-evasion"].etapes[4].texte = "<b>1</b> est passé : il revient au milieu. Un dribbleur touché pose son ballon et devient défenseur. On continue jusqu'au dernier dribbleur.";
JEUX["ex-j-evasion"].etapes[4].att = {"1":[250,170]};
JEUX["ex-tt-zigzag"].etapes[2].texte = "Changement de direction : <b>X1</b> recule le pied arrière en ouvrant les hanches, sans tourner le dos, et repart en glissant de l'autre côté.";
JEUX["ex-r-superman"].etapes[2].texte = "Il traverse la raquette, attrape le ballon au plus haut, à deux mains, et retombe les deux pieds hors de la raquette.";
JEUX["ex-r-superman"].etapes[4].texte = "Retour à gauche, en retombant hors de la raquette. Dix fois sans laisser tomber le ballon : si un pied est dans la raquette, ça ne compte pas.";
JEUX["ex-p5-crochet"].etapes[3].texte = "On saute droit et on lâche le ballon en haut, les épaules de côté, le poignet cassé : pas de grand cercle avec le bras. 10 de chaque main.";
/* Milieu de la zone : la centrale monte, c'est en bas que ça se libère (Breakthrough Basketball, The Hoops Geek) */
JEUX["ex-p4-milieu-zone"].etapes[0].texte = "<b>1</b> en haut avec le ballon. <b>4</b> part de la ligne de fond, <b>5</b> attend dans le petit coin, près de la ligne de fond.";
JEUX["ex-p4-milieu-zone"].etapes[0].att["5"] = [345,62];
JEUX["ex-p4-milieu-zone"].etapes[4] = {texte:"<b>X5</b> est montée sur <b>4</b> : c'est en bas que ça se libère. <b>5</b> glisse vers le panier et <b>4</b> lui passe. Si <b>X5</b> reste en bas, <b>4</b> tire.", att:{"5":[290,85]}, def:{}, ballon:5};
JEUX["ex-p4-milieu-zone"].etapes[5] = {texte:"<b>5</b> marque près du panier.", att:{"5":[268,72]}, def:{}, tir:true};

/* ====== Corrections du réviseur : plan de 120 minutes (2026-12-20) ====== */
(function(){ const r = (o, k, a, b) => { if (o && typeof o[k] === "string") o[k] = o[k].replace(a, b); };
  r(JEUX["ex-layup-2files"].etapes[0], "texte", "file des rebondeuses à gauche", "file des rebondeuses sous le panier, à gauche");
  r(JEUX["ex-layup-2files"].fiche, "dur", "avec un défenseur qui court derrière.", "avec une défenseuse qui court derrière.");
  r(JEUX["ex-p1-pression"].fiche, "facile", "Défenseur à demi-vitesse.", "Défenseuse à mi-vitesse.");
  r(JEUX["ex-p1-pression"].fiche, "dur", "Deux défenseurs, l'un après l'autre.", "Deux défenseuses, l'une après l'autre.");
  r(JEUX["ex-etoile"].fiche, "dur", "ou 20 passes sans l'échapper.", "ou 20 passes sans échapper le ballon.");
  r(JEUX["ex-cercle-blocage"].fiche, "erreur", "Se retourner sans toucher son joueur.", "Se retourner sans toucher son attaquante.");
  r(JEUX["ex-cercle-blocage"].fiche, "dur", "ou l'attaquant a le droit de feinter.", "ou l'attaquante a le droit de feinter.");
  r(JEUX["ex-cercle-blocage"].etapes[1], "texte", "Chaque défenseuse pivote et la bloque avec le dos.", "Chaque défenseuse pivote et bloque son attaquante avec le dos.");
  r(JEUX["ex-2c1"].fiche, "erreur", "avant que le défenseur choisisse.", "avant que la défenseuse choisisse.");
  r(JEUX["ex-2c1"].fiche, "facile", "Le défenseur reste dans la raquette.", "La défenseuse reste dans la raquette.");
  r(JEUX["ex-tt-3c2"].fiche, "erreur", "Les trois attaquants trop collés au milieu.", "Les trois attaquantes trop collées au milieu.");
  r(JEUX["ex-tt-3c2"].fiche, "facile", "Les défenseurs marchent.", "Les défenseuses marchent.");
  r(JEUX["ex-tt-3c2"].etapes[1], "texte", "l'arrête au haut de la raquette.", "l'arrête en haut de la raquette.");
  r(JEUX["ex-p1-lire-pnr"], "resume", "La meneuse passe l'écran pour marquer d'abord. Elle regarde la défenseuse de la grande, qui lui dit quoi faire : si elle sort, passe à terre ; si elle recule, tir.", "La meneuse utilise l'écran en pensant d'abord à marquer. Elle regarde la défenseuse de la grande : si elle sort, passe à terre ; si elle recule, tir.");
  r(JEUX["ex-p1-lire-pnr"].fiche, "erreur", "Regarder son propre défenseur au lieu du défenseur de l'écran.", "Regarder sa défenseuse au lieu de la défenseuse de la grande.");
  r(JEUX["ex-p1-lire-pnr"].etapes[4], "texte", "Si <b>X5</b> avait reculé, <b>1</b> tirait.", "Si <b>X5</b> recule, <b>1</b> tire.");
  r(JEUX["ex-j-golf"], "resume", "Dix lancers chacun, deux à la fois.", "Dix lancers chacune, deux à la fois.");
  r(JEUX["ex-j-golf"].etapes[3], "texte", "Dix lancers chacun.", "Dix lancers chacune.");
  r(JEUX["ex-j-continu"], "resume", "Tu marques : un point, et tu repars attaquer de l'autre côté.", "On marque : un point, et on repart attaquer de l'autre côté.");
  r(JEUX["ex-j-continu"].etapes[1], "texte", "Ils attaquent en bas, 3 contre 3.", "Elles attaquent un panier, 3 contre 3.");
  r(JEUX["ex-j-continu"].etapes[3], "texte", "Ils gardent le ballon", "Elles gardent le ballon");
  r(JEUX["ex-j-fin-match"], "resume", "Les joueurs apprennent à décider sous pression.", "Les joueuses apprennent à décider sous pression.");
})();

/* ====== Réparations des dessins 2D : plan de 120 minutes (agent réviseur, 2026-12-20) ====== */
/* ===== Réparations des dessins 2D du plan de 120 minutes (agent réviseur, 2026-12-20) =====
   À coller à la toute fin de jeux-data.js. Les numéros d'étape commencent à 1 (etapes[0] = étape 1). */

/* ex-layup-2files, étape 5 : la passe et le changement de file sont dans la même étape ; 3 traverse la file des tireuses
   (passe sur 2) et 1 se pose presque sur 4. On remplace l'étape 5 par 3 étapes : passe, changement de file, retour au départ. */
JEUX["ex-layup-2files"].etapes.splice(4, 1,
  { texte: "<b>3</b> passe à <b>2</b>, la prochaine tireuse. <b>2</b> avance en tête de sa file.", att: { "2": [410, 260] }, ballon: 2 },
  { texte: "On change de file : <b>1</b> va au bout de la file des rebondeuses et <b>4</b> avance en tête. <b>3</b> longe la ligne de côté vers la file des tireuses.", att: { "1": [112, 38], "4": [150, 70], "3": [480, 140] } },
  { texte: "<b>3</b> se place au bout de la file des tireuses. <b>2</b> est prête pour le prochain lay-up : on recommence.", att: { "3": [450, 310] } }
);

/* ex-p1-pression, étape 4 : 1 fait un grand saut (283) et X1 se retrouve derrière elle sans que le texte dise qu'elle est battue.
   On ajoute l'étape du changement de main, puis l'accélération, avec X1 qui reste devant. */
JEUX["ex-p1-pression"].etapes.splice(3, 1,
  { texte: "Changement de main devant le corps, bien bas.", att: { "1": [200, 800] }, def: { "X1": [190, 762] } },
  { texte: "Accélération de l'autre côté. <b>X1</b> glisse pour rester devant.", att: { "1": [350, 620] }, def: { "X1": [315, 585] } }
);
/* ex-p1-pression, dernière étape : X1 est derrière 1 au milieu du terrain ; elle reste entre 1 et le panier */
JEUX["ex-p1-pression"].etapes[5].def = { "X1": [330, 378] };

/* ex-etoile, étape 2 : 1 s'arrête collée à 3 ; elle attend un peu plus loin que 3 parte */
JEUX["ex-etoile"].etapes[1].att["1"] = [320, 170];
/* ex-etoile, étape 3 : 1 reste derrière 3 ; elle prend vraiment la place de 3, libre maintenant */
JEUX["ex-etoile"].etapes[2].att["1"] = [350, 110];
/* ex-etoile, étape 4 : même chose, 3 prend vraiment la place de 5 */
JEUX["ex-etoile"].etapes[3].att["3"] = [100, 300];
/* ex-etoile, étape 4 : 5 attend derrière 2 un peu plus loin, pour ne pas lui rentrer dedans quand 2 part */
JEUX["ex-etoile"].etapes[3].att["5"] = [410, 335];
/* ex-etoile, étape 5 : rien ne bouge ; on montre la passe suivante (2 à 4), 5 prend la place de 2, 2 court vers 4 */
JEUX["ex-etoile"].etapes[4] = { texte: "<b>2</b> passe à <b>4</b> et court prendre sa place. <b>5</b> prend la place de <b>2</b>. Et ainsi de suite : passer, puis bouger. Ensuite avec deux ballons.", att: { "5": [400, 300], "2": [180, 135] }, ballon: 4 };

/* ex-autour-monde, étapes 5 et 6 : on ne voit pas les tirs du haut et de l'autre aile */
JEUX["ex-autour-monde"].etapes[4].texte = "Puis tir du haut…";
JEUX["ex-autour-monde"].etapes[4].tir = true;
JEUX["ex-autour-monde"].etapes[5].texte = "…tir de l'autre aile…";
JEUX["ex-autour-monde"].etapes[5].tir = true;

/* ex-2c1, étape 2 : 1 et 2 font un saut de tout le terrain (380) ; on ajoute une étape au milieu du chemin */
JEUX["ex-2c1"].etapes.splice(1, 0, { texte: "<b>1</b> dribble vite vers le panier qu'on attaque, <b>2</b> court dans son couloir.", att: { "1": [195, 650], "2": [375, 650] }, def: { "X1": [250, 290] } });
/* ex-2c1, étape 4 (ancienne 3) : le texte dit « à la hauteur du panier » mais 2 est dessinée à la ligne des lancers francs */
JEUX["ex-2c1"].etapes[3].texte = "<b>1</b> attaque le panier tout droit. <b>2</b> reste écartée, à la hauteur de la ligne des lancers francs.";

/* ex-tt-3c2, étape 4 : en tandem, celle qui quitte le ballon (X2) redescend vers le panier ; elle restait sur 3.
   X1 arrive en retard par le bas, sinon 2 passe à travers elle à l'étape 5. */
JEUX["ex-tt-3c2"].etapes[3].def = { "X1": [140, 140], "X2": [335, 145] };
/* ex-tt-3c2, étape 5 : X2 continue de redescendre, en retard */
JEUX["ex-tt-3c2"].etapes[4].def = { "X2": [300, 110] };

/* ex-p1-lire-pnr, étape 3 : le texte demande « est-ce qu'elle sort ? » mais X5 est déjà sortie ; elle reste près de l'écran */
JEUX["ex-p1-lire-pnr"].etapes[2].def["X5"] = [325, 262];
/* ex-p1-lire-pnr, étape 4 : « X5 sort sur 1 » : on la montre sortir devant 1 */
JEUX["ex-p1-lire-pnr"].etapes[3].def = { "X5": [370, 258] };
/* ex-p1-lire-pnr, étape 5 : deux lectures mélangées (5 tire pendant que X5 recule) ; on garde seulement la fin de 5 */
JEUX["ex-p1-lire-pnr"].etapes[4].texte = "<b>5</b> finit au panier.";
JEUX["ex-p1-lire-pnr"].etapes[4].def = { "X5": [320, 150] };
/* ex-p1-lire-pnr, nouvelle étape 6 : l'autre lecture, dessinée à part */
JEUX["ex-p1-lire-pnr"].etapes.push({ texte: "L'autre lecture : si <b>X5</b> recule au lieu de sortir, <b>5</b> reste à l'écran et <b>1</b> tire tout de suite.", att: { "1": [370, 295], "5": [288, 318] }, def: { "X1": [305, 352], "X5": [330, 225] }, ballon: 1, tir: true });

/* ex-j-golf, étape 3 : 1 et 3 se croisent dans la raquette ; 3 garde sa place, 1 va au rebond à droite, 2 vient tirer */
JEUX["ex-j-golf"].etapes[2].att = { "1": [380, 165], "2": [250, 195], "3": [155, 120] };

/* ex-j-continu, tout l'exercice : « 2 marque » sans tir dessiné, sauts de 300 à 420, 3 passe à travers X6,
   X6 pas entre 3 et le panier, et l'équipe qui attend ne revient pas à sa place. On remplace toutes les étapes. */
JEUX["ex-j-continu"].etapes = [
  { texte: "<b>1</b>, <b>2</b> et <b>3</b> au milieu avec le ballon. Une équipe défend chaque panier.", att: { "1": [250, 470], "2": [420, 470], "3": [80, 470] }, def: { "X1": [250, 690], "X2": [370, 770], "X3": [130, 770], "X4": [250, 250], "X5": [370, 170], "X6": [130, 170] }, ballon: 1 },
  { texte: "Elles attaquent un panier, 3 contre 3.", att: { "1": [250, 640], "2": [420, 740], "3": [80, 740] }, def: { "X1": [250, 675] } },
  { texte: "<b>1</b> passe à <b>2</b>, qui coupe vers le panier.", att: { "2": [300, 850] }, def: { "X2": [272, 866] }, ballon: 2 },
  { texte: "<b>2</b> marque : un point !", tir: "bas" },
  { texte: "<b>2</b> reprend le ballon. Les trois repartent tout de suite vers l'autre panier. <b>X1</b>, <b>X2</b> et <b>X3</b> reprennent leur place : elles attendent la prochaine attaque.", att: { "1": [250, 560], "2": [300, 800], "3": [100, 620] }, def: { "X1": [250, 690], "X2": [250, 775], "X3": [130, 770] }, ballon: 2 },
  { texte: "<b>2</b> passe à <b>1</b>. Elles montent vite, bien écartées.", att: { "1": [250, 430], "2": [400, 500], "3": [90, 470] }, ballon: 1 },
  { texte: "Nouvelle défense : <b>X4</b>, <b>X5</b> et <b>X6</b> prennent chacune une attaquante.", att: { "1": [250, 300], "2": [420, 220], "3": [80, 240] }, def: { "X4": [250, 265], "X5": [385, 180], "X6": [105, 205] } },
  { texte: "<b>1</b> passe à <b>3</b>, qui attaque par la ligne de fond.", att: { "3": [140, 95] }, def: { "X6": [178, 88] }, ballon: 3 },
  { texte: "Panier. Si la défense arrête l'attaque, c'est elle qui repart. Compte les points pendant 8 à 10 minutes.", tir: true }
];

/* ex-j-fin-match, étape 3 : « à 8 secondes » est flou ; on dit qu'il reste 8 secondes au chrono des tirs */
JEUX["ex-j-fin-match"].etapes[2].texte = "Attention au chrono des tirs : quand il reste 8 secondes, on attaque. <b>2</b> redonne à <b>1</b>.";
/* ex-j-fin-match, étapes 4 à 6 : l'écran et l'attaque de 1 sont en même temps (1 et 5 se rentrent dedans), X5 est déjà sortie
   avant que le texte le dise, et 5 roule à travers X1. On remplace par 4 étapes : écran, attaque, sortie de X5 et passe, panier. */
JEUX["ex-j-fin-match"].etapes.splice(3, 3,
  { texte: "<b>5</b> monte poser un écran sur <b>X1</b>.", att: { "5": [285, 295] }, def: { "X5": [325, 265] } },
  { texte: "<b>1</b> frôle l'écran et attaque le panier.", att: { "1": [335, 170] }, def: { "X1": [262, 262] } },
  { texte: "<b>X5</b> sort sur <b>1</b> : passe à <b>5</b>, qui roule vers le panier.", att: { "5": [275, 100] }, def: { "X5": [300, 140] }, ballon: 5 },
  { texte: "Panier. Ensuite, défense sans faute ! Change la situation : « on perd de 2, il reste 2 min 30 ».", tir: true }
);
/* ex-layup-2files, étape 6 : la flèche de 3 est droite, elle ne longe pas la ligne de côté */
JEUX["ex-layup-2files"].etapes[5].texte = JEUX["ex-layup-2files"].etapes[5].texte.replace("<b>3</b> longe la ligne de côté vers la file des tireuses.", "<b>3</b> va vers la file des tireuses, sans gêner la tireuse.");

/* ====== Réparations des dessins 2D : paquet 1, 20 exercices (agent réviseur, 2026-12-20) ====== */
/* ===== Réparations des dessins 2D, paquet 1 (20 exercices) — agent réviseur, 2026-12-20 =====
   À coller à la toute fin de jeux-data.js. Les numéros d'étape commencent à 1 (etapes[0] = étape 1).
   Quand un exercice a plusieurs problèmes, son tableau etapes est remplacé en entier. */

/* ex-slalom, après l'étape 6 : on ne voit ni le rebond ni le retour au départ. On ajoute 2 étapes. */
JEUX["ex-slalom"].etapes.push(
  { texte: "<b>1</b> prend son rebond et revient en dribble par le côté du terrain.", att: { "1": [450, 250] } },
  { texte: "Elle retourne au départ, derrière les cônes. La suivante part.", att: { "1": [320, 455] } }
);

/* ex-tt-zigzag, étape 3 : le texte parle seulement du changement de direction, mais le dessin fait toute la diagonale. */
JEUX["ex-tt-zigzag"].etapes[2].texte = "Au cône, changement de direction : <b>X1</b> recule le pied arrière en ouvrant les hanches, sans tourner le dos. Puis elle glisse vers le cône de droite en restant devant.";
/* ex-tt-zigzag, après l'étape 6 : on ne voit pas la fin de l'aller ni le changement de rôle. */
JEUX["ex-tt-zigzag"].etapes.push(
  { texte: "Fin de l'aller près de la ligne de fond. Pour le retour, on change de rôle : l'attaquante devient défenseuse, et on zigzague vers l'autre panier.", att: { "1": [160, 130] }, def: { "X1": [175, 92] } }
);

/* ex-donne-va : à l'étape 3, 1 traverse sa défenseuse au lieu de couper devant elle ; X1 s'arrête en route ;
   pas de retour au départ. Tableau remplacé : pas vers le ballon, coupe, passe, lay-up, X1 qui suit, retour. */
JEUX["ex-donne-va"].etapes = [
  { texte: "<b>1</b> au haut avec le ballon, défendue par <b>X1</b>. <b>2</b> sur l'aile.", att: { "1": [250, 330], "2": [420, 250] }, def: { "X1": [250, 290] } },
  { texte: "<b>1</b> passe à <b>2</b>.", ballon: 2 },
  { texte: "<b>1</b> fait tout de suite un pas vers le ballon, devant sa défenseuse.", att: { "1": [300, 305] } },
  { texte: "Puis elle coupe vers le panier. <b>X1</b> est en retard, derrière elle.", att: { "1": [290, 110] }, def: { "X1": [255, 185] } },
  { texte: "<b>2</b> lui redonne le ballon.", ballon: 1 },
  { texte: "Lay-up ! <b>X1</b> arrive trop tard.", att: { "1": [272, 70] }, def: { "X1": [250, 120] }, tir: true },
  { texte: "<b>1</b> prend son rebond et ressort au haut en dribble. <b>X1</b> revient devant elle : on recommence.", att: { "1": [330, 330] }, def: { "X1": [310, 295] } }
];

/* ex-tt-huit : chaque étape faisait la passe et la course en même temps, et les joueuses se rentraient dedans
   (1 sur 2, 1 sur 3). Le huit se fait en 2 temps : celle qui reçoit coupe vers le milieu, puis la passeuse court derrière elle.
   On ajoute aussi le retour vers l'autre panier. */
JEUX["ex-tt-huit"].etapes = [
  { texte: "<b>1</b> au milieu avec le ballon, <b>2</b> à gauche, <b>3</b> à droite, sur la ligne de fond.", att: { "1": [250, 925], "2": [90, 925], "3": [410, 925] } },
  { texte: "<b>3</b> coupe vers le milieu : <b>1</b> lui passe. <b>2</b> court dans son couloir.", att: { "3": [320, 810], "1": [250, 900], "2": [95, 820] }, ballon: 3 },
  { texte: "<b>1</b> court derrière <b>3</b>, vers le couloir de droite.", att: { "1": [410, 760], "2": [100, 700] } },
  { texte: "<b>2</b> coupe vers le milieu : <b>3</b> lui passe. Le ballon ne touche pas le sol.", att: { "2": [200, 650], "1": [410, 650] }, ballon: 2 },
  { texte: "<b>3</b> court derrière <b>2</b>, vers le couloir de gauche.", att: { "3": [90, 600], "1": [410, 560] } },
  { texte: "<b>1</b> coupe vers le milieu : <b>2</b> lui passe.", att: { "1": [300, 500], "3": [95, 480] }, ballon: 1 },
  { texte: "<b>2</b> court derrière <b>1</b>, vers le couloir de droite.", att: { "2": [410, 440] } },
  { texte: "<b>3</b> coupe vers le milieu : <b>1</b> lui passe.", att: { "3": [200, 370], "2": [410, 360] }, ballon: 3 },
  { texte: "<b>1</b> court derrière <b>3</b>, vers le couloir de gauche.", att: { "1": [90, 320] } },
  { texte: "<b>2</b> coupe vers le panier : <b>3</b> lui passe.", att: { "2": [310, 190], "1": [95, 200] }, ballon: 2 },
  { texte: "<b>2</b> finit par un lay-up.", att: { "2": [275, 72] }, tir: true },
  { texte: "Retour : <b>2</b> prend son rebond au milieu, <b>1</b> et <b>3</b> vont sur les côtés. On refait le huit vers l'autre panier.", att: { "2": [250, 100], "1": [90, 130], "3": [410, 130] } }
];

/* ex-shell, étape 3 : X2 « refuse le retour » mais elle est loin de la ligne de passe entre 2 et 4.
   On la met entre 2 et le ballon. */
JEUX["ex-shell"].etapes[2].def["X2"] = [350, 290];
/* ex-shell, étape 4 : rien ne bouge. On montre la passe suivante (4 redonne à 2) et toute la défense qui se replace. */
JEUX["ex-shell"].etapes[3] = { texte: "<b>4</b> redonne à <b>2</b> : les défenseuses bougent pendant que le ballon est en l'air, et elles parlent : « ballon ! », « aide ! ». On continue, puis on change les rôles.", ballon: 2, def: { "X1": [210, 280], "X2": [320, 285], "X3": [200, 140], "X4": [400, 200] } };

/* ex-closeout, après l'étape 4 : pas de retour au départ. On ajoute le ballon rendu au coach, puis chacune à sa place. */
JEUX["ex-closeout"].etapes.push(
  { texte: "<b>1</b> redonne le ballon au coach.", ballon: "C" },
  { texte: "<b>X1</b> retourne sous le panier et <b>1</b> revient sur l'aile. On recommence, puis on change de rôle.", att: { "1": [420, 240] }, def: { "X1": [270, 70] } }
);

/* ex-pick-roll : à l'étape 3, 1 traverse la poseuse d'écran (5) ; X1 ne se replace jamais et X5 ne revient pas sur 5.
   Tableau remplacé : on frôle l'écran, on attaque, roule, passe, lay-up avec la défense qui suit. */
JEUX["ex-pick-roll"].etapes = [
  { texte: "<b>1</b> au haut avec le ballon, défendue par <b>X1</b>. <b>5</b> au coude, défendue par <b>X5</b>.", att: { "1": [250, 330], "5": [320, 200] }, def: { "X1": [250, 295], "X5": [315, 165] } },
  { texte: "<b>5</b> monte poser l'écran sur le côté de <b>X1</b>, immobile.", att: { "5": [285, 300] }, def: { "X5": [300, 255] } },
  { texte: "<b>1</b> passe tout près de l'écran, épaule contre épaule : <b>X1</b> est bloquée.", att: { "1": [318, 340] }, def: { "X1": [258, 318] } },
  { texte: "<b>1</b> attaque le panier. <b>X5</b> sort pour l'arrêter.", att: { "1": [338, 248] }, def: { "X5": [328, 212] } },
  { texte: "<b>5</b> roule vers le panier : <b>1</b> lui passe (passe dans la poche). <b>X1</b> revient sur <b>1</b>.", att: { "5": [270, 120] }, def: { "X1": [310, 282] }, ballon: 5 },
  { texte: "Lay-up de <b>5</b>. <b>X5</b> essaie de revenir, trop tard.", att: { "5": [262, 75] }, def: { "X5": [292, 140] }, tir: true }
];

/* ex-ecran-bas : à l'étape 3, 4 et X4 passent à travers la poseuse d'écran (3) : X4 n'est pas « bloquée ».
   Tableau remplacé : 4 contourne l'écran, X4 reste bloquée puis contourne, et sort trop tard sur le tir. */
JEUX["ex-ecran-bas"].etapes = [
  { texte: "<b>1</b> au haut avec le ballon. <b>3</b> sur l'aile, <b>4</b> au poste bas défendue par <b>X4</b>.", att: { "1": [250, 330], "3": [420, 250], "4": [330, 90] }, def: { "X4": [320, 120] } },
  { texte: "<b>3</b> descend poser un écran sur <b>X4</b>.", att: { "3": [345, 140] } },
  { texte: "<b>4</b> monte en frôlant l'écran. <b>X4</b> est bloquée derrière <b>3</b>.", att: { "4": [385, 140] }, def: { "X4": [315, 125] } },
  { texte: "<b>4</b> continue vers l'aile, les mains prêtes.", att: { "4": [430, 250] } },
  { texte: "<b>1</b> passe à <b>4</b>. <b>X4</b> doit faire le tour de l'écran.", ballon: 4, def: { "X4": [320, 185] } },
  { texte: "Tir ! <b>X4</b> arrive trop tard.", def: { "X4": [400, 225] }, tir: true }
];

/* ex-singe, étape 4 : on ne sait pas qui va au milieu quand X1 touche le ballon. */
JEUX["ex-singe"].etapes[3].texte = "Si <b>X1</b> touche le ballon, elle prend la place de celle qui a fait la passe. Celle-ci va au milieu.";

/* ex-tt-navette, étapes 4 à 8 : le texte dit « et retour » alors que le dessin fait seulement l'aller,
   et le dernier retour manque. On remet un texte par trajet et on ajoute le dernier retour. */
JEUX["ex-tt-navette"].etapes[3].texte = "Sprint jusqu'à la ligne du milieu, on touche la ligne…";
JEUX["ex-tt-navette"].etapes[4].texte = "…et retour à la ligne de fond.";
JEUX["ex-tt-navette"].etapes[5].texte = "Sprint jusqu'à l'autre ligne des lancers francs, on touche la ligne…";
JEUX["ex-tt-navette"].etapes[6].texte = "…et retour.";
JEUX["ex-tt-navette"].etapes[7].texte = "Dernier sprint jusqu'au bout du terrain, on touche la ligne…";
JEUX["ex-tt-navette"].etapes.push({ texte: "…et retour à la ligne de fond. Repos 1 minute.", att: { "1": [250, 930] } });

/* ex-agilite : les cônes sont à 100 l'un de l'autre (environ 3 m) alors que le texte dit 5 m.
   Le 5-10-5 se fait en verges (5 verges = environ 4,5 m) : on écarte les cônes à 150. */
JEUX["ex-agilite"].cones = [[100, 300], [250, 300], [400, 300]];
JEUX["ex-agilite"].resume = "Trois cônes à environ 5 mètres : droite, gauche, retour au milieu, le plus vite possible.";
JEUX["ex-agilite"].etapes[1].att = { "1": [395, 320] };
JEUX["ex-agilite"].etapes[2].att = { "1": [105, 320] };

/* ex-penetre-passe : 2 est dans le coin mais en dedans de la ligne à 3 points (x 455) alors que le texte dit « tir à 3 points » ;
   à l'étape 2, 1 traverse X1 ; X2 ne ressort pas sur la tireuse. Tableau remplacé. */
JEUX["ex-penetre-passe"].etapes = [
  { texte: "<b>1</b> au haut avec le ballon, défendue par <b>X1</b>. <b>2</b> dans le coin, derrière la ligne à 3 points. <b>X2</b> défend <b>2</b>.", att: { "1": [250, 330], "2": [482, 60] }, def: { "X1": [250, 295], "X2": [440, 85] } },
  { texte: "<b>1</b> attaque à droite de <b>X1</b>, avec un grand premier pas.", att: { "1": [298, 288] }, def: { "X1": [262, 280] } },
  { texte: "<b>1</b> pénètre vers le panier : <b>X1</b> est battue, derrière elle.", att: { "1": [300, 160] }, def: { "X1": [275, 215] } },
  { texte: "<b>X2</b> vient aider : elle laisse <b>2</b> seule.", def: { "X2": [325, 120] } },
  { texte: "<b>1</b> passe dans le coin à <b>2</b>.", ballon: 2 },
  { texte: "Tir à 3 points. <b>X2</b> ressort, mais trop tard.", def: { "X2": [445, 85] }, tir: true }
];

/* ex-drop-step : le texte dit que X5 est « du côté du milieu », mais elle est juste derrière 5 ;
   à l'étape 3, 5 et X5 se traversent. Tableau remplacé : X5 côté milieu, 5 pivote côté ligne de fond, puis finit. */
JEUX["ex-drop-step"].etapes = [
  { texte: "<b>5</b> au poste bas, dos au panier, assise sur <b>X5</b>. <b>X5</b> est du côté du milieu. <b>2</b> sur l'aile avec le ballon.", att: { "2": [420, 240], "5": [330, 110] }, def: { "X5": [305, 98] }, ballon: 2 },
  { texte: "<b>5</b> montre la cible loin de <b>X5</b>. <b>2</b> lui passe.", ballon: 5 },
  { texte: "<b>5</b> sent <b>X5</b> du côté du milieu : elle pivote et fait un grand pas vers la ligne de fond, vers le panier.", att: { "5": [352, 78] } },
  { texte: "Un dribble, ballon protégé, et elle finit. <b>X5</b> arrive trop tard.", att: { "5": [288, 60] }, def: { "X5": [290, 98] }, tir: true }
];

/* ex-handoff : à l'étape 2, 2 traverse X2 et le dessin ne montre pas « puis remonte » ; à l'étape 3, 2 passe à travers 5.
   Tableau remplacé : descend, remonte, croisement épaule contre épaule, X2 bloquée par 5. */
JEUX["ex-handoff"].etapes = [
  { texte: "<b>5</b> au haut avec le ballon, <b>2</b> sur l'aile défendue par <b>X2</b>.", att: { "2": [420, 260], "5": [250, 320] }, def: { "X2": [400, 235] }, ballon: 5 },
  { texte: "<b>5</b> dribble vers <b>2</b>. <b>2</b> descend un peu vers le panier, <b>X2</b> la suit.", att: { "5": [315, 305], "2": [432, 195] }, def: { "X2": [410, 178] } },
  { texte: "<b>2</b> remonte vite vers <b>5</b>.", att: { "2": [400, 312], "5": [355, 295] }, def: { "X2": [390, 272] } },
  { texte: "Elles se croisent : <b>5</b> donne le ballon de la main à la main et reste comme un écran sur <b>X2</b>.", att: { "2": [315, 332], "5": [360, 292] }, def: { "X2": [378, 266] }, ballon: 2 },
  { texte: "<b>2</b> est libre : tir ou attaque du panier.", att: { "2": [300, 322] }, tir: true }
];

/* ex-flare : à l'étape 3, X2 passe à travers la poseuse d'écran (5) au lieu d'être bloquée, et reste collée sur elle ensuite.
   On la laisse bloquée, puis elle fait le tour de l'écran et sort trop tard. */
JEUX["ex-flare"].etapes[2].def = { "X2": [230, 296] };
JEUX["ex-flare"].etapes[3].texte = "<b>1</b> fait une passe transversale à <b>2</b>. <b>X2</b> doit faire le tour de l'écran.";
JEUX["ex-flare"].etapes[3].def = { "X2": [240, 332] };
JEUX["ex-flare"].etapes[4].texte = "Tir à 3 points : <b>X2</b> arrive trop tard.";
JEUX["ex-flare"].etapes[4].def = { "X2": [370, 280] };

/* ex-backdoor, étape 5 : X2 reste plantée sur l'aile ; la défense va au bout de son mouvement. */
JEUX["ex-backdoor"].etapes[4].texte = "Lay-up. <b>X2</b> se retourne trop tard.";
JEUX["ex-backdoor"].etapes[4].def = { "X2": [310, 145] };

/* ex-p1-piege, étape 4 : 2 se démarque ET reçoit la passe dans la même étape. On sépare en deux étapes. */
JEUX["ex-p1-piege"].etapes.splice(3, 1,
  { texte: "<b>2</b> s'éloigne du piège et montre ses mains.", att: { "2": [340, 405] } },
  { texte: "<b>1</b> lui passe vite, hors du piège.", ballon: 2 }
);

/* ====== Réparations des dessins 2D : paquet 2 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 2 */
/* ex-mikan : OK */
/* ex-coupe-v : OK */
/* ex-cercle-blocage : OK */
/* ex-1c1-aile : OK */
/* ex-p1-penetre-coin : OK */
/* ex-p2-tir-ecran : OK */
/* ex-p2-mouvement : OK */
/* ex-p2-defendre : OK */
/* ex-p5-position : OK */
/* ex-p5-crochet : OK */

/* ex-p2-feinte, étapes 3-4 : 2 partait en reculant (loin du panier) et X2 courait vers l'extérieur. Maintenant 2 passe à côté de X2 qui retombe, puis X2 est en retard sur le tir. */
JEUX["ex-p2-feinte"].etapes[2].att = { "2": [350, 245] };
JEUX["ex-p2-feinte"].etapes[2].def = { "X2": [398, 215] };
JEUX["ex-p2-feinte"].etapes[3].def = { "X2": [340, 210] };

/* ex-p3-triple, étapes 4-5 : 3 dribblait droit à travers X3. Elle part maintenant par la ligne de fond, X3 battue derrière elle. */
JEUX["ex-p3-triple"].etapes[3].att = { "3": [95, 100] };
JEUX["ex-p3-triple"].etapes[3].def = { "X3": [125, 165] };

/* ex-p3-coupe, étapes 3-4 : X3 restait dans la ligne de passe et 1 bougeait sans que le texte le dise. X3 est battue sur son côté, puis court derrière 3. */
JEUX["ex-p3-coupe"].etapes[2].def = { "X3": [165, 215] };
delete JEUX["ex-p3-coupe"].etapes[3].att;
JEUX["ex-p3-coupe"].etapes[3].def = { "X3": [180, 175] };

/* ex-p3-aile-ca : grands sauts (plus de 300 unités). Le sprint est coupé en plus d'étapes. */
JEUX["ex-p3-aile-ca"].etapes = [
  { texte: "<b>5</b> a pris le rebond. <b>1</b> se démarque, <b>3</b> est prête à courir.", att: { "1": [400, 800], "3": [110, 810], "5": [260, 850] }, def: {}, ballon: 5 },
  { texte: "Première passe à <b>1</b>. <b>3</b> sprinte large, près de la ligne de côté.", att: { "3": [35, 640] }, ballon: 1 },
  { texte: "<b>1</b> avance au milieu en dribble. <b>3</b> reste large, près de la ligne.", att: { "1": [330, 600], "3": [35, 450] } },
  { texte: "<b>1</b> passe le milieu du terrain. <b>3</b> reste large jusqu'à la ligne à 3 points.", att: { "1": [270, 390], "3": [45, 235] } },
  { texte: "<b>3</b> coupe vers le panier et reçoit dans sa course.", att: { "3": [180, 110] }, ballon: 3 },
  { texte: "Lay-up. On revient par l'autre côté.", att: { "3": [222, 75] }, tir: true }
];

/* ex-p3-aide, étapes 2-4 : 2 passait à travers X2. 2 bat X2 par la ligne de fond ; X3 vient se placer entre 2 et le panier. */
JEUX["ex-p3-aide"].etapes[1].texte = "<b>2</b> bat <b>X2</b> par la ligne de fond : <b>X3</b> sort l'arrêter avant le panier.";
JEUX["ex-p3-aide"].etapes[1].att = { "2": [400, 115] };
JEUX["ex-p3-aide"].etapes[1].def = { "X2": [385, 175], "X3": [355, 95] };
JEUX["ex-p3-aide"].etapes[2].def = { "X3": [240, 135] };

/* ex-p4-pick-pop, étape 3 : 1 et X1 passaient à travers 4 (l'écran). 1 frôle l'écran, X1 passe par-dessus, X4 suit 1. */
JEUX["ex-p4-pick-pop"].etapes[2].att = { "1": [130, 335] };
JEUX["ex-p4-pick-pop"].etapes[2].def = { "X1": [180, 362], "X4": [160, 295] };

/* ex-p4-haut-bas, étapes 1-3 : 4 passait à travers X4, puis 5 et X5 se traversaient. X4 et X5 partent derrière (côté panier) : 4 monte sans la toucher, 5 garde X5 dans son dos. */
JEUX["ex-p4-haut-bas"].etapes[0].def = { "X4": [190, 90], "X5": [330, 85] };
JEUX["ex-p4-haut-bas"].etapes[1].def = { "X4": [230, 155] };
JEUX["ex-p4-haut-bas"].etapes[2].att = { "5": [300, 95] };
JEUX["ex-p4-haut-bas"].etapes[2].def = { "X5": [332, 70] };

/* ex-p4-milieu-zone, étapes 4-5 : la passe de 4 à 5 passait sur X5. 5 glisse un peu plus à droite. */
JEUX["ex-p4-milieu-zone"].etapes[3].def = { ...JEUX["ex-p4-milieu-zone"].etapes[3].def, "X5": [240, 150] };
JEUX["ex-p4-milieu-zone"].etapes[4].att = { "5": [315, 85] };

/* ex-p4-rebond-sortie, étapes 6 à 9 : 4 passait à travers X4, et grands sauts (300 à 400 unités). Contre-attaque coupée en plus d'étapes. */
JEUX["ex-p4-rebond-sortie"].etapes.splice(5, 4,
  { texte: "<b>1</b> dribble vers le milieu. <b>4</b> sprinte dans le couloir de gauche. <b>X4</b> essaie de revenir.", att: { "1": [330, 600], "4": [110, 640] }, def: { "X4": [190, 640] } },
  { texte: "<b>1</b> passe le milieu du terrain. <b>4</b> reste large, dans le couloir de gauche.", att: { "1": [280, 400], "4": [80, 420] }, def: { "X4": [175, 450] } },
  { texte: "<b>1</b> s'arrête aux lancers francs. <b>4</b> continue vers le panier du haut.", att: { "1": [270, 230], "4": [95, 170] }, def: { "X4": [165, 310] } },
  { texte: "<b>1</b> passe à <b>4</b>, qui coupe au panier.", att: { "4": [195, 95] }, def: { "X4": [185, 200] }, ballon: 4 },
  { texte: "Lay-up de <b>4</b>. On repart de l'autre côté avec trois autres joueuses.", att: { "4": [225, 72] }, def: {}, tir: true }
);

/* ex-p5-roll, étape 3 : 1 et X1 passaient à travers 5 (l'écran). 1 frôle l'écran, X1 reste dans le dos de 5. */
JEUX["ex-p5-roll"].etapes[2].att = { "1": [125, 335] };
JEUX["ex-p5-roll"].etapes[2].def = { "X1": [185, 362], "X5": [115, 280] };

/* ====== Réparations des dessins 2D : paquet 3 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 3 */

/* ex-p5-proteger, étape 3 : le texte ne disait pas que 1 tire ni qui saute. Fiche au féminin. */
JEUX["ex-p5-proteger"].etapes[2].texte = "<b>1</b> tire. <b>X5</b> saute droit, bras en haut, sans frapper.";
JEUX["ex-p5-proteger"].fiche.facile = "L'attaquante avance à demi-vitesse.";
JEUX["ex-p5-proteger"].fiche.dur = "L'attaquante peut aussi passer à 5.";

/* ex-j-bataille : textes au masculin ; étape 2, 2 recule sans que ce soit dit ; étape 3, 1 bouge sans que ce soit dit.
   Note : chaque joueuse a un ballon, le dessin n'en montre qu'un (jeux.html ne sait pas en montrer deux). */
JEUX["ex-j-bataille"].resume = "Deux par deux, chacune dribble son ballon et essaie de toucher le genou de l'autre. Un point par touche, on change de partenaire chaque minute.";
JEUX["ex-j-bataille"].etapes[0].texte = "<b>1</b> et <b>2</b> face à face. Chacune a un ballon et dribble.";
JEUX["ex-j-bataille"].etapes[1].texte = "<b>1</b> attaque : elle avance la main libre vers le genou de <b>2</b>. <b>2</b> recule.";
JEUX["ex-j-bataille"].etapes[2].texte = "<b>2</b> garde son dribble et contourne <b>1</b>. <b>1</b> la suit.";
JEUX["ex-j-bataille"].etapes[3].texte = "<b>1</b> touche le genou de <b>2</b> : un point. Après une minute, on change de partenaire.";

/* ex-j-dernier : textes au masculin (« Tous », « le dernier », « Ceux qui sortent »). Note : un seul ballon dessiné. */
JEUX["ex-j-dernier"].titre = "Dernière dribbleuse";
JEUX["ex-j-dernier"].etapes[0].texte = "Toutes à l'intérieur de la ligne de 3 points, chacune avec son ballon.";
JEUX["ex-j-dernier"].etapes[4].texte = "<b>1</b> et <b>4</b> perdent leur ballon et sortent. Il reste <b>2</b> et <b>3</b> : la dernière qui dribble gagne.";
JEUX["ex-j-dernier"].fiche.erreur = "Celles qui sortent attendent sans rien faire : donne-leur un dribble à pratiquer.";

/* ex-j-evasion : textes au masculin. Dessin correct. Note : un seul ballon dessiné. */
JEUX["ex-j-evasion"].resume = "Les dribbleuses partent de la raquette et doivent passer la ligne de 3 points. Les défenseuses glissent devant elles, sans voler le ballon.";
JEUX["ex-j-evasion"].etapes[0].texte = "<b>1</b>, <b>2</b> et <b>3</b> dans la raquette, chacune avec un ballon. Les défenseuses sur la ligne de 3 points.";
JEUX["ex-j-evasion"].etapes[1].texte = "<b>1</b> part à gauche. <b>X1</b> glisse devant elle.";
JEUX["ex-j-evasion"].etapes[3].texte = "Elle accélère et passe la ligne : elle est libre !";
JEUX["ex-j-evasion"].etapes[4].texte = "<b>1</b> est sortie : elle revient au milieu. Une dribbleuse touchée pose son ballon et devient défenseuse. On continue jusqu'à la dernière dribbleuse.";
JEUX["ex-j-evasion"].fiche.erreur = "Foncer dans la défenseuse sans changer de direction.";
JEUX["ex-j-evasion"].fiche.facile = "Moins de défenseuses.";

/* ex-j-pret : étape 4, « 3 tourne le dos à son tour » mais 3 ne bougeait pas ; étape 5, le ballon revenait à 1 sans passe
   et X1 faisait un grand saut (288). Maintenant : 3 devient la passeuse, X1 couvre 1, 3 passe à 2. Textes au féminin. */
JEUX["ex-j-pret"].titre = "Qui est prête ?";
JEUX["ex-j-pret"].resume = "La passeuse a le dos tourné. Elle saute, se retourne et passe à la coéquipière qui la regarde avec les mains prêtes.";
JEUX["ex-j-pret"].court = "Mains prêtes et yeux sur la passeuse : c'est toi qui reçois.";
JEUX["ex-j-pret"].fiche.erreur = "Passer avant d'avoir vu les mains de la coéquipière.";
JEUX["ex-j-pret"].fiche.facile = "La receveuse dit « ici ! ».";
JEUX["ex-j-pret"].fiche.dur = "Une quatrième joueuse défend l'une des deux.";
JEUX["ex-j-pret"].etapes[1].texte = "Sans parler, <b>2</b> et <b>3</b> décident qui sera prête. C'est <b>3</b> : elle lève les mains et regarde <b>1</b>.";
JEUX["ex-j-pret"].etapes[3] = { texte: "On tourne : <b>3</b> devient la passeuse, dos tourné. <b>1</b> prend une place de receveuse.", att: { "3": [250, 310], "1": [390, 240] }, def: {} };
JEUX["ex-j-pret"].etapes[4] = { texte: "Plus dur : <b>X1</b> entre et couvre <b>1</b>. <b>3</b> passe donc à l'autre, <b>2</b>.", att: {}, def: { "X1": [360, 258] }, ballon: 2 };

/* ex-j-tir-passe : textes au masculin. Dessin correct. */
JEUX["ex-j-tir-passe"].resume = "Deux tireuses et une défenseuse. Libre, on tire. Si la défenseuse arrive, on fait la passe de plus.";
JEUX["ex-j-tir-passe"].court = "Libre : je tire. Elle arrive : je passe.";
JEUX["ex-j-tir-passe"].fiche.facile = "La défenseuse part de plus loin.";
JEUX["ex-j-tir-passe"].etapes[0].texte = "<b>1</b> et <b>2</b> aux coins de la ligne des lancers francs. <b>X1</b>, sous le panier, lance le ballon à <b>1</b>, puis court.";
JEUX["ex-j-tir-passe"].etapes[2].texte = "<b>1</b> n'est pas libre : elle fait la passe de plus à <b>2</b>.";
JEUX["ex-j-tir-passe"].etapes[3].texte = "<b>2</b> est libre : elle tire tout de suite.";
JEUX["ex-j-tir-passe"].etapes[4].texte = "On change de défenseuse. La décision doit être rapide : tirer ou passer, sans dribble.";

/* ex-j-3c1 : résumé et fiche au masculin. Dessin correct. */
JEUX["ex-j-3c1"].resume = "Une joueuse attaque le panier, les deux autres trouvent l'espace libre. La défenseuse en couvre une : la passe va à l'autre.";
JEUX["ex-j-3c1"].court = "J'attaque, je regarde la défenseuse, je passe à l'autre.";
JEUX["ex-j-3c1"].fiche.facile = "La défenseuse annonce qui elle couvre.";
JEUX["ex-j-3c1"].fiche.dur = "Ajouter une deuxième, puis une troisième défenseuse.";
JEUX["ex-j-3c1"].etapes[2].texte = "<b>2</b> attaque le panier. <b>1</b> et <b>3</b> bougent pour rester visibles : <b>3</b> glisse au coin, <b>1</b> glisse vers la droite.";

/* ex-j-remplace, étape 3 : 1 coupait en passant à travers X1 (même ligne). X1 recule vers le ballon à la passe,
   puis suit 1 du côté du ballon. Étape 4 : X1 part de sa nouvelle place. Textes au féminin. */
JEUX["ex-j-remplace"].resume = "À trois contre trois : on passe, on coupe au panier, une coéquipière prend la place. Au sifflet, on joue pour vrai.";
JEUX["ex-j-remplace"].fiche.facile = "À trois, sans défenseuse.";
JEUX["ex-j-remplace"].etapes[0].texte = "<b>1</b> en haut avec le ballon. Les défenseuses suivent, sans voler le ballon.";
JEUX["ex-j-remplace"].etapes[1] = { texte: "<b>1</b> passe à <b>2</b>. <b>X1</b> recule vers le ballon.", att: {}, def: { "X1": [285, 265] }, ballon: 2 };
JEUX["ex-j-remplace"].etapes[2] = { texte: "<b>1</b> coupe au panier, mains prêtes. <b>X1</b> la suit, du côté du ballon.", att: { "1": [255, 105] }, def: { "X1": [285, 150] } };

/* ex-j-3c2-2c1 : sauts de 500 et 430 (couper en 2) ; le tir de 2 n'était pas dessiné ; la passe et le panier étaient dits
   à l'étape 6 mais le tir était à l'étape 7 ; passe de 5 à 4 à travers 2. Tableau remplacé, même logique. */
JEUX["ex-j-3c2-2c1"].resume = "Trois attaquent contre deux. Ensuite, les deux défenseuses repartent dans l'autre sens contre celle qui a tiré.";
JEUX["ex-j-3c2-2c1"].fiche.erreur = "La tireuse regarde son tir au lieu de revenir défendre.";
JEUX["ex-j-3c2-2c1"].etapes = [
  { texte: "<b>1</b>, <b>2</b> et <b>3</b> partent d'en haut. <b>4</b> et <b>5</b> défendent le panier du bas.", att: { "1": [250, 120], "2": [430, 120], "3": [70, 120], "4": [250, 690], "5": [250, 820] }, def: {}, ballon: 1 },
  { texte: "Attaque rapide : <b>1</b> dribble au milieu, <b>2</b> et <b>3</b> courent bien écartées.", att: { "1": [250, 370], "2": [430, 380], "3": [70, 380] }, def: {} },
  { texte: "Elles arrivent à 3 contre 2.", att: { "1": [250, 620], "2": [430, 640], "3": [70, 640] }, def: {} },
  { texte: "<b>4</b> sort sur <b>1</b>, qui passe à <b>2</b>. <b>5</b> glisse vers <b>2</b>.", att: { "2": [400, 790], "4": [255, 655], "5": [330, 830] }, def: {}, ballon: 2 },
  { texte: "<b>2</b> tire. Un seul tir permis.", att: {}, def: {}, tir: "bas" },
  { texte: "<b>5</b> prend le ballon et <b>4</b> part en courant : elles attaquent en haut. <b>2</b> revient vite défendre.", att: { "2": [300, 560], "4": [160, 560], "5": [330, 660] }, def: {}, ballon: 5 },
  { texte: "Elles traversent le terrain. <b>2</b> court pour arriver avant elles.", att: { "2": [285, 350], "4": [150, 380], "5": [338, 445] }, def: {} },
  { texte: "2 contre 1 : seule <b>2</b> est revenue défendre.", att: { "2": [270, 140], "4": [140, 200], "5": [345, 230] }, def: {} },
  { texte: "<b>2</b> va sur <b>5</b> : <b>5</b> passe à <b>4</b>. <b>1</b> et <b>3</b> sont restées en bas : ce sont les prochaines défenseuses.", att: { "2": [335, 195], "4": [180, 115] }, def: {}, ballon: 4 },
  { texte: "<b>4</b> tire et marque. Trois nouvelles joueuses partent.", att: {}, def: {}, tir: true }
];

/* ex-j-shell-vrai : étape 1, X4 était en aide alors que 4 est à une passe du ballon (elle doit couper la passe) ;
   étape 6, 4 passait à travers X4, et le texte parle de rebond sans tir. Textes au féminin. */
JEUX["ex-j-shell-vrai"].etapes[0].texte = "Quatre attaquantes écartées, quatre défenseuses. Pas d'écran : seulement passes et coupes.";
JEUX["ex-j-shell-vrai"].etapes[0].def = { ...JEUX["ex-j-shell-vrai"].etapes[0].def, "X4": [95, 160] };
JEUX["ex-j-shell-vrai"].etapes[5] = { texte: "<b>4</b> attaque et tire, <b>X3</b> aide. Tout le monde bloque au rebond. On change d'équipe à chaque attaque.", att: { "4": [120, 95] }, def: { "X4": [140, 80], "X3": [165, 85] }, tir: true };

/* ex-j-retard, étape 2 : X2 faisait un saut de 287 jusqu'à la ligne du milieu. Coupé en 2. Étape 3 : X1 n'était pas
   entre 2 et le panier. Textes au féminin. */
JEUX["ex-j-retard"].resume = "La défenseuse de la joueuse qui reçoit doit aller toucher la ligne du milieu. Les autres défendent à 2 contre 3 en attendant.";
JEUX["ex-j-retard"].court = "On attaque vite, avant qu'elle revienne.";
JEUX["ex-j-retard"].fiche.facile = "La défenseuse fait aussi un tour sur elle-même avant de revenir.";
JEUX["ex-j-retard"].fiche.dur = "3 dribbles maximum par joueuse.";
JEUX["ex-j-retard"].etapes = [
  JEUX["ex-j-retard"].etapes[0],
  { texte: "Le coach passe à <b>2</b>. Sa défenseuse, <b>X2</b>, part toucher la ligne du milieu.", att: {}, def: { "X2": [365, 330] }, ballon: 2 },
  { texte: "<b>X2</b> touche la ligne. 3 contre 2 : <b>2</b> attaque tout de suite. <b>X1</b> vient l'arrêter.", att: { "2": [335, 160] }, def: { "X2": [375, 455], "X1": [318, 135], "X3": [195, 125] } },
  { texte: "<b>2</b> passe à <b>1</b>, qui est libre. <b>X2</b> revient en courant.", att: { "1": [255, 250] }, def: { "X2": [330, 320] }, ballon: 1 },
  { texte: "<b>1</b> tire avant le retour de <b>X2</b>. La première équipe à 5 paniers gagne.", att: {}, def: { "X2": [290, 270] }, tir: true }
];

/* ex-j-50, étape 3 : 1 coupait à travers X1. X1 recule vers le ballon à la passe, puis suit 1 côté panier. */
JEUX["ex-j-50"].fiche.dur = "Interdit de redonner à celle qui vient de passer.";
JEUX["ex-j-50"].etapes[1].texte = "Un ! <b>2</b> se démarque et reçoit. <b>X1</b> recule vers le ballon.";
JEUX["ex-j-50"].etapes[1].def = { "X1": [285, 265] };
JEUX["ex-j-50"].etapes[2].def = { ...JEUX["ex-j-50"].etapes[2].def, "X1": [220, 115] };

/* ex-j-numeros : les textes disaient « chaque joueuse a un numéro, le coach crie trois numéros » alors que le résumé et la
   fiche disent « chaque équipe a un numéro, le coach en crie deux » : textes remis comme le résumé. Le ballon était à 1
   avant qu'elle l'attrape ; sauts de 279 à 296 et trajets qui se croisent : départs remis en ordre (chaque équipe court
   vers son côté). Étape 4 : 2 coupait à travers X2 ; la passe et l'attaque sont maintenant 2 étapes. */
JEUX["ex-j-numeros"].resume = "Chaque équipe de trois a un numéro. Le coach lance le ballon et crie deux numéros. La première qui l'attrape met son équipe en attaque.";
JEUX["ex-j-numeros"].fiche.erreur = "Tout le monde court au ballon sans se placer.";
JEUX["ex-j-numeros"].etapes = [
  { texte: "Les équipes de trois attendent sur la ligne du fond. Chaque équipe a un numéro. Le coach <b>C</b> a le ballon.", att: { "3": [60, 18], "1": [100, 18], "2": [140, 18], "C": [250, 400] }, def: { "X3": [360, 18], "X1": [400, 18], "X2": [440, 18] }, ballon: "C" },
  { texte: "Le coach crie deux numéros et lance le ballon. Les deux équipes appelées courent ; les autres attendent.", att: { "1": [180, 200], "2": [250, 140], "3": [90, 130] }, def: { "X1": [330, 210], "X2": [420, 120], "X3": [290, 100] } },
  { texte: "<b>1</b> l'attrape en premier : son équipe attaque, l'autre défend.", att: { "1": [250, 310], "2": [415, 215], "3": [85, 215] }, def: { "X1": [250, 272], "X2": [380, 190], "X3": [120, 190] }, ballon: 1 },
  { texte: "3 contre 3. <b>1</b> passe à <b>2</b>.", att: {}, def: {}, ballon: 2 },
  { texte: "<b>2</b> attaque le long de la ligne de fond. <b>X2</b> la suit.", att: { "2": [440, 110] }, def: { "X2": [410, 130] } },
  { texte: "<b>2</b> tire : un seul tir. Panier : un point. La première équipe à 5 gagne. Change les numéros des équipes.", att: {}, def: {}, tir: true }
];

/* ex-j-roi, étape 2 : 2 coupait à travers X2. Étape 4 : 4 et X1 se croisaient sur la même ligne (collision), X1 passait
   à travers 1. Coupé en 2 étapes : les perdantes sortent par les côtés, puis les équipes changent de terrain.
   Les longs trajets de l'étape 5 sont voulus (on change de bout de terrain). */
JEUX["ex-j-roi"].fiche.erreur = "Des équipes pas égales : change les joueuses au besoin.";
JEUX["ex-j-roi"].etapes = [
  JEUX["ex-j-roi"].etapes[0],
  { texte: "Match court sur le terrain du roi : <b>2</b> se démarque et reçoit.", att: { "2": [440, 120] }, def: { "X2": [405, 130] }, ballon: 2 },
  JEUX["ex-j-roi"].etapes[2],
  { texte: "Les perdantes du haut (<b>X1</b>, <b>X2</b>, <b>X3</b>) sortent par les côtés. Les rois (<b>1</b>, <b>2</b>, <b>3</b>) se placent en défense.", att: { "1": [250, 250], "2": [370, 170], "3": [130, 170] }, def: { "X1": [30, 350], "X2": [470, 330], "X3": [20, 140] } },
  { texte: "Les perdantes descendent jouer en bas. L'équipe qui mène en bas (<b>4</b>, <b>5</b>, <b>6</b>) monte affronter les rois.", att: { "4": [250, 290], "5": [410, 200], "6": [90, 200] }, def: { "X1": [250, 650], "X2": [410, 740], "X3": [90, 740] }, ballon: 4 },
  JEUX["ex-j-roi"].etapes[4]
];

/* ex-j-sans-dribble : étape 2, passe + coupe dans la même étape et 1 passait à travers X1 ; étape 3, 1 traversait X5 pour
   aller au coin droit ; étape 4, 4 coupait à travers X4 et la passe de 3 passait à travers X3. Tableau remplacé :
   1 remplit l'aile gauche laissée vide par 3 (passe, coupe et remplace), 4 coupe dans le dos de X4. */
JEUX["ex-j-sans-dribble"].etapes = [
  JEUX["ex-j-sans-dribble"].etapes[0],
  { texte: "<b>1</b> passe à <b>2</b>. <b>X1</b> recule vers le ballon.", att: {}, def: { "X1": [285, 265] }, ballon: 2 },
  { texte: "<b>1</b> coupe au panier. <b>X1</b> la suit, du côté du ballon.", att: { "1": [250, 110] }, def: { "X1": [280, 135] } },
  { texte: "<b>3</b> remplace <b>1</b> en haut. <b>1</b> sort à l'aile gauche, la place libre.", att: { "3": [250, 310], "1": [85, 215] }, def: { "X3": [265, 275], "X1": [120, 190] } },
  { texte: "<b>2</b> passe à <b>3</b>. <b>X4</b> monte pour couper la passe vers <b>4</b>.", att: {}, def: { "X4": [105, 105] }, ballon: 3 },
  { texte: "<b>4</b> voit le panier vide et coupe dans le dos de <b>X4</b>.", att: { "4": [205, 75] }, def: {} },
  { texte: "<b>3</b> passe à <b>4</b>, qui est libre.", att: {}, def: {}, ballon: 4 },
  { texte: "Panier ! Sans dribble, il faut bouger pour recevoir.", att: {}, def: {}, tir: true }
];

/* ex-j-4-passes : étape 4, la passe de 5 à 1 passait à travers X1 ; étape 5, X3 partait en aide sans raison au moment de
   la passe. Maintenant X3 aide quand le ballon va à l'intérieur (étape 3). Étape 6 au féminin. */
JEUX["ex-j-4-passes"].etapes[2].texte = "Deux : à l'intérieur. <b>X3</b> vient aider.";
JEUX["ex-j-4-passes"].etapes[2].def = { ...JEUX["ex-j-4-passes"].etapes[2].def, "X3": [165, 165] };
JEUX["ex-j-4-passes"].etapes[3].def = { "X1": [238, 268] };
JEUX["ex-j-4-passes"].etapes[4].def = {};
JEUX["ex-j-4-passes"].etapes[4].texte = "Quatre : de l'autre côté. <b>X3</b> est encore loin. Maintenant, on peut tirer.";
JEUX["ex-j-4-passes"].etapes[5].texte = "<b>3</b> est libre : elle tire. Si le tir n'est pas bon, on continue à passer.";

/* ex-r-defensif : dessin correct ; textes au masculin. */
JEUX["ex-r-defensif"].resume = "Un contre un près du panier. Le coach tire : on bloque sa joueuse, puis on prend le ballon. Trois rebonds de suite pour sortir.";
JEUX["ex-r-defensif"].court = "Je la touche, je la bloque, je prends le ballon.";
JEUX["ex-r-defensif"].fiche.erreur = "Regarder le ballon et oublier de toucher sa joueuse.";
JEUX["ex-r-defensif"].fiche.facile = "L'attaquante reste sur place.";
JEUX["ex-r-defensif"].etapes[1].texte = "Le coach tire. <b>1</b> fait un pas vers <b>X1</b> et la touche avec l'avant-bras, sans pousser.";
JEUX["ex-r-defensif"].etapes[2].texte = "<b>X1</b> veut contourner : <b>1</b> pivote, la garde dans son dos, saute et prend le ballon à deux mains.";

/* ex-r-offensif : dessin correct ; textes au masculin. */
JEUX["ex-r-offensif"].resume = "Une joueuse à l'aile doit contourner la défenseuse qui la bloque. Un tir raté tombe souvent du côté opposé.";
JEUX["ex-r-offensif"].fiche.facile = "La défenseuse reste immobile.";
JEUX["ex-r-offensif"].fiche.dur = "La défenseuse sait quand le tir part, pas l'attaquante.";
JEUX["ex-r-offensif"].etapes[0].texte = "Le coach <b>C</b> tire de la gauche. <b>1</b> est à l'aile droite, <b>X1</b> doit la bloquer.";
JEUX["ex-r-offensif"].etapes[1].texte = "<b>1</b> feinte vers le milieu. <b>X1</b> la suit.";
JEUX["ex-r-offensif"].etapes[3].texte = "Elle arrive la première du côté opposé au tir et prend le ballon.";
JEUX["ex-r-offensif"].etapes[4].texte = "Elle remonte tout de suite au panier. Ensuite, on change de rôle.";

/* ex-r-superman : dessin correct ; textes au masculin. */
JEUX["ex-r-superman"].resume = "Seule avec un ballon : on le lance contre la planche, on traverse la raquette et on l'attrape au plus haut. Dix fois sans l'échapper.";
JEUX["ex-r-superman"].etapes[1].texte = "Elle le lance haut contre la planche, pour qu'il tombe de l'autre côté.";
JEUX["ex-r-superman"].etapes[2].texte = "Elle traverse la raquette, attrape le ballon au plus haut, à deux mains, et retombe les deux pieds hors de la raquette.";
JEUX["ex-r-superman"].etapes[3].texte = "Elle le relance tout de suite contre la planche.";

/* ex-r-zone : dessin correct ; textes au masculin. */
JEUX["ex-r-zone"].resume = "Cinq en zone contre cinq. Au tir, chacune bloque l'attaquante la plus proche. Un point par rebond pour la défense, deux points pour l'attaque.";
JEUX["ex-r-zone"].court = "Je trouve une joueuse, je la bloque, puis le ballon.";
JEUX["ex-r-zone"].fiche.facile = "Les attaquantes marchent vers le panier.";
JEUX["ex-r-zone"].etapes[1].texte = "Le coach tire. Chacune trouve l'attaquante la plus proche. <b>X3</b> et <b>X4</b> bloquent les deux à l'intérieur.";
JEUX["ex-r-zone"].etapes[2].texte = "Les attaquantes foncent, mais elles sont bloquées. <b>X5</b> prend le rebond.";

/* ====== Réparations des dessins 2D : paquet 4 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 4 */

/* ex-d-poste, étape 4 : 2 remontait à l'aile sans que le texte le dise, et X5 passait à travers 5. Texte au féminin. */
(function () { const j = JEUX["ex-d-poste"];
  j.resume = "Un contre une près du panier. On gêne la passe en se plaçant devant ou sur le côté, et on bouge à chaque passe.";
  j.fiche.erreur = "Tendre le bras par-dessus l'attaquante au lieu de bouger ses pieds.";
  j.fiche.dur = "L'attaquante peut changer de côté de la raquette.";
  j.etapes[0].texte = "<b>1</b> a le ballon en haut. <b>X5</b> est sur le côté de <b>5</b>, un bras devant elle.";
  j.etapes[3].texte = "<b>2</b> remonte à l'aile et lobe le ballon : <b>5</b> reçoit quand même. <b>X5</b> se place derrière elle, mains hautes.";
  j.etapes[3].def = { "X5": [320, 80] };
})();

/* ex-d-pnr, étapes 3-4 : 1 frôlait 5, et X1 passait à travers 5 (l'écran). 1 contourne l'écran, X1 passe par-dessus, X5 sort devant 1 puis revient sur 5. */
(function () { const e = JEUX["ex-d-pnr"].etapes;
  e[2] = { texte: "<b>1</b> part en dribble autour de l'écran. <b>X5</b> sort fort devant elle. <b>X1</b> passe par-dessus l'écran.", att: { "1": [345, 320] }, def: { "X5": [338, 292], "X1": [295, 335] } };
  e[3] = { texte: "<b>X1</b> a rattrapé <b>1</b>. <b>X5</b> revient vite sur <b>5</b>, qui court au panier.", att: { "1": [370, 275], "5": [285, 150] }, def: { "X1": [355, 250], "X5": [310, 135] } };
})();

/* ex-d-repli, étapes 2-3 : 3 et X3 se traversaient, et grands sauts (jusqu'à 330 unités). Le retour en courant est coupé en 2 étapes. Texte au féminin. */
(function () { const j = JEUX["ex-d-repli"], e = j.etapes;
  j.fiche.erreur = "Courir vers sa joueuse au lieu du panier d'abord.";
  j.fiche.dur = "Celle qui avait le ballon touche la ligne du fond avant de revenir.";
  e[1].att["3"] = [90, 350];
  e[1].def["X3"] = [140, 370];
  e.splice(2, 0, { texte: "Tout le monde court vers l'autre panier. <b>X1</b> avance en dribble.", att: { "1": [250, 685], "2": [295, 548], "3": [110, 470], "4": [330, 390], "5": [170, 380] }, def: { "X1": [250, 505], "X2": [430, 515], "X3": [60, 500], "X4": [355, 320], "X5": [140, 315] } });
  e[3].texte = "La première (<b>1</b>) protège le panier. La deuxième (<b>2</b>) arrête le ballon.";
  e[4].texte = "Les autres trouvent chacune une joueuse, en parlant.";
})();

/* ex-d-rotation, étape 2 : 2 passait à travers X2. X2, battue, reste derrière. Texte au féminin. */
(function () { const j = JEUX["ex-d-rotation"], e = j.etapes;
  j.resume = "Quatre contre quatre. Une attaquante passe sa défenseuse : l'aide arrive, et toutes les autres tournent d'une place.";
  j.court = "Elle aide, je prends la sienne. Tout le monde tourne !";
  j.fiche.erreur = "Deux défenseuses vont sur la même attaquante.";
  e[0].texte = "<b>2</b> a le ballon. Chaque défenseuse voit son attaquante et le ballon.";
  e[1].att = { "2": [372, 190] };
  e[1].def = { "X2": [318, 232], "X3": [358, 152] };
})();

/* ex-v-sortie, étape 6 : grands sauts (385 et 434 unités). La course est coupée en 2 étapes. Texte au féminin. */
(function () { const j = JEUX["ex-v-sortie"], e = j.etapes;
  j.resume = "On prend le rebond, on se tourne vers l'extérieur et on passe à la meneuse, qui part en dribble. Puis on court.";
  j.fiche.facile = "Le coach lance le ballon à la rebondeuse.";
  j.fiche.dur = "Une défenseuse gêne la passe de sortie.";
  e[3].texte = "Elle regarde vers la ligne de côté, loin de la foule, et pivote. <b>1</b> s'écarte et appelle.";
  e.splice(5, 1,
    { texte: "<b>1</b> part en dribble vers le milieu. <b>5</b> court dans le couloir.", att: { "1": [360, 390], "5": [390, 300] }, def: {} },
    { texte: "Elles continuent jusqu'au milieu du terrain. On change de côté.", att: { "1": [270, 560], "5": [430, 500] }, def: {} });
})();

/* ex-v-zone : dessin OK. Texte au féminin seulement. */
(function () { const j = JEUX["ex-v-zone"];
  j.resume = "Cinq attaquantes autour d'une zone, sans dribble. On passe vite, puis on envoie le ballon par-dessus, de l'autre côté. Tir après 4 passes.";
  j.etapes[0].texte = "Cinq attaquantes bien écartées autour d'une zone 2-3. Pas de dribble.";
  j.etapes[5].texte = "<b>3</b> est libre : elle tire.";
})();

/* ex-v-onze, étapes 2 et 6 : grands sauts (315 à 527 unités). 1, 2, 3 partent plus près du milieu, et la remontée de X2, 4 et 5 est coupée en 2 étapes. Texte au féminin. */
(function () { const j = JEUX["ex-v-onze"], e = j.etapes;
  j.resume = "Onze joueuses, sans arrêt. Trois attaquent contre deux. Celle qui prend le ballon repart avec les deux qui attendent sur les côtés.";
  j.fiche.erreur = "Celles sur les côtés partent trop tard.";
  e[0].texte = "<b>1</b>, <b>2</b>, <b>3</b> attaquent en haut. Deux défenseuses à chaque panier, et deux joueuses sur les côtés de chaque moitié.";
  e[0].att["1"] = [250, 430]; e[0].att["2"] = [400, 440]; e[0].att["3"] = [100, 440];
  e[2].texte = "<b>1</b> passe à <b>2</b>. <b>X2</b> sort sur elle.";
  e.splice(5, 1,
    { texte: "<b>X2</b>, <b>4</b> et <b>5</b> remontent le terrain à trois.", att: { "4": [80, 570], "5": [420, 570] }, def: { "X2": [268, 358] } },
    { texte: "Elles attaquent à trois contre <b>X3</b> et <b>X4</b>. <b>6</b> et <b>7</b> attendent leur tour.", att: { "4": [100, 745], "5": [400, 745] }, def: { "X2": [250, 612], "X3": [250, 665] } });
})();

/* ex-v-2c2, étapes 2 à 6 : 1 coupait à travers X1, revenait à travers X1, et la passe finale passait sur X1. X1 saute vers le ballon, 1 coupe dans son dos ; X2 reste bloquée par l'écran ; 1 roule du côté libre. Texte au féminin. */
(function () { const e = JEUX["ex-v-2c2"].etapes;
  e[1] = { texte: "<b>1</b> passe à <b>2</b>. <b>X1</b> se décale vers le ballon.", def: { "X1": [292, 282] }, ballon: 2 };
  e[2] = { texte: "Donne et va : <b>1</b> coupe au panier. Si elle est libre, elle reçoit. Ici, <b>X1</b> reste entre elle et le panier.", att: { "1": [250, 110] }, def: { "X1": [275, 85] } };
  e[3] = { texte: "Pas libre ? <b>1</b> revient poser un écran sur <b>X2</b>.", att: { "1": [345, 208] }, def: { "X1": [318, 172] } };
  e[4] = { texte: "<b>2</b> passe l'écran en dribble : <b>X2</b> reste bloquée. <b>X1</b> doit aider sur <b>2</b> : <b>1</b> roule au panier.", att: { "1": [335, 110], "2": [280, 255] }, def: { "X1": [262, 222], "X2": [365, 212] } };
  e[5] = { texte: "Passe à <b>1</b>, seule sous le panier.", att: { "1": [320, 90] }, ballon: 1 };
})();

/* ex-demarquer, étape 4 : 1 coupait à travers X1. X1 est un peu décalée au départ, 1 coupe à côté d'elle. */
JEUX["ex-demarquer"].etapes[0].def["X1"] = [240, 284];
JEUX["ex-demarquer"].etapes[3].att = { "1": [300, 125] };

/* ex-e-porte : dessin OK. Texte au féminin seulement. */
(function () { const j = JEUX["ex-e-porte"];
  j.resume = "Je passe et je coupe. La défenseuse doit passer par la porte de cônes avant de défendre : elle arrive en retard.";
  j.etapes[0].texte = "<b>1</b> a le ballon en haut, <b>X1</b> devant. <b>2</b> et <b>3</b> sont des passeuses. Deux cônes font une porte.";
  j.etapes[4].texte = "<b>1</b> finit au panier. Si elle marque, la même défenseuse reste. Si elle rate, elle devient défenseuse.";
})();

/* ex-e-tire-passe, étapes 4-5 : 1 courait au rebond à travers X1, X1 bougeait sans que le texte le dise, et « 1 marque » sans tir. Le panier de 1 devient une étape avec tir. Texte au féminin. */
(function () { const j = JEUX["ex-e-tire-passe"], e = j.etapes;
  j.resume = "La défenseuse choisit qui elle garde, et elle peut feinter. Les deux attaquantes lisent : je suis libre, je tire ; elle vient sur moi, je passe.";
  j.court = "Libre, je tire. Elle vient, je passe.";
  e[1].texte = "<b>X1</b> passe à <b>1</b>, puis choisit : ici, elle sort sur <b>1</b>.";
  e[2].texte = "<b>1</b> voit la défenseuse arriver : elle passe à <b>2</b>.";
  e[3].texte = "<b>2</b> est libre : elle tire. <b>X1</b> arrive trop tard. <b>1</b> court au rebond.";
  e[3].att = { "1": [160, 105] };
  e.splice(4, 1,
    { texte: "<b>1</b> prend le rebond.", ballon: 1 },
    { texte: "Elle marque : c'est elle la prochaine défenseuse. On enchaîne sans arrêt.", tir: true });
})();

/* ex-e-lire-retour : dessin OK. Texte au féminin seulement. */
(function () { const j = JEUX["ex-e-lire-retour"];
  j.resume = "La défenseuse arrive en retard. Elle est loin : je reçois et je tire. Elle arrive trop vite : j'attaque. Elle coupe la passe : je pars dans son dos.";
  j.etapes[2].texte = "Elle passe à <b>2</b>, qui devient passeuse. <b>X1</b> doit ressortir derrière la ligne des 3 points avant de défendre <b>3</b>.";
  j.etapes[3].texte = "<b>3</b> regarde <b>X1</b> : ici, elle se met devant la passe.";
})();

/* ex-e-trois-choix, étape 3 : 1 passait à travers 2 (l'écran) et X1. Coupé en 2 étapes : 1 frôle l'écran, X1 est bloquée, puis les deux défenseuses vont sur 1. Texte au féminin. */
(function () { const e = JEUX["ex-e-trois-choix"].etapes;
  e.splice(2, 1,
    { texte: "<b>1</b> dribble tout près de l'écran. <b>X1</b> est bloquée, <b>X2</b> sort devant <b>1</b>.", att: { "1": [320, 335] }, def: { "X1": [264, 300], "X2": [330, 300] } },
    { texte: "<b>X1</b> contourne l'écran : les deux défenseuses vont sur <b>1</b>.", def: { "X1": [295, 350], "X2": [345, 310] } });
  e[5].def = { "X2": [315, 145] };
})();

/* ex-e-sans-dribble, étapes 6 à 8 : grands sauts (431 et 481 unités), et « 1 passe devant lui » pas clair. Courses coupées en 2 étapes ; la passe finale ne passe plus sur X1. Texte au féminin. */
(function () { const j = JEUX["ex-e-sans-dribble"], e = j.etapes;
  j.resume = "Deux attaquantes traversent le terrain contre une défenseuse, seulement avec des passes et des courses.";
  e.splice(5, 4,
    { texte: "<b>2</b> court à son tour, vers l'espace libre.", att: { "2": [345, 615] }, def: { "X1": [255, 595] } },
    { texte: "<b>2</b> continue devant. <b>X1</b> recule pour protéger le panier.", att: { "2": [355, 400] }, def: { "X1": [225, 470] } },
    { texte: "<b>1</b> passe à <b>2</b>, loin devant elle.", ballon: 2 },
    { texte: "<b>1</b> court vers le panier. <b>X1</b> vient sur <b>2</b>.", att: { "1": [168, 370] }, def: { "X1": [345, 345] } },
    { texte: "<b>1</b> arrive près du panier et reçoit : <b>X1</b> est en retard.", att: { "1": [185, 130] }, def: { "X1": [330, 270] }, ballon: 1 },
    { texte: "Lay-up.", att: { "1": [222, 78] }, def: { "X1": [280, 170] }, tir: true });
})();

/* ex-e-roue : dessin OK. Texte au féminin seulement. Sans défense. */
JEUX["ex-e-roue"].resume = "Sans défense : on reçoit, on passe, on coupe, et la suivante prend la place. Le ballon ne s'arrête pas.";

/* ex-e-carres, étapes 2-5 : 1 coupait à travers X1. X1 se décale vers le ballon, 1 coupe dans son dos, et la passe ne passe pas sur X1. Texte au féminin. */
(function () { const j = JEUX["ex-e-carres"], e = j.etapes;
  j.resume = "Le demi-terrain est partagé en 4 carrés. Jamais deux coéquipières dans le même : il faut bouger et garder l'espace.";
  j.court = "Un carré, une joueuse. Je passe, je coupe.";
  e[0].texte = "3 contre 3, quatre carrés marqués par des cônes. Une seule attaquante par carré.";
  e[1] = { texte: "<b>1</b> passe à <b>2</b>. <b>X1</b> se décale vers le ballon.", def: { "X1": [190, 292] }, ballon: 2 };
  e[2] = { texte: "Le carré en haut à gauche est vide : <b>1</b> y coupe, dans le dos de <b>X1</b>.", att: { "1": [165, 150] }, def: { "X1": [190, 215], "X2": [375, 283] } };
  e[4] = { texte: "<b>1</b> a passé, puis coupé : elle a le droit de tirer.", att: { "1": [215, 85] }, def: { "X1": [190, 120] }, tir: true };
})();

/* ex-e-4portes, étapes 3-4 : 1 coupait à travers X1, et X2 n'était plus entre 2 et le panier. X1 recule par le côté de la porte, X2 reste devant 2. Texte au féminin. */
(function () { const j = JEUX["ex-e-4portes"], e = j.etapes;
  j.resume = "Quand on passe depuis une porte, la défenseuse doit passer dedans avant de défendre. L'attaque coupe et remplace.";
  e[2] = { texte: "<b>1</b> coupe vers le panier. <b>X1</b> doit d'abord passer dans la porte : elle est en retard.", att: { "1": [345, 175] }, def: { "X1": [245, 340], "X2": [415, 200] } };
})();

/* ex-e-gagne, étapes 3, 6 et 7 : 2 et 3 passaient à travers leur défenseuse, et au changement de rôle chacune traversait l'autre. Les attaquantes passent par la ligne de fond ; le changement est coupé en 2 étapes. Texte au féminin. */
(function () { const e = JEUX["ex-e-gagne"].etapes;
  e[2] = { texte: "<b>2</b> attaque par la ligne de fond et marque : <b>1 sur 2</b>.", att: { "2": [340, 80] }, def: { "X2": [385, 110] }, tir: true };
  e[3].texte = "On redonne le ballon à l'équipe jaune. Chacune reprend sa place.";
  e[5] = { texte: "<b>3</b> marque : <b>2 sur 2</b>. L'équipe jaune a gagné le droit de défendre.", att: { "3": [160, 80] }, def: { "X3": [130, 130] }, tir: true };
  e.splice(6, 1,
    { texte: "On change : les foncées prennent le ballon et ressortent.", def: { "X1": [305, 345], "X2": [400, 280], "X3": [60, 260] }, ballon: "X1" },
    { texte: "Les foncées attaquent, les jaunes défendent. Si les jaunes prennent le ballon et marquent en contre-attaque : <b>1 point</b>. Première équipe à 5.", att: { "1": [298, 306], "2": [378, 247], "3": [87, 230] } });
})();

/* ex-f-21, étape 5 : 1 retournait dans la file en passant à travers 2 et 3. Elle sort par le côté, puis va au bout de la file. Texte au féminin. */
(function () { const e = JEUX["ex-f-21"].etapes;
  e[2].texte = "Elle court au rebond. <b>2</b> avance et se prépare.";
  e[3].texte = "Ballon attrapé avant qu'il touche le sol ? Elle tire encore : <b>1 point</b>.";
  e.splice(4, 1,
    { texte: "<b>1</b> sort par le côté et donne le ballon : c'est à <b>2</b>.", att: { "1": [95, 230] }, ballon: 2 },
    { texte: "<b>1</b> va au bout de la file. Première équipe à 21 (11 pour les plus jeunes).", att: { "1": [132, 295] } });
})();

/* ex-f-crocodile, étape 5 : grand saut (341) et 2 traversait 3 et 4 pour retourner dans la file. 1 et 2 passent par le côté, en 2 étapes. Texte au féminin. */
(function () { const j = JEUX["ex-f-crocodile"], e = j.etapes;
  j.resume = "Celle qui rate va sur la ligne de fond, près du crocodile. Chaque panier sauve une coéquipière.";
  j.court = "Je marque, je sauve une amie !";
  e[2].texte = "Elle va sur la ligne de fond, près du crocodile. C'est à <b>2</b>.";
  e[3].texte = "<b>2</b> tire et marque : elle sauve <b>1</b> !";
  e.splice(4, 1,
    { texte: "<b>1</b> et <b>2</b> retournent au bout de la file, par le côté. <b>3</b> et <b>4</b> avancent.", att: { "1": [185, 175], "2": [315, 240], "3": [250, 190], "4": [250, 235] } },
    { texte: "La file repart avec <b>3</b>. Si tout le monde est sur la ligne, le crocodile gagne.", att: { "1": [250, 325], "2": [250, 280] }, ballon: 3 });
})();

/* Textes au féminin qui restaient (étapes, titre et fiches). */
JEUX["ex-d-rotation"].etapes[3].texte = "<b>2</b> passe à <b>3</b> : <b>X4</b> sort sur elle. <b>X1</b> prend <b>4</b>, <b>X2</b> court prendre <b>1</b>.";
JEUX["ex-v-onze"].etapes[4].texte = "<b>X2</b> prend le ballon. <b>4</b> et <b>5</b>, sur les côtés, partent avec elle.";
JEUX["ex-demarquer"].fiche.erreur = "Rester arrêtée et demander le ballon avec la main.";
JEUX["ex-demarquer"].fiche.facile = "Les défenseuses suivent sans voler le ballon.";
JEUX["ex-v-2c2"].fiche.erreur = "Rester arrêtée après sa passe.";
JEUX["ex-e-sans-dribble"].fiche.erreur = "Rester arrêtée après sa passe.";
JEUX["ex-e-sans-dribble"].fiche.facile = "Un dribble permis par joueuse.";
JEUX["ex-e-porte"].fiche.facile = "La défenseuse part plus tard.";
JEUX["ex-e-porte"].fiche.dur = "Une 2e défenseuse attend près du panier.";
JEUX["ex-e-tire-passe"].fiche.erreur = "Décider avant d'avoir regardé la défenseuse.";
JEUX["ex-e-tire-passe"].fiche.facile = "La défenseuse ne feinte pas.";
JEUX["ex-e-tire-passe"].fiche.dur = "Si la défenseuse touche le ballon ou la porteuse : 2 points en moins.";
JEUX["ex-e-lire-retour"].titre = "Lire la défenseuse qui arrive";
JEUX["ex-e-lire-retour"].fiche.erreur = "Choisir avant de regarder où est la défenseuse.";
JEUX["ex-e-lire-retour"].fiche.facile = "Le coach dit à la défenseuse quoi faire.";
JEUX["ex-e-trois-choix"].fiche.dur = "La défenseuse n'a pas le droit de passer derrière l'écran : elle change ou elle passe devant.";
JEUX["ex-e-roue"].fiche.dur = "Une défenseuse sort sur une des passeuses.";
JEUX["ex-e-4portes"].fiche.erreur = "Personne ne remplace celle qui coupe.";
JEUX["ex-f-crocodile"].fiche.erreur = "Tirer trop vite parce qu'on est pressée.";

/* ====== Réparations des dessins 2D : paquet 5 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 5 */

/* ex-f-relais : dessin OK. Texte au féminin (« les premières »). Exercice avec 3 ballons : le dessin n'en suit qu'un (déjà dit au texte). */
JEUX["ex-f-relais"].etapes[1].texte = "Les premières dribblent vers le panier et s'arrêtent sur deux pieds.";
JEUX["ex-f-relais"].etapes[5].texte = "Passe à la suivante, et c'est reparti. L'équipe avec le plus de paniers gagne.";

/* ex-l-deux-pieds : dessin OK. Textes au féminin (« il » → « elle », défenseur → défenseuse). */
JEUX["ex-l-deux-pieds"].resume = "On attaque le panier, on s'arrête sur deux pieds et on monte fort. Plus solide quand une défenseuse est proche.";
JEUX["ex-l-deux-pieds"].fiche.facile = "Sans défenseuse, un seul dribble.";
JEUX["ex-l-deux-pieds"].fiche.dur = "La défenseuse donne un léger contact avec un coussin.";
JEUX["ex-l-deux-pieds"].etapes[3].texte = "Elle monte droit, le ballon loin de la défenseuse, et vise le carré de la planche.";
JEUX["ex-l-deux-pieds"].etapes[4].texte = "Elle prend son rebond et passe à <b>2</b>. Faire ensuite l'autre côté.";

/* ex-l-renverse : dessin OK. Textes au féminin. */
JEUX["ex-l-renverse"].resume = "La défenseuse ferme un côté : on passe sous le panier et on marque de l'autre côté. Le cercle protège le ballon.";
JEUX["ex-l-renverse"].fiche.dur = "La joueuse choisit le côté selon la défenseuse.";
JEUX["ex-l-renverse"].etapes[3].texte = "De l'autre côté, elle pose le ballon doucement sur la planche.";

/* ex-l-lancer-pression, étape 5 : course jusqu'au milieu trop longue en une étape (326) : coupée en 2. Textes au féminin. */
JEUX["ex-l-lancer-pression"].resume = "« On perd de 1, il ne reste plus de temps. » Une joueuse tire 2 lancers, toute l'équipe attend le résultat.";
JEUX["ex-l-lancer-pression"].etapes[2].texte = "On lui redonne le ballon. Elle refait <b>exactement</b> la même routine.";
JEUX["ex-l-lancer-pression"].etapes.splice(4, 1,
  { texte: "Deux ratés ? Toute l'équipe, et le coach s'il le veut, court jusqu'au milieu…", att: { "1": [250, 310], "2": [120, 290], "3": [380, 290], "4": [160, 300], "5": [340, 300] } },
  { texte: "…jusqu'à la ligne du milieu. Puis une autre tireuse essaie.", att: { "1": [250, 420], "2": [90, 420], "3": [410, 420], "4": [170, 420], "5": [330, 420] } }
);

/* ex-a-un-pour-deux : dessin OK. Titre et textes au féminin. */
JEUX["ex-a-un-pour-deux"].titre = "Une défenseuse ne garde pas deux joueuses";
JEUX["ex-a-un-pour-deux"].resume = "Deux attaquantes bien écartées contre une seule défenseuse de leur côté : elle doit choisir, et on passe à l'autre.";
JEUX["ex-a-un-pour-deux"].court = "On s'écarte : elle ne peut pas nous garder toutes les deux.";
JEUX["ex-a-un-pour-deux"].fiche.erreur = "Se rapprocher de sa coéquipière pour demander le ballon.";
JEUX["ex-a-un-pour-deux"].fiche.facile = "La défenseuse montre tout de suite son choix.";
JEUX["ex-a-un-pour-deux"].fiche.dur = "La défenseuse a le droit de feinter.";
JEUX["ex-a-un-pour-deux"].etapes[0].texte = "<b>1</b> a le ballon. À gauche, <b>3</b> et <b>4</b> sont bien écartées. <b>X3</b> est seule pour les deux.";
JEUX["ex-a-un-pour-deux"].etapes[3].texte = "<b>4</b> est libre : elle tire.";
JEUX["ex-a-un-pour-deux"].etapes[6].texte = "<b>3</b> tire. Si elles étaient collées, <b>X3</b> aurait gardé les deux !";

/* positions, étapes 4 et 5 : 4 et 5 faisaient un saut de 315 et 366. Au départ, les deux grandes arrivent un peu plus loin devant
   (placées pour ne pas croiser 2 et 3 qui vont aux ailes). */
JEUX["positions"].etapes[0].att = { ...JEUX["positions"].etapes[0].att, "4": [300, 360], "5": [195, 340] };

/* zone32-milieu, étape 3 : X1 finissait sur la ligne de passe 1 → 5 (passe à travers elle).
   Étape 4 : X4 « monte sur 5 » finissait sur la ligne de passe 5 → 3. Textes « complet » au féminin. */
JEUX["zone32-milieu"].etapes[2].def = { ...JEUX["zone32-milieu"].etapes[2].def, "X1": [245, 240] };
JEUX["zone32-milieu"].etapes[3].def = { ...JEUX["zone32-milieu"].etapes[3].def, "X4": [268, 160] };
JEUX["zone32-milieu"].complet.regles = ["Les meneuses se placent dans les trous, pas devant une défenseuse.","Le dribble attire deux défenseuses, puis on passe tout de suite.","Au milieu : on reçoit, on se tourne, on regarde le panier.","La ligne de fond part quand le ballon arrive au milieu."];
JEUX["zone32-milieu"].complet.si = ["Le milieu est fermé : passe à l'aile, puis au coin.","Personne ne monte sur la pivot : elle tire.","Deux défenseuses sur la pivot : elle trouve la ligne de fond ou une aile."];
JEUX["zone32-milieu"].complet.enseigner = ["Montrer les trous de la zone, en marchant.","La pivot reçoit et choisit : tirer ou passer.","5 contre 5 défenseuses lentes.","5 contre 5 : le ballon touche le milieu avant chaque tir."];

/* zone32-hautbas, étape 2 : X1 « recule » sur la ligne de passe 1 → 5. Étape 4 : X4 sur la ligne de passe 5 → 4. Textes au féminin. */
JEUX["zone32-hautbas"].etapes[1].def = { "X1": [255, 225], "X4": [190, 140] };
JEUX["zone32-hautbas"].complet.regles = ["La joueuse du haut se tourne vers le panier avant de passer.","Celle du bas bloque sa défenseuse avec son dos, sans la pousser.","Elle montre sa main du côté libre.","Les trois autres restent loin pour garder de la place."];
JEUX["zone32-hautbas"].complet.si = ["La défenseuse passe devant : lob par-dessus.","La défenseuse reste derrière : passe à terre.","Une autre vient aider : passe au coin de son côté."];
JEUX["zone32-hautbas"].complet.enseigner = ["À 2, sans défense : passe à terre, puis lob.","On ajoute la défenseuse du bas.","2 contre 2 dans la raquette.","5 contre 5, avec la passe au coin si l'aide vient."];

/* zone32-coin, étape 3 : X5 passait à travers 5 en glissant. Étape 4 : X5 finissait sur la ligne de passe 4 → 5. Textes au féminin. */
JEUX["zone32-coin"].etapes[2].def = { "X3": [345, 182], "X5": [360, 95] };
JEUX["zone32-coin"].etapes[3].def = { "X5": [430, 78] };
JEUX["zone32-coin"].complet.regles = ["On attire la zone d'un côté avant de renverser.","Feinte de passe d'abord, pour faire bouger la zone.","La passe longue est haute et rapide.","La tireuse du coin a les pieds prêts avant de recevoir."];
JEUX["zone32-coin"].complet.si = ["Elles surveillent la passe longue : on passe par le haut, en deux passes.","La défenseuse du bas sort vite : passe à la pivot, sous le panier.","La tireuse est collée : feinte de tir, un dribble."];
JEUX["zone32-coin"].complet.enseigner = ["La passe longue à 2, sans défense. Trop loin ? On fait deux passes.","Tir du coin après une passe longue.","On ajoute la défenseuse du bas : tirer ou passer.","5 contre 5 : un changement de côté avant le tir."];

/* zone32-transition : sauts de 355 et 281 (étapes 3 et 4) : une étape ajoutée au milieu du terrain, 2 et 3 moins loin à l'étape 4,
   X1 ne traverse plus 1 ; étape 5 : X4 finissait sur la ligne de passe 1 → 2. Textes au féminin. */
JEUX["zone32-transition"].etapes = [
  JEUX["zone32-transition"].etapes[0],
  JEUX["zone32-transition"].etapes[1],
  { texte: "<b>1</b> dribble vite vers le milieu. <b>2</b> et <b>3</b> remontent dans les couloirs, <b>4</b> et <b>5</b> suivent.",
    att: { "1": [330, 590], "2": [75, 515], "3": [435, 500], "4": [210, 650], "5": [295, 750] },
    def: { "X1": [290, 500], "X2": [140, 450], "X3": [368, 440], "X4": [208, 265], "X5": [292, 265] } },
  { texte: "<b>1</b> garde le ballon au milieu, <b>2</b> et <b>3</b> restent très larges. <b>4</b> et <b>5</b> suivent.",
    att: { "1": [250, 440], "2": [80, 430], "3": [420, 430], "4": [215, 570], "5": [300, 630] },
    def: { "X1": [230, 385], "X2": [130, 365], "X3": [370, 365], "X4": [210, 185], "X5": [290, 185] } },
  { texte: "On arrive vite : les trois défenseuses du haut sont <b>encore en train de revenir</b>. Il y a seulement X4 et X5 devant le panier.",
    att: { "1": [250, 255], "2": [65, 250], "3": [435, 250], "4": [215, 420], "5": [300, 480] },
    def: { "X1": [215, 300], "X2": [140, 295], "X3": [360, 295], "X4": [200, 112], "X5": [300, 112] } },
  { texte: "<b>3 contre 2</b> : X4 vient sur 1, alors <b>1 passe à 2</b>, qui coupe vers le panier.",
    att: { "1": [250, 205], "2": [110, 92] }, def: { "X4": [250, 168] }, ballon: 2 },
  JEUX["zone32-transition"].etapes[5]
];
JEUX["zone32-transition"].complet.regles = ["On court dès que le rebond est pris.","Le ballon au milieu, les autres très larges.","On attaque avant que la 3e défenseuse revienne.","Pas de bon tir ? On garde le ballon et on joue contre la zone."];
JEUX["zone32-transition"].complet.si = ["Elles reviennent vite : arrête et place l'attaque.","La défenseuse reste sur la passe : la porteuse va au panier.","Les deux défenseuses reculent : tir court ou dribble jusqu'au bout."];
JEUX["zone32-transition"].complet.enseigner = ["3 contre 0, tout le terrain.","3 contre 2, avec une 3e défenseuse qui revient en retard.","5 contre 5 : compter les paniers marqués avant que la zone soit placée."];

/* zone23-postehaut, étape 4 : 3 coupait à travers X5 (qui allait vers elle). X5 monte aider au milieu, c'est dit au texte. Textes au féminin. */
JEUX["zone23-postehaut"].etapes[3].def = { "X5": [310, 150] };
JEUX["zone23-postehaut"].etapes[3].texte = "X4 est montée et X5 vient aider : <b>le dessous est vide</b>. <b>3</b> coupe sur la ligne de fond et reçoit. Si personne ne monte, 5 tire.";
JEUX["zone23-postehaut"].complet.regles = ["Une seule meneuse en haut, entre les deux défenseuses.","Mets au milieu celle qui décide le mieux, pas toujours la plus grande.","Au milieu : on se tourne tout de suite vers le panier.","La ligne de fond coupe quand la défenseuse du milieu monte."];
JEUX["zone23-postehaut"].complet.enseigner = ["Recevoir au milieu et se tourner, sans défense.","3 contre 3 : poste haut, ligne de fond, coin.","5 contre 5 défenseuses qui glissent en marchant.","5 contre 5 : un point de plus si le milieu touche le ballon."];

/* zone23-coincourt, étape 2 : X1 et X3 finissaient sur les lignes de passe 1 → 2 et 2 → 4. Étape 3 : X4 sur la ligne 4 → 5.
   Étape 3 : X3 ne bouge plus (non dit). Textes au féminin. */
JEUX["zone23-coincourt"].etapes[1].def = { "X1": [135, 225], "X3": [60, 150], "X4": [215, 90] };
JEUX["zone23-coincourt"].etapes[2].def = { "X4": [150, 80] };
JEUX["zone23-coincourt"].complet.regles = ["La joueuse du coin court reste près de la ligne de fond, pas dessus.","Elle est face au panier quand elle reçoit.","La pivot plonge dès que la défenseuse du milieu sort.","Passe rapide : la place se referme vite."];
JEUX["zone23-coincourt"].complet.si = ["Personne ne sort : tir court ou dribble le long de la ligne.","La pivot est suivie : passe à l'autre bout, à l'aile.","Elles piègent au coin court : ressors le ballon tout de suite."];
JEUX["zone23-coincourt"].complet.enseigner = ["À 3 : aile, coin court, pivot.","On ajoute la défenseuse du milieu : elle sort ou elle reste.","Des deux côtés du panier.","5 contre 5."];

/* zone23-renversement, étape 4 : X2 qui court finissait sur la ligne de passe 1 → 3 (elle doit arriver en retard, pas couper la passe). Textes au féminin. */
JEUX["zone23-renversement"].etapes[3].def = { ...JEUX["zone23-renversement"].etapes[3].def, "X2": [345, 232] };
JEUX["zone23-renversement"].complet.regles = ["Le ballon va plus vite que les joueuses : pas de dribble.","Chacune reçoit les pieds déjà tournés vers la prochaine passe.","Une feinte de passe fait bouger la zone.","La tireuse attend dans un trou, prête à tirer."];
JEUX["zone23-renversement"].complet.si = ["Elles reviennent à temps : change encore de côté.","La passe du haut est refusée : passe par le poste haut.","Elles sortent trop fort sur la tireuse : feinte et dribble dans le trou."];

/* presse-milieu, étape 2 : X1 finissait sur la ligne de la remise 1 → 2. Étape 4 : sauts de 442 → coupée en 2 étapes, 5 ne traverse plus X4.
   « 3 contre 2 » avec une seule défenseuse devant → « 3 contre 1 ». Étape 5 : saut de 379 → coupée en 2. Textes au féminin. */
JEUX["presse-milieu"].etapes[1].def = { ...JEUX["presse-milieu"].etapes[1].def, "X1": [155, 800] };
JEUX["presse-milieu"].etapes.splice(3, 2,
  { texte: "5 se retourne et avance en dribble : <b>3 et 4 courent</b> vers l'avant.",
    att: { "3": [400, 640], "4": [180, 490], "5": [275, 610] }, def: { "X4": [220, 615], "X3": [355, 760] } },
  { texte: "X4 est battue. Il ne reste que <b>X5</b> devant nous : <b>on attaque à 3 contre 1</b>.",
    att: { "3": [420, 420], "4": [110, 420], "5": [250, 520] }, def: { "X4": [235, 575], "X3": [360, 700] } },
  { texte: "<b>5 passe à 3</b>, qui file vers le panier. 4 court aussi.",
    att: { "3": [370, 240], "4": [150, 240] }, def: { "X5": [258, 250] }, ballon: 3 },
  { texte: "<b>Lay-up</b> de 3.", att: { "3": [295, 62] }, def: { "X5": [255, 120] }, tir: true }
);
JEUX["presse-milieu"].complet.regles = ["On casse une presse avec des passes, pas avec des dribbles.","Toujours une joueuse au milieu, une derrière et une devant.","On passe avant que le piège se ferme.","Au milieu : on reçoit, on se tourne, on regarde loin."];
JEUX["presse-milieu"].complet.si = ["Le milieu est fermé : passe en arrière et change de côté.","Elles refusent la remise : fais un écran pour la receveuse.","Elles ne laissent qu'une joueuse derrière : attaque vite, en surnombre."];
JEUX["presse-milieu"].complet.enseigner = ["Les places, en marchant.","La première passe contre 2 défenseuses.","5 contre 5, sans dribble avant la ligne du milieu.","5 contre 6 : après, le match paraît facile."];

/* presse-retour, étape 2 : X1 finissait sur la ligne de la remise 1 → 2 (elle piège maintenant par derrière).
   Étape 5 : sauts de 370 à 500 et 4 traversait X5 → coupée en 2 étapes. Textes au féminin. */
JEUX["presse-retour"].etapes[1].def = { ...JEUX["presse-retour"].etapes[1].def, "X1": [95, 850] };
JEUX["presse-retour"].etapes.splice(4, 1,
  { texte: "3 avance en dribble pendant que <b>4 et 5 courent</b> vers le panier du haut.",
    att: { "3": [420, 520], "4": [230, 315], "5": [270, 600] }, def: { "X3": [360, 600], "X4": [310, 560], "X5": [250, 250] } },
  { texte: "3 continue, puis passe à 4 : <b>lay-up</b>.",
    att: { "3": [420, 330], "4": [205, 62], "5": [290, 430] }, def: { "X5": [235, 180], "X4": [300, 520] }, ballon: 4, tir: true }
);
JEUX["presse-retour"].complet.regles = ["Celle qui remet entre tout de suite, derrière le ballon.","La joueuse piégée reste calme : ballon au menton, elle pivote.","On passe en arrière avant d'être coincée.","Le changement de côté est rapide : une passe, deux au maximum."];
JEUX["presse-retour"].complet.si = ["La passe en arrière est refusée : passe au milieu.","Elles suivent le changement de côté : reviens au milieu.","On a 8 secondes pour passer la ligne du milieu : le coach les compte tout haut."];
JEUX["presse-retour"].complet.enseigner = ["Pivoter et protéger le ballon contre deux défenseuses.","3 contre 2 : passe en arrière, puis de l'autre côté.","5 contre 5 sur la moitié du terrain qu'on défend.","5 contre 5, tout le terrain."];

/* zone131-coins : X2 (départ et piège) et X5 (au coin) étaient sur les lignes de passe 1 → 3 et 3 → 5. Textes au féminin. */
JEUX["zone131-coins"].etapes[0].def = { ...JEUX["zone131-coins"].etapes[0].def, "X2": [90, 215] };
JEUX["zone131-coins"].etapes[1].def = { ...JEUX["zone131-coins"].etapes[1].def, "X2": [60, 140], "X5": [90, 80] };
JEUX["zone131-coins"].complet.regles = ["Deux meneuses en haut, jamais une seule en face de leur première défenseuse.","On passe au coin avant qu'elles arrivent.","Celle du coin regarde tout de suite le panier.","Pas de dribble dans le coin : c'est un piège."];
JEUX["zone131-coins"].complet.si = ["Le piège arrive trop vite : ressors à l'aile et change de côté.","La pivot est suivie : passe au coin opposé, en passant par le haut.","Elles ne sortent pas au coin : tir."];
JEUX["zone131-coins"].complet.enseigner = ["Montrer où elles piègent : les quatre coins de leur moitié.","Passe au coin, passe à la pivot, sans défense.","On ajoute la défenseuse du bas, puis celle qui piège.","5 contre 5 : jamais plus de 2 secondes dans le coin."];

/* zone131-fond : X1 à 10 unités de la passe 1 → 2 ; 4 passait à travers X5 sur la ligne de fond ;
   X4 sur la passe 2 → 5 ; X5 sur la passe 5 → 4. Textes au féminin. */
JEUX["zone131-fond"].etapes[0].def = { ...JEUX["zone131-fond"].etapes[0].def, "X1": [250, 265] };
JEUX["zone131-fond"].etapes[1].def = { ...JEUX["zone131-fond"].etapes[1].def, "X1": [292, 262], "X4": [400, 228] };
JEUX["zone131-fond"].etapes[2].def = { "X5": [330, 75] };
JEUX["zone131-fond"].etapes[3].def = { "X5": [425, 72] };
JEUX["zone131-fond"].complet.regles = ["La coureuse part quand le ballon change de côté.","Elle passe derrière la zone : elles ne la voient pas.","Elle s'arrête face au ballon, les mains prêtes.","Feinte de passe avant de donner sous le panier."];
JEUX["zone131-fond"].complet.si = ["La défenseuse du bas suit la coureuse : le coin est libre pour tirer.","La passe est trop loin : passe d'abord au poste haut.","Elles changent de zone : regarde bien avant de rejouer."];
JEUX["zone131-fond"].complet.enseigner = ["La coureuse et la passeuse, sans défense.","On ajoute la défenseuse du bas : 2 contre 1.","La même chose de l'autre côté.","5 contre 5."];

/* remise-box, étape 1 : X1 était exactement sur la ligne de la remise 1 → 5 : elle se décale vers la raquette. Textes au féminin. */
JEUX["remise-box"].etapes[0].def = { ...JEUX["remise-box"].etapes[0].def, "X1": [275, 8] };
JEUX["remise-box"].complet.regles = ["Celle qui remet crie le signal et a 5 secondes.","On attend l'écran avant de couper.","Toujours une joueuse en haut, pour la passe de sécurité.","Après sa passe, celle qui remet entre sur le terrain."];
JEUX["remise-box"].complet.si = ["Elles changent sur l'écran : celle qui a fait l'écran va au panier.","La coupe est fermée : passe en haut, sans forcer.","Elles sont en zone : écran sur la défenseuse du milieu."];
JEUX["remise-box"].complet.enseigner = ["Les places et le signal.","Sans défense, en comptant 5 secondes.","Avec défense : celle qui remet dit ce qu'elle voit.","Finir chaque pratique par deux remises."];

/* remise-stack, étape 2 : 4 traversait X4 en partant au coin gauche (X4 partait dans la même direction).
   X4 hésite et recule dans la raquette (« ne savent pas qui suivre »). Textes au féminin. */
JEUX["remise-stack"].etapes[1].def = { ...JEUX["remise-stack"].etapes[1].def, "X4": [210, 165] };
JEUX["remise-stack"].complet.regles = ["Tout le monde part au même signal.","Chacune a une place : panier, deux coins, en haut.","Celle qui remet regarde le panier d'abord, puis les coins.","En haut, c'est la sécurité."];
JEUX["remise-stack"].complet.si = ["Elles se placent en zone : passe au coin.","Elles bloquent le panier : les coins sont libres.","Tout est fermé : passe en haut, ou temps mort avant les 5 secondes."];
JEUX["remise-stack"].complet.enseigner = ["Les quatre courses, en marchant.","À pleine vitesse, au signal.","Avec défense.","Changer les places : chacune apprend les quatre."];

/* hh-horns, étapes 2-3 : l'écran de 5 était du mauvais côté (1 passait entre X1 et l'écran, à travers 5) et X1 traversait 1.
   L'écran se pose maintenant contre X1, 1 le frôle par derrière ; X1 reste bloquée ; X5 sort devant 1.
   Étape 4 : X1 et X5 replacés pour que la passe 1 → 5 ne passe pas à travers X5. Textes au féminin. */
JEUX["hh-horns"].etapes[1].att = { "5": [282, 262] };
JEUX["hh-horns"].etapes[1].def = { "X5": [295, 235] };
JEUX["hh-horns"].etapes[2].att = { "1": [350, 255] };
JEUX["hh-horns"].etapes[2].def = { "X1": [255, 272], "X5": [345, 225] };
JEUX["hh-horns"].etapes[3].att = { "4": [160, 295], "5": [275, 120] };
JEUX["hh-horns"].etapes[3].def = { "X1": [320, 262], "X4": [171, 265], "X5": [350, 215] };
JEUX["hh-horns"].complet.regles = ["Les deux grandes aux coudes, les deux tireuses au fond des coins.","La porteuse attend que l'écran soit immobile avant de partir.","Elle passe épaule contre épaule avec l'écran.","Une grande va au panier, l'autre s'écarte : jamais les deux au même endroit."];
JEUX["hh-horns"].complet.si = ["Elles sortent à deux sur le ballon : passe à la grande qui s'écarte, elle trouve celle qui est au panier.","Elles changent de joueuse : notre grande va au panier contre une petite.","Le coin vient aider : passe à la tireuse du coin."];
JEUX["hh-horns"].complet.enseigner = ["Apprendre les places, sans ballon.","Le pick and roll à 2, puis à 3 avec l'autre grande.","À 5 sans défense, des deux côtés.","5 contre 5 : la porteuse dit tout haut ce qu'elle a vu."];

/* ====== Réparations des dessins 2D : paquet 6 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 6 */

/* hh-ucla, étapes 2 à 5 : la meneuse passait à travers X1, puis à travers X5 ; X1 « coincée » arrivait quand même avant elle sous le panier. On montre la coupe qui frôle 5 et X1 en retard. */
JEUX["hh-ucla"].etapes = [
  JEUX["hh-ucla"].etapes[0],
  { texte: "<b>1</b> passe à <b>2</b> sur l'aile. <b>X1</b> et <b>X5</b> se décalent du côté du ballon.", att: {}, def: { "X1": [285, 278], "X5": [320, 170] }, ballon: 2 },
  { texte: "<b>1</b> part vers <b>5</b> pour frôler son écran. <b>X1</b> la suit.", att: { "1": [296, 208] }, def: { "X1": [300, 245] } },
  { texte: "<b>1</b> coupe vers le panier en frôlant <b>5</b> : <b>X1</b> reste coincée derrière l'écran.", att: { "1": [272, 108] }, def: { "X1": [302, 224] } },
  { texte: "<b>2</b> passe à <b>1</b>. <b>X1</b> court, mais elle est en retard.", att: {}, def: { "X1": [278, 165] }, ballon: 1 },
  { texte: "Lay-up de <b>1</b>.", att: { "1": [262, 72] }, def: { "X1": [274, 118] }, tir: true }
];

/* hh-flex, étapes 2 à 5 : 3 traversait en un seul grand saut à travers X5 et X3 ; X3 « bloquée » passait à travers 5 et arrivait avant 3 sous le panier. */
JEUX["hh-flex"].etapes = [
  JEUX["hh-flex"].etapes[0],
  { texte: "<b>1</b> passe à <b>4</b> sur l'aile gauche. La défense se décale du côté du ballon.", att: {}, def: { "X3": [370, 112], "X5": [285, 112] }, ballon: 4 },
  { texte: "<b>5</b> pose l'écran. <b>3</b> part du coin par la ligne de fond et frôle <b>5</b> : <b>X3</b> se cogne à l'écran.", att: { "3": [330, 70] }, def: { "X3": [340, 104] } },
  { texte: "<b>3</b> continue sous le panier jusqu'au poste bas gauche.", att: { "3": [192, 88] }, def: {} },
  { texte: "<b>4</b> passe à <b>3</b>. <b>X3</b> fait le tour de <b>5</b>, mais elle est en retard.", att: {}, def: { "X3": [300, 132] }, ballon: 3 },
  { texte: "Lay-up de <b>3</b>.", att: { "3": [225, 66] }, def: { "X3": [268, 140] }, tir: true }
];

/* hh-passe-va, étapes 2 à 5 : 1 coupait à travers X1, puis X1 lui rentrait dedans en revenant. X1 saute vers le ballon, 1 coupe dans son dos, X1 arrive en retard. */
JEUX["hh-passe-va"].etapes = [
  JEUX["hh-passe-va"].etapes[0],
  { texte: "<b>1</b> passe à <b>2</b>. <b>X1</b> saute vers le ballon.", att: {}, def: { "X1": [300, 262] }, ballon: 2 },
  { texte: "<b>X1</b> regarde le ballon : <b>1</b> coupe vers le panier dans son dos.", att: { "1": [265, 110] }, def: { "X1": [305, 250] } },
  { texte: "<b>2</b> redonne à <b>1</b>. <b>3</b> monte remplir la place en haut.", att: { "3": [250, 300] }, def: { "X1": [292, 140], "X3": [250, 268] }, ballon: 1 },
  { texte: "Lay-up de <b>1</b>. <b>X1</b> arrive trop tard.", att: { "1": [258, 72] }, def: { "X1": [284, 104] }, tir: true }
];

/* hh-pnr-coin : OK (1 frôle l'écran, X1 passe au-dessus de l'écran). */

/* hh-pick-pop, étapes 3 à 5 : en reculant, 4 passait à travers X1 ; à la passe, X4 se plaçait dans la ligne de passe. */
JEUX["hh-pick-pop"].etapes[2].def = { "X1": [255, 282], "X4": [340, 210] };
JEUX["hh-pick-pop"].etapes[3].def = { "X1": [330, 255], "X4": [335, 215] };
JEUX["hh-pick-pop"].etapes[4].def = { "X4": [322, 222] };
JEUX["hh-pick-pop"].etapes[5].def = { "X4": [265, 268] };

/* hh-hand-off, étapes 3 à 5 : 2 remontait en un grand saut, puis passait à travers 5 et X5 ; X2 « coincée » reculait. On découpe : 2 remonte, prend le ballon en frôlant 5, puis attaque. */
JEUX["hh-hand-off"].etapes = [
  JEUX["hh-hand-off"].etapes[0],
  JEUX["hh-hand-off"].etapes[1],
  { texte: "<b>2</b> remonte du coin le long de la ligne de côté.", att: { "2": [440, 230] }, def: { "X2": [420, 205] } },
  { texte: "<b>2</b> passe tout près de <b>5</b>, qui lui donne le ballon dans la main.", att: { "2": [370, 310] }, def: { "X2": [410, 252] }, ballon: 2 },
  { texte: "<b>2</b> attaque le panier : <b>X2</b> est coincée derrière <b>5</b>.", att: { "2": [300, 200] }, def: { "X2": [408, 255] } },
  { texte: "Lay-up de <b>2</b>. <b>X2</b> arrive trop tard.", att: { "2": [270, 78] }, def: { "X2": [360, 190] }, tir: true }
];

/* hh-ascenseur, étapes 3 et 5 : X4 et X5 « fermaient les portes » avec 4 et 5 (le texte parle seulement de 4 et 5) ; 2 tirait « à 3 points » en dedans de la ligne. */
JEUX["hh-ascenseur"].etapes[2].att["2"] = [250, 295];
JEUX["hh-ascenseur"].etapes[2].def = { "X2": [250, 150] };
JEUX["hh-ascenseur"].etapes[4].def = { "X2": [250, 160] };

/* hh-iso, étapes 3 à 5 : 5 et X5 couraient l'une sur l'autre ; 3 passait à travers X3 en attaquant la ligne de fond. */
JEUX["hh-iso"].etapes[2].att["5"] = [400, 80];
JEUX["hh-iso"].etapes[2].def["X5"] = [372, 55];
JEUX["hh-iso"].etapes[3] = { texte: "<b>3</b> attaque par la ligne de fond et passe <b>X3</b>.", att: { "3": [85, 120] }, def: { "X3": [118, 165] } };
JEUX["hh-iso"].etapes[4].def = { "X3": [165, 112] };

/* hh-croise, étapes 3 à 6 : 4 passait sur X4, et 5 traversait 4 au lieu de passer au-dessus de l'écran ; X5 « bloquée » s'éloignait. */
JEUX["hh-croise"].etapes = [
  JEUX["hh-croise"].etapes[0],
  JEUX["hh-croise"].etapes[1],
  { texte: "<b>4</b> traverse la raquette et pose l'écran sur <b>X5</b>.", att: { "4": [272, 92] }, def: { "X4": [250, 72] } },
  { texte: "<b>5</b> passe au-dessus de l'écran.", att: { "5": [265, 128] }, def: { "X5": [290, 76] } },
  { texte: "<b>5</b> arrive au poste bas gauche. <b>X5</b> est bloquée derrière <b>4</b>.", att: { "5": [195, 100] }, def: { "X4": [250, 80] } },
  { texte: "<b>3</b> passe à <b>5</b>.", att: {}, def: { "X5": [285, 70] }, ballon: 5 },
  { texte: "Lay-up de <b>5</b>.", att: { "5": [222, 68] }, def: { "X5": [272, 66] }, tir: true }
];

/* hh-stagger, étapes 2 à 4 : 2 passait à travers 4 et 5 au lieu de les frôler, et X2 passait à travers les écrans pour revenir. */
JEUX["hh-stagger"].etapes = [
  JEUX["hh-stagger"].etapes[0],
  { texte: "<b>2</b> monte vers l'aile en frôlant <b>4</b>. <b>X2</b> se cogne au premier écran.", att: { "2": [108, 128] }, def: { "X2": [142, 96] } },
  { texte: "<b>2</b> frôle ensuite <b>5</b> et sort à l'aile, derrière la ligne à 3 points.", att: { "2": [72, 250] }, def: {} },
  { texte: "<b>1</b> passe à <b>2</b>, seule sur l'aile. <b>X2</b> fait le tour des écrans.", att: {}, def: { "X2": [95, 120] }, ballon: 2 },
  { texte: "Tir à 3 points de <b>2</b>. <b>X2</b> arrive trop tard.", att: {}, def: { "X2": [80, 200] }, tir: true }
];

/* fdm-cote-retour, étapes 3 à 5 : l'écran de 4 n'était pas sur la route de X1, et 1 ne le frôlait pas. On place l'écran entre X1 et la route de 1. */
JEUX["fdm-cote-retour"].etapes = [
  JEUX["fdm-cote-retour"].etapes[0],
  JEUX["fdm-cote-retour"].etapes[1],
  { texte: "<b>1</b> entre sur le terrain. <b>4</b> pose un écran sur <b>X1</b>.", att: { "1": [40, 320], "4": [85, 305] }, def: { "X1": [56, 290], "X4": [150, 250] } },
  { texte: "<b>1</b> frôle l'écran et file en haut. <b>5</b> lui remet le ballon en main.", att: { "1": [150, 335], "5": [125, 305] }, def: { "X1": [66, 290] }, ballon: 1 },
  { texte: "<b>X1</b> est restée derrière l'écran : <b>1</b> tire à 3 points.", att: {}, def: {}, tir: true }
];

/* fdm-cote-lob, étapes 3 à 6 : 2 passait à travers 5 pour aller à l'écran, et 5 passait à travers 2 en filant au panier. */
JEUX["fdm-cote-lob"].etapes[2] = { texte: "<b>2</b> pose un écran <b>dans le dos</b> de <b>X5</b>.", att: { "2": [190, 160] }, def: { "X2": [238, 212] } };
JEUX["fdm-cote-lob"].etapes[3] = { texte: "<b>5</b> se retourne et file au panier. <b>X5</b> est bloquée par <b>2</b>.", att: { "5": [270, 105] }, def: { "X5": [176, 188] } };
JEUX["fdm-cote-lob"].etapes[5] = { texte: "<b>5</b> attrape et marque tout de suite.", att: { "5": [256, 72] }, def: {}, tir: true };

/* fdm-fond-coin, étapes 2 et 3 : 3 passait à travers 4 (l'écran) ; X3 « bloquée » passait l'écran. */
JEUX["fdm-fond-coin"].etapes[1].att["4"] = [322, 148];
JEUX["fdm-fond-coin"].etapes[1].def["X4"] = [305, 125];
JEUX["fdm-fond-coin"].etapes[2].def = { "X3": [302, 162] };

/* fdm-cote-escalier : 3 passait à travers X5, puis à travers 4 (2e écran) et X4. On place les écrans sur sa route et 3 les frôle. */
JEUX["fdm-cote-escalier"].etapes = [
  { texte: "<b>1</b> remet de côté. <b>3</b> (la tireuse) sous le panier à droite. <b>5</b> au milieu de la raquette, <b>4</b> au coude gauche, <b>2</b> à l'aile droite.", att: { "1": [-6, 280], "2": [440, 250], "3": [310, 55], "4": [180, 195], "5": [250, 118] }, def: { "X1": [24, 280], "X3": [290, 88], "X5": [228, 142], "X4": [190, 165], "X2": [410, 230] }, ballon: 1 },
  { texte: "<b>3</b> passe sous l'écran de <b>5</b>. <b>X3</b> se cogne à l'écran.", att: { "3": [200, 100] }, def: { "X3": [270, 100] } },
  { texte: "<b>4</b> pose le 2e écran. <b>3</b> le frôle.", att: { "3": [135, 195], "4": [160, 205] }, def: { "X3": [222, 95], "X4": [180, 178] } },
  { texte: "<b>3</b> continue et sort à 3 points en haut à gauche.", att: { "3": [125, 300] }, def: {} },
  { texte: "Passe de <b>1</b> à <b>3</b>, seule.", att: {}, def: {}, ballon: 3 },
  { texte: "Tir à 3 points de <b>3</b>.", att: {}, def: {}, tir: true }
];

/* fdm-marteau, étape 2 : 1 « fonce par la ligne de fond » mais passait à travers X1. Elle passe par l'extérieur, X1 est battue. */
JEUX["fdm-marteau"].etapes[1].att["1"] = [390, 72];
JEUX["fdm-marteau"].etapes[1].def["X1"] = [375, 120];
JEUX["fdm-marteau"].etapes[1].def["X5"] = [345, 88];

/* fdm-isolation : OK. */

/* fdm-pnr-ecarte, étape 2 : l'écran de 5 était sur la route de 1, qui passait à travers. On le place pour que 1 le frôle. */
JEUX["fdm-pnr-ecarte"].etapes[1].att["5"] = [275, 270];

/* fdm-garder-ballon, étapes 2 et 3 : X1 passait à travers 1, puis se plaçait du mauvais côté (pas entre 1 et le panier) et dans la ligne de passe vers 5. */
JEUX["fdm-garder-ballon"].etapes[1].def["X1"] = [215, 258];
JEUX["fdm-garder-ballon"].etapes[2].def["X1"] = [225, 232];

/* fdm-defense-3pts, étape 5 : 3 dribblait à travers X5. On montre 3 qui contourne X5 (on la laisse passer), puis marque 2 points. */
JEUX["fdm-defense-3pts"].etapes[4] = { texte: "<b>3</b> doit dribbler vers le panier : on la laisse passer. Un panier à 2 points ne suffit pas à l'autre équipe.", att: { "3": [440, 140] }, def: { "X5": [415, 175] } };
JEUX["fdm-defense-3pts"].etapes.push({ texte: "<b>3</b> marque 2 points : nous menons encore de 1 point.", att: { "3": [300, 85] }, def: { "X5": [370, 130] }, tir: true });

/* fdm-passe-longue, étapes 2 à 6 : sprint de 400 en une seule étape (coupé en 2), 5 courait à travers X5, et la coupe de 2 était un grand saut. */
JEUX["fdm-passe-longue"].etapes = [
  JEUX["fdm-passe-longue"].etapes[0],
  { texte: "Au signal, <b>5</b> sprinte vers le panier d'en face. <b>2</b> et <b>3</b> courent aussi.", att: { "5": [250, 510], "2": [100, 560], "3": [400, 560] }, def: { "X5": [290, 500], "X2": [125, 540], "X3": [375, 540] } },
  { texte: "<b>5</b> continue jusqu'à la ligne à 3 points d'en face. <b>2</b> et <b>3</b> courent vers le panier qu'on attaque.", att: { "5": [250, 320], "2": [90, 360], "3": [410, 360] }, def: { "X5": [280, 370], "X2": [110, 420], "X3": [390, 420] } },
  { texte: "<b>1</b> lance la passe longue, haute, vers <b>5</b>.", att: {}, def: { "X5": [272, 348] }, ballon: 5 },
  { texte: "<b>5</b> attrape en sautant. <b>2</b> coupe vers le panier.", att: { "2": [150, 210] }, def: { "X2": [130, 270] } },
  { texte: "<b>5</b> passe à <b>2</b> sans dribbler.", att: { "2": [205, 100] }, def: { "X2": [165, 180] }, ballon: 2 },
  { texte: "Lay-up de <b>2</b> avant la sirène.", att: { "2": [228, 72] }, def: {}, tir: true }
];

/* ====== Réparations des dessins 2D : paquet 7 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 7 */

/* def-aide-recup, étape 2 : 2 fonce en ligne droite à travers X2. On coupe en 2 étapes : elle la bat côté ligne de fond, puis elle fonce. */
JEUX["def-aide-recup"].etapes.splice(1, 1,
  { texte: "<b>2</b> bat <b>X2</b> du côté de la ligne de fond.", att: { "2": [455, 160] }, def: { "X2": [415, 190] } },
  { texte: "<b>2</b> fonce vers le panier. <b>X2</b> est en retard, derrière elle.", att: { "2": [330, 110] }, def: { "X2": [385, 165] } });
/* def-aide-recup, étape 4 (l'aide) : X5 un peu décalée pour que la passe vers 5 ne passe pas à travers elle. */
JEUX["def-aide-recup"].etapes[3].def["X5"] = [305, 80];

/* def-closeout : OK */

/* def-ligne-de-fond, étape 3 : X5 « arrive pour l'arrêter » mais restait à 75 unités de 2. */
JEUX["def-ligne-de-fond"].etapes[2].def["X5"] = [410, 88];
/* def-ligne-de-fond, étape 4 : la passe de retour vers 1 passait à travers X1. X1 se replace devant 1, hors de la ligne de passe. */
JEUX["def-ligne-de-fond"].etapes[3].def["X1"] = [240, 288];

/* def-pnr-changer, étapes 3-4 : 1 passait à travers son propre écran (5). Elle contourne l'écran par l'extérieur ; X5 change et saute devant elle, et reste devant elle à l'étape 4. */
JEUX["def-pnr-changer"].etapes[2].att["1"] = [345, 300];
JEUX["def-pnr-changer"].etapes[2].def = { "X5": [335, 272], "X1": [270, 270] };
JEUX["def-pnr-changer"].etapes[3].def["X5"] = [335, 272];

/* def-pnr-sortir, étapes 3 à 5 : 1 et X1 passaient à travers l'écran (5), et X5 traversait 5 pour revenir. On redessine les trajets. */
JEUX["def-pnr-sortir"].etapes[2].att["1"] = [375, 315];
JEUX["def-pnr-sortir"].etapes[2].def = { "X5": [365, 285], "X1": [285, 322] };
JEUX["def-pnr-sortir"].etapes[3].def = { "X1": [360, 285], "X5": [305, 150], "X4": [230, 110] };
JEUX["def-pnr-sortir"].etapes[4].def = { "X5": [285, 118], "X4": [150, 80] };
JEUX["def-pnr-sortir"].etapes[4].texte = "Tout le monde a retrouvé sa joueuse. <b>1</b> repasse à <b>2</b>.";

/* def-pnr-en-bas : 1 passait à travers l'écran et X1 à travers 1 (deux fois). On refait les étapes 3 à 5. */
JEUX["def-pnr-en-bas"].etapes.splice(2, 3,
  { texte: "<b>1</b> passe l'écran par l'extérieur. <b>X1</b> passe <b>par-dessus</b> l'écran et la suit.", att: { "1": [355, 295] }, def: { "X1": [288, 328] } },
  { texte: "<b>1</b> fonce, mais <b>X5</b> est entre elle et le panier : pas de lay-up. <b>X1</b> la rattrape par derrière. <b>5</b> roule, mais <b>X5</b> est déjà en bas.", att: { "1": [330, 215], "5": [300, 230] }, def: { "X1": [340, 250], "X5": [295, 165] } },
  { texte: "<b>X1</b> revient à côté d'elle, la main levée : <b>1</b> doit tirer de loin, gênée.", att: {}, def: { "X1": [355, 205] }, tir: true });

/* def-poste-devant : OK */

/* def-poste-double, étape 2 : le texte dit « X5 est derrière elle », mais X5 était devant 5 (côté ballon). Étape 5 : X5 reprend cette place. */
JEUX["def-poste-double"].etapes[1].def = { "X5": [200, 72] };
JEUX["def-poste-double"].etapes[4].def["X5"] = [200, 75];

/* def-tireuse-refuser, étapes 2-3 : le texte dit que X5 est « déjà dans la raquette », mais elle n'y arrivait qu'après. Elle arrive pendant la coupe de 2. */
JEUX["def-tireuse-refuser"].etapes[1].def["X5"] = [270, 110];
JEUX["def-tireuse-refuser"].etapes[1].texte = "<b>2</b> coupe dans le dos de <b>X2</b>, vers le panier. <b>X2</b> tourne la tête vers elle et la suit. <b>X5</b> glisse dans la raquette.";
JEUX["def-tireuse-refuser"].etapes[2].def = { "X2": [395, 260] };
JEUX["def-tireuse-refuser"].etapes[2].texte = "<b>X5</b> est dans la raquette : la passe est fermée. <b>2</b> ressort à l'aile.";

/* def-tireuse-ecran, étape 2 : X2 « dans son dos » était devant 2 : 2 lui rentrait dedans en sortant du coin. */
JEUX["def-tireuse-ecran"].etapes[1].def["X2"] = [440, 40];

/* def-rebond-boxer, étape 1 : X4 et X5 étaient derrière leurs joueuses (côté terrain) et se traversaient en boxant. Elles commencent entre leur joueuse et le panier. */
JEUX["def-rebond-boxer"].etapes[0].def["X4"] = [300, 100];
JEUX["def-rebond-boxer"].etapes[0].def["X5"] = [200, 100];

/* def-dans-le-dos, étapes 2-3 : 3 passait à travers X3. 3 coupe derrière X3, puis X3 lui barre la route. Étape 4 : la passe vers 1 passait à travers X1. */
JEUX["def-dans-le-dos"].etapes[1].att["3"] = [150, 145];
JEUX["def-dans-le-dos"].etapes[1].def = {};
JEUX["def-dans-le-dos"].etapes[2].att["3"] = [170, 130];
JEUX["def-dans-le-dos"].etapes[2].def = { "X3": [195, 112] };
JEUX["def-dans-le-dos"].etapes[3].def = { "X1": [240, 288] };
JEUX["def-dans-le-dos"].etapes[3].texte = "Pas de passe possible : <b>2</b> repasse à <b>1</b>. <b>X1</b> se replace devant elle.";

/* nd-hh-placement, étape 2 : X1 « saute vers le ballon » et finissait dans la ligne de passe vers 2. Un peu plus haut. */
JEUX["nd-hh-placement"].etapes[1].def["X1"] = [300, 268];

/* nd-hh-piege-coin, étape 2 : « genou contre genou » mais X2 restait à 65 unités de 4. Vrai piège serré. */
JEUX["nd-hh-piege-coin"].etapes[1].def = { "X2": [450, 78], "X4": [432, 50] };

/* nd-zone-23, étape 4 : passe du coin directement en haut, à travers X2. On ajoute la passe de retour à l'aile (2), puis le retour en haut. */
JEUX["nd-zone-23"].etapes.splice(3, 0,
  { texte: "Passe de retour à <b>2</b>. <b>X2</b> ressort sur elle, <b>X5</b> recule. Les trois de derrière glissent avec le ballon.", att: {}, def: { "X2": [400, 225], "X5": [405, 125], "X4": [300, 90], "X3": [160, 112], "X1": [260, 220] }, ballon: 2 });

/* nd-zone-32 : OK (passe du coin vers le haut, mais aucune défenseuse sur la ligne). */
/* nd-zone-131, étape 2 : X1 finissait sur la ligne de la passe vers 2. Un peu décalée. */
JEUX["nd-zone-131"].etapes[1].def["X1"] = [320, 262];
/* nd-presse-1211 : OK */

/* nd-presse-221, étape 3 : grand saut (2 traverse le demi-terrain en une étape). On coupe en 2 ; X2, X4 et X5 bougent à l'étape où le texte en parle. */
JEUX["nd-presse-221"].etapes.splice(2, 2,
  { texte: "<b>2</b> dribble le long de la ligne de côté. <b>X1</b> la suit, du côté du milieu : elle ne peut pas couper vers le centre.", att: { "2": [80, 290] }, def: { "X1": [115, 280] } },
  { texte: "<b>2</b> continue le long de la ligne. Juste après la ligne du milieu : <b>piège</b> de <b>X1</b> (derrière) et <b>X3</b> (devant).", att: { "2": [70, 505] }, def: { "X1": [100, 470], "X3": [75, 550] } },
  { texte: "<b>X2</b> coupe la passe au milieu, <b>X4</b> la passe le long de la ligne, <b>X5</b> garde le panier. <b>2</b> est coincée : elle n'a plus le droit de revenir en arrière (retour en zone), et la ligne de côté l'enferme aussi.", att: {}, def: { "X2": [220, 330], "X4": [160, 560], "X5": [280, 700] } });

/* spe-box-ecrans : 2 traversait 4, X5 et 5, et X2 traversait la boîte. On redessine tout : 2 longe la ligne de fond (écran de 4), puis remonte à l'aile (écran de 5). */
JEUX["spe-box-ecrans"].etapes = [
  { texte: "<b>2</b> (notre meilleure) est sous le panier, <b>X2</b> collée à elle. Les 4 autres défenseuses forment une <b>boîte</b> (carré).", att: { "1": [250, 320], "2": [250, 60], "3": [60, 240], "4": [370, 70], "5": [400, 200] }, def: { "X2": [262, 88], "X1": [190, 235], "X3": [310, 235], "X4": [190, 105], "X5": [310, 105] }, ballon: 1 },
  { texte: "<b>4</b> pose un écran sur <b>X2</b>. <b>2</b> part à droite le long de la ligne de fond, en le frôlant.", att: { "2": [390, 50], "4": [290, 92] }, def: { "X2": [268, 80], "X5": [322, 122] } },
  { texte: "<b>5</b> pose le 2e écran. <b>2</b> remonte à l'aile droite. <b>X2</b> est restée derrière.", att: { "2": [440, 265], "5": [395, 170] }, def: { "X2": [332, 55] } },
  { texte: "Passe à <b>2</b>. <b>X3</b> doit quitter la boîte pour l'arrêter.", att: {}, def: { "X3": [422, 236] }, ballon: 2 },
  { texte: "La boîte a un trou au coude droit : <b>4</b> y monte et reçoit.", att: { "4": [305, 195] }, def: { "X4": [250, 150] }, ballon: 4 },
  { texte: "Tir de <b>4</b>, seule au coude. (Si <b>X3</b> n'est pas sortie, c'est <b>2</b> qui tire.)", att: {}, def: {}, tir: true }
];

/* ====== Réparations des dessins 2D : paquet 8 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 8 */

/* spe-box-trous, étape 1 : 3 un peu plus haut à l'aile, pour que la passe de 1 ne frôle pas X1. */
JEUX["spe-box-trous"].etapes[0].att["3"] = [70, 270];
/* spe-box-trous, étape 4 : X4 sort vers 3 (pas vers le vide) et 4 plonge vraiment au panier, comme le dit le texte. */
JEUX["spe-box-trous"].etapes[3].def = { "X4": [105, 235] };
JEUX["spe-box-trous"].etapes[3].att = { "4": [235, 95] };
JEUX["spe-box-trous"].etapes[3].texte = "Tir à 3 points de <b>3</b>. <b>X4</b> sort sur elle : <b>4</b> plonge au panier pour la passe.";

/* spe-triangle, étapes 2-3 : l'écran est à droite de X1 mais 1 partait à gauche (l'écran ne servait à rien) et frôlait l'écran. 1 se sert de l'écran, X1 reste bloquée. */
JEUX["spe-triangle"].etapes[1].att = { "2": [285, 288] };
JEUX["spe-triangle"].etapes[1].def = { "X2": [310, 265] };
JEUX["spe-triangle"].etapes[2] = { texte: "<b>1</b> passe à côté de l'écran et attaque à droite. <b>X1</b> est bloquée. <b>X3</b>, la pointe du triangle, doit sortir l'arrêter.", att: { "1": [360, 285] }, def: { "X1": [265, 300], "X3": [335, 245] } };
JEUX["spe-triangle"].etapes[3].texte = "Personne ne garde <b>3</b> : longue passe, et tir à 3 points.";
/* spe-triangle, étape 5 : X4 sort vraiment vers 3. */
JEUX["spe-triangle"].etapes[4].def = { "X4": [95, 225] };

/* spe-piege-mi, étape 4 : la passe de 5 à 3 passait à travers X3. X3 vient sur 5 sans couper la ligne de passe. */
JEUX["spe-piege-mi"].etapes[3].def = { "X3": [230, 305] };

/* spe-changent-poste, étapes 1-2 : 5 posait l'écran et 1 partait en même temps : elles se rentraient dedans. On pose l'écran d'abord, puis 1 part. */
JEUX["spe-changent-poste"].etapes.splice(1, 1,
  { texte: "<b>5</b> pose l'écran à côté de <b>X1</b>.", att: { "5": [282, 290] }, def: { "X5": [305, 262] } },
  { texte: "<b>1</b> frôle l'écran et part à droite : elles <b>changent</b>. <b>X5</b> (la grande) prend <b>1</b>, <b>X1</b> (la petite) prend <b>5</b>.", att: { "1": [365, 290] }, def: { "X5": [350, 262], "X1": [272, 262] } });

/* spe-changent-glisse, étapes 2-4 : X5 passait à travers 5 ; X1 partait à gauche sans raison et la passe à 5 traversait X1 et X5. */
JEUX["spe-changent-glisse"].etapes[1].att = { "5": [305, 250] };
JEUX["spe-changent-glisse"].etapes[1].def = { "X5": [275, 305], "X1": [255, 250] };
JEUX["spe-changent-glisse"].etapes[2].att = { "5": [280, 110] };
JEUX["spe-changent-glisse"].etapes[2].def = { "X1": [235, 215] };
JEUX["spe-changent-glisse"].etapes[2].texte = "<b>5</b> ne pose pas l'écran : elle <b>file</b> vers le panier. Plus personne n'est devant elle : <b>X1</b> est en retard.";

/* spe-refus-dos : OK (la passe de 1 part tout près de X1 qui la garde : normal). */

/* spe-refus-poste-haut, étapes 1-2 : 5 partait du bloc gauche et traversait X5 pour aller au coude droit. Elle part du bloc droit. */
JEUX["spe-refus-poste-haut"].etapes[0].att["5"] = [330, 95];
JEUX["spe-refus-poste-haut"].etapes[0].def["X5"] = [305, 115];
JEUX["spe-refus-poste-haut"].etapes[1].def = { "X5": [290, 180] };

/* presse-221, étape 5 : 3 sautait de 613 unités et 4 de 295. 3 part dès la passe de 5, et on ajoute une étape de course. */
JEUX["presse-221"].etapes[3].att = { "4": [420, 360], "3": [300, 640] };
JEUX["presse-221"].etapes[3].texte = "<b>5</b> se retourne et passe loin devant à <b>4</b>. <b>3</b> part en courant.";
JEUX["presse-221"].etapes.splice(4, 0, { texte: "<b>4</b> dribble vers le panier. <b>3</b> court de l'autre côté pour l'aider.", att: { "4": [380, 230], "3": [180, 420] }, def: { "X5": [320, 200] } });

/* ca-sortie-rebond, étape 3 : grand saut de tout le monde (≈300) et 1 passait à travers X3. On ajoute une étape de course. Étape 5 : la passe à 3 traversait X1. */
JEUX["ca-sortie-rebond"].etapes[4].def = { "X1": [245, 210] };
JEUX["ca-sortie-rebond"].etapes[2].att["2"] = [60, 440];
JEUX["ca-sortie-rebond"].etapes[2].att["3"] = [440, 440];
JEUX["ca-sortie-rebond"].etapes.splice(2, 0, { texte: "<b>1</b> dribble vers le milieu. <b>2</b> et <b>3</b> sprintent sur les côtés.", att: { "1": [350, 610], "2": [80, 605], "3": [385, 585], "4": [220, 760], "5": [275, 805] }, def: { "X1": [325, 560], "X2": [135, 610], "X3": [365, 590], "X4": [200, 760], "X5": [300, 790] } });

/* ca-3c2, étape 2 : saut de 360. On ajoute une étape de course. */
JEUX["ca-3c2"].etapes.splice(1, 0, { texte: "<b>1</b> dribble au milieu. <b>2</b> et <b>3</b> courent sur les côtés, larges. <b>X1</b> et <b>X2</b> reculent.", att: { "1": [250, 620], "2": [95, 595], "3": [405, 595] }, def: { "X1": [250, 430], "X2": [250, 220] } });

/* ca-2c1, étape 2 : saut de 360. On ajoute une étape de course. */
JEUX["ca-2c1"].etapes.splice(1, 0, { texte: "<b>1</b> dribble vers le haut, <b>2</b> court à côté, bien écartée. <b>X1</b> recule.", att: { "1": [160, 620], "2": [370, 610] }, def: { "X1": [250, 315] } });

/* ca-traineuse, étape 3 : 1 sautait de 277. Petit recalage de sa place. */
JEUX["ca-traineuse"].etapes[2].att["1"] = [280, 550];

/* ca-apres-panier, étape 2 : 2, 3 et 4 sautaient de 310 à 400. On coupe la course en 2 ; X1 s'écarte de la ligne de la passe longue. */
JEUX["ca-apres-panier"].etapes[1].def["X1"] = [330, 780];
JEUX["ca-apres-panier"].etapes[1].texte = "Elles courent toujours. La défense est en retard.";
delete JEUX["ca-apres-panier"].etapes[1].ballon;
JEUX["ca-apres-panier"].etapes.splice(1, 0, { texte: "Remise tout de suite à <b>1</b>. <b>4</b> sprinte vers l'autre panier, <b>2</b> et <b>3</b> courent sur les côtés.", att: { "2": [90, 610], "3": [415, 605], "4": [250, 500] }, def: { "X4": [212, 590], "X2": [150, 700], "X3": [380, 640], "X1": [315, 800] }, ballon: 1 });

/* rep-repli : grands sauts (jusqu'à 480), X2 et X4 passaient à travers 2 et 4, et à la fin X4 était derrière son attaquante (mauvais côté). Tableau refait en 5 étapes. */
JEUX["rep-repli"].etapes = [
  { texte: "Nous attaquions en bas. L'autre équipe prend le rebond (<b>5</b>) et va attaquer le panier du haut.", att: { "1": [250, 740], "2": [90, 760], "3": [420, 760], "4": [210, 830], "5": [290, 880] }, def: { "X1": [250, 700], "X2": [115, 800], "X3": [400, 800], "X4": [185, 850], "X5": [300, 860] }, ballon: 5 },
  { texte: "Passe de sortie à <b>1</b>. <b>X1</b>, la plus proche, saute devant elle pour <b>arrêter le ballon</b>. Les autres sprintent.", att: { "1": [400, 680] }, def: { "X1": [380, 640], "X2": [130, 600], "X3": [380, 600], "X4": [240, 640], "X5": [300, 700] }, ballon: 1 },
  { texte: "<b>X4</b> sprinte vers le panier qu'on défend pour le <b>protéger</b>. Les autres reviennent en regardant le ballon par-dessus l'épaule.", att: { "1": [390, 560], "2": [90, 560], "3": [420, 560], "4": [240, 680], "5": [300, 760] }, def: { "X1": [370, 525], "X4": [250, 385], "X2": [120, 420], "X3": [380, 430], "X5": [280, 520] } },
  { texte: "<b>X4</b> arrive sous le panier : il est protégé. <b>X1</b> reste devant le ballon.", att: { "1": [380, 450], "2": [90, 350], "3": [420, 350], "4": [250, 500], "5": [300, 650] }, def: { "X1": [360, 420], "X4": [250, 130], "X2": [120, 250], "X3": [380, 280], "X5": [260, 350] } },
  { texte: "On parle : « <b>J'ai la 2 !</b> » Chacune trouve une joueuse, et on défend normalement.", att: { "1": [390, 330], "2": [80, 230], "3": [440, 200], "4": [250, 380], "5": [280, 450] }, def: { "X1": [370, 300], "X2": [105, 215], "X3": [415, 185], "X5": [250, 345], "X4": [280, 370] } }
];

/* rep-2c1, étape 2 : saut de 320. On ajoute une étape de course. */
JEUX["rep-2c1"].etapes.splice(1, 0, { texte: "Elles dribblent vers le haut. <b>X1</b> recule vers le panier, <b>X2</b> sprinte derrière elles.", att: { "1": [155, 600], "2": [370, 595] }, def: { "X1": [250, 290], "X2": [275, 725] } });

/* rep-3c2, étape 2 : saut de 340. On ajoute une étape de course. */
JEUX["rep-3c2"].etapes.splice(1, 0, { texte: "Elles foncent vers le haut. <b>X1</b> et <b>X2</b> reculent, <b>X3</b> sprinte derrière elles.", att: { "1": [250, 610], "2": [80, 585], "3": [420, 585] }, def: { "X1": [250, 400], "X2": [250, 200], "X3": [310, 745] } });

/* rj-fond-ligne, étapes 1-3 : 5 coupait à travers l'écran de 4 et à côté de X5. L'écran est posé à côté de X5, et 5 coupe à côté de l'écran. */
JEUX["rj-fond-ligne"].etapes[0].def["X5"] = [380, 160];
JEUX["rj-fond-ligne"].etapes[1].att["4"] = [365, 135];
JEUX["rj-fond-ligne"].etapes[1].def = { "X2": [75, 60], "X3": [250, 285], "X4": [365, 105] };
JEUX["rj-fond-ligne"].etapes[2].def = { "X5": [385, 130] };

/* rj-fond-retour, étapes 3-4 : 1 coupait à travers X1 et l'écran de 4 était du mauvais côté. L'écran est entre X1 et le chemin de 1. */
JEUX["rj-fond-retour"].etapes[2].att = { "1": [395, 80], "4": [345, 45] };
JEUX["rj-fond-retour"].etapes[2].def = { "X1": [360, 30], "X4": [315, 50] };
JEUX["rj-fond-retour"].etapes[3].att = { "1": [265, 75] };
JEUX["rj-fond-retour"].etapes[3].def = { "X1": [365, 40] };

/* rj-fond-ascenseur, étapes 1-3 : X3 partait devant 3 et la traversait ; la passe finale passait à travers les « portes ». */
JEUX["rj-fond-ascenseur"].etapes[0].def["X3"] = [265, 85];
JEUX["rj-fond-ascenseur"].etapes[1].def = { "X3": [262, 180] };
JEUX["rj-fond-ascenseur"].etapes[2].att["3"] = [330, 290];

/* rj-cote-securite, étapes 1-4 : 2 remontait à travers X2 et à travers l'écran de 5 ; le texte de l'étape 4 parlait au conditionnel d'un geste dessiné. */
JEUX["rj-cote-securite"].etapes[0].def["X2"] = [120, 225];
JEUX["rj-cote-securite"].etapes[1] = { texte: "<b>5</b> descend poser un écran sur <b>X2</b>.", att: { "5": [115, 255] }, def: {} };
JEUX["rj-cote-securite"].etapes[2] = { texte: "<b>2</b> remonte vers le ballon en frôlant l'écran et reçoit. <b>X2</b> est bloquée.", att: { "2": [150, 360] }, def: { "X2": [118, 235] }, ballon: 2 };
JEUX["rj-cote-securite"].etapes[3] = { texte: "<b>1</b> entre sur le terrain. <b>5</b> se tourne vers le ballon : si <b>2</b> avait été refusée, c'était le 2e choix.", att: { "1": [40, 300], "5": [120, 270] }, def: { "X1": [60, 280], "X5": [145, 265] } };

/* ====== Réparations des dessins 2D : paquet 9 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 9 */

/* rj-cote-x, étape 2 : 3 passait à travers X2 pendant le croisement. X2 et X3 se cognent maintenant entre elles, sans toucher 3. */
JEUX["rj-cote-x"].etapes[1].att = { "2": [90, 370], "3": [195, 75] };
JEUX["rj-cote-x"].etapes[1].def = { "X2": [222, 185], "X3": [230, 205] };

/* lf-ils-tirent, étape 4 : X3 partait aussi sans que le texte le dise. Étape 5 : grands sauts (jusqu'à 472) coupés en 2 étapes. */
JEUX["lf-ils-tirent"].etapes[3].texte = "Le rebond est pour nous. <b>X1</b>, <b>X2</b> et <b>X3</b> partent déjà vers l'autre panier. <b>X5</b> passe à <b>X1</b>.";
JEUX["lf-ils-tirent"].etapes.splice(4, 0, {
  texte: "<b>X1</b> dribble vers l'autre panier. <b>X2</b> et <b>X3</b> courent sur les côtés. Les adversaires reviennent en courant.",
  att: { "1": [260, 622], "2": [385, 495], "3": [165, 390], "4": [165, 750], "5": [335, 750] },
  def: { "X1": [280, 420], "X2": [445, 315], "X3": [100, 450], "X4": [195, 737], "X5": [310, 787] }
});
JEUX["lf-ils-tirent"].etapes[5].texte = "<b>X1</b> arrive au milieu, <b>X2</b> et <b>X3</b> sont sur les côtés. Une seule adversaire est revenue.";

/* lf-on-tire, étape 3 : X4 et X5 bougeaient sans que le texte le dise. */
JEUX["lf-on-tire"].etapes[2].texte = "<b>4</b> et <b>5</b> passent par le milieu de la raquette pour aller chercher le rebond. <b>X4</b> et <b>X5</b> essaient de les bloquer. <b>2</b> et <b>3</b> reculent tout de suite.";

/* entre-deux, étape 3 : X1, X2 et X3 bougeaient sans que le texte le dise. */
JEUX["entre-deux"].etapes[2].texte = "<b>1</b> et <b>2</b> foncent vers le panier qu'on attaque tout de suite. Les défenseuses courent derrière elles.";

/* om-grande-dehors, étape 3 : 1 passait à travers X1 (du mauvais côté de l'écran). 1 contourne maintenant l'écran par la droite, puis fonce dans la raquette vide. */
JEUX["om-grande-dehors"].etapes = [
  JEUX["om-grande-dehors"].etapes[0],
  JEUX["om-grande-dehors"].etapes[1],
  { texte: "<b>1</b> frôle l'écran par la droite. <b>X1</b> est bloquée.", att: { "1": [330, 340] }, def: { "X1": [255, 292] } },
  { texte: "<b>La raquette est vide</b> : <b>1</b> fonce vers le panier.", att: { "1": [340, 170] }, def: {} },
  { texte: "Lay-up de <b>1</b>. Si <b>X5</b> redescend vite, <b>5</b> est seule en haut pour tirer.", att: { "1": [280, 75] }, def: { "X5": [285, 200] }, tir: true }
];

/* om-penetre-passe, étape 2 : 1 fonçait à travers X1. 1 dribble d'abord à droite pour passer X1, puis fonce. La passe à 5 ne passe plus contre X5. */
JEUX["om-penetre-passe"].etapes = [
  JEUX["om-penetre-passe"].etapes[0],
  { texte: "<b>1</b> dribble vers la droite pour passer <b>X1</b>.", att: { "1": [300, 310] }, def: { "X1": [270, 280] } },
  { texte: "<b>1</b> fonce dans la raquette. <b>X1</b> est en retard. <b>X5</b> monte pour l'arrêter.", att: { "1": [290, 170] }, def: { "X1": [265, 215], "X5": [285, 130] } },
  { texte: "<b>1</b> passe à <b>5</b>, seule derrière.", att: { "5": [340, 60] }, def: {}, ballon: 5 },
  { texte: "<b>5</b> marque tout près du panier.", att: { "5": [295, 62] }, def: {}, tir: true }
];

/* om-poste-bas, étape 2 : X3 s'éloignait de 3 sans que le texte le dise. Elle sort maintenant sur elle. */
JEUX["om-poste-bas"].etapes[1].def = { "X3": [88, 222], "X5": [205, 112] };
JEUX["om-poste-bas"].etapes[1].texte = "Passe à <b>3</b>, <b>X3</b> sort sur elle. <b>5</b> se fait large et bloque <b>X5</b> avec son dos, une main levée vers le ballon.";

/* om-haut-bas : OK */

/* om-venir-ballon, étapes 1-4 : 2 passait à travers X2, puis la passe « courte » à 4 faisait 26 pieds et traversait X2. 4 remonte vers le ballon, passe loin de X2. */
JEUX["om-venir-ballon"].etapes[0].def = { ...JEUX["om-venir-ballon"].etapes[0].def, "X2": [400, 235] };
JEUX["om-venir-ballon"].etapes[1].att = { "2": [370, 295] };
JEUX["om-venir-ballon"].etapes[1].def = { "X2": [395, 255] };
JEUX["om-venir-ballon"].etapes[2].texte = "<b>2</b> attrape à deux mains, <b>pivote</b> et protège le ballon avec son corps. <b>X2</b> vient la presser. <b>2</b> regarde le panier.";
JEUX["om-venir-ballon"].etapes[2].def = { "X2": [355, 268] };
JEUX["om-venir-ballon"].etapes[3] = { texte: "<b>4</b> remonte vers le ballon. Passe à terre à <b>4</b>, loin de <b>X2</b> : une passe courte et sûre.", att: { "4": [450, 150] }, def: { "X4": [425, 125] }, ballon: 4 };

/* om-espacement, étapes 3-4 : 1 coupait à travers X1, et X1 finissait sous le panier sur le chemin de 1. X1 regarde le ballon, 1 coupe dans son dos. */
JEUX["om-espacement"].etapes[2] = { texte: "<b>1</b> passe à <b>2</b>. <b>X1</b> se tourne vers le ballon : <b>1</b> coupe vers le panier dans son dos.", att: { "1": [215, 160] }, def: { "X1": [310, 270] }, ballon: 2 };
JEUX["om-espacement"].etapes[3] = { texte: "<b>2</b> lui redonne le ballon : lay-up. <b>X1</b> arrive trop tard. Avec de l'espace, les passes sont faciles.", att: { "1": [240, 80] }, def: { "X1": [270, 170] }, ballon: 1, tir: true };

/* z23-milieu, étape 2 : 4 traversait X3 pour monter au milieu. Elle remonte d'abord derrière X3, puis entre dans le trou. */
JEUX["z23-milieu"].etapes.splice(1, 1,
  { texte: "<b>4</b> remonte le long de la zone, derrière <b>X3</b>.", att: { "4": [110, 160] }, def: {} },
  { texte: "<b>4</b> entre <b>au milieu</b>, dans le trou de la zone, et reçoit.", att: { "4": [245, 190] }, def: {}, ballon: 4 }
);

/* z23-ligne-de-fond, étape 3 : grand saut (420) de 3 coupé en 2 étapes. */
JEUX["z23-ligne-de-fond"].etapes.splice(2, 1,
  { texte: "<b>3</b> court <b>sous la zone</b>, le long de la ligne de fond.", att: { "3": [250, 25] }, def: { "X3": [230, 85] } },
  { texte: "<b>3</b> continue vers le coin droit. <b>5</b> pose un écran sur <b>X5</b>.", att: { "3": [460, 45], "5": [395, 105] }, def: { "X5": [380, 125] } }
);

/* z131-coins, étapes 1-2 : la passe de 1 à 3 traversait X3 (pile sur la ligne de passe). X3 est un peu plus à l'intérieur et piège par le haut. */
JEUX["z131-coins"].etapes[0].def = { ...JEUX["z131-coins"].etapes[0].def, "X3": [140, 200] };
JEUX["z131-coins"].etapes[1].def = { ...JEUX["z131-coins"].etapes[1].def, "X3": [100, 105] };

/* deux-fins-homme : 1 passait à travers X1 et 5 (étape 3), 2 à travers 5 et X2 (étape 6). Textes mis au féminin. */
JEUX["deux-fins-homme"].resume = "1 passe et coupe jusqu'au coin. Sa défenseuse la suit : c'est homme à homme, donc écran de 5 pour 2.";
JEUX["deux-fins-homme"].court = "1 est suivie : « Écran ! » 5 bloque pour 2, puis court au panier.";
JEUX["deux-fins-homme"].etapes[1].def = { "X1": [275, 295] };
JEUX["deux-fins-homme"].etapes[2] = { texte: "<b>1</b> coupe vers le panier. On regarde sa défenseuse.", att: { "1": [335, 120] }, def: { "X1": [360, 140] } };
JEUX["deux-fins-homme"].etapes[3] = { texte: "<b>1</b> finit dans le coin droit. <b>X1</b> la suit jusqu'au bout : <b>homme à homme</b>. Le banc crie « Écran ! »", att: { "1": [458, 55] }, def: { "X1": [430, 80] } };
JEUX["deux-fins-homme"].etapes[5] = { texte: "<b>2</b> dribble en frôlant l'écran : <b>X2</b> est bloquée. <b>X5</b> sort sur <b>2</b>.", att: { "2": [300, 245] }, def: { "X2": [378, 192], "X5": [275, 220] } };
JEUX["deux-fins-homme"].etapes[6] = { texte: "<b>5</b> court au panier et reçoit. (Si <b>X5</b> reste avec elle, c'est <b>2</b> qui attaque le panier.)", att: { "5": [310, 100] }, def: { "X2": [335, 240] }, ballon: 5 };

/* deux-fins-zone, étape 4 : 1 passait à travers X4 en allant au coin. X4 sort un peu plus haut. Textes mis au féminin. */
JEUX["deux-fins-zone"].court = "1 n'est pas suivie : « Milieu ! » Passe à 5, qui trouve la joueuse libre.";
JEUX["deux-fins-zone"].etapes[2].texte = "<b>1</b> coupe vers le panier. On regarde : <b>X1</b> ne la suit pas.";
JEUX["deux-fins-zone"].etapes[3].texte = "<b>1</b> finit dans le coin droit. <b>X1</b> est restée en haut : c'est une <b>zone</b>. Le banc crie « Milieu ! » <b>X4</b> sort vers le coin.";
JEUX["deux-fins-zone"].etapes[3].att = { "1": [458, 45] };
JEUX["deux-fins-zone"].etapes[3].def = { "X4": [415, 120] };
JEUX["deux-fins-zone"].etapes[6].texte = "Panier de <b>4</b>. (Si <b>X3</b> descend sur elle, <b>3</b> est libre à l'aile gauche. <b>1</b> attend aussi dans le coin.)";

/* eu-espagnol, étapes 3-4 : 1 passait à travers 5 (l'écran) et X1. 1 contourne l'écran, X1 reste bloquée, puis 1 continue son dribble. Logique du jeu gardée. */
JEUX["eu-espagnol"].etapes[2].texte = "<b>1</b> attaque à droite en frôlant l'écran : <b>X1</b> est bloquée. <b>X5</b> recule pour l'arrêter. En même temps, <b>3</b> monte poser un écran dans le dos de <b>X5</b>.";
JEUX["eu-espagnol"].etapes[2].att = { ...JEUX["eu-espagnol"].etapes[2].att, "1": [335, 322] };
JEUX["eu-espagnol"].etapes[2].def = { ...JEUX["eu-espagnol"].etapes[2].def, "X1": [262, 310] };
JEUX["eu-espagnol"].etapes[3].texte = "<b>1</b> continue son dribble. " + JEUX["eu-espagnol"].etapes[3].texte;
JEUX["eu-espagnol"].etapes[3].att = { ...JEUX["eu-espagnol"].etapes[3].att, "1": [355, 250] };

/* eu-def-espagnol, étapes 3-5 : 1 et X1 passaient à travers 5, puis 3 à travers X5. X1 passe par-dessus l'écran, X5 prend 3 du côté du panier. */
JEUX["eu-def-espagnol"].etapes[2].texte = "<b>1</b> frôle l'écran, <b>X1</b> passe par-dessus. <b>3</b> monte dans le dos de <b>X5</b>. <b>X3</b> crie : « Dos ! Change ! »";
JEUX["eu-def-espagnol"].etapes[2].att = { ...JEUX["eu-def-espagnol"].etapes[2].att, "1": [335, 322] };
JEUX["eu-def-espagnol"].etapes[2].def = { ...JEUX["eu-def-espagnol"].etapes[2].def, "X1": [310, 255] };
JEUX["eu-def-espagnol"].etapes[3].texte = "<b>1</b> continue son dribble. <b>5</b> court vers le panier : <b>X3</b> la prend et reste entre elle et le panier. <b>X5</b> prend <b>3</b>. <b>X1</b> revient devant <b>1</b>.";
JEUX["eu-def-espagnol"].etapes[3].att = { ...JEUX["eu-def-espagnol"].etapes[3].att, "1": [355, 250] };
JEUX["eu-def-espagnol"].etapes[3].def = { ...JEUX["eu-def-espagnol"].etapes[3].def, "X1": [340, 225], "X5": [320, 160] };
JEUX["eu-def-espagnol"].etapes[4].def = { ...JEUX["eu-def-espagnol"].etapes[4].def, "X5": [240, 262] };

/* eu-passe-courte, étapes 3-5 : 1 et X1 passaient à travers 5, et la passe à 5 frôlait X1. 1 passe sous l'écran, X1 par-dessus ; la passe part vite. */
JEUX["eu-passe-courte"].etapes[2].att = { "1": [370, 305] };
JEUX["eu-passe-courte"].etapes[2].def = { "X5": [390, 272], "X1": [345, 250] };
JEUX["eu-passe-courte"].etapes[3].texte = "<b>5</b> ne court pas jusqu'au panier : elle <b>s'arrête aux lancers francs</b>, les mains prêtes. <b>1</b> lui passe vite le ballon, avant que le piège se ferme.";
JEUX["eu-passe-courte"].etapes[4].def = { "X3": [238, 108], "X1": [300, 235], "X5": [340, 240] };

/* eu-def-barcelone, étape 3 : X1 passait à travers 5 pendant le changement. 5 roule moins loin, X1 passe devant elle, côté ballon. */
JEUX["eu-def-barcelone"].etapes[2].att = { ...JEUX["eu-def-barcelone"].etapes[2].att, "5": [282, 190] };
JEUX["eu-def-barcelone"].etapes[2].def = { ...JEUX["eu-def-barcelone"].etapes[2].def, "X1": [310, 145] };

/* mv-5dehors : OK (pas de défense dessinée, c'est voulu) */

/* ====== Réparations des dessins 2D : paquet 10 (agent réviseur, 2026-12-21) ====== */
/* Réparations des dessins 2D, paquet 10 */

/* mv-cercle : OK */
/* mv-4dehors : OK */

/* mv-3dehors, étape 4 : 3 passe à travers 1 (l'écran est pile sur son chemin, et 1 bouge en même temps). On pose l'écran un peu plus haut, 3 passe d'abord, puis 1 ressort. */
JEUX["mv-3dehors"].etapes.splice(4, 0, { texte: "1 ressort à l'aile gauche.", att: { "1": [75, 225] } });
JEUX["mv-3dehors"].etapes[3] = { texte: "3 monte en haut en frôlant l'écran de <b>1</b>.", att: { "3": [250, 312] } };
JEUX["mv-3dehors"].etapes[2].att = { "1": [130, 280] };

/* mv-dribble : OK (pas de défenseuses dessinées dans les mv-*, c'est voulu) */

/* mv-swing (fait de la fin vers le début) */
/* étape 20 : coupe flex trop longue (281) et 2 traverse 4 qui vient au milieu en même temps → 2 temps. */
JEUX["mv-swing"].etapes.splice(20, 0, { texte: "2 arrive au poste bas côté ballon. 4 vient au milieu.", att: { "2": [322, 92], "4": [250, 200] } });
JEUX["mv-swing"].etapes[19] = { texte: "2 coupe en frôlant l'écran de <b>4</b> (coupe flex).", att: { "2": [190, 160] } };
/* étapes 17-18 : 5 et 1 échangent leurs places en se rentrant dedans de face → 5 pose l'écran, 1 s'écarte, puis 5 remonte et reçoit. */
JEUX["mv-swing"].etapes[17] = { texte: "5 remonte en haut à droite. 3 lui passe.", ballon: "5", att: { "5": [330, 306] } };
JEUX["mv-swing"].etapes.splice(17, 0, { texte: "1 s'écarte à l'aile droite en frôlant l'écran de <b>5</b>.", att: { "1": [425, 225] } });
JEUX["mv-swing"].etapes[16] = { texte: "De l'autre côté, 5 monte faire un écran pour 1.", att: { "5": [380, 290] } };
/* étape 14 : l'écran de 3 au coude est pile sur le chemin de la coupe de 4 (elles passent l'une dans l'autre) → écran décalé d'un pas. */
JEUX["mv-swing"].etapes[13].att = { "3": [148, 195] };
/* étape 11 : coupe flex trop longue (281) et 3 traverse 1 qui vient au milieu en même temps → 2 temps. */
JEUX["mv-swing"].etapes.splice(11, 0, { texte: "3 arrive au poste bas côté ballon. 1 vient au milieu.", att: { "3": [178, 92], "1": [250, 200] } });
JEUX["mv-swing"].etapes[10] = { texte: "3 coupe en frôlant l'écran de <b>1</b> (coupe flex).", att: { "3": [310, 160] } };
/* étapes 8-9 : 4 et 2 échangent leurs places en se rentrant dedans de face → 4 pose l'écran, 2 s'écarte, puis 4 remonte et reçoit. */
JEUX["mv-swing"].etapes[8] = { texte: "4 remonte en haut à gauche. 5 lui passe : le ballon change de côté.", ballon: "4", att: { "4": [170, 306] } };
JEUX["mv-swing"].etapes.splice(8, 0, { texte: "2 s'écarte à l'aile gauche en frôlant l'écran de <b>4</b>.", att: { "2": [75, 225] } });
JEUX["mv-swing"].etapes[7] = { texte: "3 passe à 5, en haut. De l'autre côté, 4 monte faire un écran pour 2.", ballon: "5", att: { "4": [120, 290] } };

/* mv-shuffle, étapes 6 à 8 : 5 traverse la coupe de 4 (ét. 6), 2 frôle 5 en descendant (ét. 7), 1 ressort à travers 4 (ét. 8).
   5 reste à sa place d'écran, 4 coupe au coude un peu plus au milieu, 2 vient faire l'écran du côté gauche de 5. */
JEUX["mv-shuffle"].etapes[5].att = { "4": [300, 192] };
JEUX["mv-shuffle"].etapes[6].att = { "2": [130, 245] };

/* mv-roue, étape 8 : 2 passe à travers 3 (qui fait l'écran sous le panier) → 2 descend un peu moins bas avant de couper. */
JEUX["mv-roue"].etapes[6].att = { "2": [430, 135] };
/* étape 3 : coupe trop longue (285) → 2 temps (par-dessus l'écran de 4, puis sous le panier). */
JEUX["mv-roue"].etapes.splice(3, 0, { texte: "3 arrive sous le panier, de l'autre côté. Libre ? 2 lui passe.", att: { "3": [325, 88] } });
JEUX["mv-roue"].etapes[2] = { texte: "3 coupe en frôlant l'écran de <b>4</b>, par la ligne de fond ou par-dessus, selon sa défenseuse.", att: { "3": [195, 130] } };

/* mv-pnr (de la fin vers le début) */
/* étape 11 : 1 passe à travers l'écran de 5 → écran posé du côté haut. */
JEUX["mv-pnr"].etapes[9] = { texte: "5 suit sa passe et fait un écran pour 1 : même chose à gauche.", att: { "5": [108, 262] } };
/* étape 8 : 2 traverse tout le terrain d'un coup (422) et frôle 4 ; 3 bouge sans que le texte le dise → 2 temps. */
JEUX["mv-pnr"].etapes.splice(8, 0, { texte: "2 arrive dans le coin droit. 1 monte prendre sa place à l'aile gauche, 3 ressort à l'aile droite.", att: { "1": [75, 225], "2": [460, 52], "3": [425, 225] } });
JEUX["mv-pnr"].etapes[7] = { texte: "5 fait semblant de passer à 2 : 2 traverse sous le panier vers le coin opposé.", att: { "2": [230, 72] } };
/* étape 5 : 3 passe à travers l'écran de 4 → écran posé du côté haut. */
JEUX["mv-pnr"].etapes[3].att = { "4": [392, 262] };
/* étape 2 : 1 descend dans le coin d'un seul saut (285) → 2 temps. */
JEUX["mv-pnr"].etapes.splice(2, 0, { texte: "1 arrive dans le coin gauche.", att: { "1": [40, 52] } });
JEUX["mv-pnr"].etapes[1] = { texte: "1 passe à 4, puis descend vers le coin gauche.", ballon: "4", att: { "1": [110, 180] } };

/* hh-floppy, étape 2 : 2 passe à travers 5 (le double écran) et X2 à travers X5. 2 passe derrière le double écran, côté ligne de fond, puis sort à l'aile ; X2 reste coincée. */
JEUX["hh-floppy"].etapes = [
  JEUX["hh-floppy"].etapes[0],
  { texte: "2 regarde sa défenseuse et choisit : ici, elle passe derrière le double écran de <b>5</b> et <b>3</b>.", att: { "2": [385, 70] }, def: { "X2": [330, 62] } },
  { texte: "2 sort à l'aile droite. <b>X2</b> se cogne aux deux écrans.", att: { "2": [430, 205] }, def: { "X2": [395, 95] } },
  { texte: "1 passe à 2, seule à l'aile droite.", ballon: "2", def: { "X2": [405, 178] } },
  { texte: "Tir à 3 points de 2.", tir: true, def: { "X2": [412, 188] } }
];

/* hh-zipper, étape 3 : X4 se met sur le chemin de 2 qui monte (elles se rentrent dedans) → X4 recule de l'autre côté de 4. */
JEUX["hh-zipper"].etapes[2].def = { ...(JEUX["hh-zipper"].etapes[2].def || {}), "X4": [150, 180] };

/* hh-iverson, étape 2 : 2 traverse tout le terrain d'un saut (350) → 2 temps : d'abord l'écran de 5, puis celui de 4. */
JEUX["hh-iverson"].etapes.splice(2, 0, { texte: "Puis elle frôle 4, juste au-dessus du coude gauche. <b>X2</b> se cogne aux écrans.", att: { "2": [75, 225] }, def: { "X2": [350, 220] } });
JEUX["hh-iverson"].etapes[1] = { texte: "2 traverse le terrain : elle frôle d'abord 5, juste au-dessus du coude droit.", att: { "2": [250, 225] }, def: { "X2": [365, 208] } };

/* hh-pistol, étape 2 : X2 passe à travers 2 qui monte du coin → X2 la suit du côté du panier.
   étape 3 : X4 colle 4 pendant tout le trajet → X4 suit un peu plus bas ; X1 suit 1 vers le coin sans traverser X2. */
JEUX["hh-pistol"].etapes[1].def = { ...JEUX["hh-pistol"].etapes[1].def, "X2": [400, 165] };
JEUX["hh-pistol"].etapes[2].def = { ...JEUX["hh-pistol"].etapes[2].def, "X4": [372, 240], "X1": [455, 100] };

/* zone23-surcharge : OK */

/* zone23-ecran, étape 2 : 4 passe juste devant X4 (elle la verrait venir) → 4 descend d'abord derrière la zone, puis pose l'écran dans le dos de X4. */
JEUX["zone23-ecran"].etapes.splice(2, 0, { texte: "4 pose un écran dans le dos de <b>X4</b>, entre elle et le coin. X4 ne la voit pas venir.", att: { "4": [405, 85] } });
JEUX["zone23-ecran"].etapes[1] = { texte: "4 descend vers la ligne de fond, derrière la zone.", att: { "4": [300, 85] } };

/* zone23-trous : OK */
/* zone131-deux-meneuses : OK */

/* ====== Étoiles « Quand attaquer » perdues par les réparations du paquet 10, remises (2026-12-21) ====== */
(function () {
  const A = (id, n, qui, texte) => { JEUX[id].etapes[n - 1].attaque = { qui, texte }; };
  A("mv-3dehors", 4, ["3"], "<b>3</b> sort de l'écran en haut : <b>2</b> peut lui passer.");
  A("mv-swing", 13, ["3", "1"], "<b>3</b> au poste bas et <b>1</b> au milieu peuvent recevoir.");
  A("mv-swing", 24, ["2", "4"], "<b>2</b> au poste bas et <b>4</b> au milieu peuvent recevoir.");
  A("mv-roue", 4, ["3"], "<b>3</b> coupe en frôlant l'écran : si elle est libre, <b>2</b> lui passe.");
  /* Numéros des joueuses en gras dans les textes réécrits (« 3 monte » → « <b>3</b> monte ») */
  for (const id of ["mv-3dehors", "mv-swing", "mv-roue", "mv-shuffle", "mv-pnr"])
    for (const e of JEUX[id].etapes)
      e.texte = e.texte.replace(/(^|[\s(:,.!?])([1-5])(?=[\s,.:!?)]|$)(?![^<]*<\/b>)/g, (m, a, n, off, s) => /\d|<b>$/.test(s.slice(Math.max(0, off - 3), off + a.length)) ? m : a + "<b>" + n + "</b>");
})();
JEUX["mv-pnr"].etapes[8].texte = JEUX["mv-pnr"].etapes[8].texte.replace(": 2 traverse", ": <b>2</b> traverse");

/* ====== Fiches vérifiées (sources USA, Europe, Canada) et vrais exercices : groupe A (2026-12-22) ====== */
{
/* Fiches et exercices, groupe A */
(function () {
const F1 = { nom: "FIBA, manuel de l'entraîneur niveau 1", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" };
const F2 = { nom: "FIBA, manuel de l'entraîneur niveau 2", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" };
const F3 = { nom: "FIBA, manuel de l'entraîneur niveau 3", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf" };
const CC1 = { nom: "Coach's Clipboard, défense homme à homme (partie 1)", region: "USA", url: "https://www.coachesclipboard.net/M2MDefense.html" };
const CC2 = { nom: "Coach's Clipboard, défense homme à homme (partie 2 : poste et coupes)", region: "USA", url: "https://www.coachesclipboard.net/M2MDefense2.html" };
const CCE = { nom: "Coach's Clipboard, défendre les écrans", region: "USA", url: "https://www.coachesclipboard.net/basketball-defending-screens.html" };
const CCP = { nom: "Coach's Clipboard, défendre le pick and roll", region: "USA", url: "https://www.coachesclipboard.net/BasketballDefensePicknRoll.html" };
const CCT = { nom: "Coach's Clipboard, prise à deux sur le poste bas", region: "USA", url: "https://www.coachesclipboard.net/basketball-trap-low-post.html" };
const CCC = { nom: "Coach's Clipboard, exercice de close-out", region: "USA", url: "https://www.coachesclipboard.net/youth/DefenseCloseOutDrill.html" };
const HK = { nom: "Survival Guide for Coaching Youth Basketball (Human Kinetics), « Defending the Post »", region: "USA", url: "https://us.humankinetics.com/blogs/excerpt/defending-the-post" };
const CBB = { nom: "Canada Basketball, formation des entraîneurs : Box Out (Mike MacKay)", region: "Canada", url: "https://cloud.rampinteractive.com/SackvilleMinorBasketball/files/CoachResources/Defensive_Skills/Box%20Out.pdf" };
const CBR = { nom: "Canada Basketball, formation des entraîneurs : 2-on-2 Rebounding", region: "Canada", url: "https://cloud.rampinteractive.com/SackvilleMinorBasketball/files/CoachResources/Fundamental_Drills/2%20on%202%20Rebounding.pdf" };
const L2T = { nom: "Canada Basketball, Learn to Train : matériel de référence (les couches A à D)", region: "Canada", url: "https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" };

JEUX["def-aide-recup"].complet = {
  niveau: "apprentissage",
  regles: [
    "L'aide vient de la défenseuse placée <b>sous le ballon</b>, entre la porteuse et le panier.",
    "On aide en avançant les <b>deux pieds</b>, un ou deux pas, en équilibre. On n'essaie pas de prendre le ballon.",
    "Celle qui aide ne perd jamais de vue sa joueuse : elle devra la reprendre.",
    "Si la passe sort, celle qui a aidé l'aide sort sur le ballon, et les autres changent de joueuse : personne ne reste seule."
  ],
  si: [
    "La porteuse arrête son dribble, recule, ou sa défenseuse la rattrape : l'aide revient sur sa joueuse.",
    "Notre défenseuse est vraiment battue : on ne revient pas, on tourne. Une deuxième défenseuse aide celle qui aide.",
    "Ma joueuse est une tireuse dangereuse : je reste sur elle plutôt que d'aider."
  ],
  enseigner: [
    "4 contre 4 : à chaque passe, chacune se replace pendant que le ballon vole.",
    "Une attaquante dribble pour obliger la plus proche à aider puis revenir ; elle passe, et la suivante aide à son tour.",
    "Panier / Haut / Balle : 3 défenseuses contre 4 à 6 attaquantes, toujours une sur le ballon, une en haut, une au panier.",
    "4 contre 4 pour vrai : un point à l'attaque pour chaque dribble dans la raquette, en plus des paniers."
  ],
  sources: [F1, CC1],
  exos: ["ex-shell", "ex-sa-panier-axe-balle", "ex-d-rotation", "ex-p3-aide"]
};

JEUX["def-closeout"].complet = {
  niveau: "débutant",
  regles: [
    "On part <b>pendant que le ballon vole</b>, pas quand elle l'a attrapé. On crie « Ballon ! ».",
    "Sprint, puis aux deux tiers du chemin : petits pas pour freiner et finir en équilibre.",
    "On s'arrête à une longueur de bras, mains hautes, prête à glisser si elle dribble.",
    "On ne saute pas sur elle : jamais de faute sur une tireuse à 3 points."
  ],
  si: [
    "C'est une tireuse : on court plus près et on tend la main du côté de sa main de tir.",
    "C'est une joueuse qui fonce au panier : on s'arrête un peu plus loin, pour avoir la place de glisser.",
    "Elle fait une feinte de tir : on reste au sol, en équilibre, et on reste devant."
  ],
  enseigner: [
    "Une contre une : la défenseuse passe, puis sort. L'attaquante ne bouge pas, elle fait seulement des feintes.",
    "Ensuite l'attaquante peut dribbler, puis elle joue pour vrai.",
    "2 contre 1 : le coach passe à l'une des deux attaquantes, la défenseuse lit la passe et sort sur elle.",
    "3 contre 1 : 3 dribbles au maximum pour entrer dans la raquette ; sinon, un point pour la défense."
  ],
  sources: [F1, F2, CCC],
  exos: ["ex-closeout", "ex-sa-closeout-3c1", "ex-p3-aide"]
};

JEUX["def-ligne-de-fond"].complet = {
  niveau: "apprentissage",
  regles: [
    "Sur le côté, on pousse la porteuse vers la ligne de côté, puis vers la ligne de fond. Pas vers le milieu.",
    "Pied extérieur en arrière, pied intérieur en avant : le chemin du milieu est fermé.",
    "On bouge les deux pieds pour rester devant. On ne tend pas la main pour voler le ballon.",
    "Le ballon est d'un côté : toutes les autres se placent en aide de ce côté."
  ],
  si: [
    "Elle dribble vers la ligne de fond : la défenseuse sous le panier sort l'arrêter dès le premier dribble, et une défenseuse du côté loin descend dans la raquette."
  ],
  enseigner: [
    "Une contre une dans un coin : l'attaquante veut sortir en dribble, la défenseuse glisse pour l'en empêcher.",
    "Une contre une : on place ses pieds pour l'envoyer d'un côté, en bougeant toujours les deux pieds.",
    "On ajoute l'aide qui sort sur la ligne de fond et celle du côté loin qui descend.",
    "4 contre 4 pour vrai."
  ],
  sources: [CC1, F1],
  exos: ["ex-tt-zigzag", "ex-d-rotation", "ex-shell"]
};

JEUX["def-pnr-changer"].complet = {
  niveau: "apprentissage",
  regles: [
    "Celle qui garde la poseuse prévient tôt : « Écran ! », puis « Change ! ».",
    "Simple et sûr quand les deux joueuses se ressemblent : deux arrières, ou deux grandes.",
    "La défenseuse de la grande prend la porteuse et l'oblige à dribbler large, loin de la ligne à 3 points.",
    "L'autre défenseuse prend tout de suite la poseuse quand elle roule."
  ],
  si: [
    "C'est la fin des 24 secondes : on peut changer sur tous les écrans, même si les tailles sont différentes.",
    "On a changé sur tous les écrans : on revient à sa joueuse à la première passe sûre, souvent la première passe à l'extérieur."
  ],
  enseigner: [
    "À vide, en marchant : on dit « Écran ! », « Change ! », et on échange.",
    "2 contre 2 : l'attaque fait toujours le même écran, la défense change à chaque fois.",
    "2 contre 2 ou 3 contre 3 pour vrai, avec des points pour les bonnes décisions."
  ],
  sources: [F1, F2, CCP, CCE, L2T],
  exos: ["ex-d-pnr"]
};

JEUX["def-pnr-sortir"].complet = {
  niveau: "compétition",
  regles: [
    "La défenseuse de la grande sort au-dessus de l'écran, face à la porteuse (« montre ton numéro »), et la pousse vers la ligne de côté.",
    "La défenseuse de la porteuse passe <b>par-dessus</b> l'écran : ses hanches doivent dépasser l'écran, pas seulement le haut du corps.",
    "Dès que sa coéquipière est revenue, la défenseuse de la grande retourne sur la poseuse, du côté du ballon.",
    "Une coéquipière placée sous le ballon aide sur la poseuse qui roule vers le panier."
  ],
  si: [
    "La porteuse veut passer entre les deux défenseuses : elles restent collées, sans laisser d'espace.",
    "La poseuse roule seule au panier : la défenseuse la plus proche sous le ballon la prend, le temps que la grande revienne."
  ],
  enseigner: [
    "À vide, en marchant : la grande sort, la défenseuse passe par-dessus, la grande revient.",
    "2 contre 2 : l'attaque fait toujours le même écran, on défend de la même façon 5 fois.",
    "2 contre 2, puis 3 contre 3 pour vrai, avec l'aide sous le ballon."
  ],
  sources: [F1, F2, CCE, L2T],
  exos: ["ex-d-pnr"]
};

JEUX["def-pnr-en-bas"].complet = {
  niveau: "compétition",
  regles: [
    "La défenseuse de la grande recule et reste entre la porteuse et le panier : pas de lay-up.",
    "La défenseuse de la porteuse passe par-dessus l'écran si la porteuse tire bien. Elle passe dessous seulement si la porteuse tire mal.",
    "On accepte un tir de plus loin, mais pas le panier facile."
  ],
  si: [
    "La porteuse est une bonne tireuse : on passe par-dessus l'écran et on la rattrape, la main levée."
  ],
  enseigner: [
    "À vide, en marchant : la grande recule, la défenseuse suit la porteuse.",
    "2 contre 2 : l'attaque fait toujours le même écran, on défend de la même façon 5 fois.",
    "2 contre 2, puis 3 contre 3 pour vrai."
  ],
  sources: [CCP, F3, L2T],
  exos: ["ex-d-pnr"]
};

JEUX["def-poste-devant"].complet = {
  niveau: "compétition",
  regles: [
    "La défenseuse se place entre le ballon et leur grande : elle ne peut pas recevoir.",
    "Une coéquipière du côté loin reste près du panier, prête à prendre le lob.",
    "On met de la pression sur la porteuse : le lob devient plus difficile.",
    "Quand le ballon change de côté, on passe sous leur grande (côté panier), pas par-dessus."
  ],
  si: [
    "Le lob arrive : l'aide du côté loin l'intercepte, ou arrive sur leur grande.",
    "Elles font tourner le ballon pour trouver un meilleur angle : l'aide reste dans la raquette jusqu'à ce que notre défenseuse ait repris sa place."
  ],
  enseigner: [
    "3 passeuses et 1 grande, sans lob : la défenseuse change de place à chaque passe (haut, aile, coin).",
    "On ajoute l'aide du côté loin, puis on permet le lob.",
    "Deux grandes au poste contre deux défenseuses, les passeuses autour."
  ],
  sources: [F2, F1, CC2, HK],
  exos: ["ex-d-poste"]
};

JEUX["def-poste-double"].complet = {
  niveau: "compétition",
  regles: [
    "La deuxième défenseuse part pendant que le ballon vole vers leur grande, pour l'enfermer dès qu'elle l'attrape.",
    "Les deux défenseuses restent très proches l'une de l'autre, mains hautes et actives, sans toucher le ballon (sinon, c'est faute).",
    "Les autres coupent les passes qui ressortent : une se place entre deux attaquantes, une garde le panier.",
    "Quand le ballon ressort, on tourne vite : aucun tir libre."
  ],
  si: [
    "Elle ressort vers la joueuse laissée seule : la plus proche sort sur elle, et celle qui a fait la prise à deux remonte prendre une autre joueuse.",
    "Elle s'éloigne de la prise à deux en dribble : les deux défenseuses bougent en même temps."
  ],
  enseigner: [
    "À vide, en marchant : on montre qui vient enfermer et qui tourne.",
    "4 contre 4 : l'attaque passe toujours à leur grande, la défense fait la prise à deux et tourne à la passe qui sort.",
    "4 contre 4 pour vrai."
  ],
  sources: [F2, CCT, L2T],
  exos: ["ex-d-poste", "ex-shell"]
};

JEUX["def-tireuse-refuser"].complet = {
  niveau: "apprentissage",
  regles: [
    "Dos au ballon, la poitrine vers la tireuse, un bras tendu dans la ligne de passe, le pouce vers le bas.",
    "Menton sur l'épaule : on voit le ballon et la tireuse en même temps.",
    "Plus on est près de la ligne de passe, plus la défense est forte.",
    "Contre une tireuse dangereuse, on reste sur elle plutôt que d'aider."
  ],
  si: [
    "Elle coupe dans notre dos vers le panier : la défenseuse la plus basse du côté loin surveille cette passe. Plus on refuse fort, plus cette coupe arrive.",
    "Elle coupe vers le ballon : on garde le bras dans la ligne de passe et on arrive avant elle à l'endroit."
  ],
  enseigner: [
    "À trois avec un ballon : la porteuse passe, puis fait une coupe en V pour recevoir ; la troisième la défend.",
    "1 + 2 contre 2 : la meneuse dribble d'un côté, les ailières veulent recevoir ; on refuse ou on s'ouvre selon le ballon.",
    "2 contre 2 pour vrai, jusqu'à un score."
  ],
  sources: [F1, F2, F3, CC1],
  exos: ["ex-shell", "ex-p2-defendre"]
};

JEUX["def-tireuse-ecran"].complet = {
  niveau: "apprentissage",
  regles: [
    "Celle qui garde la poseuse prévient : le prénom, « Écran ! », et comment on le défend.",
    "Contre une bonne tireuse, on passe <b>par-dessus</b> l'écran, pas dessous.",
    "On colle la tireuse : nos hanches doivent dépasser l'écran, pas seulement le haut du corps.",
    "La défenseuse de la poseuse se met sur le chemin de la tireuse un instant, pour laisser revenir sa coéquipière."
  ],
  si: [
    "Elle tourne autour de l'écran vers le panier : on la suit au plus près. Si on recule vers l'extérieur, elle ressort au coin pour tirer.",
    "Les deux joueuses se ressemblent : on peut changer de joueuse."
  ],
  enseigner: [
    "À vide, en marchant : on dit « Écran ! » et on passe par-dessus, collée.",
    "2 contre 2 : l'attaque fait toujours le même écran, on défend de la même façon.",
    "2 contre 2, puis 3 contre 3 pour vrai."
  ],
  sources: [F1, F3, CC2, L2T],
  exos: ["ex-p2-defendre"]
};

JEUX["def-rebond-boxer"].complet = {
  niveau: "débutant",
  regles: [
    "Au tir, on se tourne vers sa joueuse et on la trouve, au lieu de regarder le ballon.",
    "On la touche avec l'avant-bras, puis on pivote : le dos contre elle, face au panier.",
    "Mains à la hauteur des épaules, coudes ouverts : on est plus large, plus difficile à contourner.",
    "On ne pousse pas avec les bras et on ne met pas les mains dans son dos : c'est faute."
  ],
  si: [
    "Elle veut passer derrière nous : pivot arrière. Elle passe devant : pivot avant. On met la hanche en travers.",
    "On était en aide, loin d'elle : on va seulement jusqu'au bord de la raquette. Si elle entre, on la touche.",
    "Le ballon arrive droit sur nous : on va le chercher tout de suite."
  ],
  enseigner: [
    "Par deux autour de la ligne à 3 points, très lentement : le coach fait semblant de tirer, on gêne le tir, puis on touche.",
    "L'attaquante pousse comme un bulldozer : bien placée, la défenseuse ne recule pas.",
    "Le coach dit à l'attaquante de partir d'un côté : pivot, hanche en travers.",
    "Départ en position d'aide, puis 2 contre 2 pour vrai (pas plus de 3 paires par panier)."
  ],
  sources: [CBB, CBR, F1],
  exos: ["ex-sa-boxer", "ex-r-defensif", "ex-cercle-blocage"]
};

JEUX["def-dans-le-dos"].complet = {
  niveau: "débutant",
  regles: [
    "Loin du ballon, on voit le ballon ET sa joueuse : un doigt pointé vers chacun, comme deux pistolets.",
    "Plus sa joueuse est loin du ballon, plus on s'éloigne d'elle, vers le milieu de la raquette.",
    "À chaque passe, on bouge pendant que le ballon vole et on « saute vers le ballon ».",
    "On ne fixe pas le ballon : celle qui regarde seulement le ballon se fait couper dans le dos."
  ],
  si: [
    "Elle coupe vers le panier ou vers le ballon : on arrive avant elle sur son chemin, un bras devant, sans la pousser ni la retenir.",
    "Une attaquante coupe dans le dos d'une coéquipière : les défenseuses du côté loin glissent dans la raquette."
  ],
  enseigner: [
    "4 contre 4, attaque sur place : 5 fois le ballon d'un côté à l'autre, la défense se replace à chaque passe.",
    "L'attaque peut couper, sans dribble ; un point si le ballon entre dans la raquette.",
    "Trois attaques : tir permis seulement après deux changements de côté et un ballon dans la raquette.",
    "4 contre 4 pour vrai ; on enlève des points quand une défenseuse est mal placée."
  ],
  sources: [F1, CC1, CC2],
  exos: ["ex-shell", "ex-j-shell-vrai", "ex-sa-panier-axe-balle"]
};

/* ===== Nouveaux exercices ===== */

JEUX["ex-sa-panier-axe-balle"] = {
  titre: "Panier / Haut / Balle",
  contre: "exercice — défense",
  resume: "Trois défenseuses contre quatre attaquantes autour de la ligne à 3 points. À chaque passe, elles se replacent : une sur le ballon, une en haut de la raquette, une au panier.",
  court: "Toujours une sur le ballon, une en haut, une au panier.",
  fiche: { joueurs: "7", minutes: 8, erreur: "Bouger quand l'attaquante a déjà le ballon, au lieu de bouger pendant que le ballon vole.", facile: "Les attaquantes se passent le ballon, sans tirer ni dribbler.", dur: "Les attaquantes libres peuvent tirer ou entrer en dribble. Ou bien 5 ou 6 attaquantes." },
  sources: [F1],
  etapes: [
    { texte: "Quatre attaquantes autour de la ligne à 3 points. Ballon à <b>2</b>. <b>X2</b> est sur le ballon (« Balle »), <b>X1</b> en haut de la raquette (« Haut »), <b>X3</b> près du panier (« Panier »).",
      att: { "1": [165, 300], "2": [335, 300], "3": [60, 200], "4": [440, 200] },
      def: { "X2": [325, 268], "X1": [245, 205], "X3": [235, 100] }, ballon: 2 },
    { texte: "Passe à <b>4</b>. On bouge <b>pendant que le ballon vole</b> : la plus proche, <b>X2</b>, sort sur <b>4</b>. <b>X1</b> reste en haut et <b>X3</b> au panier, un peu du côté du ballon.",
      def: { "X2": [410, 190], "X1": [270, 210], "X3": [275, 100] }, ballon: 4 },
    { texte: "Passe de l'autre côté, à <b>3</b>. La plus proche, <b>X1</b>, sort sur elle. <b>X3</b> glisse au panier, <b>X2</b> court prendre la place en haut. Tout le monde est arrivé quand <b>3</b> attrape le ballon.",
      def: { "X1": [92, 190], "X3": [225, 100], "X2": [240, 210] }, ballon: 3 },
    { texte: "Passe à <b>1</b> : <b>X2</b>, la plus proche, sort sur elle. <b>X1</b> remonte en haut, <b>X3</b> reste au panier. Le coach regarde seulement le résultat : une sur le ballon, une en haut, une au panier.",
      def: { "X2": [175, 268], "X1": [215, 200] }, ballon: 1 },
    { texte: "Ensuite, les attaquantes libres ont le droit de tirer ou d'entrer en dribble. On change de rôle souvent." }
  ]
};

JEUX["ex-sa-closeout-3c1"] = {
  titre: "Close-out à 3 contre 1",
  contre: "exercice — défense",
  resume: "La défenseuse part de la raquette, passe à une des trois attaquantes et sort sur elle. L'attaquante a 3 dribbles pour entrer dans la raquette. Si elle n'y arrive pas, un point pour la défense.",
  court: "Je passe, je sors, elle a 3 dribbles pour entrer.",
  fiche: { joueurs: "4", minutes: 8, erreur: "Arriver sans freiner, ou tendre un seul bras : on perd l'équilibre et l'attaquante passe.", facile: "L'attaquante ne bouge pas : elle fait seulement des feintes.", dur: "Celle qui entre dans la raquette devient la défenseuse." },
  sources: [F1, F2],
  etapes: [
    { texte: "Trois attaquantes autour de la ligne à 3 points. <b>X1</b> commence les pieds dans la raquette, avec le ballon.",
      att: { "1": [80, 215], "2": [250, 295], "3": [420, 215] },
      def: { "X1": [250, 140] }, ballon: "X1" },
    { texte: "<b>X1</b> passe à <b>1</b> et sort sur elle pendant que le ballon vole, en criant « Ballon ! ».",
      def: { "X1": [130, 185] }, ballon: 1 },
    { texte: "Les derniers pas : petits pas, deux mains hautes, en équilibre, prête à glisser.",
      def: { "X1": [102, 195] } },
    { texte: "<b>1</b> a 3 dribbles au maximum pour entrer dans la raquette. <b>X1</b> glisse et reste devant. Si <b>1</b> n'entre pas, <b>X1</b> gagne un point.",
      att: { "1": [150, 175] }, def: { "X1": [170, 150] } },
    { texte: "<b>1</b> redonne le ballon à <b>X1</b>, qui retourne dans la raquette.",
      att: { "1": [80, 215] }, def: { "X1": [250, 140] }, ballon: "X1" },
    { texte: "<b>X1</b> passe à une autre attaquante, ici <b>3</b>, et refait la sortie. Quand elle a défendu les trois, on change de défenseuse.",
      def: { "X1": [390, 195] }, ballon: 3 }
  ]
};

JEUX["ex-sa-boxer"] = {
  titre: "Apprendre à boxer, étape par étape",
  contre: "exercice — rebond",
  resume: "Par deux autour de la ligne à 3 points. Le coach fait semblant de tirer : on gêne le tir, on touche, on tient. Puis l'attaquante pousse et part d'un côté, et on finit en position d'aide.",
  court: "Gêner le tir, toucher, pivoter, tenir.",
  fiche: { joueurs: "7", minutes: 8, erreur: "Rester devant l'attaquante sans la toucher, ou la tenir avec les mains.", facile: "Le coach guide tout à très basse vitesse.", dur: "On part de la raquette (position d'aide), puis 2 contre 2 pour vrai avec un vrai tir." },
  sources: [CBB, CBR],
  etapes: [
    { texte: "Trois paires de même taille autour de la ligne à 3 points. Chaque défenseuse est entre son attaquante et le panier. Le coach (<b>C</b>) a le ballon en haut.",
      att: { "C": [250, 370], "1": [80, 215], "2": [250, 290], "3": [420, 215] },
      def: { "X1": [105, 190], "X2": [250, 255], "X3": [395, 190] }, ballon: "C" },
    { texte: "Le coach fait semblant de tirer, les attaquantes aussi. Les défenseuses avancent et gênent le tir, la main devant l'épaule de tir.",
      def: { "X1": [95, 200], "X2": [250, 268], "X3": [405, 200] } },
    { texte: "On touche : un avant-bras « amical » sur le ventre de l'attaquante, une jambe entre ses jambes, la tête tournée vers le cercle. Puis l'attaquante pousse comme un bulldozer : bien placée, la défenseuse ne recule pas." },
    { texte: "Le coach dit à <b>2</b> de partir d'un côté. <b>X2</b> pivote et met la hanche en travers : elle la tient avec le haut des bras, pas avec les mains.",
      att: { "2": [290, 268] }, def: { "X2": [265, 250] } },
    { texte: "Depuis la position d'aide : <b>X1</b> part de la raquette, trouve <b>1</b> les deux avant-bras levés, et met la hanche en travers du côté où elle va.",
      def: { "X1": [190, 150] } },
    { texte: "<b>X1</b> arrive sur <b>1</b> et la touche.",
      def: { "X1": [110, 192] } },
    { texte: "Pour vrai : le coach tire pour de bon. Chacune trouve, touche, pivote, puis va chercher le ballon. Pas plus de trois paires par panier.",
      tir: true }
  ]
};
})();

}

/* ====== Fiches vérifiées (sources USA, Europe, Canada) et vrais exercices : groupe B (2026-12-22) ====== */
{
/* Fiches et exercices, groupe B */

const SB_B = {
  fiba1: { nom: "FIBA (WABC), manuel de l'entraîneur niveau 1", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" },
  fiba2: { nom: "FIBA (WABC), manuel de l'entraîneur niveau 2", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" },
  fiba3: { nom: "FIBA (WABC), manuel de l'entraîneur niveau 3", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf" },
  l2t: { nom: "Canada Basketball, Learn to Train Modified Games (tableau du développement des habiletés)", region: "Canada", url: "https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" },
  cc23: { nom: "Coach's Clipboard, zone 2-3 (jeunes)", region: "USA", url: "https://www.coachesclipboard.net/youth/23zonedefense.html" },
  cc23ex: { nom: "Coach's Clipboard, exercices de la zone 2-3", region: "USA", url: "https://www.coachesclipboard.net/23ZoneDefenseDrills.html" },
  cc122: { nom: "Coach's Clipboard, zone 1-2-2 / 3-2 (jeunes)", region: "USA", url: "https://www.coachesclipboard.net/youth/122zonedefense.html" },
  ht32: { nom: "Hoop Tactics, la zone 3-2", region: "USA", url: "https://hooptactics.net/premium/defense/zone/32zone.php" },
  ccpiege: { nom: "Coach's Clipboard, exercices de piège (trapping drills)", region: "USA", url: "https://coachesclipboard.net/trappingdrills.html" },
  cc1211: { nom: "Coach's Clipboard, presse 1-2-1-1", region: "USA", url: "https://www.coachesclipboard.net/1211ZonePress.html" },
  hg1211: { nom: "The Hoops Geek, presse 1-2-1-1 (diamant)", region: "", url: "https://www.thehoopsgeek.com/full-court-press-defense" },
  ccfin: { nom: "Coach's Clipboard, défense de fin de match", region: "USA", url: "https://coachesclipboard.net/EndOfGameDefense.html" },
  ccfin2: { nom: "Coach's Clipboard, stratégie de fin de match", region: "USA", url: "https://www.coachesclipboard.net/basketball-late-game-strategy.html" },
  ccsit: { nom: "Coach's Clipboard, tournoi de situations (Coach Sar)", region: "USA", url: "https://www.coachesclipboard.net/SituationBasketballDrills.html" }
};

/* ---------- Travail 2 : nouveaux exercices ---------- */

JEUX["ex-sb-piege-coin"] = {
  titre: "Refuser, puis piéger dans le coin", contre: "exercice — défense",
  resume: "La défenseuse refuse la passe à l'aile, puis pousse la dribbleuse vers la ligne de fond. La défenseuse du poste bas ferme la ligne de fond, et les deux l'enferment dans le coin.",
  court: "On pousse vers la ligne de fond, puis on piège à deux dans le coin.",
  fiche: { joueurs: "3", minutes: 8, erreur: "Tendre le bras pour frapper le ballon : c'est faute. Les mains restent à la hauteur du ballon.", facile: "La dribbleuse va doucement, toujours vers la ligne de fond.", dur: "La dribbleuse peut choisir de couper vers le milieu." },
  sources: [SB_B.ccpiege],
  etapes: [
    { texte: "<b>1</b> (une coach adjointe ou une joueuse) est à l'aile droite, à la hauteur de la ligne des lancers francs. Elle tend le ballon. <b>X1</b> part de la ligne des lancers francs. <b>X3</b> garde le poste bas.", att: { "1": [430, 190] }, def: { "X1": [320, 190], "X3": [330, 80] }, ballon: 1 },
    { texte: "<b>X1</b> glisse vers <b>1</b> et touche le ballon en criant « refus ! ».", def: { "X1": [400, 192] } },
    { texte: "<b>X1</b> glisse en arrière, puis revient toucher le ballon une 2e fois.", def: { "X1": [330, 190] } },
    { texte: "À la 3e glissade, <b>1</b> part en dribble avant que <b>X1</b> touche le ballon. <b>X1</b> la pousse vers la ligne de fond.", att: { "1": [445, 112] }, def: { "X1": [412, 122] } },
    { texte: "<b>X3</b> ferme la ligne de fond : <b>1</b> ne passe pas.", att: { "1": [458, 72] }, def: { "X3": [438, 46], "X1": [440, 98] } },
    { texte: "Le piège : <b>X1</b> et <b>X3</b> genou contre genou, mains à la hauteur du ballon, sans frapper. On cherche le ballon dévié, la mauvaise passe ou les 5 secondes. Si <b>1</b> montre le ballon, on va chercher l'entre-deux." },
    { texte: "On tourne : <b>X3</b> remonte à la ligne des lancers francs, la suivante garde le poste bas, et <b>X1</b> va au bout de la file.", att: { "1": [430, 190] }, def: { "X3": [320, 190], "X1": [360, 300] }, ballon: 1 }
  ]
};

JEUX["ex-sb-cercle-piege"] = {
  titre: "Le cercle de piège", contre: "exercice — défense",
  resume: "Trois attaquantes et trois défenseuses en cercle, en alternance. Le coach passe à une attaquante : les deux défenseuses à côté d'elle la piègent, la troisième coupe les passes. À chaque passe, on change de rôle.",
  court: "Les deux voisines piègent, la troisième intercepte.",
  fiche: { joueurs: "6", minutes: 8, erreur: "Laisser un trou entre les deux piégeuses : la porteuse passe entre elles.", facile: "Grand cercle, passes lentes.", dur: "Plus petit cercle, la porteuse a 3 secondes pour passer." },
  sources: [SB_B.ccpiege],
  etapes: [
    { texte: "Six joueuses en cercle, un pas en arrière du cercle : une attaquante, une défenseuse, une attaquante… Le coach a le ballon. On garde le cercle et les espaces pendant tout l'exercice.", att: { "1": [250, 370], "2": [155, 205], "3": [345, 205] }, def: { "X1": [155, 315], "X2": [250, 150], "X3": [345, 315] }, ballon: "C" },
    { texte: "Le coach passe à <b>1</b>. Ses deux voisines, <b>X1</b> et <b>X3</b>, la piègent tout de suite : pieds écartés et proches l'un de l'autre, bras levés et ouverts. <b>1</b> n'a pas le droit de dribbler. <b>X2</b> se place entre <b>2</b> et <b>3</b> pour intercepter.", def: { "X1": [225, 352], "X3": [275, 352], "X2": [250, 215] }, ballon: 1 },
    { texte: "<b>1</b> reste basse, feinte et pivote, puis passe à <b>3</b>. <b>X2</b> ferme sur <b>3</b>, <b>X3</b> sort du piège en sprint pour piéger <b>3</b> avec elle. <b>X1</b> devient l'intercepteuse, entre <b>1</b> et <b>2</b>.", def: { "X2": [320, 215], "X3": [352, 236], "X1": [200, 285] }, ballon: 3 },
    { texte: "Après un arrêt, le coach passe à l'autre équipe : chacune piège et attaque à son tour. On place le cercle là où on piège en match : près de la ligne de fond pour une presse, près de la ligne du milieu pour un piège en demi-terrain ou en 1-3-1." }
  ]
};

JEUX["ex-sb-zone-avants"] = {
  titre: "Zone 2-3 : sortir et revenir (les deux du bas)", contre: "exercice — défense",
  resume: "Les deux défenseuses du bas de la zone 2-3 contre trois attaquantes en haut. À chaque passe vers une aile, la défenseuse de ce côté sort, mains hautes, puis revient à l'intérieur ; l'autre va dans la raquette.",
  court: "Ballon à l'aile : je sors, mains hautes, puis je reviens dedans.",
  fiche: { joueurs: "5", minutes: 6, erreur: "Partir quand le ballon est déjà arrivé. On part dès qu'il quitte les mains de la passeuse.", facile: "Les attaquantes tiennent le ballon 2 secondes avant de passer.", dur: "Passes rapides et passes par-dessus d'une aile à l'autre." },
  sources: [SB_B.cc23ex],
  etapes: [
    { texte: "Trois attaquantes en haut : <b>1</b> au milieu, <b>2</b> à l'aile droite, <b>3</b> à l'aile gauche. <b>X3</b> et <b>X4</b>, les deux du bas de la zone, à leur place de départ.", att: { "1": [250, 295], "2": [420, 220], "3": [80, 220] }, def: { "X3": [150, 100], "X4": [350, 100] }, ballon: 1 },
    { texte: "<b>1</b> passe à <b>2</b>. <b>X4</b> sort sur elle, mains hautes (« on »). <b>X3</b> va dans la raquette.", def: { "X4": [395, 200], "X3": [215, 110] }, ballon: 2 },
    { texte: "<b>X4</b> revient à l'intérieur (« off ») : en match, c'est la défenseuse du haut qui prend l'aile.", def: { "X4": [350, 100] } },
    { texte: "<b>2</b> redonne à <b>1</b>. <b>X3</b> revient à sa place de départ.", def: { "X3": [150, 100] }, ballon: 1 },
    { texte: "<b>1</b> passe à <b>3</b>. <b>X3</b> sort sur elle, mains hautes. <b>X4</b> va dans la raquette.", def: { "X3": [105, 200], "X4": [285, 110] }, ballon: 3 },
    { texte: "<b>X3</b> revient à l'intérieur.", def: { "X3": [150, 100] } },
    { texte: "Passe par-dessus, de <b>3</b> à <b>2</b>. <b>X4</b> sort pendant que le ballon vole, <b>X3</b> va dans la raquette.", def: { "X4": [395, 200], "X3": [215, 110] }, ballon: 2 },
    { texte: "<b>X4</b> revient à l'intérieur. On continue : les défenseuses bougent dès que le ballon part. Avec une adjointe, on le fait aux deux paniers." , def: { "X4": [350, 100] } }
  ]
};

/* ---------- Travail 1 : les fiches ---------- */

JEUX["nd-hh-placement"].complet = {
  niveau: "débutant",
  regles: [
    "Sur la porteuse : assez près pour toucher le ballon.",
    "Plus ta joueuse est loin du ballon, plus tu es loin d'elle. On compte en passes : à une passe, à deux passes…",
    "À une passe : dans la ligne de passe, le bras côté ballon tendu. Loin du ballon : sur la ligne d'aide, au milieu, entre les deux paniers.",
    "On se replace pendant que le ballon vole. Quand la passe est arrivée, c'est trop tard."
  ],
  si: [
    "Ma joueuse a déjà dribblé (elle ne peut plus dribbler) : je me rapproche d'elle.",
    "Ma joueuse coupe vers le ballon ou le panier : je la vois venir, car je garde le ballon et elle dans mon champ de vision (triangle ballon-moi-joueuse).",
    "La porteuse va pénétrer : les aides font un pas vers elle avant qu'elle parte."
  ],
  enseigner: [
    "D'abord une seule consigne : « Marque ta joueuse. » Comme ça, tout le monde ne court pas après le ballon.",
    "Ensuite : plus elle est loin du ballon, plus je suis loin d'elle (on compte les passes).",
    "Shell drill à 4 contre 4 : l'attaque passe sans tirer et change 5 fois le ballon de côté ; la défense se replace à chaque passe.",
    "Puis 3 possessions avec règles, et enfin on joue pour vrai : un point de moins quand une défenseuse est mal placée."
  ],
  sources: [SB_B.fiba1],
  exos: ["ex-shell", "ex-j-shell-vrai", "ex-d-rotation"]
};

JEUX["nd-hh-piege-coin"].complet = {
  niveau: "apprentissage",
  regles: [
    "On piège souvent la joueuse qui reçoit dans le coin : la ligne de fond et la ligne de côté l'enferment.",
    "On part pendant que le ballon vole, pour être là quand elle l'attrape.",
    "Les deux piégeuses restent collées, genou contre genou : elle ne doit pas passer entre les deux.",
    "Mains hautes et actives, à la hauteur du ballon, mais on ne frappe pas le ballon : c'est faute."
  ],
  si: [
    "Elle recule pour sortir du piège : les deux piégeuses bougent ensemble.",
    "Une attaquante est laissée seule pendant le piège : les autres tournent pour couper les passes proches.",
    "Elle montre le ballon : on va chercher l'entre-deux. Sinon, on ne tend pas le bras."
  ],
  enseigner: [
    "Glisser et refuser la passe à l'aile, en criant « refus ! ».",
    "La porteuse part en dribble : on la pousse vers la ligne de fond, et la défenseuse du poste bas ferme la ligne de fond.",
    "Les deux l'enferment dans le coin : genou contre genou, sans frapper.",
    "Puis à 5 : apprendre les rotations des autres pendant le piège."
  ],
  sources: [SB_B.fiba2, SB_B.ccpiege],
  exos: ["ex-sb-piege-coin", "ex-sb-cercle-piege", "ex-p1-piege"]
};

JEUX["nd-zone-23"].complet = {
  niveau: "compétition",
  regles: [
    "Ballon à l'aile : la défenseuse du haut, côté ballon, prend l'aile.",
    "Ballon au coin : la défenseuse du bas, côté ballon, sort. La grande du milieu descend au poste bas côté ballon. Une du haut coupe la passe de retour à l'aile, l'autre garde le coude.",
    "Bras levés et écartés, pieds largeur d'épaules. On bouge dès que le ballon part.",
    "Forte contre une équipe qui joue près du panier. Faible contre les bonnes tireuses : les ailes, le haut et le poste haut sont ouverts."
  ],
  si: [
    "Une joueuse monte au poste haut : la grande du milieu monte la gêner, et les deux du bas resserrent pour la coupe sous le panier.",
    "Passe par-dessus vers l'autre aile : la défenseuse du bas de ce côté sort vite, puis redescend quand celle du haut arrive.",
    "On a des joueuses rapides : on peut piéger dans la zone pour voler des ballons."
  ],
  enseigner: [
    "Avant 15 ans, FIBA conseille l'homme à homme, pas la zone. Canada Basketball aussi place les zones après l'homme à homme.",
    "Position et glissements à droite et à gauche, sans baisser les bras.",
    "Les deux du bas seules contre 3 attaquantes en haut : on sort et on revient à chaque passe.",
    "Puis 5 contre 5 contre la zone."
  ],
  sources: [SB_B.cc23, SB_B.cc23ex, SB_B.fiba1, SB_B.l2t],
  exos: ["ex-sb-zone-avants", "ex-v-zone", "ex-r-zone"]
};

JEUX["nd-zone-32"].complet = {
  niveau: "compétition",
  regles: [
    "Ballon à l'aile : la défenseuse de l'aile la prend. Celle du haut recule au coude côté ballon. L'autre aile descend au milieu.",
    "Ballon au coin : la défenseuse du bas, côté ballon, sort. L'autre du bas court au poste bas côté ballon. L'aile opposée descend près du panier, de l'autre côté. L'aile côté ballon coupe la passe de retour.",
    "Bonne contre une équipe qui tire bien de loin. Points faibles : le poste haut et les coins."
  ],
  si: [
    "Ballon à l'aile et on veut piéger : celle du haut et l'aile côté ballon piègent, l'aile opposée glisse au poste haut.",
    "Le ballon revient en haut et une joueuse est au poste haut : l'aile opposée la prend.",
    "Leur meneuse tire très bien de loin, en haut : la 3-2 lui laisse des tirs, on passe plutôt à la 1-3-1."
  ],
  enseigner: [
    "Avant 15 ans, FIBA conseille l'homme à homme, pas la zone.",
    "Mise en place contre 7 attaquantes (5 autour, une au poste haut, une au poste bas) pour voir toutes les places à couvrir.",
    "On bouge pendant que le ballon vole, pour arriver quand il est attrapé, et on se parle."
  ],
  sources: [SB_B.cc122, SB_B.ht32, SB_B.fiba3, SB_B.fiba1],
  exos: ["ex-v-zone", "ex-r-zone"]
};

JEUX["nd-zone-131"].complet = {
  niveau: "compétition",
  regles: [
    "Celle du haut garde le milieu et pousse le ballon d'un côté.",
    "Celle du fond couvre d'un coin à l'autre : il faut une joueuse très rapide.",
    "La grande au milieu de la zone arrête toute pénétration dans la raquette.",
    "Son avantage : elle gêne mieux les tireuses aux ailes."
  ],
  si: [
    "Ballon au coin : la défenseuse du fond sort sur elle. Ou on piège : la défenseuse de l'aile suit la passe.",
    "Pendant le piège : l'aile coupe la passe de retour, toutes les passes proches sont coupées.",
    "La joueuse du coin pénètre : la défenseuse du poste bas l'arrête."
  ],
  enseigner: [
    "Avant 15 ans, FIBA conseille l'homme à homme, pas la zone.",
    "Apprendre le piège avec le cercle de piège, placé près de la ligne du milieu.",
    "Puis à 5 : on bouge quand la passe part, et on se parle."
  ],
  sources: [SB_B.fiba3, SB_B.fiba1, SB_B.ccpiege],
  exos: ["ex-sb-cercle-piege", "ex-v-zone"]
};

JEUX["nd-presse-1211"].complet = {
  niveau: "compétition",
  regles: [
    "Toujours 2 piégeuses, 2 intercepteuses et une dernière défenseuse (la gardienne).",
    "Une défenseuse gêne la remise en jeu. Les ailes refusent les passes le long des lignes de côté.",
    "Dès que la première passe est attrapée, on piège contre la ligne de côté ou la ligne de fond.",
    "Le but : un ballon perdu (5 secondes, passe interceptée, sortie). On ne tend pas le bras pour frapper : ça fait des fautes."
  ],
  si: [
    "La presse est cassée : tout le monde sprinte vers la raquette. La gardienne protège d'abord le lay-up ; on laisse plutôt un tir de loin.",
    "Elles nous battent souvent le long de la ligne de côté : c'est le point faible de cette presse, le coach peut changer de presse."
  ],
  enseigner: [
    "Apprendre à piéger avec le cercle de piège, placé près de la ligne de fond.",
    "Puis 6 contre 4 sur demi-terrain, sans la gardienne, avec une remise en jeu depuis la ligne de fond."
  ],
  sources: [SB_B.cc1211, SB_B.hg1211, SB_B.fiba2, SB_B.ccpiege],
  exos: ["ex-sb-cercle-piege", "ex-p1-piege"]
};

JEUX["nd-presse-221"].complet = {
  niveau: "compétition",
  regles: [
    "La première passe doit aller vers la ligne de côté, pas au milieu.",
    "Après la première passe : une défenseuse fait pression sur la porteuse, d'autres gardent le milieu et la ligne de côté, la dernière protège le panier.",
    "On piège souvent juste après la ligne du milieu : la porteuse ne peut plus revenir en arrière.",
    "On ne piège que si la porteuse ne contrôle pas bien son dribble."
  ],
  si: [
    "La porteuse tourne vers le milieu : une autre défenseuse vient piéger (ou change avec la première).",
    "Passe de renversement : la défenseuse de ce côté va sur le ballon, l'autre court revenir au milieu.",
    "La passe va le long de la ligne de côté : on peut piéger la receveuse."
  ],
  enseigner: [
    "En 1 contre 1 tout terrain : pousser la porteuse vers la ligne de côté.",
    "Piéger à deux avec le cercle de piège, placé près de la ligne du milieu.",
    "Puis à 5 : où va chacune après la première passe et après un renversement."
  ],
  sources: [SB_B.fiba2, SB_B.ccpiege],
  exos: ["ex-tt-zigzag", "ex-sb-cercle-piege", "ex-p1-piege"]
};

JEUX["rep-repli"].complet = {
  niveau: "débutant",
  regles: [
    "Au tir, on se prépare déjà : certaines vont au rebond, au moins une reste en haut de la raquette.",
    "Ballon perdu : on protège d'abord notre panier. Personne ne va sur la porteuse avant qu'une coéquipière protège le panier.",
    "Une joueuse qui était au rebond gêne la première passe, bras tendus, sans essayer de prendre le ballon (c'est souvent faute).",
    "La joueuse sous le panier voit tout le terrain : elle dirige ses coéquipières."
  ],
  si: [
    "Le panier est protégé : les autres peuvent couper la première passe, puis presser la porteuse.",
    "On est moins nombreuses : tout le monde revient vite, même celle qui vient de rater."
  ],
  enseigner: [
    "Donner un rôle à chacune au tir (rebond ou sécurité), puis les laisser décider seules.",
    "Ne pas arrêter l'exercice au tir : on enchaîne tout de suite avec le repli."
  ],
  sources: [SB_B.fiba1],
  exos: ["ex-d-repli", "ex-j-retard"]
};

JEUX["rep-2c1"].complet = {
  niveau: "apprentissage",
  regles: [
    "Seule contre deux : je reviens sous le panier le plus vite possible.",
    "Je fais douter : un pied sur la route du ballon, je fais semblant, puis je reviens au panier. Mains actives.",
    "Je bouge sans arrêt : quelques pas d'un côté, puis de l'autre, bras hauts.",
    "Chaque seconde gagnée laisse revenir une coéquipière."
  ],
  si: [
    "C'est le lay-up ou un tir de loin : je reste dans la raquette et je laisse plutôt le tir de loin.",
    "Surprise : je sors d'un coup, très fort, sur la porteuse. Ça peut causer une mauvaise passe."
  ],
  enseigner: [
    "Canada Basketball met le 2 contre 1 au programme dès les jeunes âges (stade « Apprendre à s'entraîner »).",
    "Exercice « Wake Forest » : un 2 contre 1 ; quand la défense prend le ballon, deux joueuses entrent et on repart en 3 contre 2, puis 4 contre 3…"
  ],
  sources: [SB_B.fiba1, SB_B.l2t],
  exos: ["ex-2c1", "ex-j-3c2-2c1"]
};

JEUX["rep-3c2"].complet = {
  niveau: "apprentissage",
  regles: [
    "Deux défenseuses en tandem (en L) : une en haut, à l'intérieur de la ligne à 3 points ; une près du panier, hors du demi-cercle.",
    "But n° 1 : pas de lay-up. On force un tir de loin, ou on retarde l'attaque jusqu'au retour des autres.",
    "Passe à l'aile : celle du panier sort sur elle, celle du haut descend protéger le panier."
  ],
  si: [
    "L'aile ne peut pas tirer de là : celle du panier fait seulement semblant de sauter sur elle. L'autre a le temps d'arriver au panier.",
    "Celle du panier préfère rester dans la raquette : on laisse un tir de loin, c'est mieux qu'un lay-up."
  ],
  enseigner: [
    "Canada Basketball met le 3 contre 2 au programme dès les jeunes âges (stade « Apprendre à s'entraîner »).",
    "Exercice « Wake Forest » : 2 contre 1, puis 3 contre 2, puis 4 contre 3… chaque fois que la défense prend le ballon, deux joueuses entrent."
  ],
  sources: [SB_B.fiba1, SB_B.l2t],
  exos: ["ex-tt-3c2", "ex-v-onze", "ex-j-3c2-2c1"]
};

JEUX["fdm-defense-3pts"].complet = {
  niveau: "apprentissage",
  regles: [
    "Il reste quelques secondes : les 5 défenseuses autour de la ligne à 3 points. Pas d'aide à l'intérieur de la ligne.",
    "On change sur tous les écrans à l'extérieur : toujours quelqu'un sur le ballon.",
    "Jamais de faute sur une tireuse à 3 points.",
    "Le ballon entre près du panier : on refuse la passe qui ressort, et on laisse le tir à 2 points."
  ],
  si: [
    "Faire une faute avant le tir ? Certaines coachs le font : l'autre équipe n'a que 2 lancers. Contre des jeunes qui tirent mal à 3 points, Coach's Clipboard conseille de ne pas faire de faute."
  ],
  enseigner: [
    "Décider à l'avance, en équipe, comment on joue cette situation.",
    "Tournoi de situations : « On mène de 3, il reste 8 secondes, l'autre équipe remet en jeu près de la ligne du milieu. » Un tableau de score et un chrono, comme en match."
  ],
  sources: [SB_B.ccfin, SB_B.ccfin2, SB_B.ccsit],
  exos: ["ex-j-fin-match", "ex-closeout"]
};

}

/* ====== Fiches vérifiées (sources USA, Europe, Canada) et vrais exercices : groupe C (2026-12-22) ====== */
{
/* Fiches et exercices, groupe C */

var SRC_C = {
  ccBox: { nom: "Coach's Clipboard, attaquer la box-and-1", region: "USA", url: "https://www.coachesclipboard.net/Boxand1offense.html" },
  fiba3Box: { nom: "FIBA, manuel de l'entraîneur niveau 3, « Défense en boîte » (p. 144)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf" },
  ccTri: { nom: "Coach's Clipboard, attaquer la triangle-and-2", region: "USA", url: "https://www.coachesclipboard.net/Triangle2Offense.html" },
  fiba2Tri: { nom: "FIBA, manuel de l'entraîneur niveau 2, écran « sur le Triangle et sur 2 » (p. 305)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" },
  ccPress: { nom: "Coach's Clipboard, battre les pressings demi-terrain", region: "USA", url: "https://www.coachesclipboard.net/HalfCourtPressBreakers.html" },
  ctb131: { nom: "Coaching Toolbox, attaquer la trappe 1-3-1 demi-terrain", region: "USA", url: "https://coachingtoolbox.net/attacking-1-3-1-half-court-trap" },
  fiba1Press: { nom: "FIBA, manuel de l'entraîneur niveau 1, attaquer une défense qui presse (p. 358-360)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" },
  fiba3Switch: { nom: "FIBA, manuel de l'entraîneur niveau 3, « Little-Big Screen » (p. 225)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf" },
  starkey: { nom: "Coaching Toolbox, « Practicing Against Switching Defenses » (Bob Starkey, LSU féminin)", region: "USA", url: "https://coachingtoolbox.net/blog/practicing-against-switching-defenses" },
  ccSwitch: { nom: "Coach's Clipboard, la défense qui change", region: "USA", url: "https://www.coachesclipboard.net/basketball-switching-defense.html" },
  jrnbaSlip: { nom: "Jr. NBA, plans d'entraînement MVP, « Slip Pass Drill »", region: "USA", url: "https://jr.nba.com/basketball-practice-plans/mvp/page/2" },
  fiba1Back: { nom: "FIBA, manuel de l'entraîneur niveau 1, démarquage dans le dos (p. 171-173, 185)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" },
  fiba2Back: { nom: "FIBA, manuel de l'entraîneur niveau 2, couper dans le dos si la passe est contestée (p. 286)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" },
  wissel: { nom: "Hal Wissel, Basketball: Steps to Success (Human Kinetics), « A flash can create a scoring opportunity »", region: "USA", url: "https://us.humankinetics.com/blogs/excerpt/a-flash-can-create-a-scoring-opportunity" },
  ccSpain: { nom: "Coach's Clipboard, le pick and roll espagnol (Spain)", region: "USA", url: "https://www.coachesclipboard.net/spain-pick-and-roll.html" },
  sgBarca: { nom: "Slappin' Glass, « Switch & Shrink » : la défense du FC Barcelone (2021)", region: "USA", url: "https://slappinglass.substack.com/p/switch-and-shrink-barcelonas-unique" }
};

JEUX["spe-box-ecrans"].complet = {
  niveau: "compétition",
  regles: [
    "Une défenseuse colle notre meilleure joueuse partout, sans aider. Les 4 autres font une zone en boîte.",
    "On pose de bons écrans pour notre meilleure joueuse : écran d'écartement, passe à la main.",
    "Notre meilleure joueuse peut courir le long de la ligne de fond, du côté du ballon : la boîte doit bouger.",
    "Le milieu de la boîte est le point faible : on cherche ce trou."
  ],
  si: [],
  enseigner: [
    "Écrans pour notre meilleure joueuse : écran d'écartement, puis passe à la main.",
    "Elle court le long de la ligne de fond, du côté du ballon : les autres attaquent la boîte comme une zone.",
    "S'entraîner contre une vraie box-and-one avant le match : la plupart des équipes ne savent pas la jouer, par manque d'expérience."
  ],
  sources: [SRC_C.ccBox, SRC_C.fiba3Box],
  exos: ["ex-flare", "ex-handoff", "ex-p2-tir-ecran"]
};

JEUX["spe-box-trous"].complet = {
  niveau: "compétition",
  regles: [
    "Comme contre toute zone : on trouve les trous de la boîte et on y pénètre.",
    "Passes rapides, ailières bien écartées, passes par-dessus, pénétrations.",
    "Le milieu de la boîte est le point faible.",
    "Notre meilleure joueuse peut servir d'appât : elle emmène sa défenseuse loin."
  ],
  si: [],
  enseigner: [
    "Comme contre une zone : passes rapides, ailières écartées, passes par-dessus.",
    "On pénètre dans les trous, surtout au milieu de la boîte.",
    "S'entraîner contre une vraie box-and-one avant le match : la plupart des équipes ne savent pas la jouer, par manque d'expérience."
  ],
  sources: [SRC_C.ccBox, SRC_C.fiba3Box],
  exos: ["ex-penetre-passe", "ex-a-un-pour-deux", "ex-v-zone"]
};

JEUX["spe-triangle"].complet = {
  niveau: "compétition",
  regles: [
    "Deux défenseuses collent nos deux meilleures. Les trois autres font un triangle près du panier.",
    "Peu de défenseuses gardent toute la ligne à 3 points : nos autres tireuses sont libres.",
    "On fait un écran pour la porteuse, puis la poseuse s'écarte, loin de la pression.",
    "On étire la défense jusqu'à la ligne de fond : la défenseuse du milieu doit descendre."
  ],
  si: [
    "La défenseuse du bas sort sur la tireuse du coin : on passe vite à l'intérieur.",
    "La défenseuse du bas reste près du panier : on passe au coin, et on tire."
  ],
  enseigner: [
    "L'écran pour la porteuse, puis la poseuse s'écarte vers l'aile. On lui renvoie : elle tire ou elle pénètre.",
    "On ajoute : la pivot coupe au poste bas, et la poseuse peut poser un écran pour une tireuse.",
    "On lit la défenseuse du bas : elle sort, passe à l'intérieur ; elle reste, passe au coin."
  ],
  sources: [SRC_C.fiba2Tri, SRC_C.ccTri],
  exos: ["ex-pick-roll", "ex-p4-pick-pop", "ex-j-tir-passe"]
};

JEUX["spe-piege-mi"].complet = {
  niveau: "apprentissage",
  regles: [
    "La meneuse ne dribble pas dans le piège, près de la ligne du milieu.",
    "On aime mieux passer que dribbler pour passer la ligne du milieu.",
    "Une grande joueuse, avec de bonnes mains, se place au milieu, entre les défenseuses.",
    "La meneuse passe juste au moment où les deux défenseuses arrivent."
  ],
  si: [
    "La meneuse est enfermée : elle garde son dribble, et elle recule en dribble pour voir la passe.",
    "La joueuse du milieu reçoit : elle pivote, regarde le panier et trouve la joueuse seule en bas.",
    "Une défenseuse triche vers le ballon : une autre joueuse vient au milieu pour la passe."
  ],
  enseigner: [
    "Trois receveuses toujours prêtes, à environ 15 pieds du ballon et 15 pieds entre elles. On va vers chaque passe.",
    "On feinte une passe pour faire une passe.",
    "On passe à la joueuse du milieu dès qu'on peut : elle pivote et trouve la joueuse seule en bas.",
    "On répète souvent : plus on s'entraîne, plus on est à l'aise à chaque place."
  ],
  sources: [SRC_C.ccPress, SRC_C.ctb131, SRC_C.fiba1Press],
  exos: ["ex-p1-piege", "ex-p1-pression"]
};

JEUX["spe-changent-poste"].complet = {
  niveau: "compétition",
  regles: [
    "Contre une défense qui change, la poseuse d'écran est souvent plus libre que l'autre joueuse.",
    "Après le changement, notre grande court près du panier et se place contre la plus petite.",
    "La porteuse regarde d'abord la poseuse d'écran, pas seulement celle qui sort de l'écran."
  ],
  si: [
    "Une petite défenseuse se retrouve sur notre grande : notre grande va près du panier pour recevoir.",
    "Une grande défenseuse se retrouve sur notre petite : notre petite l'attaque loin du panier."
  ],
  enseigner: [
    "Une petite pose l'écran pour une grande. La défense change : la grande court près du panier et se place contre la petite.",
    "3 contre 3, la défense change tout : on a le droit de passer seulement à une poseuse d'écran.",
    "Même règle à 4 contre 4, puis à 5 contre 5."
  ],
  sources: [SRC_C.fiba3Switch, SRC_C.starkey, SRC_C.ccSwitch],
  exos: ["ex-p5-position", "ex-sc-poseuse"]
};

JEUX["spe-changent-glisse"].complet = {
  niveau: "compétition",
  regles: [
    "La poseuse d'écran fait semblant de poser l'écran, puis file au panier.",
    "On le fait quand la défenseuse de la poseuse saute déjà vers l'autre joueuse.",
    "La porteuse et la poseuse regardent toutes les deux comment la défense joue l'écran."
  ],
  si: [
    "La défenseuse recule sous l'écran : on passe à la joueuse qui sort de l'écran.",
    "La défenseuse monte sur la joueuse qui sort de l'écran : la poseuse file au panier et reçoit."
  ],
  enseigner: [
    "Trois files et un coach en défense : la passeuse et la poseuse lisent le coach.",
    "3 contre 3, la défense change tout : on a le droit de passer seulement à une poseuse d'écran.",
    "5 contre 5 contre une défense qui change."
  ],
  sources: [SRC_C.jrnbaSlip, SRC_C.starkey],
  exos: ["ex-sc-slip", "ex-sc-poseuse"]
};

JEUX["spe-refus-dos"].complet = {
  niveau: "apprentissage",
  regles: [
    "La défenseuse empêche la passe : on coupe dans son dos, vers le panier.",
    "On s'éloigne du panier en montrant la main, puis on change de direction.",
    "Pas juste un ou deux pas : on va vraiment loin avant de couper.",
    "Le premier pas de la coupe se fait avec le pied le plus près du panier."
  ],
  si: [
    "Plus la défenseuse est agressive pour empêcher la passe, plus la coupe dans le dos marche."
  ],
  enseigner: [
    "Avec le coach qui passe : démarquage en V, puis à la ligne à 3 points, feinte de réception et coupe dans le dos. Lay-up sans dribble.",
    "On ajoute une défenseuse : 1 contre 1 après la 3e réception.",
    "En match : celles du côté opposé au poste coupent dans le dos si on leur refuse la passe."
  ],
  sources: [SRC_C.fiba1Back, SRC_C.fiba2Back, SRC_C.wissel],
  exos: ["ex-backdoor", "ex-coupe-v", "ex-e-lire-retour"]
};

JEUX["spe-refus-poste-haut"].complet = {
  niveau: "apprentissage",
  regles: [
    "Une coéquipière ne peut pas recevoir dehors : la joueuse la plus proche monte vite au poste haut.",
    "En recevant au poste haut, elle cherche tout de suite la coéquipière qui coupe dans le dos."
  ],
  si: [
    "La coupe dans le dos est défendue : la joueuse du poste haut se tourne face au panier, prête à tirer, dribbler ou passer."
  ],
  enseigner: [
    "La coéquipière est refusée à l'aile : montée au poste haut.",
    "À la réception : regarder la coéquipière qui coupe dans le dos, et lui passer.",
    "La coupe est défendue : se tourner face au panier et choisir tir, dribble ou passe."
  ],
  sources: [SRC_C.wissel, SRC_C.fiba1Back],
  exos: ["ex-backdoor", "ex-p4-haut-bas"]
};

JEUX["eu-def-espagnol"].complet = {
  niveau: "compétition",
  regles: [
    "Le jeu espagnol : un pick and roll, plus une 3e joueuse qui pose un écran dans le dos de la défenseuse de la grande.",
    "La défenseuse de la poseuse de l'écran dans le dos prévient sa coéquipière que l'écran arrive.",
    "On parle tôt et fort, avant l'écran : « Écran ! », « Change ! ».",
    "Après le changement, on rechange dès qu'on peut, souvent à la passe suivante."
  ],
  si: [
    "On aide trop sur la grande qui roule : la tireuse est seule à 3 points.",
    "On change l'écran dans le dos : attention aux mauvais duos (petite contre grande)."
  ],
  enseigner: [
    "Parler avant chaque écran : « Écran ! », « Change ! ».",
    "Sur l'écran dans le dos : la défenseuse de la poseuse prévient, et on change.",
    "Après le changement : on rechange à la première occasion, souvent à la passe suivante."
  ],
  sources: [SRC_C.ccSpain, SRC_C.ccSwitch],
  exos: ["ex-d-pnr", "ex-shell", "ex-closeout"]
};

JEUX["eu-def-barcelone"].complet = {
  niveau: "compétition",
  regles: [
    "On s'en sert tard, quand il reste peu de temps au chrono de tir.",
    "Les deux défenseuses du pick and roll changent. Notre grande garde la porteuse devant elle.",
    "La petite qui prend la grande se met devant elle, mains actives, pour gêner la passe.",
    "Deux autres descendent près du panier, une se place au coude opposé, loin du ballon."
  ],
  si: [
    "Elles passent le ballon ailleurs : toute la défense glisse ensemble vers sa nouvelle place.",
    "Le pick and roll part sur le côté : on garde le ballon de ce côté."
  ],
  enseigner: [
    "Changer sur le pick and roll : la petite se met devant la grande.",
    "On ajoute : deux défenseuses descendent près du panier, une se place au coude opposé.",
    "Sur une passe, toute la défense glisse ensemble vers sa nouvelle place."
  ],
  sources: [SRC_C.sgBarca, SRC_C.ccSwitch],
  exos: ["ex-d-pnr", "ex-d-rotation", "ex-closeout"]
};

/* ---- Nouveaux exercices du groupe C ---- */

JEUX["ex-sc-slip"] = {
  titre: "La poseuse qui file (lire le coach)",
  contre: "exercice — écrans",
  resume: "Trois files. La poseuse va poser l'écran pour la tireuse. Le coach défend : s'il recule, on passe à la tireuse ; s'il monte sur la tireuse, la poseuse file au panier et reçoit.",
  court: "On lit le coach : il recule, passe à la tireuse ; il monte, la poseuse file au panier.",
  fiche: { joueurs: "6", minutes: 8, erreur: "Décider avant de regarder le coach.", facile: "Le coach annonce ce qu'il va faire.", dur: "Une vraie défenseuse à la place du coach, qui choisit en cachette." },
  sources: [SRC_C.jrnbaSlip],
  etapes: [
    { texte: "Une file de passeuses en haut (<b>1</b>), une file de poseuses à l'aile (<b>2</b>), une file de tireuses sur la ligne de fond, du même côté (<b>3</b>). Le coach défend la poseuse (<b>X2</b>).",
      att: { "1": [250, 330], "2": [400, 250], "3": [420, 75] }, def: { "X2": [370, 225] }, ballon: 1 },
    { texte: "<b>2</b> descend poser l'écran pour <b>3</b>. Le coach la suit.",
      att: { "2": [390, 140] }, def: { "X2": [362, 118] } },
    { texte: "Le coach recule sous l'écran : <b>3</b> frôle l'écran et monte à l'aile. Passe de <b>1</b> à <b>3</b>, et tir.",
      att: { "3": [430, 240] }, def: { "X2": [340, 100] }, ballon: 3, tir: true },
    { texte: "On recommence. Cette fois, le coach monte sur <b>3</b> qui sort de l'écran.",
      att: { "3": [420, 75], "2": [390, 140] }, def: { "X2": [405, 172] }, ballon: 1 },
    { texte: "<b>2</b> ne s'arrête pas : elle <b>file</b> vers le panier. Passe de <b>1</b> à <b>2</b>, lay-up.",
      att: { "2": [290, 90] }, ballon: 2, tir: true },
    { texte: "On tourne : la passeuse va dans la file des poseuses, la poseuse dans celle des tireuses, la tireuse dans celle des passeuses. On fait les deux côtés." }
  ]
};

JEUX["ex-sc-poseuse"] = {
  titre: "Contre le changement : passe à la poseuse",
  contre: "exercice — écrans",
  resume: "3 contre 3 (ou 4 contre 4, ou 5 contre 5). La défense change sur tous les écrans. La porteuse a le droit de passer seulement à une joueuse qui vient de poser un écran.",
  court: "La défense change tout : on passe seulement à la poseuse d'écran.",
  fiche: { joueurs: "6", minutes: 8, erreur: "Ne regarder que la joueuse qui sort de l'écran.", facile: "En 3 contre 3, la défense change en marchant.", dur: "4 contre 4, puis 5 contre 5." },
  sources: [SRC_C.starkey],
  etapes: [
    { texte: "3 contre 3. Règle : la défense <b>change</b> sur tous les écrans, et la porteuse passe seulement à une poseuse d'écran.",
      att: { "1": [250, 320], "2": [90, 230], "3": [410, 230] }, def: { "X1": [250, 285], "X2": [115, 205], "X3": [385, 205] }, ballon: 1 },
    { texte: "<b>2</b> vient poser un écran à côté de <b>X1</b>. <b>X2</b> la suit.",
      att: { "2": [222, 292] }, def: { "X2": [198, 268] } },
    { texte: "<b>1</b> part à droite en dribble. Elles changent : <b>X2</b> prend <b>1</b>, <b>X1</b> reste avec <b>2</b>.",
      att: { "1": [320, 282] }, def: { "X2": [303, 252], "X1": [240, 268] } },
    { texte: "<b>2</b> fait une 2e coupe : elle file au panier. <b>X1</b> est derrière elle.",
      att: { "2": [228, 128] }, def: { "X1": [248, 165] } },
    { texte: "Passe de <b>1</b> à <b>2</b>, lay-up. Si <b>2</b> n'est pas libre, on repart : il faut un nouvel écran pour avoir le droit de passer.",
      ballon: 2, tir: true }
  ]
};

}

/* ====== Fiches vérifiées (sources USA, Europe, Canada) et vrais exercices : groupe D (2026-12-22) ====== */
{
/* Fiches et exercices, groupe D */
(function(){
var F1={ nom:"FIBA, manuel de l'entraîneur niveau 1", region:"Europe", url:"https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" };
function fiba1(p){ return { nom:F1.nom+", p. "+p, region:"Europe", url:F1.url }; }
function fiba2(p){ return { nom:"FIBA, manuel de l'entraîneur niveau 2, p. "+p, region:"Europe", url:"https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" }; }
function regles(a){ return { nom:"FIBA, règlement officiel 2026, "+a, region:"Europe", url:"https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-v1-0.pdf" }; }
function l2t(p){ return { nom:"Canada Basketball, Learn to Train Modified Games, p. "+p, region:"Canada", url:"https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" }; }
var CCpost={ nom:"Coach's Clipboard, jeu au poste (youth)", region:"USA", url:"https://www.coachesclipboard.net/youth/PostMoves.html" };
var CCreb={ nom:"Coach's Clipboard, rebond (youth)", region:"USA", url:"https://www.coachesclipboard.net/youth/Rebounding.html" };
var CCreb2={ nom:"Coach's Clipboard, exercice de rebond à deux files", region:"USA", url:"https://www.coachesclipboard.net/youth/Rebounding2ManDrill.html" };
var CCoff={ nom:"Coach's Clipboard, jeu sans ballon (youth)", region:"USA", url:"https://www.coachesclipboard.net/youth/OffBall.html" };
var CCtip={ nom:"Coach's Clipboard, jeu d'entre-deux", region:"USA", url:"https://www.coachesclipboard.net/TipPlay.html" };
var HT={ nom:"HoopTactics, les situations d'entre-deux", region:"USA", url:"https://hooptactics.net/premium/offense/situations/jumpballs.php" };
var FM={ nom:"FastModel Sports, 2v2 High/Low Drill", region:"USA", url:"https://playbank.fastmodelsports.com/library/basketball/fastdraw/411357/play-2v2-High-Low-Drill" };
var JRNBA={ nom:"Jr. NBA, les positions au basketball", region:"USA", url:"https://jr.nba.com/basketball-positions" };

/* ---------- Nouveaux exercices ---------- */
JEUX["ex-sd-ligne-passe"] = {
  titre: "Trouver la ligne de passe vers le poste",
  contre: "exercice — poste",
  resume: "Une grande au poste bas contre sa défenseuse, deux passeuses dehors. La grande retient sa défenseuse ; les passeuses dribblent ou se passent le ballon pour trouver l'angle de passe vers elle.",
  court: "La grande retient sa défenseuse, les passeuses cherchent l'angle.",
  fiche: { joueurs: "4", minutes: 8, erreur: "Retenir la défenseuse seulement jusqu'à la passe, puis bouger vers le ballon : la défenseuse peut couper la passe.", facile: "La défenseuse reste presque passive.", dur: "1 contre 1 au poste, puis une défenseuse sur une passeuse, puis sur les deux." },
  sources: [ fiba1("205-207 et 220-221") ],
  etapes: [
    { texte: "<b>5</b> au poste bas à gauche. <b>X5</b> se met du côté haut, vers le ballon. <b>2</b> a le ballon à l'aile, <b>1</b> est en haut.", att: { "5": [150,120], "2": [70,240], "1": [250,320] }, def: { "X5": [168,150] }, ballon: 2 },
    { texte: "La passe directe est bloquée. <b>2</b> dribble vers la ligne de fond : l'angle de passe s'ouvre. <b>5</b> retient <b>X5</b> avec les épaules, les coudes et les hanches, une main levée loin d'elle.", att: { "2": [55,130] } },
    { texte: "<b>2</b> passe à <b>5</b>. <b>5</b> garde son blocage jusqu'au ballon et attrape sur deux pieds.", ballon: 5 },
    { texte: "<b>5</b> redonne à <b>2</b>, qui remonte à l'aile. Cette fois, <b>X5</b> se met du côté bas, vers la ligne de fond.", att: { "2": [70,240] }, def: { "X5": [132,95] }, ballon: 2 },
    { texte: "<b>2</b> passe à <b>1</b> en haut : depuis le haut, l'angle vers <b>5</b> est ouvert.", ballon: 1 },
    { texte: "<b>1</b> passe à <b>5</b>, qui tient <b>X5</b> dans son dos. Ensuite : 1 contre 1 au poste, puis on ajoute des défenseuses sur les passeuses.", ballon: 5 }
  ]
};

JEUX["ex-sd-puzzle"] = {
  titre: "Le puzzle : six cônes, cinq joueuses",
  contre: "exercice — coupes",
  resume: "Six cônes, cinq joueuses : un cône reste libre. On passe seulement à une joueuse sur un cône voisin, une seule joueuse par cône, et personne ne reste trop longtemps sur le même cône.",
  court: "Six cônes, cinq joueuses : bouge vers le cône libre.",
  fiche: { joueurs: "5", minutes: 8, erreur: "Rester sur son cône : personne ne coupe et le cône libre ne sert à rien.", facile: "On peut rester 5 à 6 secondes sur un cône.", dur: "Moins de temps sur un cône, passes à toutes, et on ne revient jamais à son ancien cône." },
  sources: [ fiba1("306-307") ],
  etapes: [
    { texte: "Six cônes, cinq joueuses : le cône en bas à droite est libre. Règles : une seule joueuse par cône, passe seulement à une voisine.", att: { "1": [90,220], "3": [250,220], "5": [410,220], "2": [90,420], "4": [250,420] }, ballon: 1 },
    { texte: "<b>1</b> passe à <b>3</b>, sa voisine.", ballon: 3 },
    { texte: "<b>4</b> va au cône libre, sans passer près d'un cône occupé.", att: { "4": [410,420] } },
    { texte: "<b>3</b> passe à <b>4</b>.", ballon: 4 },
    { texte: "<b>5</b> descend au cône que <b>4</b> a laissé libre. Couper crée de l'espace, même sans recevoir le ballon.", att: { "5": [250,420] } },
    { texte: "<b>4</b> passe à <b>5</b>. Nouvelle règle : personne ne reste plus de 5 à 6 secondes sur le même cône. Puis on réduit ce temps.", ballon: 5 }
  ]
};

JEUX["ex-sd-lf-rebond"] = {
  titre: "Rebond aux lancers francs, à deux files",
  contre: "exercice — rebond",
  resume: "Deux files de chaque côté de la raquette. La première de chaque file défend en bas, la suivante attaque. Le coach tire : les défenseuses bloquent, prennent le rebond et font la passe de sortie à l'aile.",
  court: "Le coach tire : on bloque, on prend le rebond, on sort le ballon.",
  fiche: { joueurs: "6", minutes: 8, erreur: "Ne pas bloquer l'attaquante le long de la raquette : selon la source, c'est ce qui fait perdre des matchs.", facile: "Une seule file : une défenseuse, une attaquante, une passeuse de sortie.", dur: "L'attaque a 6 secondes pour reprendre le ballon et marquer. Si la défense rate le rebond, les deux défenseuses font un tour de terrain." },
  sources: [ CCreb2, CCreb, regles("article 44.2") ],
  etapes: [
    { texte: "<b>X1</b> et <b>X2</b> aux places du bas, <b>1</b> et <b>2</b> à côté d'elles. <b>X3</b> et <b>X4</b> attendent sur les ailes. Le coach tire de la ligne des lancers francs.", att: { "1": [150,115], "2": [350,115] }, def: { "X1": [150,75], "X2": [350,75], "X3": [70,240], "X4": [430,240] }, ballon: "C", tir: true },
    { texte: "Au tir, <b>X1</b> et <b>X2</b> glissent un pied devant leur attaquante et la bloquent, les bras levés. (En match, on peut entrer dès que le ballon quitte les mains de la tireuse.)", att: { "1": [180,130], "2": [320,130] }, def: { "X1": [200,98], "X2": [300,98] } },
    { texte: "<b>X2</b> prend le rebond. <b>1</b> et <b>2</b> essaient de reprendre le ballon pour remettre au panier.", def: { "X2": [290,72] }, ballon: "X2" },
    { texte: "<b>X2</b> fait la passe de sortie à <b>X4</b> sur l'aile. On tourne : les défenseuses vont aux ailes, celles des ailes vont au bout des files, les attaquantes deviennent défenseuses.", ballon: "X4" }
  ]
};

/* ---------- Fiches ---------- */
JEUX["om-grande-dehors"].complet = {
  niveau: "apprentissage",
  regles: [
    "Notre grande monte poser l'écran pour la meneuse, loin du panier.",
    "Leur grande doit sortir pour gêner la meneuse : elle quitte la raquette.",
    "La meneuse attaque pour marquer : elle pénètre dans la raquette en un ou deux dribbles.",
    "La défense l'arrête ? Elle garde son dribble et ressort dehors, sans s'arrêter entre la ligne à 3 points et la raquette."
  ],
  si: [
    "Leur grande se met devant la meneuse : la meneuse peut passer entre les deux défenseuses en poussant le ballon dans l'espace.",
    "Une autre défenseuse vient aider dans la raquette : une de nos joueuses est seule, on lui passe."
  ],
  enseigner: [
    "Sans défense : écran en haut, la meneuse frôle l'écran et attaque le panier.",
    "2 contre 2 : la défenseuse de la grande sort, la meneuse lit ce qu'elle fait.",
    "3 contre 3 avec une défenseuse d'aide, puis 5 contre 5."
  ],
  sources: [ fiba2("134 et 232"), fiba1("218-219") ],
  exos: [ "ex-pick-roll", "ex-p1-lire-pnr", "ex-p5-roll" ]
};

JEUX["om-penetre-passe"].complet = {
  niveau: "apprentissage",
  regles: [
    "La meneuse pénètre d'abord pour marquer : les deux pieds dans la raquette, puis un arrêt en un temps.",
    "Pendant la pénétration, une joueuse va près du panier et une autre s'écarte à l'opposé, dehors, pour le tir.",
    "Au moins deux joueuses dans la raquette, la meneuse comprise. Celle d'en haut reste derrière pour revenir en défense.",
    "Notre grande ne reste jamais plus de 3 secondes de suite dans la raquette."
  ],
  si: [
    "Leur grande vient aider sur la meneuse : passe à notre grande, laissée seule.",
    "Personne ne vient aider : la meneuse finit au panier.",
    "La défense arrête la meneuse : elle continue à dribbler et ressort dehors."
  ],
  enseigner: [
    "3 contre 0 : la dribbleuse pénètre, une joueuse va près du panier, l'autre à l'opposé de la dribbleuse.",
    "On ajoute une défenseuse d'aide : si elle va sur la dribbleuse, on passe ; sinon, on va au panier.",
    "5 contre 0 avec cinq joueuses dehors, puis 5 contre 5."
  ],
  sources: [ fiba1("218 et 314-316"), fiba2("293"), regles("article 26") ],
  exos: [ "ex-penetre-passe", "ex-j-3c1", "ex-a-un-pour-deux" ]
};

JEUX["om-poste-bas"].complet = {
  niveau: "apprentissage",
  regles: [
    "Notre grande se place le long de la raquette, juste au-dessus du bloc.",
    "Genoux pliés, pieds écartés : elle retient sa défenseuse avec les épaules, les coudes et les hanches.",
    "Elle lève une main loin de sa défenseuse et garde son blocage jusqu'à ce que le ballon arrive. Elle attrape sur deux pieds.",
    "On lui passe seulement sous la ligne des lancers francs prolongée, quand sa défenseuse est derrière elle ou du côté opposé à la passeuse."
  ],
  si: [
    "La défenseuse est du côté haut : la passeuse dribble vers la ligne de fond pour ouvrir l'angle.",
    "La défenseuse est du côté bas : on passe en haut de la raquette, puis à la grande.",
    "Une défenseuse vient aider sur notre grande : elle passe à la coéquipière laissée seule. Personne n'aide : elle joue 1 contre 1."
  ],
  enseigner: [
    "Sans défense : on passe au coach, on va au poste bas, on reçoit et on fait un mouvement.",
    "Défenseuse passive : la grande retient sa défenseuse, les passeuses cherchent l'angle.",
    "1 contre 1 au poste, puis 2 contre 2 et 3 contre 3 : la grande choisit de marquer ou de ressortir le ballon."
  ],
  sources: [ fiba1("205-207 et 220-222"), fiba2("293-294"), CCpost ],
  exos: [ "ex-sd-ligne-passe", "ex-p5-position", "ex-drop-step" ]
};

JEUX["om-haut-bas"].complet = {
  niveau: "apprentissage",
  regles: [
    "Une grande monte au poste haut, près de la ligne des lancers francs. L'autre reste en bas.",
    "Celle du haut attrape à deux mains, sur deux pieds, puis se tourne vers le panier.",
    "Celle du bas bloque sa défenseuse, bas et large, et montre une cible avec la main.",
    "Elle reste collée à sa défenseuse jusqu'à ce que le ballon l'ait dépassée."
  ],
  si: [
    "La défenseuse du bas passe devant : passe lobée par-dessus elle. C'est mieux quand aucune aide n'est près du panier.",
    "La passe vers le bas n'est pas ouverte : la grande du haut attaque le panier en dribble.",
    "Toujours fermé : elle renverse le ballon vers l'aile opposée."
  ],
  enseigner: [
    "Coach à l'aile : une grande monte au poste haut et reçoit, l'autre bloque en bas.",
    "2 contre 2 : d'abord la passe vers le bas, sinon on attaque en dribble. Les premières à 2 paniers gagnent.",
    "5 contre 5 : quand notre grande monte au coude pendant une coupe, elle cherche la passe vers le bas."
  ],
  sources: [ FM, CCpost, fiba1("206"), fiba2("292") ],
  exos: [ "ex-p4-haut-bas", "ex-sd-ligne-passe" ]
};

JEUX["om-venir-ballon"].complet = {
  niveau: "débutant",
  regles: [
    "On court vers la passeuse : on va chercher le ballon, on ne l'attend pas.",
    "On continue de courir jusqu'à ce qu'on ait le ballon. Un petit saut pour l'attraper et s'arrêter.",
    "On demande le ballon avec la main comme cible, les mains prêtes.",
    "Sous pression : deux mains sur le ballon, la tête levée, on pivote pour s'éloigner de la défenseuse. On ne se penche pas."
  ],
  si: [
    "La défenseuse coupe la passe : je coupe dans son dos vers le panier.",
    "Ma défenseuse ne me voit plus (je vois l'arrière de sa tête) : c'est le moment de couper.",
    "Grosse pression sur la porteuse : une coéquipière vient derrière elle pour recevoir."
  ],
  enseigner: [
    "À deux, sans défense : on court vers la passeuse et on attrape avec un petit saut.",
    "La passeuse vise devant la coéquipière qui court.",
    "Trois en ligne, on remonte le terrain en se passant le ballon en courant.",
    "Avec une défenseuse : démarquage en V, en L et dans le dos."
  ],
  sources: [ fiba1("170-174 et 177-178"), l2t("67 et 170-171"), CCpost ],
  exos: [ "ex-coupe-v", "ex-singe", "ex-demarquer" ]
};

JEUX["om-espacement"].complet = {
  niveau: "débutant",
  regles: [
    "Dehors, environ 12 à 15 pieds (près de 4 mètres) entre deux joueuses. On se rapproche seulement pour un écran ou une coupe.",
    "Une seule joueuse par place : la tête (en haut), les deux mains (les ailes), les deux pieds (les coins).",
    "Toute coupe passe par le cœur (la raquette), puis revient à une place libre.",
    "On ne reste pas sur place sans recevoir : on bouge pour laisser l'espace à une coéquipière."
  ],
  si: [
    "Ma défenseuse est sur la ligne de passe : je monte en montrant les mains, puis je coupe dans son dos.",
    "Ma défenseuse reste loin derrière : je coupe vers le panier."
  ],
  enseigner: [
    "Des cônes aux cinq places, sans défense : une seule joueuse par cône. Chez les jeunes, des passes courtes.",
    "Le puzzle : six cônes, cinq joueuses, on passe à une voisine et on va au cône libre.",
    "On ajoute les défenseuses, en 1 contre 1, sans aide.",
    "Passe et coupe, puis on remplace celle qui a coupé."
  ],
  sources: [ fiba1("178 et 303-307"), CCoff ],
  exos: [ "ex-sd-puzzle", "ex-e-carres", "ex-donne-va" ]
};

JEUX["lf-ils-tirent"].complet = {
  niveau: "débutant",
  regles: [
    "Les deux premières places près du panier sont à nous, plus une 3e place d'un côté. Elles ont les deux 2es places.",
    "Les autres restent derrière la ligne des lancers francs prolongée et derrière la ligne à 3 points.",
    "On peut entrer dans la raquette dès que le ballon quitte les mains de la tireuse, pas avant.",
    "Chacune des premières places bloque l'adversaire à côté d'elle ; celle de la 3e place bloque la tireuse."
  ],
  si: [
    "Une de nous entre trop tôt et le lancer est raté : la tireuse tire de nouveau.",
    "Une de nous entre trop tôt et le lancer est réussi : le point compte quand même."
  ],
  enseigner: [
    "À sa place : le pied du haut tout près de l'adversaire, jamais les deux pieds collés à la ligne. Bras levés, coudes à hauteur des épaules.",
    "Au tir, on glisse ce pied devant l'adversaire et on la bloque.",
    "Exercice à deux files : le coach tire, on bloque, on prend le rebond, on fait la passe de sortie."
  ],
  sources: [ regles("articles 44.2 et 44.3 (schéma 7)"), CCreb, CCreb2 ],
  exos: [ "ex-sd-lf-rebond", "ex-cercle-blocage", "ex-r-defensif" ]
};

JEUX["lf-on-tire"].complet = {
  niveau: "débutant",
  regles: [
    "Nous avons seulement les deux 2es places. Les premières places et une 3e place sont à elles.",
    "Les autres restent derrière la ligne des lancers francs prolongée et derrière la ligne à 3 points jusqu'à la fin du lancer.",
    "On entre dans la raquette quand le ballon quitte les mains de la tireuse.",
    "La tireuse ne touche pas la ligne avant que le ballon touche l'anneau ou entre dans le panier."
  ],
  si: [
    "Une de nous entre trop tôt et le lancer est raté : le ballon est à elles.",
    "Une adversaire entre trop tôt et le lancer est raté : notre tireuse tire de nouveau."
  ],
  enseigner: [
    "Apprendre les places : les premières à elles, les 2es à nous, les autres derrière la ligne à 3 points.",
    "Exercice à deux files : nos joueuses aux 2es places essaient de reprendre le ballon et de remettre au panier en 6 secondes.",
    "En match : attendre que le ballon quitte les mains de la tireuse."
  ],
  sources: [ regles("articles 44.2 et 44.3 (schéma 7)"), CCreb2 ],
  exos: [ "ex-sd-lf-rebond", "ex-r-offensif", "ex-l-lancer-pression" ]
};

JEUX["entre-deux"].complet = {
  niveau: "débutant",
  regles: [
    "La sauteuse a les deux pieds dans la moitié du rond de son côté, un pied près de la ligne du milieu.",
    "Elle tape le ballon quand il redescend. Elle ne peut pas l'attraper.",
    "Les autres ne touchent pas le rond avant la tape. Deux coéquipières ne se mettent pas côte à côte si une adversaire veut la place.",
    "Ensuite, c'est la possession alternée : l'équipe qui n'a pas eu le ballon aura la prochaine remise en jeu."
  ],
  si: [
    "On pense gagner la tape : on tape vers l'avant, vers nos joueuses rapides sur les côtés du rond.",
    "On pense perdre la tape : on se place pour défendre autour du rond. On leur laisse le ballon, pas un lay-up.",
    "Elles mettent tout le monde derrière : on tape simplement vers l'arrière pour garder le ballon."
  ],
  enseigner: [
    "Trouver notre meilleure sauteuse : elles sautent l'une contre l'autre à l'entraînement.",
    "Placer l'équipe : deux joueuses rapides de chaque côté du rond, une qui reste derrière contre la contre-attaque.",
    "Si elles gagnent la tape : tout le monde sprinte en défense."
  ],
  sources: [ regles("article 12"), CCtip, HT ],
  exos: [ "ex-d-repli" ]
};

JEUX["positions"].complet = {
  niveau: "débutant",
  regles: [
    "<b>1</b>, la meneuse : elle dirige l'attaque. Souvent la meilleure dribbleuse et passeuse.",
    "<b>2</b>, l'arrière : souvent la meilleure tireuse de loin, et elle dribble bien.",
    "<b>3</b>, l'ailière : elle marque de loin et de près, et va partout sur le terrain.",
    "<b>4</b> et <b>5</b> jouent près du panier : rebonds, défense sur les grandes. La <b>5</b> est souvent la plus grande, la <b>4</b> tire aussi de plus loin."
  ],
  si: [
    "Une joueuse n'est pas libre à sa place : elle coupe au cœur, puis revient à une place libre."
  ],
  enseigner: [
    "Chez les jeunes, chacune apprend toutes les places : on ne se spécialise pas encore.",
    "À l'entraînement, chacune joue au poste bas et dehors. Une attaque à cinq dehors aide.",
    "Le puzzle : cinq joueuses, six cônes, une seule par cône."
  ],
  sources: [ JRNBA, l2t("114"), fiba1("220 et 303") ],
  exos: [ "ex-sd-puzzle", "ex-e-carres" ]
};
})();

}

/* Le coach (C) doit être dessiné quand il a le ballon (2026-12-22) */
JEUX["ex-sb-cercle-piege"].etapes[0].att["C"] = [460, 430];
JEUX["ex-sd-lf-rebond"].etapes[0].att["C"] = [250, 190];

/* ====== 4 corrections d'après les sources (oui de l'utilisateur, 2026-12-22) ====== */
{
  const BFC = { nom: "Basketball For Coaches, presse 2-2-1 (guide complet)", region: "USA", url: "https://www.basketballforcoaches.com/2-2-1-press/" };
  const CCT = { nom: "Coach's Clipboard, défense de transition", region: "USA", url: "https://www.coachesclipboard.net/TransitionDefense.html" };
  const CCTJ = { nom: "Coach's Clipboard, défense de transition (jeunes)", region: "USA", url: "https://www.coachesclipboard.net/youth/TransitionDefense.html" };

  /* 1. Presse 2-2-1, étape 5 : FIBA niveau 2 (p. 245) et Basketball For Coaches :
        pendant le piège, la défenseuse du milieu côté loin (X4) recule protéger le panier,
        la dernière (X5) prend les passes longues le long de la ligne. */
  JEUX["nd-presse-221"].etapes[4].texte = "<b>X2</b> coupe la passe au milieu, <b>X5</b> prend la passe longue le long de la ligne, <b>X4</b> recule protéger le panier. <b>2</b> est coincée : elle n'a plus le droit de revenir en arrière (retour en zone), et la ligne de côté l'enferme aussi.";
  JEUX["nd-presse-221"].etapes[4].def = { "X2": [220, 330], "X4": [250, 740], "X5": [130, 650] };
  JEUX["nd-presse-221"].complet.sources.push(BFC);

  /* 2. Repli : dessin gardé (X1 arrête le ballon pendant que X4 court au panier, comme aux États-Unis).
        La fiche dit maintenant les deux règles. */
  JEUX["rep-repli"].complet.regles[1] = "Ballon perdu : on protège d'abord notre panier. Aux États-Unis, une joueuse peut arrêter le ballon <b>pendant qu'</b>une autre court au panier (c'est ce que montre le dessin). La FIBA est plus stricte : personne ne va sur la porteuse avant qu'une coéquipière protège le panier.";
  JEUX["rep-repli"].complet.sources.push(CCT, CCTJ);

  /* 3. Changer sur le pick and roll, étape 4 : FIBA niveau 1 (1.2.8) : X1 se place côté ballon de la poseuse.
        En 2 temps pour que X1 et 5 ne se croisent pas. */
  JEUX["def-pnr-changer"].etapes.splice(3, 1,
    { texte: "<b>X1</b> se place tout de suite du côté du ballon de <b>5</b>.", def: { "X1": [312, 262] } },
    { texte: "<b>5</b> roule vers le panier : <b>X1</b> court collée à elle, toujours du côté du ballon, pour couper la passe.", att: { "5": [280, 140] }, def: { "X1": [312, 160] } }
  );

  /* 4. Le dessin montre une rotation (on change de joueuse) : le titre et le résumé le disent maintenant. */
  JEUX["def-aide-recup"].titre = "Aider et faire la rotation";
  JEUX["def-aide-recup"].resume = "Quand une coéquipière se fait battre, la plus proche du panier vient l'aider. Si la passe sort, on fait la rotation : chacune prend la joueuse la plus proche, et personne ne reste seule.";
  JEUX["def-aide-recup"].court = "On aide, puis on fait la rotation : personne ne reste seule.";
}

/* ====== Sources vérifiées des fiches existantes : groupe V1 (2026-12-22) ====== */
{
// Groupe V1 : sources ajoutées (aucun texte de Tiny changé)
(function(){
const U1="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf";
const U2="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf";
const U3="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf";
const f=(n,p,u)=>({nom:"FIBA, manuel de l'entraîneur niveau "+n+", p. "+p,region:"Europe",url:u});
const CC=(nom,url)=>({nom:"Coach's Clipboard, "+nom,region:"USA",url});
JEUX["zone32-milieu"].complet.sources=[CC("1-2-2 Zone Defense (faiblesse : le poste haut)","https://www.coachesclipboard.net/122zonedefense.html"),CC("1-2-2 Zone Attack (deux meneuses en haut)","https://coachesclipboard.net/122zoneoffense.html")];
JEUX["zone32-hautbas"].complet.sources=[f(2,"323 et 325",U2),CC("1-2-2 Zone Attack (passe haut-bas)","https://coachesclipboard.net/122zoneoffense.html")];
JEUX["zone32-coin"].complet.sources=[CC("1-2-2 Zone Defense (attaquée par les coins)","https://www.coachesclipboard.net/122zonedefense.html"),f(2,"329",U2)];
JEUX["zone23-postehaut"].complet.sources=[f(2,"322",U2),{nom:"Basketball For Coaches, 2-3 Zone Defense (le poste haut est le point faible)",region:"USA",url:"https://www.basketballforcoaches.com/2-3-zone/"}];
JEUX["zone23-coincourt"].complet.sources=[f(2,"323",U2)];
JEUX["zone23-renversement"].complet.sources=[f(2,"329",U2),{nom:"Basketball For Coaches, 2-3 Zone Defense (passes par-dessus et renversements)",region:"USA",url:"https://www.basketballforcoaches.com/2-3-zone/"}];
JEUX["presse-milieu"].complet.sources=[f(1,"360-361",U1)];
JEUX["presse-retour"].complet.sources=[f(1,"360 et 365",U1)];
JEUX["zone131-coins"].complet.sources=[f(3,"128",U3)];
JEUX["zone131-fond"].complet.sources=[f(3,"128 et 215",U3)];
JEUX["remise-box"].complet.sources=[CC("Box Out-of-Bounds Plays (Box 1)","https://www.coachesclipboard.net/OBBoxPlays.html"),f(1,"365",U1)];
JEUX["remise-stack"].complet.sources=[CC("Stack Out-of-Bounds Plays","https://www.coachesclipboard.net/OBStackPlays.html")];
JEUX["hh-horns"].complet.sources=[f(3,"170",U3)];
JEUX["hh-ucla"].complet.sources=[f(3,"175",U3)];
JEUX["hh-flex"].complet.sources=[f(3,"167",U3)];
JEUX["hh-passe-va"].complet.sources=[f(1,"305",U1)];
JEUX["hh-pnr-coin"].complet.sources=[f(3,"187 et 199",U3)];
JEUX["hh-pick-pop"].complet.sources=[f(3,"199",U3)];
JEUX["hh-hand-off"].complet.sources=[f(2,"279-280",U2)];
})();

}

/* ====== Sources vérifiées des fiches existantes : groupe V2 (2026-12-22) ====== */
{
/* Sources vérifiées, groupe V2 */
const F1="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf";
const F2="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf";
const F3="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf";
const FR="https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-v1-0.pdf";
JEUX["hh-ascenseur"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 196-197 (écrans « ascenseur »)",region:"Europe",url:F3}];
JEUX["hh-iso"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 188-189 (isolation en 1 contre 1)",region:"Europe",url:F3}];
JEUX["hh-croise"].complet.sources=[{nom:"Coaches Insider, Defending Cross Screens",region:"USA",url:"https://coachesinsider.com/mens-basketball/defending-cross-screens-article/"}];
JEUX["hh-stagger"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 306-307 (écrans successifs)",region:"Europe",url:F2}];
JEUX["fdm-cote-retour"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 235 (le passeur entre et reçoit une passe retour pour un tir)",region:"Europe",url:F3}];
JEUX["fdm-cote-lob"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 230-231 et 234 (remise de côté, écran vers le fond, passe en cloche)",region:"Europe",url:F3}];
JEUX["fdm-fond-coin"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 226-227 (remise en ligne de fond, coupe au corner sur l'écran de 4)",region:"Europe",url:F3}];
JEUX["fdm-cote-escalier"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 306-307 (écrans successifs)",region:"Europe",url:F2},{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 222 et 234 (remise en jeu : 5 secondes ; coupe sur écrans successifs)",region:"Europe",url:F3}];
JEUX["fdm-marteau"].complet.sources=[{nom:"NBC Sports, NBA glossary : Hammer action (Spurs)",region:"USA",url:"https://www.nbcsports.com/nba/news/hammer-action-basketball-san-antonio-spurs-nba-glossary-carbaugh-video"}];
JEUX["fdm-isolation"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 188-189 et 234 (isolation « dernier tir », laisser couler le chrono)",region:"Europe",url:F3}];
JEUX["fdm-pnr-ecarte"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 233 (fin de chrono : écran porteur)",region:"Europe",url:F3},{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 335 (écrans porteurs : options)",region:"Europe",url:F1}];
JEUX["fdm-garder-ballon"].complet.sources=[{nom:"Coach's Clipboard, 4-Corners Delay Offense",region:"USA",url:"https://coachesclipboard.net/DelayOffense.html"},{nom:"CBS Sports, UNC runs Four Corners (signal : quatre doigts levés)",region:"USA",url:"https://www.cbssports.com/college-basketball/news/watch-unc-runs-four-corners-offense-as-tribute-to-dean-smith"}];
JEUX["fdm-passe-longue"].complet.sources=[{nom:"Règlement officiel FIBA 2026, art. 17.2.4, 17.2.10 et 50.2",region:"Europe",url:FR},{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 339 (temps mort dans les 2 dernières minutes)",region:"Europe",url:F2}];
JEUX["presse-221"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 244-245 (trappe 2-2-1) et p. 337-338 (attaque contre le pressing)",region:"Europe",url:F2}];
JEUX["ca-sortie-rebond"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 339-341 (première passe, courir le long des lignes latérales)",region:"Europe",url:F1}];
JEUX["ca-3c2"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 345-346 (contre-attaque 3x2)",region:"Europe",url:F1}];
JEUX["ca-2c1"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 343-344 (contre-attaque 2x1)",region:"Europe",url:F1}];
JEUX["ca-traineuse"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 314-315 (le « trailer »)",region:"Europe",url:F2}];
JEUX["ca-apres-panier"].complet.sources=[{nom:"Règlement officiel FIBA 2026, art. 17.2.10 (remise après panier : on peut bouger derrière la ligne de fond)",region:"Europe",url:FR},{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 314 (celui qui fait la remise devient le « trailer »)",region:"Europe",url:F2}];

}

/* ====== Sources vérifiées des fiches existantes : groupe V3 (2026-12-22) ====== */
{
// Groupe V3 : ajouts de sources seulement
var F3="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf";
var F2="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf";
JEUX["rj-fond-retour"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 222-228 (remise en jeu ligne de fond, « tir du joueur chargé de la remise en jeu »)",region:"Europe",url:F3}];
JEUX["rj-fond-ascenseur"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 197-198 (écran « ascenseur »)",region:"Europe",url:F3}];
JEUX["rj-cote-x"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 229-230 (remise en jeu ligne de touche, deux joueurs qui coupent en même temps)",region:"Europe",url:F3}];
JEUX["z23-milieu"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 218 (passe au poste haut contre la zone)",region:"Europe",url:F3}];
JEUX["z23-ligne-de-fond"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 220 (coupe sous la zone jusqu'au corner opposé)",region:"Europe",url:F3}];
JEUX["z131-coins"].complet.sources=[{nom:"Coach's Clipboard, 1-3-1 Zone Offense (attaquer par les coins, passes par-dessus, un seul défenseur à l'intérieur)",region:"USA",url:"https://coachesclipboard.net/Animations/131ZoneAttack.htm"}];
JEUX["deux-fins-homme"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 330-331 (reconnaître une zone : un attaquant coupe, son défenseur reste en place)",region:"Europe",url:F2},{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 199-206 (pick & roll)",region:"Europe",url:F3}];
JEUX["deux-fins-zone"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 330-331 (reconnaître une zone)",region:"Europe",url:F2},{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 218 (passe au poste haut contre la zone)",region:"Europe",url:F3}];
JEUX["eu-espagnol"].complet.sources=[{nom:"Coach's Clipboard, Spain Pick and Roll",region:"USA",url:"https://www.coachesclipboard.net/spain-pick-and-roll.html"}];
JEUX["eu-passe-courte"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 205 (prise à deux sur le porteur : le pivot reçoit, l'aide choisit entre panier et corner)",region:"Europe",url:F3},{nom:"The Hoops Geek, Pick and roll against blitz defense (short roll)",region:"",url:"https://www.thehoopsgeek.com/basketball-plays/pick-roll-against-blitz-defense"}];
JEUX["mv-5dehors"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 157-162 (attaque « lecture et réaction » : passe et coupe, coupe dans le dos, mouvement circulaire)",region:"Europe",url:F3}];
JEUX["mv-cercle"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 159 (passe et coupe, les autres tournent vers la passe)",region:"Europe",url:F3}];
JEUX["mv-3dehors"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 183-186 (3 en extérieur, 2 en intérieur : écrans sur le poseur d'écran)",region:"Europe",url:F3}];
JEUX["mv-dribble"].complet.sources=[{nom:"Coach's Clipboard, Dribble Drive Motion Offense",region:"USA",url:"https://www.coachesclipboard.net/DribbleDriveMotionOffense.html"}];
JEUX["mv-swing"].complet.sources=[{nom:"TeamRankings, Quantifying the Swing Offense of the Wisconsin Badgers (flex screen et coupe UCLA)",region:"USA",url:"https://www.teamrankings.com/blog/ncaa-basketball/quantifying-the-swing-offense-of-the-wisconsin-badgers-stat-geek-idol"},{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 166-167 et 175 (Flex, coupe UCLA)",region:"Europe",url:F3}];
JEUX["mv-shuffle"].complet.sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 168 (« Shuffle »)",region:"Europe",url:F3}];
JEUX["mv-roue"].complet.sources=[{nom:"HoopStudent, Wheel offense",region:"",url:"https://hoopstudent.com/basketball-wheel-offense/"}];
JEUX["mv-pnr"].complet.sources=[{nom:"Coach's Clipboard, Continuity Ball-screen Offense #1",region:"USA",url:"https://coachesclipboard.net/continuity-ballscreen-offense.html"}];

}

/* ====== Sources vérifiées des fiches existantes : groupe V4 (2026-12-22) ====== */
{
/* Sources vérifiées, groupe V4 */
JEUX["hh-floppy"].complet.sources = [{ nom: "Coach's Clipboard, Floppy Basketball Plays", region: "USA", url: "https://www.coachesclipboard.net/floppy-basketball-plays.html" }];
JEUX["hh-zipper"].complet.sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 3, 2.1.8 « Zipper », p. 176", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf" }];
JEUX["hh-iverson"].complet.sources = [{ nom: "Basketball For Coaches, What is an Iverson Cut", region: "USA", url: "https://www.basketballforcoaches.com/iverson-cut-basketball/" }];
JEUX["hh-pistol"].complet.sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 3, 2.3.1 Écrans porteurs - pistol, p. 195-196", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf" }];
JEUX["zone23-surcharge"].complet.sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 2, 2.4.1 Principes contre la zone (short corner), p. 322-323", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" }, { nom: "Coach's Clipboard, 2-3 Zone Offense", region: "USA", url: "https://www.coachesclipboard.net/23ZoneOffense.html" }];
JEUX["zone23-ecran"].complet.sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 2, 2.4.3 Placement d'écrans dans la zone, p. 327-329", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" }];
JEUX["zone23-trous"].complet.sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 2, 2.4.1-2.4.2 Intervalles et dribble dans les intervalles, p. 322-324", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" }];
JEUX["zone131-deux-meneuses"].complet.sources = [{ nom: "Coach's Clipboard, 1-3-1 Zone Offense", region: "USA", url: "https://www.coachesclipboard.net/131zoneoffense.html" }];
JEUX["ex-layup-2files"].sources = [{ nom: "Coach's Clipboard, Classic 2-Line Layup Drill", region: "USA", url: "https://www.coachesclipboard.net/LayupDrills.html" }];
JEUX["ex-mikan"].sources = [{ nom: "Basketball For Coaches, The Mikan Drill", region: "USA", url: "https://www.basketballforcoaches.com/?p=7053" }, { nom: "HoopsKing, How to do the Mikan Drill", region: "USA", url: "https://hoopsking.com/mikan-drill" }];
JEUX["ex-slalom"].sources = [{ nom: "FastModel Sports, Cone Handle Shots", region: "USA", url: "https://playbank.fastmodelsports.com/library/basketball/fastdraw/2473/play-Cone-Handle-Shots" }];
JEUX["ex-tt-zigzag"].sources = [{ nom: "Coach's Clipboard, Z-Drill (zig-zag défensif)", region: "USA", url: "https://coachesclipboard.net/DefenseZDrill.html" }, { nom: "FIBA, manuel de l'entraîneur niveau 1, glissement et changement de direction, p. 133-134", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-coupe-v"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, démarquage en V, p. 173 et 304", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-donne-va"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, « passer et couper / passe et va », p. 304-305", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-tt-huit"].sources = [{ nom: "Coach's Clipboard, Weave Passing Drills", region: "USA", url: "https://www.coachesclipboard.net/WeavePassingDrills.html" }];
JEUX["ex-tt-3c2"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, défendre à 2 contre 3 (défense en tandem), p. 266", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-shell"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, « shell drill », p. 249", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-closeout"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, 1.1.2 Close-out, p. 135-136", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }, { nom: "Coach's Clipboard, Defensive Close-Outs and Drills", region: "USA", url: "https://coachesclipboard.net/DefenseCloseOutDrill.html" }];
JEUX["ex-pick-roll"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, 2.2.10 Écrans porteurs (pick & roll), p. 336-338", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-ecran-bas"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, écrans verticaux vers le bas, p. 329-330", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];

}

/* ====== Sources vérifiées des fiches existantes : groupe V5 (2026-12-22) ====== */
{
// Groupe V5 : sources ajoutées (aucun texte de Tiny changé)
(function(){
var F1="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf";
var F2="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf";
function f1(p,t){return {nom:"FIBA, manuel de l'entraîneur niveau 1, p. "+p+" ("+t+")",region:"Europe",url:F1};}
JEUX["ex-cercle-blocage"].sources=[{nom:"Coach's Clipboard, Box-Out Circle Drill",region:"USA",url:"https://www.coachesclipboard.net/youth/ReboundingBoxOutDrills.html"}];
JEUX["ex-singe"].sources=[f1(182,"Passes en cercle")];
JEUX["ex-etoile"].sources=[{nom:"Basketball Manitoba, Star Passing",region:"Canada",url:"https://www.basketballmanitoba.ca/2018/02/drill-star-passing.html"}];
JEUX["ex-autour-monde"].sources=[{nom:"Basketball For Coaches, Around the World",region:"USA",url:"https://www.basketballforcoaches.com/around-the-world-basketball/"}];
JEUX["ex-tt-navette"].sources=[{nom:"HoopsKing, The Basketball Suicide Drill",region:"USA",url:"https://hoopsking.com/blogs/default-blog/enhance-your-game-the-basketball-suicide-drill"}];
JEUX["ex-agilite"].sources=[{nom:"Science for Sport, Pro-Agility (5-10-5) Test",region:"Europe",url:"https://www.scienceforsport.com/pro-agility-5-10-5-test/"}];
JEUX["ex-1c1-aile"].sources=[f1(211,"feinte de tir, départ direct ou croisé, 1 ou 2 dribbles")];
JEUX["ex-penetre-passe"].sources=[f1(179,"pénétrer puis passer à l'extérieur : attraper et tirer")];
JEUX["ex-drop-step"].sources=[f1(209,"2.8.3 Le pivot effacé, vers la ligne de fond ou le centre selon le défenseur"),{nom:"FIBA, manuel de l'entraîneur niveau 2, 2.3 Jeu au poste (drop-step)",region:"Europe",url:F2}];
JEUX["ex-handoff"].sources=[f1(317,"Passe de main à main")];
JEUX["ex-flare"].sources=[f1(327,"2.2.5 Sortie en « flare »")];
JEUX["ex-2c1"].sources=[f1(344,"2.3.4 Contre-attaque 2x1")];
JEUX["ex-backdoor"].sources=[f1(173,"Démarquage dans le dos (backdoor cut)")];
JEUX["ex-p1-pression"].sources=[f1(365,"pressing tout terrain : 8 secondes, dribble de recul"),{nom:"FIBA, manuel de l'entraîneur niveau 2, 2.4.1 Dribble de renversement (corps entre la balle et le défenseur)",region:"Europe",url:F2}];
JEUX["ex-p1-piege"].sources=[f1(359,"Dribble de recul quand le 2e défenseur vient faire la prise à deux")];
JEUX["ex-p1-penetre-coin"].sources=[f1(179,"pénétrer dans la raquette puis passer à l'extérieur : attraper et tirer")];
JEUX["ex-p1-lire-pnr"].sources=[f1("336-338","Pick & Roll : roll, pop, 2x1 où le dribbleur choisit")];
JEUX["ex-p2-tir-ecran"].sources=[f1(324,"Sorties d'écran : aller vers son défenseur, épaule à épaule")];
JEUX["ex-p2-mouvement"].sources=[f1(211,"Spot Drill : arrêt, face au panier, tir"),f1(179,"attraper et tirer")];
JEUX["ex-p2-feinte"].sources=[f1(214,"2.8.7 Feintes de tir"),f1(211,"feinte de tir puis départ")];
})();

}

/* ====== Sources vérifiées des fiches existantes : groupe V6 (2026-12-22) ====== */
{
/* Sources vérifiées, groupe V6 */
const F1="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf",
      F2="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf",
      F3="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf",
      FR="https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-v1-0.pdf";
JEUX["ex-p2-defendre"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 285-286 (écrans sur non-porteur : « verrouiller et poursuivre »)",region:"Europe",url:F1},{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 135 (close-out)",region:"Europe",url:F1}];
JEUX["ex-p3-triple"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 179-180 (position de triple menace)",region:"Europe",url:F1}];
JEUX["ex-p3-coupe"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 171-173 (changement de vitesse, démarquage dans le dos)",region:"Europe",url:F1}];
JEUX["ex-p3-aile-ca"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 340-342 (contre-attaque : courir le long des lignes latérales)",region:"Europe",url:F1}];
JEUX["ex-p3-aide"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 135 (close-out : sprint, finir à petits pas, 2 mains hautes)",region:"Europe",url:F1}];
JEUX["ex-p4-pick-pop"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 199 (pick & roll : le poseur d'écran peut s'écarter vers le périmètre)",region:"Europe",url:F3}];
JEUX["ex-p4-haut-bas"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 292 et 304 (passe « haut-bas » du poste haut au poste bas)",region:"Europe",url:F2}];
JEUX["ex-p4-milieu-zone"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 218 (passe au poste haut contre la zone : celle qui aide laisse une joueuse libre)",region:"Europe",url:F3}];
JEUX["ex-p4-rebond-sortie"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 151-153 (blocage au rebond)",region:"Europe",url:F1},{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 340 (lancer la contre-attaque : balle à hauteur d'épaule, 1re passe)",region:"Europe",url:F1}];
JEUX["ex-p5-position"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 205-206 (prendre position au poste, main comme cible)",region:"Europe",url:F1}];
JEUX["ex-p5-crochet"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 2, p. 139-140 (tir crochet : épaules vers le panier, balle à l'épaule, saut vertical, pas de mouvement circulaire)",region:"Europe",url:F2}];
JEUX["ex-p5-roll"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 199 (pick & roll : accélérer pour poser l'écran, puis couper au panier)",region:"Europe",url:F3}];
JEUX["ex-p5-proteger"].sources=[{nom:"FIBA, règlement officiel 2026, art. 33, p. 38 (principe de la verticalité)",region:"Europe",url:FR},{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 151-153 (blocage au rebond)",region:"Europe",url:F1}];
JEUX["ex-j-bataille"].sources=[{nom:"Jr. NBA, Rookie Practice Plans, Knee Tag (variante : les deux joueuses dribblent, main faible)",region:"USA",url:"https://jr.nba.com/basketball-practice-plans/rookie/"}];
JEUX["ex-j-dernier"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 191 (dribble et élimination des adversaires)",region:"Europe",url:F1},{nom:"Coach's Clipboard, Dribble-Tag Drills",region:"USA",url:"https://coachesclipboard.net/DribbleTagDrill.html"}];
JEUX["ex-j-tir-passe"].sources=[{nom:"Brian McCormick, Progressing Decision-Making Shooting Drills (2 contre 1 : tirer si libre, sinon passe à la plus libre)",region:"USA",url:"https://brianmccormick.substack.com/p/progressing-decision-making-shooting"}];
JEUX["ex-j-3c1"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 314-316 et 345 (pénétration en dribble, positions des receveuses, « si le couloir est défendu, passer »)",region:"Europe",url:F1}];

}

/* ====== Sources vérifiées des fiches existantes : groupe V7 (2026-12-22) ====== */
{
/* Sources vérifiées, groupe V7 */
var F1="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf";
var F3="https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf";
var P50="https://cloud.rampinteractive.com/SackvilleMinorBasketball/files/CoachResources/Warmup_Drills/50%20Pass%20Drill.pdf";
JEUX["ex-j-remplace"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 307-309 (passer, couper et remplacer)",region:"Europe",url:F1}];
JEUX["ex-j-3c2-2c1"].sources=[{nom:"Active.com, Three-on-Two Fastbreak Drill",region:"USA",url:"https://www.active.com/basketball/articles/three-on-two-fastbreak-drill-d"}];
JEUX["ex-j-shell-vrai"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 249-250 (exercice du coquillage)",region:"Europe",url:F1},{nom:"Coach's Clipboard, Defense Shell Drill",region:"USA",url:"https://www.coachesclipboard.net/DefenseShellDrill.html"}];
JEUX["ex-j-retard"].sources=[{nom:"Coach's Clipboard, 4-on-4-on-4 Transition Drill (toucher le rond central puis revenir aider)",region:"USA",url:"https://www.coachesclipboard.net/4on4on4Drill.html"}];
JEUX["ex-j-50"].sources=[{nom:"Canada Basketball, fiche d'entraîneur « 50 Pass Drill »",region:"Canada",url:P50}];
JEUX["ex-j-numeros"].sources=[{nom:"Basketball Manitoba, Game Numbers Scrimmage",region:"Canada",url:"https://basketballmanitoba.ca/2018/04/game-numbers-scrimmage.html"}];
JEUX["ex-j-continu"].sources=[{nom:"Inspirational Basketball, 3 on 3 Full Court Basketball Drill",region:"",url:"https://inspirationalbasketball.com/3-on-3-full-court-basketball-drill/"}];
JEUX["ex-j-roi"].sources=[{nom:"Coaching Toolbox, King of the Court 3 contre 3 (terrain des gagnants / terrain des perdants)",region:"",url:"https://coachingtoolbox.net/?p=27384"}];
JEUX["ex-j-sans-dribble"].sources=[{nom:"Canada Basketball, fiche d'entraîneur « 50 Pass Drill » (dribble = ballon à l'autre équipe, variante avec paniers)",region:"Canada",url:P50},{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 307-309 (passer, couper et remplacer)",region:"Europe",url:F1}];
JEUX["ex-j-4-passes"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 27 et p. 250 (nombre de passes ou renversements avant de tirer)",region:"Europe",url:F1}];
JEUX["ex-j-fin-match"].sources=[{nom:"Basketball Manitoba, Managing time and score scenarios in practice",region:"Canada",url:"https://www.basketballmanitoba.ca/2015/01/manging-time-and-scores-scenarios-in.html"}];
JEUX["ex-r-defensif"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 151 (écran de retard au rebond)",region:"Europe",url:F1}];
JEUX["ex-r-offensif"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 151 et 153 (tir manqué d'un côté va souvent du côté opposé ; l'attaque refuse le blocage)",region:"Europe",url:F1}];
JEUX["ex-r-superman"].sources=[{nom:"Inspirational Basketball, Superman Rebounding Drill",region:"",url:"https://inspirationalbasketball.com/superman-rebounding-drill"}];
JEUX["ex-r-zone"].sources=[{nom:"Coach's Clipboard, Rebounding Out of the Zone",region:"USA",url:"https://coachesclipboard.net/ZoneRebounding.html"}];
JEUX["ex-d-poste"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 147 (défense du poste bas)",region:"Europe",url:F1}];
JEUX["ex-d-pnr"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 289-293 (défendre les écrans sur porteur, « devant »)",region:"Europe",url:F1}];
JEUX["ex-d-repli"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 3, p. 243 (repli défensif : panier d'abord, puis pression sur le porteur)",region:"Europe",url:F3}];
JEUX["ex-d-rotation"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 260-261 (rotation défensive à 4 contre 4)",region:"Europe",url:F1}];
JEUX["ex-v-sortie"].sources=[{nom:"FIBA, manuel de l'entraîneur niveau 1, p. 340 (le rebondeur se tourne vers la ligne de touche la plus proche, 1re passe)",region:"Europe",url:F1}];

}

/* ====== Sources vérifiées des fiches existantes : groupe V8 (2026-12-22) ====== */
{
JEUX["ex-v-zone"].sources = [{ nom: "Coach's Clipboard, Zone Offense", region: "USA", url: "https://www.coachesclipboard.net/ZoneOffense.html" }, { nom: "FIBA, manuel de l'entraîneur niveau 2, p. 123 (passe transversale)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" }];
JEUX["ex-v-onze"].sources = [{ nom: "Coach's Clipboard, 11-Man Drill", region: "USA", url: "https://www.coachesclipboard.net/11ManDrill.html" }];
JEUX["ex-v-2c2"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, p. 305 (passe et va) et p. 336 (pick & roll)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-demarquer"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, p. 304-305 (démarquages, passe et va)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-e-tire-passe"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, p. 136 (2x1 close-out)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-e-sans-dribble"].sources = [{ nom: "Coach's Clipboard, 2-on-0 / 2-on-1 drills", region: "USA", url: "https://www.coachesclipboard.net/2on012drills.html" }, { nom: "FIBA, Start Coaching – Activities Book, p. 26 (Full court pass, cut & replace)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-start-coaching-eng-activities-book.pdf" }];
JEUX["ex-e-roue"].sources = [{ nom: "FIBA, Start Coaching – Activities Book, p. 26 (Pass, cut & replace)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-start-coaching-eng-activities-book.pdf" }, { nom: "FIBA, manuel de l'entraîneur niveau 1, p. 303-305", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-e-carres"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 1, p. 303 (une seule joueuse par place) et p. 305 (Puzzle)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }];
JEUX["ex-f-21"].sources = [{ nom: "FIBA, Start Coaching – Activities Book, p. 23", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-start-coaching-eng-activities-book.pdf" }, { nom: "FIBA, Mini-Basketball Coaches Manual, p. 22", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-mini-basketball-eng.pdf" }];
JEUX["ex-f-crocodile"].sources = [{ nom: "FIBA, Start Coaching – Activities Book, p. 23", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-start-coaching-eng-activities-book.pdf" }, { nom: "FIBA, Mini-Basketball Coaches Manual, p. 22", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-mini-basketball-eng.pdf" }];
JEUX["ex-f-relais"].sources = [{ nom: "FIBA, Start Coaching – Activities Book, p. 23", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-start-coaching-eng-activities-book.pdf" }, { nom: "FIBA, Mini-Basketball Coaches Manual, p. 23", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-mini-basketball-eng.pdf" }];
JEUX["ex-l-renverse"].sources = [{ nom: "Basketball For Coaches, Reverse Layup", region: "USA", url: "https://www.basketballforcoaches.com/reverse-layup/" }, { nom: "Coach's Clipboard, Layups", region: "USA", url: "https://www.coachesclipboard.net/Layup.html" }];
JEUX["ex-l-lancer-pression"].sources = [{ nom: "FIBA, manuel de l'entraîneur niveau 2, p. 22 (lancers francs en situation de match)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-2-fr.pdf" }];

}

/* ====== 12 dessins supprimés : aucune source trouvée (demandé par l'utilisateur, 2026-12-22) ====== */
{
  const SUPPRIMES = ["zone32-transition", "rj-fond-ligne", "ex-j-evasion", "ex-j-pret", "ex-j-golf", "ex-e-porte", "ex-e-lire-retour", "ex-e-trois-choix", "ex-e-4portes", "ex-e-gagne", "ex-l-deux-pieds", "ex-a-un-pour-deux"];
  for (const id of SUPPRIMES) { delete JEUX[id]; delete JEUX_EQUIPE[id]; }
  for (const id in JEUX) { const c = JEUX[id].complet; if (c && c.exos) c.exos = c.exos.filter(x => !SUPPRIMES.includes(x)); }
}

/* ====== 3 changements d'après les sources (oui de l'utilisateur, 2026-12-22) ====== */
{
  /* 1. Remise de côté « sécurité » : en FIBA (règlement 2026, art. 18.2.4), plus de temps mort une fois le ballon donné à la remiseuse. */
  const s = JEUX["rj-cote-securite"].complet.si;
  s[s.indexOf("On arrive à 4 secondes : temps mort.")] = "On arrive à 4 secondes : il faut lâcher le ballon avant 5 secondes, et en FIBA on ne peut plus prendre de temps mort quand la remiseuse a le ballon. Le temps mort se demande avant.";
  JEUX["rj-cote-securite"].complet.sources = [
    { nom: "Règlement officiel FIBA 2026, art. 18.2.4 (plus de temps mort quand la remiseuse a le ballon) et art. 17 (5 secondes)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-fiba-official-rules-2026-v1-0.pdf" },
    { nom: "FIBA, manuel de l'entraîneur niveau 3 (remises en jeu)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-3-fr.pdf" }
  ];

  /* 2. 4 dehors : le dessin met la pivot au poste bas opposé au ballon, comme The Hoops Geek (« 5 always stays on the opposite block »). */
  const m = JEUX["mv-4dehors"];
  m.resume = "Quatre joueuses autour, une pivot près du panier. Le ballon tourne dehors, on cherche la pivot, et elle reste au poste bas du côté opposé au ballon : elle change de côté quand le ballon change de côté.";
  m.complet.regles[0] = "La pivot reste au poste bas, du côté opposé au ballon. Le ballon change de côté : elle change de côté aussi.";
  m.complet.enseigner[1] = "On ajoute la pivot, qui reste au poste bas opposé au ballon.";
  m.complet.sources = [{ nom: "The Hoops Geek, 4-Out 1-In Motion Offense (« Post Opposite »)", region: "", url: "https://www.thehoopsgeek.com/4-out-basketball-offense/" }];

  /* 3. Âge : FIBA, manuel de l'entraîneur niveau 1 (1.3.1) : la défense de zone n'est pas recommandée avant 15 ans. */
  for (const id of ["ex-r-zone", "ex-sb-zone-avants"]) JEUX[id].resume += " Pour les 15 ans et plus : la FIBA ne recommande pas la défense de zone avant 15 ans.";
}

/* 20 nouveaux exercices sourcés (2026-12-23), groupe W1 */
{
/* ====== Groupe W1 : tir, lay-ups, lancers francs (2026-12-23) ====== */
JEUX["ex-w1-appuis-layup"] = {
  titre: "Les pas du lay-up, avec la main du coach",
  contre: "exercice — lay-ups",
  resume: "On apprend les pas du lay-up par petites étapes. D'abord un pas et un saut pour taper la main du coach sous la planche. Puis avec un ballon, puis de plus loin, puis en dribble depuis la ligne à 3 points (manuel FIBA niveau 1).",
  court: "Un pas, je saute, je tape la main du coach, puis je tire.",
  fiche: { joueurs: "1 et plus", minutes: 10, erreur: "Mal placer ses pieds. Du côté gauche, le pied gauche se pose sur le poste bas, puis on saute du pied droit, genou gauche levé, et on tire de la main gauche.", facile: "Avec les très jeunes : s'arrêter, trouver son équilibre, puis tirer.", dur: "Elle court vers le panier et attrape une courte passe du coach, les pieds en l'air. Pied gauche sur le poste bas, deuxième pied, saut et tir." },
  sources: [{ nom: "FIBA, manuel de l'entraîneur niveau 1, enseignement des appuis pour le tir en course, p. 194-195", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }],
  etapes: [
    { texte: "<b>1</b> est au poste bas, du côté gauche, face au panier. Le coach <b>C</b> est sous la planche, face à elle.", att: { "1": [170,112], "C": [215,42] } },
    { texte: "<b>1</b> fait un pas du pied droit et saute de ce pied, genou gauche levé. Elle tape la main gauche du coach.", att: { "1": [192,84] } },
    { texte: "Après quelques essais, elle revient au poste bas, avec un ballon.", att: { "1": [170,112] }, ballon: "1" },
    { texte: "Un pas, un saut, et elle tire de la main gauche.", att: { "1": [192,84] }, tir: true },
    { texte: "Ensuite, elle part de plus loin : un pas avant le poste bas, puis deux pas en dribblant, puis de la ligne à 3 points. Elle lève le ballon juste avant que son pied se pose sur le poste bas.", att: { "1": [90,240] } },
    { texte: "Elle dribble vers le panier, pose le pied gauche sur le poste bas, fait un dernier pas, saute et tire.", att: { "1": [192,84] }, tir: true }
  ]
};

JEUX["ex-w1-tir-dribble"] = {
  titre: "Tirer après un dribble",
  contre: "exercice — tir",
  resume: "La joueuse part de la ligne des lancers francs. Un dribble fort, elle attrape le ballon les pieds en l'air, s'arrête en deux temps et tire. Ensuite, elle recule et le coach avance comme une défenseuse en aide (manuel FIBA niveau 1).",
  court: "Un dribble fort, j'attrape en l'air, un-deux, je tire.",
  fiche: { joueurs: "1 et plus", minutes: 8, erreur: "Ramener le ballon de l'autre côté du corps pour le lever : la défense peut le toucher. C'est la main libre qui vient chercher le ballon. Autre erreur : des pieds trop écartés, qui font perdre l'équilibre et la force.", facile: "Certains coachs préfèrent un arrêt sur les deux pieds en même temps : il aide à se préparer au tir.", dur: "Elle recule et tire après deux ou trois dribbles. Le coach avance vers elle, comme une défenseuse en aide." },
  sources: [{ nom: "FIBA, manuel de l'entraîneur niveau 1, le tir à partir d'un dribble, p. 200", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }],
  etapes: [
    { texte: "<b>1</b> est dans la raquette, à la ligne des lancers francs, avec un ballon. Le coach <b>C</b> est sous le panier.", att: { "1": [250,190], "C": [250,62] }, ballon: "1" },
    { texte: "<b>1</b> fait un dribble fort, d'une seule main, puis un pas en avant. Elle attrape le ballon les pieds en l'air.", att: { "1": [250,168] } },
    { texte: "Elle pose le pied le plus proche du panier, puis l'autre, pieds rapprochés. Elle tire sans arrêt dans son geste, au rythme 1-2-3.", att: { "1": [250,160] }, tir: true },
    { texte: "Ensuite, elle recule pour tirer après deux ou trois dribbles. Le coach <b>C</b> avance, comme une défenseuse en aide.", att: { "1": [250,270], "C": [250,110] } },
    { texte: "<b>1</b> dribble, attrape le ballon en l'air, s'arrête en deux temps et lève le ballon devant le coach pour tirer.", att: { "1": [250,200], "C": [250,140] }, tir: true }
  ]
};

JEUX["ex-w1-forme-trois"] = {
  titre: "Le tir de base à trois par panier",
  contre: "exercice — tir",
  resume: "Trois joueuses par panier : une devant le panier, deux de chaque côté de la raquette. Chacune se lance le ballon à elle-même, pieds déjà placés, et tire. Elle prend son rebond et va derrière la suivante (Canada Basketball, Apprendre à s'entraîner).",
  court: "Je me lance le ballon, pieds placés, je tire, je vais derrière la suivante.",
  fiche: { joueurs: "3 par panier", minutes: 8, erreur: "Oublier la base du tir : genoux pliés comme pour s'asseoir, les dix orteils vers le cercle, le ballon dans la poche de tir, le coude qui monte vers le plafond.", facile: "Faire le geste quelques fois sans lâcher le ballon, puis tirer (manuel FIBA niveau 1).", dur: "Charge 1 : après le lancer, un petit saut sur les deux pieds, puis le tir. Charge 2 : un arrêt en deux temps, puis le tir." },
  sources: [
    { nom: "Canada Basketball, Learn to Train Modified Games, Form shooting, p. 158 (et 6.4 Shooting, p. 69)", region: "Canada", url: "https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" },
    { nom: "FIBA, manuel de l'entraîneur niveau 1, technique de tir fluide, p. 199", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }
  ],
  etapes: [
    { texte: "Trois joueuses à un panier : <b>1</b> devant le panier, <b>2</b> et <b>3</b> de chaque côté de la raquette.", att: { "1": [250,125], "2": [160,105], "3": [340,105] }, ballon: "1" },
    { texte: "<b>1</b> se lance le ballon à elle-même, les pieds déjà placés, et tire.", tir: true },
    { texte: "<b>1</b> prend son rebond et va se placer derrière <b>2</b>.", att: { "1": [150,150] } },
    { texte: "Quand <b>1</b> est sortie, <b>2</b> se lance le ballon et tire. Puis elle va derrière <b>3</b>.", ballon: "2", tir: true },
    { texte: "<b>2</b> va derrière <b>3</b>, et <b>3</b> tire à son tour. Plus tard : petit saut sur deux pieds avant le tir, puis arrêt en deux temps.", att: { "2": [350,150] }, ballon: "3", tir: true }
  ]
};

JEUX["ex-w1-lf-trio"] = {
  titre: "Lancers francs à trois : tireuse, rebondeuse, coureuse",
  contre: "exercice — lancers francs",
  resume: "Trois joueuses par panier. La tireuse tire deux lancers francs, la rebondeuse récupère le ballon, la coureuse fait un tour de terrain en sprint. Puis on change : la coureuse fatiguée devient la tireuse, comme en match (Coach's Clipboard).",
  court: "Je cours, j'arrive à bout de souffle, je tire mes deux lancers.",
  fiche: { joueurs: "3 par panier", minutes: 8, erreur: "Baisser le ballon pour prendre son rythme : ça ajoute une chance de rater. Le ballon reste haut et le rythme vient des jambes.", facile: "Mettre plus de joueuses par panier : elles courent moins souvent, donc elles sont moins fatiguées (Basketball For Coaches).", dur: "La tireuse court aussi si elle rate : un raté, un aller-retour ; deux ratés, un tour de terrain (Basketball For Coaches)." },
  sources: [
    { nom: "Coach's Clipboard, Free Throw Drills (Shooter-Rebounder-Runner)", region: "USA", url: "https://www.coachesclipboard.net/youth/FreeThrowDrills.html" },
    { nom: "Basketball For Coaches, 5 Free Throw Drills (Laps)", region: "USA", url: "https://www.basketballforcoaches.com/free-throw-drills/" },
    { nom: "Coach's Clipboard, Shooting Free Throws (erreurs fréquentes)", region: "USA", url: "https://www.coachesclipboard.net/youth/WisselShootingFreeThrows.html" }
  ],
  etapes: [
    { texte: "Trois par panier : <b>1</b> tire, <b>2</b> est au rebond, <b>3</b> va courir.", att: { "1": [250,195], "2": [250,100], "3": [420,230] }, ballon: "1" },
    { texte: "<b>1</b> tire son premier lancer franc. <b>3</b> part en sprint pour un tour de terrain.", att: { "3": [485,420] }, tir: true },
    { texte: "<b>2</b> prend le rebond. <b>3</b> continue de courir.", att: { "2": [258,85], "3": [300,462] }, ballon: "2" },
    { texte: "<b>2</b> redonne le ballon à <b>1</b>.", att: { "3": [60,420] }, ballon: "1" },
    { texte: "<b>1</b> tire son deuxième lancer franc. <b>3</b> finit son tour.", att: { "3": [90,230] }, tir: true },
    { texte: "On change : <b>3</b>, à bout de souffle, devient la tireuse. <b>1</b> va au rebond, <b>2</b> part courir.", att: { "3": [250,195], "1": [245,105], "2": [420,230] }, ballon: "3" }
  ]
};

JEUX["ex-w1-lf-swish"] = {
  titre: "Lancers francs : le jeu du swish",
  contre: "exercice — lancers francs",
  resume: "La tireuse part à 5 points et veut arriver à 10. Un swish (le ballon ne touche que le filet) vaut +1, un panier qui touche l'anneau vaut 0, un raté vaut -1. Deux ou trois joueuses par panier (Basketball For Coaches).",
  court: "Que du filet : +1. Raté : -1. J'arrive à 10.",
  fiche: { joueurs: "2 ou 3 par panier", minutes: 8, erreur: "Être tendue parce qu'on veut trop réussir. Respirer à fond, expirer, relâcher les épaules, les bras, les mains et les doigts.", facile: "Plus ou moins : un panier vaut +1 même s'il touche l'anneau, un raté vaut -1.", dur: "Plus 1, moins 2 : on part de 2, on doit arriver à 10, et un raté enlève 2 points." },
  sources: [
    { nom: "Basketball For Coaches, 5 Free Throw Drills (Swish, Plus/Minus)", region: "USA", url: "https://www.basketballforcoaches.com/free-throw-drills/" },
    { nom: "Coach's Clipboard, Shooting Free Throws (erreurs fréquentes)", region: "USA", url: "https://www.coachesclipboard.net/youth/WisselShootingFreeThrows.html" }
  ],
  etapes: [
    { texte: "Deux ou trois par panier. <b>1</b> est à la ligne des lancers francs, <b>2</b> au rebond, <b>3</b> attend. <b>1</b> commence à 5 points.", att: { "1": [250,195], "2": [250,100], "3": [330,235] }, ballon: "1" },
    { texte: "<b>1</b> tire. Swish : +1. Panier qui touche l'anneau : 0. Raté : -1.", tir: true },
    { texte: "<b>2</b> prend le rebond.", att: { "2": [258,85] }, ballon: "2" },
    { texte: "<b>2</b> redonne le ballon à <b>1</b>. <b>1</b> continue jusqu'à 10 points.", ballon: "1" }
  ]
};

}

/* 20 nouveaux exercices sourcés (2026-12-23), groupe W2 */
{
JEUX["ex-w2-coin"] = {
  titre: "Sortir du coin", contre: "exercice — un contre un",
  resume: "Par deux, un ballon. L'attaquante est dans un coin tracé au sol, la défenseuse juste devant. L'attaquante a 2 ou 3 dribbles pour sortir du coin sans marcher sur la ligne. La défenseuse bouge pour rester devant elle. (FIBA, livre d'activités « Start Coaching »)",
  court: "J'ai 2 ou 3 dribbles pour sortir du coin.",
  fiche: { joueurs: "2", minutes: 8, erreur: "Marcher sur la ligne : la ligne, c'est dehors.", facile: "L'attaquante a 3 dribbles.", dur: "L'attaquante a seulement 2 dribbles." },
  sources: [{ nom: "FIBA (WABC), livre d'activités Start Coaching, « Guard the corner »", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-start-coaching-fr-activities-book.pdf" }],
  etapes: [
    { texte: "Un coin tracé au sol, ici le coin du terrain. <b>1</b> a le ballon dans le coin. <b>X1</b> est juste devant elle.", att: { "1": [472, 30] }, def: { "X1": [436, 58] }, ballon: "1" },
    { texte: "<b>1</b> essaie de sortir du coin en dribble. Elle a 2 ou 3 dribbles, pas plus.", att: { "1": [458, 95] }, def: { "X1": [422, 100] } },
    { texte: "<b>X1</b> bouge pour rester devant elle. Attention : marcher sur la ligne, c'est dehors. Puis on change de rôle et on va à un autre coin.", att: { "1": [445, 150] }, def: { "X1": [408, 142] } }
  ]
};
JEUX["ex-w2-explosion"] = {
  titre: "L'explosion", contre: "exercice — dribble",
  resume: "Toutes sur la ligne de fond, chacune avec un ballon. Au signal, elles « explosent » : 3 dribbles vers l'avant. Puis elles se tournent de côté et reculent en dribble jusqu'à la ligne de fond. Le coach regarde les pieds. (FIBA, livre d'activités « Start Coaching »)",
  court: "Je pousse le ballon devant et je pars tout de suite.",
  fiche: { joueurs: "4", minutes: 6, erreur: "Faire un pas en arrière (ou sautiller) avant de partir. Il faut pousser le ballon devant et faire le pas tout de suite.", facile: "Le coach dit avec quel pied faire le premier pas.", dur: "Une partenaire est devant et fait un pas de côté : la dribbleuse passe de l'autre côté." },
  sources: [{ nom: "FIBA (WABC), livre d'activités Start Coaching, « Explosion »", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-start-coaching-fr-activities-book.pdf" }],
  etapes: [
    { texte: "Toutes sur la ligne de fond, chacune avec un ballon. Elles dribblent sur place. Le coach <b>C</b> est devant.", att: { "1": [100, 20], "2": [190, 20], "3": [310, 20], "4": [400, 20], "C": [250, 300] }, ballon: "1" },
    { texte: "Au signal de <b>C</b>, elles « explosent » : 3 dribbles vers l'avant. Pas de petit pas en arrière.", att: { "1": [100, 130], "2": [190, 130], "3": [310, 130], "4": [400, 130] } },
    { texte: "Elles se tournent de côté, face à la ligne de côté, les yeux devant. Elles reculent en dribble jusqu'à la ligne de fond. Le ballon reste près du pied arrière.", att: { "1": [100, 25], "2": [190, 25], "3": [310, 25], "4": [400, 25] } },
    { texte: "Elles s'« ouvrent » en dribblant : de nouveau face à la ligne des lancers francs. On recommence." }
  ]
};
JEUX["ex-w2-346"] = {
  titre: "Dribbles 3-4-6", contre: "exercice — condition physique",
  resume: "Deux groupes, chacun face à un panier, un ballon chacune. On va au panier en dribblant avec la main extérieure, avec un nombre de dribbles fixé, puis lay-up. On commence à la ligne du centre (3 dribbles), puis on part de plus loin : 4 dribbles, puis 5 ou 6. (Canada Basketball, Apprendre à s'entraîner)",
  court: "Main extérieure, peu de dribbles, grand pas, lay-up.",
  fiche: { joueurs: "6", minutes: 10, erreur: "Dribbler avec la main intérieure. On dribble avec la main extérieure, puis on fait un lay-up extérieur-intérieur.", facile: "On reste au départ de la ligne du centre, avec 3 dribbles.", dur: "Départ à l'autre ligne de fond : 5 ou 6 dribbles pour aller au panier." },
  sources: [{ nom: "Canada Basketball / ACE, Learn to Train Modified Games, « 3-4-6 dribble drill »", region: "Canada", url: "https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" }],
  etapes: [
    { texte: "Deux groupes à la ligne du centre, chacun face à un panier. Toutes ont un ballon. Ici, on voit un des deux groupes.", att: { "1": [150, 455], "2": [110, 455], "3": [70, 455] }, ballon: "1" },
    { texte: "<b>1</b> part en dribble avec sa main extérieure (ici la gauche). Elle a 3 dribbles pour aller au panier.", att: { "1": [200, 215] } },
    { texte: "Lay-up extérieur-intérieur, bien fait.", att: { "1": [225, 88] }, tir: true },
    { texte: "<b>1</b> prend son rebond. Elle revient en dribble, main extérieure, au bout de la file de l'autre groupe. Ensuite, on part des lancers francs de l'autre moitié : 4 dribbles.", att: { "1": [350, 300] } }
  ]
};
JEUX["ex-w2-kob"] = {
  titre: "Garde-la dans ton dos (6 dribbles)", contre: "exercice — un contre un",
  resume: "Par deux, sur tout le terrain. L'attaquante a 5 ou 6 dribbles, main extérieure, pour aller au panier d'en face. La défenseuse colle épaule contre épaule. À la ligne à 3 points d'en face, elle essaie d'enlever le ballon : l'attaquante le protège et finit au lay-up. (Canada Basketball, Apprendre à s'entraîner)",
  court: "Je la garde sur ma hanche et je protège mon ballon.",
  fiche: { joueurs: "4", minutes: 10, erreur: "Laisser la défenseuse passer devant. L'attaquante la garde dans son dos ou sur sa hanche.", facile: "La défenseuse reste à un mètre et essaie seulement de toucher le ballon avec sa main intérieure.", dur: "Version match : à la ligne du centre, c'est en vrai. Si la défenseuse se met devant, l'attaquante change de main et attaque avec la main intérieure." },
  sources: [{ nom: "Canada Basketball / ACE, Learn to Train Modified Games, « 6-dribble KOB » et « 6-dribble chase »", region: "Canada", url: "https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" }],
  terrain: "complet",
  etapes: [
    { texte: "Par deux à la ligne de fond. <b>1</b> attaque avec le ballon. <b>X1</b> défend, collée à elle.", att: { "1": [150, 915] }, def: { "X1": [185, 892] }, ballon: "1" },
    { texte: "<b>1</b> dribble avec sa main extérieure. Elle a 5 ou 6 dribbles pour aller au panier d'en face.", att: { "1": [130, 680] }, def: { "X1": [165, 662] } },
    { texte: "<b>X1</b> met de la pression tout le long : épaule contre épaule, hanche contre hanche. <b>1</b> la garde dans son dos ou sur sa hanche.", att: { "1": [140, 450] }, def: { "X1": [175, 432] } },
    { texte: "À la ligne à 3 points d'en face, <b>X1</b> essaie d'enlever le ballon. <b>1</b> protège son ballon.", att: { "1": [165, 292] }, def: { "X1": [198, 272] } },
    { texte: "<b>1</b> finit par un lay-up. Au retour, on change de rôle.", att: { "1": [215, 95] }, def: { "X1": [242, 122] }, tir: true }
  ]
};
JEUX["ex-w2-pacman"] = {
  titre: "Pac-Man en dribble", contre: "exercice — dribble",
  resume: "Jeu de chat sur les lignes du terrain. Une ou deux chasseuses, sans ballon. Les autres dribblent : ce sont les Pac-Man. Tout le monde reste sur les lignes. Une Pac-Man touchée laisse son ballon et devient chasseuse. (Jr. NBA)",
  court: "Je dribble sur les lignes et je fuis la chasseuse.",
  fiche: { joueurs: "6", minutes: 6, erreur: "Sortir des lignes : il faut toujours rester sur une ligne.", facile: "Une seule chasseuse au départ.", dur: "Deux chasseuses au départ." },
  sources: [{ nom: "Jr. NBA, plan d'entraînement Starter n° 4, « Pac-Man Dribbling »", region: "USA", url: "https://ak-static.cms.nba.com/wp-content/uploads/sites/52/2025/01/JrNBA24_Curriculum_Starter_PP_04.pdf" }],
  etapes: [
    { texte: "<b>X1</b> est la chasseuse. Elle n'a pas de ballon. Les autres ont chacune un ballon et sont sur une ligne.", att: { "1": [170, 120], "2": [330, 150], "3": [250, 190], "4": [490, 300], "5": [90, 12] }, def: { "X1": [250, 289] }, ballon: "1" },
    { texte: "Les Pac-Man dribblent sur les lignes pour fuir. <b>X1</b> court sur les lignes, elle aussi.", att: { "1": [170, 60], "3": [300, 190] }, def: { "X1": [368, 257] } },
    { texte: "<b>X1</b> touche <b>2</b>. <b>2</b> laisse son ballon et devient chasseuse elle aussi.", def: { "X1": [330, 172] } },
    { texte: "On continue jusqu'à ce qu'il ne reste plus de Pac-Man. Les lignes : côté, fond, raquette, lancers francs, 3 points.", att: { "2": [330, 60] } }
  ]
};

}

/* 20 nouveaux exercices sourcés (2026-12-23), groupe W3 */
{
JEUX["ex-w3-coale"] = {
  titre: "Le circuit de passes au poste (Sherri Coale)",
  contre: "exercice — poste",
  resume: "Un circuit continu à deux ballons : du haut vers l'aile, de l'aile au poste bas, puis du poste vers le haut de l'autre côté. L'ailière fait une coupe en V et reçoit en triple menace. Elle contourne et fait une passe à terre au poste. Chacune suit sa passe vers la place suivante (Coach's Clipboard, exercice de Sherri Coale, Université d'Oklahoma).",
  court: "Haut, aile, poste, puis l'autre côté : je suis ma passe.",
  fiche: { joueurs: "6 et plus", minutes: 8, erreur: "Passer au poste sans faire le pas de contournement avant la passe à terre.", facile: "Rapprocher la passeuse et la receveuse, et aller plus lentement (en marchant) jusqu'à ce qu'elles soient à l'aise.", dur: "Tout à vitesse de match, avec des feintes de passe dehors. But : 25 réceptions propres." },
  sources: [
    { nom: "Coach's Clipboard, lettre du 14 septembre 2022 : Coale Passing Drill (Sherri Coale, Université d'Oklahoma)", region: "USA", url: "https://coachesclipboard.net/newsletters/CCNewsLetter09142022.html" },
    { nom: "Canada Basketball, Apprendre à s'entraîner (L2T), p. 46-47 (rapprocher passeuse et receveuse, ralentir)", region: "Canada", url: "https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" }
  ],
  etapes: [
    { texte: "Deux ballons : on joue des deux côtés en même temps. Ici, on suit un côté. <b>1</b> en haut avec le ballon, <b>2</b> à l'aile, <b>3</b> au poste bas. Un coach (<b>C</b>) défend le poste. <b>4</b> attend en haut de l'autre côté.",
      att: { "1": [330, 300], "2": [430, 150], "3": [318, 98], "4": [170, 300], "5": [365, 345], "C": [296, 78] }, ballon: "1" },
    { texte: "<b>2</b> fait une coupe en V : vers le panier, puis vite vers l'aile. <b>1</b> lui passe. <b>2</b> reçoit en triple menace et demande le ballon à voix haute.",
      att: { "2": [430, 232] }, ballon: "2" },
    { texte: "<b>2</b> fait un pas de côté pour contourner, puis une passe à terre à <b>3</b> au poste. <b>1</b> suit sa passe et va dans la file de l'aile.",
      att: { "2": [445, 190], "1": [455, 265] }, ballon: "3" },
    { texte: "<b>3</b> met le ballon sous le menton, puis fait une passe longue par-dessus vers <b>4</b>, en haut de l'autre côté.",
      ballon: "4" },
    { texte: "On suit sa passe : <b>2</b> va au poste bas. <b>3</b> part vers le haut de l'autre côté.",
      att: { "2": [325, 102], "3": [235, 215] } },
    { texte: "<b>3</b> se place derrière <b>4</b>. <b>1</b> devient l'ailière, <b>5</b> monte en haut. Et on recommence, sans arrêter.",
      att: { "3": [175, 345], "1": [432, 160], "5": [330, 300] } }
  ]
};

JEUX["ex-w3-decisions-poste"] = {
  titre: "Décisions du poste : je marque ou je ressors ?",
  contre: "exercice — poste",
  resume: "À 2 contre 2 ou 3 contre 3. La poste reçoit le ballon (la défense ne peut pas couper cette passe). Elle décide : elle essaie de marquer ou elle ressort le ballon dehors. La défense choisit : aider sur la poste ou rester sur sa joueuse dehors (manuel FIBA niveau 1).",
  court: "Je regarde le panier d'abord, puis je marque ou je ressors.",
  fiche: { joueurs: "4 à 6", minutes: 10, erreur: "Ressortir le ballon sans regarder le panier d'abord : la défense ne respecte plus la poste.", facile: "D'abord sans pression : la poste lit et passe, une seule sorte de passe par jour. Puis une défense légère.", dur: "Tout tir d'une joueuse dehors compte. Puis on ajoute un temps limité et du jeu pour vrai." },
  sources: [
    { nom: "FIBA, manuel de l'entraîneur niveau 1, p. 222 (« Décisions du poste »)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" },
    { nom: "PGC Basketball, TJ Rosene : Post Pass Progression (regarder le panier d'abord, progression)", region: "USA", url: "https://pgcbasketball.com/blog/post-pass-progression-build-decision-making-post-players/" }
  ],
  etapes: [
    { texte: "3 contre 3 : <b>5</b> au poste bas avec <b>X5</b>, <b>2</b> à l'aile avec <b>X2</b>, <b>1</b> en haut avec <b>X1</b>. <b>2</b> a le ballon.",
      att: { "1": [250, 300], "2": [420, 215], "5": [322, 98] },
      def: { "X1": [250, 265], "X2": [395, 192], "X5": [300, 78] }, ballon: "2" },
    { texte: "<b>2</b> passe à <b>5</b>. La défense n'a pas le droit de couper cette passe. <b>5</b> regarde d'abord le panier : elle cherche à marquer.",
      ballon: "5" },
    { texte: "<b>X2</b> descend aider sur <b>5</b>. <b>5</b> voit que <b>2</b> est seule : elle lui ressort le ballon.",
      def: { "X2": [350, 125] }, ballon: "2" },
    { texte: "Ensuite, on dit à toutes que chaque tir d'une joueuse dehors compte. <b>2</b> est libre : elle tire.",
      tir: true },
    { texte: "On recommence. Cette fois, <b>X2</b> reste sur <b>2</b>, et <b>2</b> repasse à <b>5</b>.",
      def: { "X2": [395, 192] }, ballon: "5" },
    { texte: "Personne ne vient aider : <b>5</b> est seule contre <b>X5</b>. Elle essaie de marquer.",
      att: { "5": [300, 100] }, def: { "X5": [282, 80] }, tir: true }
  ]
};

JEUX["ex-w3-lire-mains"] = {
  titre: "Lire les mains de la défenseuse pour choisir sa passe",
  contre: "exercice — passe",
  resume: "À trois : passe par-dessus la tête à celle qui coupe vers le ballon. Elle pivote en arrière et refait une passe par-dessus la tête à celle qui arrive de la ligne de fond. Ensuite, on ajoute la défense : on regarde ses mains pour choisir la passe (Canada Basketball, L2T).",
  court: "Ses mains en haut : je passe en bas. En bas : je passe en haut.",
  fiche: { joueurs: "3 à 6", minutes: 8, erreur: "Passer sans regarder où est la défenseuse : il faut lire la défense avant de choisir la passe.", facile: "Sans défense, en rapprochant la passeuse et la receveuse.", dur: "Avec défense : mains en haut, passe à terre (poche) ou passe de l'épaule ; mains en bas, passe par-dessus la tête ou de l'épaule ; mains sur les côtés, passe à terre ou par-dessus la tête." },
  sources: [
    { nom: "Canada Basketball, Apprendre à s'entraîner (L2T), p. 170 (Overhead pass) et p. 46-47 (corrections des passes)", region: "Canada", url: "https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" }
  ],
  etapes: [
    { texte: "<b>1</b> à l'aile avec le ballon dans la poche de tir. <b>2</b> au milieu du terrain. <b>3</b> sur la ligne de fond.",
      att: { "1": [420, 215], "2": [250, 265], "3": [45, 70] }, ballon: "1" },
    { texte: "<b>2</b> coupe vers le ballon. <b>1</b> monte le ballon au-dessus de sa tête et passe par-dessus la tête à <b>2</b>. En même temps, <b>3</b> fait une coupe rapide de la ligne de fond vers l'aile.",
      att: { "2": [330, 220], "3": [80, 200] }, ballon: "2" },
    { texte: "<b>2</b> pivote en arrière, le ballon dans la poche de tir, puis le monte au-dessus de sa tête et passe par-dessus la tête à <b>3</b>.",
      ballon: "3" },
    { texte: "Ensuite, le coach ajoute la défense. On se replace : <b>X2</b> sur <b>2</b>, <b>X3</b> sur <b>3</b>.",
      att: { "2": [250, 265], "3": [45, 70] }, def: { "X2": [250, 232], "X3": [70, 85] }, ballon: "1" },
    { texte: "Même coupe : <b>2</b> reçoit. Maintenant, elle regarde les mains de <b>X2</b> avant de passer.",
      att: { "2": [330, 220], "3": [80, 200] }, def: { "X2": [315, 188], "X3": [98, 178] }, ballon: "2" },
    { texte: "Les mains de <b>X2</b> sont en haut : <b>2</b> fait une passe à terre ou une passe de l'épaule à <b>3</b>.",
      ballon: "3" }
  ]
};

JEUX["ex-w3-poche-coupe"] = {
  titre: "Pénétration au milieu et passe à terre à celle qui coupe",
  contre: "exercice — passe",
  resume: "À deux. La porteuse part de la ligne de fond et pénètre vers le milieu. Sa coéquipière, en haut, va vers la ligne de la raquette, puis coupe dans le dos vers le panier. La porteuse fait un arrêt décalé et une passe à terre « dans la poche » (Canada Basketball, L2T).",
  court: "Je pénètre au milieu, elle coupe dans le dos, passe à terre.",
  fiche: { joueurs: "2", minutes: 8, erreur: "Passer trop tôt : d'abord la coupe vers le panier, ensuite la passe.", facile: "Ralentir : en marchant, jusqu'à ce que les deux soient à l'aise.", dur: "Ajouter des défenseuses guidées, qui mettent de la pression sur la passeuse." },
  sources: [
    { nom: "Canada Basketball, Apprendre à s'entraîner (L2T), p. 169 (Pocket pass 2), p. 166 (défenseuses guidées), p. 46 et 51 (ralentir, coupe puis passe)", region: "Canada", url: "https://basketball.on.ca/wp-content/uploads/2026/01/L2T-Reference-Material.pdf" }
  ],
  etapes: [
    { texte: "<b>1</b> sur la ligne de fond, à droite, avec le ballon. <b>2</b> dehors, en haut, du côté droit.",
      att: { "1": [455, 70], "2": [325, 300] }, ballon: "1" },
    { texte: "<b>1</b> pénètre vers le milieu avec la main du dedans. En même temps, <b>2</b> va vers la ligne de la raquette.",
      att: { "1": [385, 140], "2": [315, 240] } },
    { texte: "<b>2</b> coupe dans le dos, vers le panier. <b>1</b> fait un arrêt décalé (un pied, puis l'autre).",
      att: { "2": [280, 100] } },
    { texte: "<b>1</b> fait une passe à terre « dans la poche », en cassant le poignet à la fin de la passe.",
      ballon: "2" },
    { texte: "Puis on refait la même chose du côté gauche." }
  ]
};

JEUX["ex-w3-5-passes"] = {
  titre: "Cinq passes pour aller au panier",
  contre: "exercice — attaque",
  resume: "Le coach et une attaquante se passent le ballon. À chaque passe reçue, l'attaquante choisit : attaquer le panier ou redonner au coach. La défenseuse se replace selon le ballon. L'attaquante a 5 occasions : si elle marque, elle reste en attaque ; sinon, on change les rôles (manuel FIBA niveau 1).",
  court: "Je reçois : j'attaque ou je redonne. J'ai 5 occasions.",
  fiche: { joueurs: "2 et le coach", minutes: 8, erreur: "La défenseuse ne se replace pas quand le ballon revient au coach ou quand le coach bouge.", facile: "Au début, la défenseuse se place bien mais n'essaie pas de voler le ballon.", dur: "L'attaquante n'a droit qu'à deux dribbles pour aller au panier." },
  sources: [
    { nom: "FIBA, manuel de l'entraîneur niveau 1, p. 224 (« 5 passes et va au panier ») ; variantes p. 182 (défense en place sans voler) et p. 223 (deux dribbles)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }
  ],
  etapes: [
    { texte: "Le coach (<b>C</b>) a le ballon en haut. <b>2</b> à l'aile. <b>X2</b> se place selon le ballon, comme en match.",
      att: { "C": [250, 300], "2": [420, 215] }, def: { "X2": [375, 200] }, ballon: "C" },
    { texte: "Le coach passe à <b>2</b> (occasion 1). <b>X2</b> sort sur elle. <b>2</b> choisit : attaquer le panier ou redonner au coach.",
      def: { "X2": [398, 192] }, ballon: "2" },
    { texte: "<b>2</b> redonne au coach, qui se déplace. <b>X2</b> reprend la bonne position par rapport au ballon.",
      att: { "C": [180, 290] }, def: { "X2": [365, 185] }, ballon: "C" },
    { texte: "Le coach repasse à <b>2</b> (occasion 2). <b>X2</b> sort sur elle.",
      def: { "X2": [398, 192] }, ballon: "2" },
    { texte: "Cette fois, <b>2</b> attaque le panier. Si elle marque, elle reste en attaque. Si elle rate, ou si elle n'a pas attaqué en 5 passes, <b>2</b> et <b>X2</b> changent de rôle.",
      att: { "2": [330, 115] }, def: { "X2": [308, 95] }, tir: true }
  ]
};

}

/* 20 nouveaux exercices sourcés (2026-12-23), groupe W4 */
{
/* Groupe W4 : défense, rebond, transition, défis (2026-12-23) */
JEUX["ex-w4-refus-aile"] = {
  titre: "Refuser la passe à l'aile, puis la coupe dans le dos",
  contre: "exercice — défense",
  resume: "Une attaquante à l'aile fait une coupe en V pour recevoir. Sa défenseuse dévie la passe avec la main du côté de la ligne de côté. Puis l'attaquante coupe dans le dos vers le panier : la défenseuse doit encore empêcher la passe. (Coach's Clipboard ; posture : manuel FIBA niveau 1)",
  court: "Je dévie avec la main du côté de la ligne, et je la vois toujours.",
  fiche: { joueurs: "3", minutes: 8,
    erreur: "Dévier avec la mauvaise main : la défenseuse ne voit plus son attaquante, et la coupe dans le dos passe (Coach's Clipboard).",
    facile: "La défenseuse ne se met pas tout entière dans la ligne de passe : elle fait un pas vers le panier et met seulement la main dans la ligne de passe (manuel FIBA).",
    dur: "Si l'attaquante reçoit quand même, on joue un contre un (exercice « 1+2x2 » du manuel FIBA)." },
  sources: [
    { nom: "Coach's Clipboard, exercices de défense homme à homme (Wing Deny Drill)", region: "USA", url: "https://www.coachesclipboard.net/youth/M2MDrills.html" },
    { nom: "FIBA, manuel de l'entraîneur niveau 1 (défense sur non-porteuse)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }
  ],
  etapes: [
    { texte: "Le coach <b>C</b> a le ballon en haut (prévoir plusieurs ballons). <b>1</b> est à l'aile droite. <b>X1</b> refuse : bras tendu dans la ligne de passe, pouce vers le sol, menton à l'épaule pour voir le ballon et <b>1</b>.",
      att: { "C": [250, 300], "1": [420, 230] }, def: { "X1": [395, 222] }, ballon: "C" },
    { texte: "<b>1</b> commence sa coupe en V : elle descend vers le panier. <b>X1</b> la suit.",
      att: { "1": [400, 150] }, def: { "X1": [372, 150] } },
    { texte: "<b>1</b> remonte vite vers l'aile pour recevoir. Le coach passe : <b>X1</b> dévie avec la main droite, du côté de la ligne de côté. Comme ça, elle voit encore <b>1</b>.",
      att: { "1": [430, 250] }, def: { "X1": [405, 240] } },
    { texte: "<b>1</b> coupe dans le dos, vers le panier. Le coach essaie une 2e passe. <b>X1</b> a gardé les yeux sur <b>1</b> : elle reste entre elle et le ballon.",
      att: { "1": [285, 95] }, def: { "X1": [300, 125] } }
  ]
};

JEUX["ex-w4-contenir"] = {
  titre: "Contenir le ballon : vers la ligne de côté",
  contre: "exercice — transition",
  resume: "Une joueuse dribble jusqu'à un endroit et pose le ballon : elle devient la défenseuse. Une joueuse de l'autre file ramasse le ballon et attaque l'autre panier en un contre un. La défenseuse l'envoie vers la ligne de côté et l'y garde. (Canada Basketball)",
  court: "Je ne l'arrête pas au milieu : je l'envoie vers la ligne de côté.",
  fiche: { joueurs: "4", minutes: 8,
    erreur: "Vouloir arrêter le ballon net en plein terrain : c'est très difficile. La défenseuse doit plutôt l'envoyer vers la ligne de côté et l'y garder.",
    facile: "Le ballon est posé près de la ligne de côté : c'est plus facile pour la défense.",
    dur: "Le coach choisit l'endroit au hasard, ou siffle pendant le dribble pour dire quand poser le ballon." },
  terrain: "complet",
  sources: [
    { nom: "Canada Basketball, Transition Defence (Mike MacKay), « Containing the ball »", region: "Canada", url: "https://cloud.rampinteractive.com/SackvilleMinorBasketball/files/CoachResources/Defensive_Skills/Transition%20Defense.pdf" }
  ],
  etapes: [
    { texte: "Quatre files au fond du terrain. <b>X1</b> a le ballon d'un côté. <b>1</b> attend de l'autre côté.",
      att: { "1": [440, 760], "2": [440, 805] }, def: { "X1": [60, 760], "X2": [60, 805] }, ballon: "X1" },
    { texte: "<b>X1</b> dribble fort jusqu'à l'endroit choisi par le coach et pose le ballon. Elle devient la défenseuse.",
      def: { "X1": [230, 620] } },
    { texte: "<b>1</b> ramasse le ballon. Un contre un vers le panier du haut.",
      att: { "1": [260, 650] }, ballon: "1" },
    { texte: "<b>X1</b> ne cherche pas à l'arrêter au milieu : elle la pousse vers la ligne de côté, tout de suite, pour l'empêcher de faire une longue passe.",
      att: { "1": [400, 470] }, def: { "X1": [375, 440] } },
    { texte: "Le ballon passe la ligne du milieu le long de la ligne de côté : le coach peut donner un point à la défense.",
      att: { "1": [405, 300] }, def: { "X1": [378, 272] } },
    { texte: "On finit le un contre un jusqu'au panier. Puis on change de rôle.",
      att: { "1": [330, 135] }, def: { "X1": [305, 105] }, tir: true }
  ]
};

JEUX["ex-w4-rebond-retard"] = {
  titre: "Rebond en mauvaise position",
  contre: "exercice — rebond",
  resume: "L'attaquante commence près du panier avec le ballon. La défenseuse commence derrière elle, plus loin. L'attaquante tire sans défense, et on se bat pour le rebond. On continue jusqu'à ce que la défense prenne le ballon. (manuel FIBA niveau 1)",
  court: "Je suis derrière : je vais au moins sur son côté, les mains hautes.",
  fiche: { joueurs: "2", minutes: 6,
    erreur: "Baisser les mains. Elles restent à hauteur des épaules, coudes vers l'extérieur : on est plus large et plus difficile à contourner.",
    facile: "Le coach tire, et la défenseuse commence entre l'attaquante et le panier : elle fait son blocage (exercice « Rebonds 1x1 » du manuel FIBA).",
    dur: "À 2 contre 2 ou 3 contre 3, en changeant les places de départ comme en match (manuel FIBA)." },
  sources: [
    { nom: "FIBA, manuel de l'entraîneur niveau 1 (blocage au rebond)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }
  ],
  etapes: [
    { texte: "<b>1</b> a le ballon près du panier. <b>X1</b> commence derrière elle, plus loin du panier.",
      att: { "1": [235, 122] }, def: { "X1": [240, 160] }, ballon: "1" },
    { texte: "<b>1</b> touche <b>X1</b> avec son corps, puis tire. <b>X1</b> ne gêne pas le tir.",
      tir: true },
    { texte: "<b>X1</b> se déplace au moins sur le côté de <b>1</b> pour gagner la place. Mains à hauteur des épaules, coudes vers l'extérieur.",
      def: { "X1": [265, 112] } },
    { texte: "Si <b>1</b> reprend le ballon, elle tire encore : un point par panier. Ici, <b>X1</b> prend le rebond : c'est fini, on recommence.",
      def: { "X1": [258, 82] }, ballon: "X1" }
  ]
};

JEUX["ex-w4-wake-forest"] = {
  titre: "Le Wake Forest : de 2 contre 1 à 5 contre 5",
  contre: "exercice — défis et matchs",
  resume: "Deux équipes de cinq, sur tout le terrain, comme un match. Ça commence par un lancer franc. Chaque fois que la défense prend le ballon, elle repart à l'attaque de l'autre côté et des joueuses entrent : 2 contre 1, 3 contre 2, 4 contre 3, 5 contre 4, puis 5 contre 5. (manuel FIBA niveau 1)",
  court: "On prend le ballon : on repart tout de suite, et deux de plus entrent.",
  fiche: { joueurs: "10", minutes: 12,
    erreur: "S'arrêter après un panier : même après un panier marqué, l'équipe qui défendait prend le ballon et repart tout de suite à l'attaque.",
    facile: "Tous les paniers valent 1 point, peu importe d'où on tire.",
    dur: "Le coach décide qu'un tir en course vaut 2 points et les autres tirs 1 point." },
  terrain: "complet",
  sources: [
    { nom: "FIBA, manuel de l'entraîneur niveau 1 (exercice « Wake Forest », contre-attaque)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }
  ],
  etapes: [
    { texte: "Équipe A : <b>1</b> à <b>5</b>. Équipe B : <b>X1</b> à <b>X5</b>. <b>1</b> tire un lancer franc. <b>X1</b> et <b>X2</b> se placent pour le rebond. Les autres attendent leur tour, hors du terrain.",
      att: { "1": [250, 195], "2": [-10, 720], "3": [510, 720], "4": [-10, 800], "5": [510, 800] },
      def: { "X1": [195, 115], "X2": [305, 115], "X3": [510, 150], "X4": [510, 250], "X5": [-10, 200] }, ballon: "1", tir: true },
    { texte: "<b>X1</b> prend le rebond. <b>X1</b> et <b>X2</b> partent vers l'autre panier. <b>1</b> court défendre.",
      att: { "1": [250, 450] }, def: { "X1": [220, 330], "X2": [380, 330] }, ballon: "X1" },
    { texte: "2 contre 1 vers le panier du bas.",
      att: { "1": [250, 700] }, def: { "X1": [230, 580], "X2": [380, 585] } },
    { texte: "<b>X1</b> passe à <b>X2</b>, qui tire.",
      att: { "1": [260, 850] }, def: { "X1": [220, 790], "X2": [330, 830] }, ballon: "X2", tir: "bas" },
    { texte: "<b>1</b> prend le ballon (rebond, interception, ou après un panier). <b>2</b> et <b>3</b> entrent : 3 contre 2 vers le premier panier. <b>X1</b> et <b>X2</b> reviennent défendre.",
      att: { "1": [250, 720], "2": [70, 560], "3": [430, 580] }, def: { "X1": [230, 560], "X2": [300, 600] }, ballon: "1" },
    { texte: "Et ainsi de suite : à chaque changement de ballon, des joueuses entrent. 4 contre 3, 5 contre 4, puis 5 contre 5. Au 5 contre 5, quand la défense prend le ballon, on arrête : c'est l'autre équipe qui tire le lancer franc." }
  ]
};

JEUX["ex-w4-penetre-rebond"] = {
  titre: "Pénétration et rebond, à 3 contre 3",
  contre: "exercice — défis et matchs",
  resume: "Une contre une en haut, et deux rebondeuses au poste bas avec leurs défenseuses. L'attaquante du haut cherche un tir ouvert ou entre dans la raquette en dribble. Les défenseuses du bas aident, mais elles doivent revenir bloquer. L'attaque gagne des points. (manuel FIBA niveau 1)",
  court: "J'aide sur la dribbleuse, puis je retrouve ma rebondeuse.",
  fiche: { joueurs: "6", minutes: 10,
    erreur: "Aider sur la pénétration et oublier sa rebondeuse : elle en profite pour prendre le rebond offensif.",
    facile: "À 3 contre 3 : une contre une en haut.",
    dur: "À 4 contre 4 : deux contre deux en haut." },
  sources: [
    { nom: "FIBA, manuel de l'entraîneur niveau 1 (exercice « Pénétration et rebond »)", region: "Europe", url: "https://assets.fiba.basketball/image/upload/documents-corporate-wabc-coaching-manual-level-1-fr.pdf" }
  ],
  etapes: [
    { texte: "<b>1</b> en haut contre <b>X1</b>. <b>4</b> et <b>5</b> aux postes bas, avec <b>X4</b> et <b>X5</b>. L'attaque gagne un point si elle tire, si la dribbleuse entre dans la raquette, ou si elle prend le rebond offensif.",
      att: { "1": [250, 290], "4": [150, 100], "5": [350, 100] }, def: { "X1": [250, 255], "X4": [175, 80], "X5": [325, 80] }, ballon: "1" },
    { texte: "<b>1</b> attaque en dribble vers la raquette. <b>X4</b> et <b>X5</b> montent aider pour l'empêcher d'entrer.",
      att: { "1": [290, 205] }, def: { "X1": [280, 180], "X4": [205, 130], "X5": [315, 145] } },
    { texte: "<b>1</b> tire. <b>X4</b> et <b>X5</b> doivent vite retrouver leur rebondeuse.",
      tir: true },
    { texte: "Trop tard : <b>5</b> passe devant <b>X5</b> et prend le rebond offensif. Un point pour l'attaque.",
      att: { "5": [300, 85] }, ballon: "5" }
  ]
};

/* Mouvements de la Préparation USA (2026-12-23), vérifiés sur le web avant de dessiner */
JEUX["ex-m-euro"] = {
  "titre": "L'euro step autour du cône",
  "contre": "exercice — lay-ups",
  "resume": "Un pas d'un côté pour faire bouger la défenseuse, puis un pas de l'autre côté pour la dépasser et finir au panier. On apprend les pieds d'abord, le panier ensuite.",
  "court": "Un grand pas à droite, un grand pas à gauche, je finis.",
  "fiche": {
    "joueurs": "1 et plus",
    "minutes": 8,
    "erreur": "Prendre le ballon trop tôt : on ajoute un pas et c'est un marcher. Prends-le à environ un grand pas du cône. Aux États-Unis, au high school et à l'université, le premier pied au sol après la prise du ballon est le pied de pivot : les pas permis ne sont pas les mêmes qu'ici.",
    "facile": "En marchant, sans dribble : droite, gauche, on finit.",
    "dur": "Le coach remplace le cône, bras levés, sans bouger. Ensuite, une vraie défense."
  },
  "sources": [
    {
      "nom": "Basketball For Coaches, How to Perform the Euro Step",
      "region": "USA",
      "url": "https://www.basketballforcoaches.com/euro-step/"
    }
  ],
  "cones": [
    [
      322,
      150
    ]
  ],
  "etapes": [
    {
      "texte": "<b>1</b> part de l'aile droite avec le ballon. Le cône près du panier joue la défenseuse en aide.",
      "att": {
        "1": [
          410,
          290
        ]
      },
      "ballon": "1"
    },
    {
      "texte": "<b>1</b> attaque le cône en dribble. À environ un grand pas du cône, elle prend le ballon à deux mains.",
      "att": {
        "1": [
          345,
          195
        ]
      }
    },
    {
      "texte": "Premier pas : <b>pied droit</b>, vers la ligne de fond. Épaule, tête et regard vont aussi de ce côté, pour faire croire au départ.",
      "att": {
        "1": [
          362,
          150
        ]
      }
    },
    {
      "texte": "Deuxième pas : <b>pied gauche</b>, de l'autre côté du cône, vers le milieu. Le ballon passe vite et reste près du corps.",
      "att": {
        "1": [
          288,
          108
        ]
      }
    },
    {
      "texte": "Elle saute du pied gauche et finit au panier. Si la défenseuse n'a pas bougé au premier pas, elle finit de ce côté-là.",
      "att": {
        "1": [
          272,
          86
        ]
      },
      "tir": true
    },
    {
      "texte": "Elle prend son rebond et ressort par le côté pour recommencer. Après 5 essais, on déplace le cône et on inverse tout du côté gauche.",
      "att": {
        "1": [425, 95]
      },
      "ballon": "1"
    }
  ]
};

JEUX["ex-m-floater"] = {
  "titre": "Le floater au-dessus du cône",
  "contre": "exercice — lay-ups",
  "resume": "Un tir haut et doux, lancé avant d'arriver sur la grande défenseuse. On saute vers le haut, pas vers l'avant.",
  "court": "Un pas long, un pas court, je monte et je lance haut.",
  "fiche": {
    "joueurs": "1 et plus",
    "minutes": 8,
    "erreur": "Sauter vers l'avant : on se rapproche de la défenseuse et on risque une faute offensive. Retombe à la même place.",
    "facile": "Sans dribble, deux pas, et un saut sur deux pieds : c'est plus facile pour l'équilibre.",
    "dur": "Une défenseuse remplace le cône, bras levés. Ou 2 minutes sans arrêt, en changeant d'angle."
  },
  "sources": [
    {
      "nom": "Coaches Insider, Floaters Shooting Drills",
      "region": "USA",
      "url": "https://coachesinsider.com/womens-basketball/floaters-shooting-drills-article-2/"
    },
    {
      "nom": "Basketball For Coaches, Floater",
      "region": "USA",
      "url": "https://www.basketballforcoaches.com/floater-basketball/"
    }
  ],
  "cones": [
    [
      250,
      290
    ],
    [
      250,
      108
    ]
  ],
  "etapes": [
    {
      "texte": "<b>1</b> part sous le panier avec le ballon. Un cône en haut, un autre dans la raquette.",
      "att": {
        "1": [
          300,
          60
        ]
      },
      "ballon": "1"
    },
    {
      "texte": "Elle dribble vers le haut, à côté du cône.",
      "att": {
        "1": [300, 322]
      }
    },
    {
      "texte": "Elle contourne le cône du haut et relève la tête pour voir l'espace.",
      "att": {
        "1": [200, 322]
      }
    },
    {
      "texte": "Elle attaque la raquette. Avant le deuxième cône : un pas long du pied droit, un pas court du pied gauche.",
      "att": {
        "1": [
          250,
          146
        ]
      }
    },
    {
      "texte": "Elle saute vers le haut et lance le ballon haut et doux de la main droite, environ à la hauteur du haut de la planche. Elle retombe à la même place.",
      "tir": true
    },
    {
      "texte": "5 essais, puis 5 de la main gauche, avec les pieds inversés : gauche long, droit court.",
      "att": {
        "1": [325, 110]
      },
      "ballon": "1"
    }
  ]
};

JEUX["ex-m-stepback"] = {
  "titre": "Le step-back au cône",
  "contre": "exercice — tir",
  "resume": "On attaque fort pour faire reculer la défenseuse, on freine, puis on recule d'un pas pour tirer avec de l'espace.",
  "court": "J'attaque, je freine, je recule, je tire en équilibre.",
  "fiche": {
    "joueurs": "1 et plus",
    "minutes": 8,
    "erreur": "Tirer en tombant vers l'arrière. Pose les deux pieds, trouve l'équilibre, puis saute droit. Autre erreur : pousser la défenseuse avec le bras, c'est une faute.",
    "facile": "Sans ballon : on freine, on pousse, on pose les deux pieds. Puis avec un seul dribble.",
    "dur": "Une défenseuse remplace le cône. Si elle ne recule pas, on continue au panier."
  },
  "sources": [
    {
      "nom": "Level Up Basketball, Step Backs Drill",
      "region": "USA",
      "url": "https://www.levelupbasket.com/basketball-drills/shooting-drills/step-backs"
    },
    {
      "nom": "CoachUp Nation, The Step Back",
      "region": "USA",
      "url": "https://www.coachup.com/nation/articles/the-step-back"
    }
  ],
  "cones": [
    [
      250,
      190
    ]
  ],
  "etapes": [
    {
      "texte": "<b>1</b> part en haut avec le ballon. Le cône joue la défenseuse.",
      "att": {
        "1": [
          250,
          345
        ]
      },
      "ballon": "1"
    },
    {
      "texte": "Un ou deux dribbles forts vers le cône, hanches basses, comme pour aller au panier.",
      "att": {
        "1": [
          250,
          225
        ]
      }
    },
    {
      "texte": "Elle plante le <b>pied avant</b> pour freiner et pousse dessus pour reculer. Le ballon reste près du corps.",
      "att": {
        "1": [
          272,
          272
        ]
      }
    },
    {
      "texte": "Les deux pieds au sol, largeur des épaules. Elle saute droit et tire.",
      "tir": true
    },
    {
      "texte": "Elle prend son rebond et dribble jusqu'à un autre endroit, à la ligne à 3 points.",
      "att": {
        "1": [
          415,
          265
        ]
      },
      "ballon": "1"
    },
    {
      "texte": "Elle attaque dans l'autre sens et recommence.",
      "att": {
        "1": [
          320,
          205
        ]
      }
    },
    {
      "texte": "Elle freine, recule, retrouve l'équilibre et tire.",
      "att": {
        "1": [
          355,
          238
        ]
      },
      "tir": true
    }
  ]
};

/* Matériel de chaque exercice et cônes ajoutés aux dessins (2026-12-23, proposés par l'agent Réviseur : travail/exercices-complets-2026-12-23.md) */
{
  const MATERIEL = {"ex-layup-2files":["2 ballons par panier"],
    "ex-mikan":["1 ballon par joueuse","1 chronomètre"],
    "ex-slalom":["1 ballon par joueuse","4 cônes par file","1 chronomètre"],
    "ex-tt-zigzag":["1 ballon pour 2","5 cônes par couloir"],
    "ex-coupe-v":["1 ballon pour 3"],
    "ex-donne-va":["1 ballon pour 2 ou 3"],
    "ex-tt-huit":["1 ballon pour 3"],
    "ex-tt-3c2":["1 ballon par groupe","2 couleurs de dossards"],
    "ex-shell":["1 ballon par groupe de 8","2 couleurs de dossards"],
    "ex-closeout":["1 ballon pour 2 et le coach"],
    "ex-pick-roll":["1 ballon pour 4"],
    "ex-ecran-bas":["1 ballon pour 4"],
    "ex-cercle-blocage":["1 ballon","2 couleurs de dossards"],
    "ex-singe":["1 ballon pour 3"],
    "ex-etoile":["1 ballon pour 5, 2 pour la version difficile"],
    "ex-autour-monde":["1 ballon par joueuse ou pour 2","5 cônes par panier"],
    "ex-tt-navette":["4 cônes","1 chronomètre"],
    "ex-agilite":["3 cônes par couloir","1 chronomètre"],
    "ex-1c1-aile":["1 ballon pour 2"],
    "ex-penetre-passe":["1 ballon pour 4"],
    "ex-drop-step":["1 ballon pour 3"],
    "ex-handoff":["1 ballon pour 3"],
    "ex-flare":["1 ballon pour 4"],
    "ex-2c1":["1 ballon pour 3"],
    "ex-backdoor":["1 ballon pour 3"],
    "ex-p1-pression":["1 ballon pour 2","1 chronomètre (8 secondes)"],
    "ex-p1-piege":["1 ballon pour 4"],
    "ex-p1-penetre-coin":["1 ballon pour 4"],
    "ex-p1-lire-pnr":["1 ballon pour 4"],
    "ex-p2-tir-ecran":["1 ballon pour 4"],
    "ex-p2-mouvement":["1 ballon pour 2","5 cônes par panier"],
    "ex-p2-feinte":["1 ballon pour 2"],
    "ex-p2-defendre":["1 ballon pour 4"],
    "ex-p3-triple":["1 ballon pour 3"],
    "ex-p3-coupe":["1 ballon pour 3"],
    "ex-p3-aile-ca":["1 ballon pour 3","3 cônes par côté"],
    "ex-p3-aide":["1 ballon pour 4"],
    "ex-p4-pick-pop":["1 ballon pour 4"],
    "ex-p4-haut-bas":["1 ballon pour 5"],
    "ex-p4-milieu-zone":["1 ballon par groupe","2 couleurs de dossards"],
    "ex-p4-rebond-sortie":["1 ballon pour 3 et le coach"],
    "ex-p5-position":["1 ballon pour 3"],
    "ex-p5-crochet":["1 ballon pour 1 ou 2"],
    "ex-p5-roll":["1 ballon pour 4"],
    "ex-p5-proteger":["1 ballon pour 4"],
    "ex-j-bataille":["1 ballon par joueuse","4 cônes par espace","1 chronomètre"],
    "ex-j-dernier":["1 ballon par joueuse"],
    "ex-j-tir-passe":["1 ballon pour 3"],
    "ex-j-3c1":["1 ballon pour 4"],
    "ex-j-remplace":["1 ballon pour 6","2 couleurs de dossards","1 sifflet"],
    "ex-j-3c2-2c1":["1 ballon par groupe","2 couleurs de dossards"],
    "ex-j-shell-vrai":["1 ballon par groupe de 8","2 couleurs de dossards"],
    "ex-j-retard":["1 ballon par groupe","2 couleurs de dossards"],
    "ex-j-50":["1 ballon","2 couleurs de dossards"],
    "ex-j-numeros":["1 ballon","couleurs de dossards selon le nombre d'équipes"],
    "ex-j-continu":["1 ballon","3 couleurs de dossards","1 chronomètre"],
    "ex-j-roi":["2 ballons","4 couleurs de dossards","1 chronomètre"],
    "ex-j-sans-dribble":["1 ballon","2 couleurs de dossards"],
    "ex-j-4-passes":["1 ballon","2 couleurs de dossards"],
    "ex-j-fin-match":["1 ballon","2 couleurs de dossards","1 chronomètre","1 tableau de pointage"],
    "ex-r-defensif":["1 ballon pour 3"],
    "ex-r-offensif":["1 ballon pour 3"],
    "ex-r-superman":["1 ballon par joueuse","2 cônes par panier"],
    "ex-r-zone":["1 ballon","2 couleurs de dossards"],
    "ex-d-poste":["1 ballon pour 4"],
    "ex-d-pnr":["1 ballon pour 4"],
    "ex-d-repli":["1 ballon","2 couleurs de dossards","1 sifflet"],
    "ex-d-rotation":["1 ballon par groupe de 8","2 couleurs de dossards"],
    "ex-v-sortie":["1 ballon pour 2 et le coach"],
    "ex-v-zone":["1 ballon","2 couleurs de dossards"],
    "ex-v-onze":["1 ballon"],
    "ex-v-2c2":["1 ballon pour 4","2 couleurs de dossards"],
    "ex-demarquer":["1 ballon pour 6","2 couleurs de dossards"],
    "ex-e-tire-passe":["1 ballon pour 3"],
    "ex-e-sans-dribble":["1 ballon pour 3"],
    "ex-e-roue":["1 ballon par groupe de 5"],
    "ex-e-carres":["1 ballon pour 6","4 cônes","2 couleurs de dossards"],
    "ex-f-21":["1 ou 2 ballons par équipe","2 cônes par panier"],
    "ex-f-crocodile":["1 ballon par joueuse si possible"],
    "ex-f-relais":["1 ballon par équipe","3 cônes de départ","1 chronomètre"],
    "ex-l-renverse":["1 ballon pour 2 ou 3"],
    "ex-l-lancer-pression":["1 ballon par panier"],
    "ex-sa-panier-axe-balle":["1 ballon pour 7","2 couleurs de dossards"],
    "ex-sa-closeout-3c1":["1 ballon pour 4"],
    "ex-sa-boxer":["1 ballon","2 couleurs de dossards"],
    "ex-sb-piege-coin":["1 ballon pour 3"],
    "ex-sb-cercle-piege":["1 ballon","2 couleurs de dossards"],
    "ex-sb-zone-avants":["1 ballon pour 5"],
    "ex-sc-slip":["2 ballons par groupe de 6"],
    "ex-sc-poseuse":["1 ballon pour 6","2 couleurs de dossards"],
    "ex-sd-ligne-passe":["1 ballon pour 4"],
    "ex-sd-puzzle":["1 ballon pour 5","6 cônes par groupe","1 chronomètre"],
    "ex-sd-lf-rebond":["1 ballon par panier"],
    "ex-w1-appuis-layup":["1 ballon pour 1 ou 2"],
    "ex-w1-tir-dribble":["1 ballon pour 1 ou 2"],
    "ex-w1-forme-trois":["1 ballon pour 3, plus si possible"],
    "ex-w1-lf-trio":["1 ballon par panier","4 cônes pour le tour"],
    "ex-w1-lf-swish":["1 ballon par panier"],
    "ex-w2-coin":["1 ballon pour 2","2 cônes par coin"],
    "ex-w2-explosion":["1 ballon par joueuse"],
    "ex-w2-346":["1 ballon par joueuse"],
    "ex-w2-kob":["1 ballon pour 2"],
    "ex-w2-pacman":["1 ballon par joueuse, sauf la chasseuse"],
    "ex-w3-coale":["2 ballons"],
    "ex-w3-decisions-poste":["1 ballon par groupe","2 couleurs de dossards"],
    "ex-w3-lire-mains":["1 ballon pour 3 à 6"],
    "ex-w3-poche-coupe":["1 ballon pour 2"],
    "ex-w3-5-passes":["1 ballon pour 2 et le coach"],
    "ex-w4-refus-aile":["2 ou 3 ballons près du coach"],
    "ex-w4-contenir":["1 ballon pour 2","1 cône"],
    "ex-w4-rebond-retard":["1 ballon pour 2"],
    "ex-w4-wake-forest":["1 ballon","2 couleurs de dossards"],
    "ex-w4-penetre-rebond":["1 ballon pour 6","2 couleurs de dossards"],
    "ex-m-euro":["1 ballon par joueuse","1 cône par file"],
    "ex-m-floater":["1 ballon par joueuse","2 cônes par file"],
    "ex-m-stepback":["1 ballon par joueuse","1 cône par file"]};
  const CONES = {"ex-p2-mouvement":[[440,80],[412,222],[250,305],[88,222],[60,80]],
    "ex-p3-aile-ca":[[75,640],[75,450],[85,235]],
    "ex-j-bataille":[[170,150],[380,150],[380,310],[170,310]],
    "ex-f-21":[[195,225],[305,225]],
    "ex-f-relais":[[65,365],[215,365],[365,365]],
    "ex-sd-puzzle":[[90,190],[250,190],[410,190],[90,450],[250,450],[410,450]],
    "ex-w1-lf-trio":[[446,380],[300,432],[95,395],[125,260]],
    "ex-w2-coin":[[365,20],[365,175]],
    "ex-w4-contenir":[[205,575]]};
  for (const id in MATERIEL) if (JEUX[id] && JEUX[id].fiche) JEUX[id].fiche.materiel = MATERIEL[id];
  for (const id in CONES) if (JEUX[id] && !JEUX[id].cones) JEUX[id].cones = CONES[id];
}

}
