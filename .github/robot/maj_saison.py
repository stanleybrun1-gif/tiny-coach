"""Met à jour « Ma saison » (Monarques, MBL Juvénile AAA) dans poche/saison-data.js.
Lit seulement les pages publiques de la MBL. Lancé chaque soir par le robot GitHub (copie dans en-ligne/.github/robot/, réglage dans en-ligne/.github/workflows/saison.yml).
À la main :  python3 maj_saison.py  (puis publier). Autre fichier de sortie : le donner en argument.
Aucun nom de joueur : la MBL n'en publie pas pour cette équipe, et on n'en veut pas ici."""
import datetime, html, json, re, subprocess, sys
from pathlib import Path
SAISON, SOUS, CAT, EQUIPE = "4963", "4964", "3258", "161737"
BASE = "https://www.basketballmontreal.org/en/stats/%s.html?season=" + f"{SAISON}&subSeason={SOUS}&category={CAT}"
NOMS = {"St Jean Riverains": "St-Jean Riverains", "Chateauguay Ravens": "Châteauguay Ravens", "Club basket de L'ouest": "Club basket de l'Ouest"}

def lire(page):
    # curl : le Python du Mac n'a pas les certificats, curl les vérifie
    return subprocess.run(["curl", "-sSfL", "-m", "25", "-A", "Mozilla/5.0", BASE % page], check=True, capture_output=True).stdout.decode("utf-8", "replace")

def classement(t):
    out = []
    for r in re.findall(r"(?is)<tr[^>]*>(.*?)</tr>", t):
        c = [re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", x))).strip() for x in re.findall(r"(?is)<t[dh][^>]*>(.*?)</t[dh]>", r)]
        if len(c) >= 14 and c[0].isdigit():
            out.append({"rang": int(c[0]), "nom": c[1], "mj": int(c[2]), "v": int(c[3]), "d": int(c[6]), "pour": int(c[11]), "contre": int(c[12])})
    return out

def matchs(t):
    dec, fiches, dates = json.JSONDecoder(), {}, {}
    for m in re.finditer(r'"(\d+)":(?=\{"IdOrganisation")', t):
        fiches[m[1]] = dec.raw_decode(t[m.end():m.end() + 20000])[0]
    for m in re.finditer(r'\{"eventName"', t):
        o = dec.raw_decode(t[m.start():m.start() + 5000])[0]; dates[o["gameId"]] = o
    out = []
    for i, d in sorted(dates.items(), key=lambda x: (x[1]["rawDate"], datetime.datetime.strptime(x[1]["beginTime"], "%I:%M %p").time())):
        if EQUIPE not in (d["eventLocalTeamId"], d["eventVisitorTeamId"]):
            continue
        g, dom = fiches[i], d["eventLocalTeamId"] == EQUIPE
        adv = re.sub(r"[<>]", "", html.unescape(g["awayTeamName"] if dom else g["localTeamName"]))
        x = {"date": d["rawDate"], "heure": datetime.datetime.strptime(d["beginTime"], "%I:%M %p").strftime("%H:%M"), "adv": NOMS.get(adv, adv), "dom": dom}
        if str(g.get("gameIsPlayed")) == "1":
            a, b = int(g["gameLocalScore"]), int(g["gameVisitorScore"]); x["nous"], x["eux"] = (a, b) if dom else (b, a)
        out.append(x)
    return out

def main():
    C, M = classement(lire("standing")), matchs(lire("schedule"))
    nous = next(c for c in C if c["nom"] == "Monarques"); J = [m for m in M if "nous" in m]
    # Contrôle : le classement et les matchs doivent dire la même chose, sinon on n'écrit rien
    calcul = (len(J), sum(m["nous"] > m["eux"] for m in J), sum(m["nous"] < m["eux"] for m in J), sum(m["nous"] for m in J), sum(m["eux"] for m in J))
    officiel = tuple(nous[k] for k in ("mj", "v", "d", "pour", "contre"))
    if calcul != officiel:
        raise SystemExit(f"Rien changé : le classement {officiel} et les matchs {calcul} ne sont pas d'accord.")
    joue = [c for c in C if c["mj"]]
    D = {"equipe": "Monarques", "division": "Juvénile AAA", "lu": datetime.date.today().isoformat(), "source": BASE % "standing",
         "rang": nous["rang"], "equipes": len(C), "v": nous["v"], "d": nous["d"], "pour": nous["pour"], "contre": nous["contre"],
         "rangAttaque": 1 + sum(c["pour"] / c["mj"] > nous["pour"] / nous["mj"] for c in joue), "rangDefense": 1 + sum(c["contre"] / c["mj"] < nous["contre"] / nous["mj"] for c in joue), "matchs": M}
    f = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent / "poche" / "saison-data.js"
    # Rien de nouveau : on ne réécrit pas, sauf une fois par semaine pour rafraîchir la date « lu le »
    if f.exists():
        A = json.loads(f.read_text(encoding="utf-8").strip().removeprefix("const SAISON = ").removesuffix(";"))
        age = (datetime.date.today() - datetime.date.fromisoformat(A["lu"])).days
        if {**A, "lu": ""} == {**D, "lu": ""} and age < 7:
            print("Rien de nouveau à la MBL."); return
    f.write_text("const SAISON = " + json.dumps(D, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"Monarques : {D['v']} victoires, {D['d']} défaites, rang {D['rang']} sur {D['equipes']}, attaque {D['rangAttaque']}, défense {D['rangDefense']}, {len(M) - len(J)} match(s) à venir.")

if __name__ == "__main__":
    main()
