(() => {
    // src/moteur/outils.js
    var GROUND = 380;
    var VIEW_H = 460;
    var VIEW_MIN_W = 430;
    var STEP = 1 / 60;
    var GRAVITY = 1500;
    var clamp = (v, a, b) => v < a ? a : v > b ? b : v;
    var lerp = (a, b, t) => a + (b - a) * t;
    var rand = (a, b) => a + Math.random() * (b - a);
    var overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    var rng = (seed) => () => {
        seed = seed + 1831565813 | 0;
        let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    var formatTime = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(Math.floor(s % 60)).padStart(2, "0");

    // src/gameplay/heros/pouvoirs.js
    var POUVOIRS = ["fouet-long", "sacoche", "sablier", "braise"];
    var pouvoirs = (liste = []) => new Set(liste);
    var porteeFouet = (w) => w.powers.has("fouet-long") ? 94 : 74;
    var daguesMax = (w) => w.powers.has("sacoche") ? 30 : 20;
    var delaiEsquive = (w) => w.powers.has("sablier") ? 0.55 : 0.95;
    var degats = (w) => w.powers.has("braise") ? 2 : 1;

    function accorder(world, pouvoir) {
        world.powers.add(pouvoir);
        if (pouvoir === "sacoche") world.player.daggers = 30;
    }

    // src/contenu/assembler.js
    var LISTES = ["sols", "plateformes", "rouages", "anneaux", "cloches", "points", "portes", "objets", "chandeliers", "ennemis"];
    var UNIQUES = ["boss", "vent", "cendres", "aube"];

    function assembler({parcours, ...acte}) {
        const niveau = {...acte, parcours, zones: parcours.map((p) => p.zone)};
        for (const cle of LISTES) niveau[cle] = parcours.flatMap((p) => p[cle] || []);
        for (const cle of UNIQUES) {
            const porteurs = parcours.filter((p) => p[cle]);
            if (porteurs.length > 1) throw new Error(`${acte.id} : « ${cle} » est défini dans plusieurs parcours`);
            niveau[cle] = porteurs[0]?.[cle] ?? acte[cle];
        }
        return niveau;
    }

    // src/contenu/actes/actes-1-3/parcours/remparts.js
    var remparts_default = {
        zone: {id: "remparts", de: 0, nom: "Les Remparts"},
        sols: [
            {id: "remparts.sol-1", de: 0, a: 1180},
            {id: "remparts.sol-2", de: 1300, a: 2250},
            {id: "remparts.sol-3", de: 2390, a: 4100}
        ],
        plateformes: [
            {id: "remparts.p1", x: 210, y: 300, w: 170},
            {id: "remparts.p2", x: 420, y: 225, w: 160},
            {id: "remparts.p3", x: 760, y: 300, w: 150},
            {id: "remparts.p4", x: 930, y: 225, w: 130},
            {id: "remparts.p5", x: 1500, y: 300, w: 160},
            {id: "remparts.p6", x: 1720, y: 225, w: 150},
            {id: "remparts.p7", x: 1930, y: 300, w: 130},
            {id: "remparts.p8", x: 2620, y: 300, w: 140},
            {id: "remparts.p9", x: 2800, y: 225, w: 130},
            {id: "remparts.p10", x: 2990, y: 150, w: 150}
        ],
        points: [
            {
                id: "brasier.remparts",
                x: 1400,
                y: 380,
                activation: "toucher",
                dagues: 10,
                duree: 2.6,
                etiquette: "LE BRASIER"
            }
        ],
        objets: [
            {id: "potion.1", genre: "potion", x: 55, y: 362},
            {id: "potion.2", genre: "potion", x: 2160, y: 362},
            {
                id: "relique.maillon",
                genre: "relique",
                x: 540,
                y: 198,
                nom: "Le Maillon d’argent",
                don: "votre fouet s’allonge",
                pouvoir: "fouet-long"
            },
            {
                id: "relique.plume",
                genre: "relique",
                x: 3065,
                y: 122,
                nom: "La Plume du corbeau",
                don: "vous portez 30 dagues",
                pouvoir: "sacoche"
            }
        ],
        chandeliers: [
            {id: "remparts.chandelier-1", x: 150, y: 380, contenu: "dague"},
            {id: "remparts.chandelier-2", x: 680, y: 380, contenu: "ame"},
            {id: "remparts.chandelier-3", x: 1100, y: 380, contenu: "dague"},
            {id: "remparts.chandelier-4", x: 1620, y: 300, contenu: "dague"},
            {id: "remparts.chandelier-5", x: 2080, y: 380, contenu: "coeur"},
            {id: "remparts.chandelier-6", x: 2480, y: 380, contenu: "dague"},
            {id: "remparts.chandelier-7", x: 3300, y: 380, contenu: "ame"},
            {id: "remparts.chandelier-8", x: 3420, y: 380, contenu: "dague"}
        ],
        ennemis: [
            {id: "remparts.ennemi-1", type: "squelette", x: 640, y: 380},
            {id: "remparts.ennemi-2", type: "squelette", x: 1010, y: 380},
            {id: "remparts.ennemi-3", type: "chauve-souris", x: 820, y: 235},
            {id: "remparts.ennemi-4", type: "squelette", x: 1760, y: 380},
            {id: "remparts.ennemi-5", type: "squelette", x: 2060, y: 380},
            {id: "remparts.ennemi-6", type: "chauve-souris", x: 1620, y: 190},
            {id: "remparts.ennemi-7", type: "chauve-souris", x: 2320, y: 235},
            {id: "remparts.ennemi-8", type: "squelette", x: 2720, y: 380},
            {id: "remparts.ennemi-9", type: "chauve-souris", x: 3010, y: 250},
            {id: "remparts.ennemi-10", type: "squelette", x: 3180, y: 380}
        ]
    };

    // src/contenu/actes/actes-1-3/parcours/nef.js
    var nef_default = {
        zone: {id: "nef", de: 3500, nom: "La Nef des murmures"},
        sols: [
            {id: "nef.sol-1", de: 4500, a: 5300},
            {id: "nef.sol-2", de: 5430, a: 6e3},
            {id: "nef.sol-3", de: 6420, a: 8800}
        ],
        plateformes: [
            {id: "nef.p1", x: 3720, y: 300, w: 130},
            {id: "nef.p2", x: 3900, y: 225, w: 120},
            {id: "nef.p3", x: 4620, y: 150, w: 130},
            {id: "nef.p4", x: 4840, y: 225, w: 130},
            {id: "nef.p5", x: 5050, y: 300, w: 120},
            {id: "nef.p6", x: 5620, y: 300, w: 140},
            {id: "nef.p7", x: 5800, y: 225, w: 110},
            {id: "nef.p8", x: 6580, y: 300, w: 140},
            {id: "nef.p9", x: 6780, y: 225, w: 130},
            {id: "nef.p10", x: 6980, y: 150, w: 140}
        ],
        rouages: [
            {id: "nef.m1", zone: "nef", x1: 4125, x2: 4375, y1: 342, y2: 342, w: 100, speed: 1.25, phase: 0},
            {id: "nef.m2", zone: "nef", x1: 6015, x2: 6130, y1: 340, y2: 340, w: 90, speed: 1.5, phase: 0},
            {id: "nef.m3", zone: "nef", x1: 6200, x2: 6315, y1: 322, y2: 322, w: 90, speed: 1.5, phase: Math.PI}
        ],
        points: [
            {
                id: "brasier.nef",
                x: 3560,
                y: 380,
                activation: "toucher",
                dagues: 10,
                duree: 2.6,
                etiquette: "LE BRASIER"
            },
            {
                id: "brasier.choeur",
                x: 5490,
                y: 380,
                activation: "toucher",
                dagues: 10,
                duree: 2.6,
                etiquette: "LE BRASIER"
            }
        ],
        objets: [
            {id: "potion.3", genre: "potion", x: 3950, y: 207},
            {id: "potion.4", genre: "potion", x: 5230, y: 362},
            {id: "potion.5", genre: "potion", x: 6850, y: 362},
            {
                id: "relique.sablier",
                genre: "relique",
                x: 4685,
                y: 122,
                nom: "Le Sablier fêlé",
                don: "l’esquive revient plus vite",
                pouvoir: "sablier"
            },
            {
                id: "relique.braise",
                genre: "relique",
                x: 7050,
                y: 122,
                nom: "La Braise du serment",
                don: "vos coups brûlent deux fois plus fort",
                pouvoir: "braise"
            }
        ],
        chandeliers: [
            {id: "nef.chandelier-1", x: 3780, y: 300, contenu: "dague"},
            {id: "nef.chandelier-2", x: 4580, y: 380, contenu: "coeur"},
            {id: "nef.chandelier-3", x: 4900, y: 380, contenu: "dague"},
            {id: "nef.chandelier-4", x: 5690, y: 300, contenu: "dague"},
            {id: "nef.chandelier-5", x: 5960, y: 380, contenu: "ame"},
            {id: "nef.chandelier-6", x: 6500, y: 380, contenu: "dague"},
            {id: "nef.chandelier-7", x: 6900, y: 380, contenu: "coeur"}
        ],
        ennemis: [
            {id: "nef.ennemi-1", type: "spectre", x: 3940, y: 270},
            {id: "nef.ennemi-2", type: "squelette", x: 3860, y: 380, lanceur: true},
            {id: "nef.ennemi-3", type: "squelette", x: 4740, y: 380, lanceur: true},
            {id: "nef.ennemi-4", type: "spectre", x: 4960, y: 190},
            {id: "nef.ennemi-5", type: "gargouille", x: 5200, y: 380},
            {id: "nef.ennemi-6", type: "chauve-souris", x: 5370, y: 230},
            {id: "nef.ennemi-7", type: "squelette", x: 5760, y: 380, lanceur: true},
            {id: "nef.ennemi-8", type: "gargouille", x: 5930, y: 380},
            {id: "nef.ennemi-9", type: "chauve-souris", x: 6220, y: 200},
            {id: "nef.ennemi-10", type: "spectre", x: 6620, y: 230},
            {id: "nef.ennemi-11", type: "squelette", x: 6720, y: 380, lanceur: true},
            {id: "nef.ennemi-12", type: "gargouille", x: 6960, y: 380}
        ]
    };

    // src/contenu/actes/actes-1-3/parcours/sanctuaire.js
    var sanctuaire_default = {
        zone: {id: "sanctuaire", de: 7150, nom: "Le Sanctuaire"},
        plateformes: [
            {id: "sanctuaire.p1", x: 7720, y: 292, w: 130},
            {id: "sanctuaire.p2", x: 8380, y: 292, w: 130}
        ],
        points: [
            {
                id: "brasier.sanctuaire",
                x: 7300,
                y: 380,
                activation: "toucher",
                dagues: 10,
                duree: 2.6,
                etiquette: "LE BRASIER"
            }
        ],
        chandeliers: [
            {id: "sanctuaire.chandelier-1", x: 7200, y: 380, contenu: "dague"},
            {id: "sanctuaire.chandelier-2", x: 7780, y: 292, contenu: "dague"},
            {id: "sanctuaire.chandelier-3", x: 8440, y: 292, contenu: "coeur"}
        ],
        portes: [
            {id: "porte.sanctuaire", genre: "herse", x: 7500, w: 34, pointOuvert: "brasier.sanctuaire"}
        ],
        boss: {
            id: "boss.gardien",
            type: "gardien",
            x: 8420,
            y: 380,
            arene: {left: 7590, right: 8660},
            declencheur: {type: "position", x: 7710}
        }
    };

    // src/contenu/actes/actes-1-3/quetes.js
    var quetes_default = [
        {
            id: "quete.reliques",
            type: "collecter",
            objectif: "Rassembler les quatre reliques",
            cibles: ["relique.maillon", "relique.plume", "relique.sablier", "relique.braise"],
            recompense: {ouvrir: "porte.sanctuaire"}
        },
        {
            id: "quete.gardien",
            type: "vaincre",
            objectif: "Terrasser le Gardien des cendres",
            cibles: ["boss.gardien"],
            recompense: {victoire: 2.6}
        }
    ];

    // src/contenu/actes/actes-1-3/textes.fr.js
    var textes_fr_default = {
        // messages en jeu
        reliqueTrouvee: (relique) => `${relique.nom} : ${relique.don}.`,
        brasier: "Brasier ravivé. Votre veille est sauvegardée.",
        porteOuverte: "Les quatre reliques ouvrent le sanctuaire.",
        porteClose: (n) => `Le sanctuaire reste clos : il manque ${n} relique${n > 1 ? "s" : ""}, en hauteur vers la gauche.`,
        bossApparait: "Le Gardien des cendres se relève.",
        bossVaincu: "Le serment est accompli.",
        // interface
        actes: {
            remparts: "Acte I · Les Remparts",
            nef: "Acte II · La Nef des murmures",
            sanctuaire: "Acte III · Le Sanctuaire"
        },
        compteur: (n, total) => `${n} sur ${total} reliques`,
        barreProgression: "Progression vers le sanctuaire",
        barreBoss: "Vie du Gardien",
        objectif: {
            victoire: "L’aube se lève sur Valombre",
            boss: "Le Gardien des cendres · Esquivez, puis frappez",
            manqueAuBout: "Il manque des reliques · Rebroussez chemin",
            herse: "Le Sanctuaire · Franchissez la herse",
            oubliee: "Une relique est restée derrière vous, en hauteur",
            remparts: "Les Remparts · Rejoignez le sanctuaire vers la droite",
            nef: "La Nef des murmures · Rassemblez les reliques"
        },
        pause: "La nuit retient son souffle.",
        mort: {titre: "La nuit vous réclame", texte: "Les cendres se souviennent. Relevez-vous."},
        victoire: {
            surtitre: "Le serment est accompli",
            titre: "L’aube se lève",
            texte: "Le Gardien retourne aux cendres. Pour la première fois depuis des siècles, Valombre voit le jour.",
            rejouer: "Rejouer",
            recompte: "Reliques",
            duel: "Duel direct"
        },
        aide: {
            objectif: "Rassemblez les <b>quatre reliques</b> cachées en hauteur, ouvrez la herse du sanctuaire et terrassez le Gardien des cendres.",
            points: [
                "Chaque relique soigne et accorde un pouvoir.",
                "Le Gardien annonce chaque attaque. Sautez par-dessus ses ondes de choc."
            ]
        }
    };

    // src/moteur/dessin.js
    var makeCanvas = (w, h) => {
        const c = document.createElement("canvas");
        c.width = Math.max(1, w | 0);
        c.height = Math.max(1, h | 0);
        return c;
    };
    var R = (g, x, y, w, h, color) => {
        g.fillStyle = color;
        g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };
    var poly = (g, pts, color) => {
        g.fillStyle = color;
        g.beginPath();
        g.moveTo(pts[0], pts[1]);
        for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
        g.closePath();
        g.fill();
    };
    var glow = (g, x, y, r, rgb, a) => {
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, `rgba(${rgb},${a})`);
        gr.addColorStop(1, `rgba(${rgb},0)`);
        g.fillStyle = gr;
        g.fillRect(x - r, y - r, r * 2, r * 2);
    };
    var reducedMotion = !!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    function rouage(g, x, y, r, angle, color) {
        g.save();
        g.translate(x, y);
        g.rotate(angle);
        g.fillStyle = color;
        const teeth = Math.max(8, Math.round(r / 5));
        for (let i = 0; i < teeth; i++) {
            g.rotate(Math.PI * 2 / teeth);
            g.fillRect(-r * 0.11, -r * 1.16, r * 0.22, r * 0.26);
        }
        g.beginPath();
        g.arc(0, 0, r, 0, 7);
        g.arc(0, 0, r * 0.68, 0, 7, true);
        g.fill();
        for (let i = 0; i < 3; i++) {
            g.rotate(Math.PI / 3);
            g.fillRect(-r * 0.07, -r * 0.75, r * 0.14, r * 1.5);
        }
        g.beginPath();
        g.arc(0, 0, r * 0.18, 0, 7);
        g.fill();
        g.restore();
    }

    // src/contenu/commun/chateau.js
    function tower(g, rnd, x, base, w, h, tone, lit) {
        x = Math.round(x);
        w = Math.round(w);
        const top = Math.round(base - h);
        R(g, x, top, w, h, tone.body);
        R(g, x + w * 0.62, top, w * 0.38, h, tone.shade);
        R(g, x, top, 1, h, tone.edge);
        R(g, x - 2, top, w + 4, 3, tone.edge);
        for (let i = x - 2; i < x + w + 1; i += 5) R(g, i, top - 3, 3, 3, tone.body);
        const spire = w * (1.3 + rnd() * 1.1);
        poly(g, [x - 1, top - 2, x + w / 2, top - spire, x + w + 1, top - 2], tone.roof);
        poly(g, [x + w / 2, top - spire, x + w + 1, top - 2, x + w * 0.62, top - 2], tone.shade);
        g.strokeStyle = tone.edge;
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(x - 1, top - 2);
        g.lineTo(x + w / 2, top - spire);
        g.stroke();
        R(g, x + w / 2, top - spire - 6, 1, 7, tone.edge);
        if (w > 14) {
            for (const px of [x - 3, x + w - 1]) {
                R(g, px, top - 8, 4, 22, tone.body);
                poly(g, [px, top - 8, px + 2, top - 20, px + 4, top - 8], tone.roof);
            }
        }
        for (let yy = top + 7; yy < base - 10; yy += 13) {
            R(g, x, yy + 9, w, 1, tone.shade);
            for (let xx = x + 3; xx < x + w - 3; xx += 6) {
                const r = rnd();
                if (r < lit) {
                    R(g, xx, yy + 1, 2, 5, r < lit * 0.5 ? "#ffd27a" : "#c98a3c");
                    R(g, xx, yy, 1, 1, "#ffd27a");
                } else if (r < lit + 0.35) R(g, xx, yy + 1, 2, 5, tone.hole);
            }
        }
    }

    function paintCastle(g, cx, base, s, tone, lit, seed = 11) {
        const rnd = rng(seed);
        g.save();
        g.translate(cx, base);
        g.scale(s, s);
        const rock = [-150, 190, -128, 90, -104, 55, -88, 12, -60, -4, 40, -12, 92, 6, 130, 70, 175, 190];
        poly(g, rock, tone.rock);
        for (let i = 0; i < 260; i++) {
            const yy = rnd() * 180, half = 70 + yy * 0.55, xx = (rnd() * 2 - 1) * half;
            R(g, xx, yy, 2 + rnd() * 9, 1 + rnd() * 3, rnd() < 0.5 ? tone.shade : tone.edge);
        }
        for (let i = 0; i < 70; i++) {
            const xx = rnd() * 220 - 110, yy = 18 + rnd() * 110;
            poly(g, [xx, yy, xx + 2 + rnd() * 5, yy + 14 + rnd() * 45, xx - 3 - rnd() * 5, yy + 20 + rnd() * 45], rnd() < 0.6 ? tone.shade : tone.body);
        }
        R(g, -178, 12, 92, 6, tone.body);
        R(g, -178, 12, 92, 1, tone.edge);
        for (let x = -176; x < -92; x += 21) {
            R(g, x, 18, 5, 90, tone.body);
            R(g, x, 18, 1, 90, tone.edge);
            g.strokeStyle = tone.body;
            g.lineWidth = 4;
            g.beginPath();
            g.arc(x + 13, 32, 10, Math.PI, 0);
            g.stroke();
        }
        const parts = [
            [-58, -34, 9, 118],
            [-22, -88, 10, 150],
            [16, -96, 9, 160],
            [48, -44, 8, 128],
            [76, -6, 9, 100],
            [-42, -60, 22, 150],
            [26, -50, 20, 185],
            [-8, -70, 30, 205],
            [-72, -20, 18, 105],
            [58, -22, 24, 118],
            [-92, 8, 14, 62],
            [90, 8, 15, 84],
            [-28, -8, 56, 98],
            [-60, 4, 32, 60],
            [28, 2, 38, 66],
            [4, -20, 16, 232]
        ];
        for (const [x, y, w, h] of parts) tower(g, rnd, x, y, w, h, tone, lit);
        for (let x = -66; x < 70; x += 11) {
            const y = -8 + rnd() * 18, hh = 16 + rnd() * 26;
            R(g, x, y - hh * 0.45, 3, hh * 0.45 + 8, tone.body);
            poly(g, [x - 1, y - hh * 0.45, x + 1.5, y - hh, x + 4, y - hh * 0.45], tone.roof);
            R(g, x, y - hh * 0.45, 1, hh * 0.45, tone.edge);
        }
        for (let i = 0; i < 5; i++) {
            const x = -24 + i * 10;
            R(g, x, -44, 4, 22, "#e5a24d");
            poly(g, [x, -44, x + 2, -50, x + 4, -44], "#e5a24d");
        }
        R(g, -100, 6, 200, 26, tone.body);
        R(g, -100, 6, 200, 2, tone.edge);
        for (let x = -100; x < 100; x += 8) R(g, x, 2, 4, 5, tone.body);
        for (let x = -92; x < 92; x += 17) {
            R(g, x, 18, 8, 14, tone.hole);
            poly(g, [x, 18, x + 4, 12, x + 8, 18], tone.hole);
        }
        g.restore();
    }

    var TONE_TITLE = {
        body: "#212b3a",
        shade: "#151d2a",
        edge: "#52627a",
        roof: "#101723",
        hole: "#0b101a",
        rock: "#192130"
    };
    var TONE_FAR = {
        body: "#111b27",
        shade: "#0d151f",
        edge: "#25384a",
        roof: "#0b111a",
        hole: "#090f17",
        rock: "#101924"
    };

    function paintClouds(g, rnd, w, y0, y1, count, color) {
        g.fillStyle = color;
        for (let i = 0; i < count; i++) {
            const x = rnd() * w, y = y0 + rnd() * (y1 - y0), r = 8 + rnd() * 34;
            for (let j = 0; j < 7; j++) {
                g.beginPath();
                g.ellipse(x + (rnd() - 0.5) * r * 3, y + (rnd() - 0.5) * r * 0.6, r * (0.4 + rnd() * 0.8), r * 0.22 * (0.6 + rnd()), 0, 0, 7);
                g.fill();
            }
        }
    }

    // src/contenu/actes/actes-1-3/decor.js
    var THEMES = [
        {
            de: 0,
            zone: "remparts",
            fond: "horizon",
            colonnesSurFosses: false,
            lisses: true,
            croix: false,
            skyTop: "#0b141e",
            skyBot: "#132230",
            pillar: "#263b44",
            cap: "#3a4f57",
            rail: "#2c4049",
            banner: "#52303f",
            top: "#97a58b",
            mid: "#5e7169",
            block: "#344b54",
            joint: "#27383f"
        },
        {
            de: 3500,
            zone: "nef",
            fond: "ogives",
            colonnesSurFosses: false,
            lisses: true,
            croix: false,
            skyTop: "#100f1f",
            skyBot: "#1e1b33",
            pillar: "#2a2944",
            cap: "#43405f",
            rail: "#33304e",
            banner: "#2f3f5c",
            top: "#a29bab",
            mid: "#686079",
            block: "#393755",
            joint: "#2a2840"
        },
        {
            de: 7150,
            zone: "sanctuaire",
            fond: "rosace",
            colonnesSurFosses: false,
            lisses: false,
            croix: true,
            braises: true,
            skyTop: "#170c10",
            skyBot: "#2c151a",
            pillar: "#37262d",
            cap: "#57393c",
            rail: "#432d33",
            banner: "#6b2a2f",
            top: "#c0a27e",
            mid: "#84604f",
            block: "#483238",
            joint: "#33232a"
        }
    ];
    THEMES[0].colonnesSurFosses = true;
    var theme = (x) => THEMES.findLast((th) => x >= th.de) || THEMES[0];
    var themeHeros = (world) => theme(world.player.x + world.player.w / 2);
    var horizon = null;

    function peindreHorizon() {
        const w = 1600, h = 380, c = makeCanvas(w, h), g = c.getContext("2d"), rnd = rng(23);
        paintClouds(g, rnd, w - 80, 20, 180, 40, "rgba(70,95,125,.055)");
        for (const [y, color] of [[270, "#121d29"], [312, "#0f1823"]]) {
            const pts = [0, h];
            for (let x = 0; x <= w; x += 20) {
                const k = x / w * Math.PI * 2;
                pts.push(x, y + Math.sin(k * 5 + y) * 26 + Math.sin(k * 13) * 12 + (x === 0 || x === w ? 0 : (rnd() - 0.5) * 12));
            }
            pts.push(w, h);
            poly(g, pts, color);
        }
        glow(g, 700, 150, 240, "70,100,135", 0.22);
        paintCastle(g, 720, 268, 0.9, TONE_FAR, 0.09, 31);
        paintClouds(g, rnd, w - 80, 300, 360, 24, "rgba(90,115,140,.05)");
        return c;
    }

    function lointain(g, fond, camX, w, top, t) {
        if (fond === "horizon") {
            horizon = horizon || peindreHorizon();
            const off2 = -(camX * 0.14 % horizon.width);
            for (let x = off2; x < w; x += horizon.width) g.drawImage(horizon, x, 0);
            for (let i = 0; i < 40; i++) {
                const x = ((i * 263 - camX * 0.05) % w + w) % w, y = i * 97 % (200 + top) - top + 20;
                R(g, x, y, 1, 1, i % 7 === 0 && Math.sin(t * 2 + i) > 0.6 ? "#cfd8e0" : "#4b6070");
            }
            return;
        }
        const span = fond === "ogives" ? 260 : 340, off = -(camX * 0.35 % span);
        for (let x = off - span; x < w + span; x += span) {
            const mx = x + span / 2;
            if (fond === "ogives") {
                poly(g, [mx - 60, GROUND, mx - 60, 170, mx - 40, 115, mx, 82, mx + 40, 115, mx + 60, 170, mx + 60, GROUND], "#16152a");
                glow(g, mx, 200, 110, "100,110,200", 0.16);
                const glass = ["#34457a", "#5a3a6e", "#2f5b6e", "#6e3a4a"];
                for (let c = 0; c < 3; c++) {
                    for (let r = 0; r < 6; r++) R(g, mx - 29 + c * 21, 150 + r * 19 + (c === 1 ? -16 : 0), 16, 16, glass[(c + r * 2 + Math.abs(Math.round((x + camX * 0.35) / span))) % 4]);
                    poly(g, [mx - 29 + c * 21, 149 + (c === 1 ? -16 : 0), mx - 21 + c * 21, 135 + (c === 1 ? -16 : 0), mx - 13 + c * 21, 149 + (c === 1 ? -16 : 0)], glass[c]);
                }
                R(g, x - 14, -top, 28, GROUND + top, "#121123");
            } else {
                glow(g, mx, 170, 130, "210,80,60", 0.18 + Math.sin(t * 1.7) * 0.03);
                g.fillStyle = "#1c0f14";
                g.beginPath();
                g.arc(mx, 170, 68, 0, 7);
                g.fill();
                for (let i = 0; i < 12; i++) {
                    const a = i / 12 * Math.PI * 2;
                    g.fillStyle = i % 2 ? "#6d2a2c" : "#8a4a2e";
                    g.beginPath();
                    g.moveTo(mx, 170);
                    g.arc(mx, 170, 58, a + 0.06, a + 0.46);
                    g.closePath();
                    g.fill();
                }
                g.fillStyle = "#c78a4a";
                g.beginPath();
                g.arc(mx, 170, 14, 0, 7);
                g.fill();
                R(g, x - 18, -top, 36, GROUND + top, "#1a0e13");
            }
        }
    }

    function colonnade(g, niveau, camX, w, t) {
        const span = 205, first = Math.floor((camX - span) / span);
        for (let i = first; i * span < camX + w + span; i++) {
            const x = i * span + 85;
            if (x < 0 || niveau.portes.some((q) => x > q.x - 80 && x < q.x + 60)) continue;
            const th = theme(x), capY = 31;
            if (!th.colonnesSurFosses && !niveau.sols.some(({de, a}) => x > de && x < a)) continue;
            const sx = x;
            R(g, sx, capY + 18, 27, GROUND - capY - 18, th.pillar);
            R(g, sx - 9, capY, 45, 18, th.cap);
            if (th.lisses) {
                R(g, sx + 29, 52, 145, 4, th.rail);
                R(g, sx + 29, 78, 145, 2, th.rail);
            }
            if (th.croix || i % 4 !== 3) {
                const bx = sx + 45, sway = Math.sin(t * 1.4 + i) * 2;
                poly(g, [bx, 82, bx + 44, 82, bx + 44 + sway, 170, bx + 22 + sway, 156, bx + sway, 170], th.banner);
                if (th.croix) {
                    R(g, bx + 20, 100, 4, 34, "#c9a05a");
                    R(g, bx + 13, 108, 18, 4, "#c9a05a");
                }
            }
        }
    }

    function sols(g, liste, camX, w, bottom) {
        for (let i = 0; i < liste.length - 1; i++) {
            const a = liste[i].a, b = liste[i + 1].de;
            if (b < camX || a > camX + w) continue;
            R(g, a, GROUND + 32, b - a, bottom - GROUND - 32, "#0a141c");
            for (let x = a + 6; x < b - 12; x += 21) {
                poly(g, [x, GROUND + 80, x + 7, GROUND + 50, x + 14, GROUND + 80], "#46565c");
                R(g, x + 6, GROUND + 56, 1, 20, "#6c7c80");
            }
            R(g, a, GROUND + 80, b - a, bottom - GROUND - 80, "#101c24");
        }
        for (const {de: a, a: b} of liste) {
            if (b < camX || a > camX + w) continue;
            for (let x = Math.max(a, Math.floor((camX - 60) / 43) * 43); x < Math.min(b, camX + w + 43);) {
                const next = Math.min(b, (Math.floor(x / 43) + 1) * 43), th = theme(x);
                R(g, x, GROUND, next - x, bottom - GROUND, th.block);
                for (let y = GROUND + 10, row = 0; y < bottom; y += 23, row++) {
                    R(g, x, y, next - x, 2, th.joint);
                    R(g, x, y + 2, next - x, 1, th.mid + "55");
                }
                if (x % 43 === 0) R(g, x, GROUND + 10, 2, bottom - GROUND, th.joint);
                R(g, x, GROUND, next - x, 5, th.top);
                R(g, x, GROUND + 5, next - x, 4, th.mid);
                x = next;
            }
        }
    }

    function plateforme(g, x, y, w, mobile) {
        const th = theme(x);
        R(g, x, y, w, 5, th.top);
        R(g, x, y + 5, w, 5, th.mid);
        R(g, x, y + 10, w, 8, th.block);
        if (mobile) {
            R(g, x + 6, y + 18, w - 12, 3, th.joint);
            for (const cx of [x + 10, x + w - 12]) for (let yy = y - 8; yy > -200; yy -= 10) R(g, cx, yy, 2, 6, "#2a3a42");
        } else poly(g, [x + w * 0.38, y + 18, x + w * 0.62, y + 18, x + w * 0.62, y + 30], th.block);
    }

    var decor_default = {
        // ciel et lointain, en coordonnées d'écran
        fond(g, {world, camX, camY, vw, vh, shx, shy}) {
            const th = themeHeros(world), top = vh - VIEW_H;
            g.translate(shx, top + shy);
            const ciel = g.createLinearGradient(0, -(top + 10), 0, GROUND);
            ciel.addColorStop(0, th.skyTop);
            ciel.addColorStop(1, th.skyBot);
            g.fillStyle = ciel;
            g.fillRect(0, -(top + 10), vw + 20, vh + 20);
            lointain(g, th.fond, camX, vw, top, world.t);
        },
        arriere(g, {world, camX, vw}) {
            colonnade(g, world.niveau, camX, vw, world.t);
        },
        terrain(g, {world, camX, camY, vw, vh, vu}) {
            sols(g, world.niveau.sols, camX, vw, camY + vh + 12);
            for (const q of world.niveau.plateformes) if (vu(q.x, q.y, q.w)) plateforme(g, q.x, q.y, q.w);
        },
        mobile(g, m) {
            plateforme(g, m.x, m.y, m.w, true);
        },
        // braises en suspension dans le sanctuaire
        apres(g, {world, camX, camY, vw}) {
            if (!themeHeros(world).braises || reducedMotion) return;
            const t = world.t;
            for (let i = 0; i < 26; i++) {
                const x = camX + (i * 151 + t * (8 + i % 5 * 4)) % vw,
                    y = GROUND - (i * 83 + t * (18 + i % 4 * 9)) % (GROUND - camY);
                R(g, x, y, 2, 2, "rgba(255,160,90,.6)");
            }
        },
        // lumière de l'aube après la victoire
        voile(world) {
            return world.bossDead ? `rgba(255,225,175,${clamp((2.6 - world.winTimer) / 2.6, 0, 1) * 0.42})` : null;
        }
    };

    // src/contenu/actes/actes-1-3/acte.js
    var RELIQUES = quetes_default[0].cibles;
    var zoneEn = (niveau, x) => niveau.zones.findLast((z) => x >= z.de) || niveau.zones[0];
    var acte_default = assembler({
        id: "actes-1-3",
        titre: "Actes I à III",
        parcours: [remparts_default, nef_default, sanctuaire_default],
        quetes: quetes_default,
        textes: textes_fr_default,
        decor: decor_default,
        largeur: 8800,
        systemes: ["rouages", "brasiers", "herse"],
        horlogeContinue: true,
        // les plateformes mobiles suivent l'horloge du monde
        chuteDuCorps: true,
        chronoActif: (world) => !world.bossDead,
        modes: {
            aventure: {
                depart: {x: 90, y: 380},
                dagues: 10,
                pouvoirs: [],
                intro: ["La nuit commence. Trouvez les quatre reliques.", 2.8],
                entree: {libelle: "Entrer dans la nuit", principale: true},
                record: "aventure",
                sauvegarde: true
            },
            duel: {
                depart: {x: 7660, y: 380},
                dagues: 15,
                pouvoirs: POUVOIRS,
                acquis: RELIQUES,
                ennemis: false,
                intro: ["Duel direct : les quatre pouvoirs sont à vous.", 2.8],
                entree: {libelle: "Défier le gardien", note: "Duel direct ↗︎"},
                record: "duel",
                relancer: "Relancer le duel (R)"
            }
        },
        // La caméra suit le héros, un peu en avant de son regard
        camera(world, {vw, vh}) {
            const p = world.player, arene = world.niveau.boss.arene;
            let x = p.x + p.w / 2 - vw * (0.5 - p.face * 0.08);
            let lo = 0, hi = world.niveau.largeur - vw;
            if (world.arenaLocked) {
                lo = arene.left - 20;
                hi = arene.right + 20 - vw;
                if (hi < lo) {
                    x = lo = hi = (arene.left + arene.right - vw) / 2;
                }
            }
            return {x: clamp(x, lo, Math.max(lo, hi)), y: VIEW_H - vh, douceurX: 0.12, douceurY: 1};
        },
        // Ce que montre le bandeau de jeu
        hud(world) {
            const p = world.player, b = world.boss, zone = zoneEn(world.niveau, p.x + p.w / 2);
            const restantes = world.niveau.objets.filter((o) => o.genre === "relique" && !world.collected.has(o.id));
            const O = textes_fr_default.objectif;
            let objectif;
            if (world.bossDead) objectif = O.victoire;
            else if (b) objectif = O.boss;
            else if (zone.id === "sanctuaire") objectif = restantes.length ? O.manqueAuBout : O.herse;
            else if (restantes.some((r) => r.x < p.x - 500)) objectif = O.oubliee;
            else objectif = O[zone.id] ?? zone.nom;
            return {
                acte: textes_fr_default.actes[zone.id] ?? zone.nom,
                pause: textes_fr_default.actes[zone.id] ?? zone.nom,
                compteur: textes_fr_default.compteur(RELIQUES.length - restantes.length, RELIQUES.length),
                barre: b ? b.hp / b.maxHp : clamp(p.x / world.niveau.boss.arene.left, 0, 1),
                barreLabel: b ? textes_fr_default.barreBoss : textes_fr_default.barreProgression,
                objectif
            };
        },
        bilan(world) {
            const V = textes_fr_default.victoire;
            return [V.recompte, world.mode === "duel" ? V.duel : `${world.collected.size} sur ${RELIQUES.length}`];
        }
    });

    // src/contenu/actes/acte-4/parcours/rouages.js
    var rouages_default = {
        zone: {id: "rouages", nom: "La Salle des rouages", de: 380},
        sols: [
            {id: "sol.beffroi", de: 0, a: 720}
        ],
        plateformes: [
            {id: "rouages.p1", x: 40, y: 305, w: 150},
            {id: "rouages.p2", x: 260, y: 235, w: 120},
            {id: "rouages.p3", x: 560, y: 85, w: 130},
            {id: "rouages.p4", x: 230, y: -100, w: 140},
            {id: "rouages.p5", x: 40, y: -170, w: 110},
            {id: "rouages.p6", x: 560, y: -260, w: 130},
            {id: "rouages.p7", x: 330, y: -340, w: 130}
        ],
        rouages: [
            {id: "rouages.m1", zone: "rouages", x1: 400, x2: 540, y1: 160, y2: 160, w: 100, speed: 1.3, phase: 0},
            {id: "rouages.m2", zone: "rouages", x1: 420, x2: 420, y1: 85, y2: -90, w: 100, speed: 0.95, phase: 0},
            {id: "rouages.m3", zone: "rouages", x1: 380, x2: 500, y1: -185, y2: -185, w: 100, speed: 1.2, phase: 1.5}
        ],
        cloches: [
            {id: "rouages.cloche-1", type: "rouages", zone: "rouages", x: 345, y: 235},
            {id: "rouages.cloche-2", type: "rouages", zone: "rouages", x: 655, y: 85}
        ],
        objets: [
            {id: "fragment.rouages", genre: "fragment", x: 90, y: -195}
        ],
        chandeliers: [
            {id: "rouages.chandelier-1", x: 660, y: 380, contenu: "dague"},
            {id: "rouages.chandelier-2", x: 60, y: 305, contenu: "dague"},
            {id: "rouages.chandelier-3", x: 670, y: -260, contenu: "ame"}
        ],
        ennemis: [
            {id: "rouages.ennemi-1", type: "automate", x: 480, y: 380, min: 330, max: 620},
            {id: "rouages.ennemi-2", type: "chauve-souris", x: 330, y: 60},
            {id: "rouages.ennemi-3", type: "chauve-souris", x: 180, y: -270}
        ],
        // Chemin prévu, saut après saut : le test de l'acte vérifie qu'il est réalisable
        trajet: [
            "sol.beffroi",
            "rouages.p1",
            "rouages.p2",
            "rouages.m1",
            "rouages.p3",
            "rouages.m2",
            "rouages.p4",
            "rouages.p5",
            "rouages.p4",
            "rouages.m3",
            "rouages.p6",
            "rouages.p7",
            "palier.vents"
        ]
    };

    // src/contenu/actes/acte-4/parcours/vents.js
    var vents_default = {
        zone: {id: "vents", nom: "La Galerie des vents", de: -420},
        plateformes: [
            {id: "palier.vents", x: 0, y: -420, w: 720, palier: true, porte: "trappe.vents"},
            {id: "vents.p1", x: 180, y: -495, w: 130},
            {id: "vents.p2", x: 420, y: -570, w: 130},
            {id: "vents.p3", x: 600, y: -645, w: 110},
            {id: "vents.p4", x: 200, y: -860, w: 150},
            {id: "vents.p5", x: 20, y: -935, w: 90},
            {id: "vents.p6", x: 420, y: -935, w: 120},
            {id: "vents.p7", x: 500, y: -1150, w: 150}
        ],
        anneaux: [
            {id: "vents.anneau-1", x: 480, y: -790},
            {id: "vents.anneau-2", x: 330, y: -1080}
        ],
        points: [
            {
                id: "brasier.vents",
                x: 70,
                y: -420,
                activation: "atterrir",
                dagues: 15,
                duree: 2.4,
                nom: "La Galerie des vents"
            }
        ],
        portes: [
            {id: "trappe.vents", genre: "trappe", y: -420}
        ],
        objets: [
            {id: "potion.vents", genre: "potion", x: 690, y: -663},
            {id: "fragment.vents", genre: "fragment", x: 55, y: -960}
        ],
        chandeliers: [
            {id: "vents.chandelier-1", x: 660, y: -420, contenu: "dague"},
            {id: "vents.chandelier-2", x: 240, y: -860, contenu: "coeur"}
        ],
        ennemis: [
            {id: "vents.ennemi-1", type: "automate", x: 480, y: -420, min: 330, max: 640},
            {id: "vents.ennemi-2", type: "chauve-souris", x: 330, y: -650},
            {id: "vents.ennemi-3", type: "corbeau", x: 110, y: -770},
            {id: "vents.ennemi-4", type: "chauve-souris", x: 380, y: -1050}
        ],
        // Chemin prévu, saut après saut : le test de l'acte vérifie qu'il est réalisable
        trajet: [
            "palier.vents",
            "vents.p1",
            "vents.p2",
            "vents.p3",
            "vents.p4",
            "vents.p5",
            "vents.p4",
            "vents.p6",
            "vents.p7",
            "palier.cendres"
        ],
        vent: {bas: -420, haut: -1230}
    };

    // src/contenu/actes/acte-4/parcours/cendres.js
    var cendres_default = {
        zone: {id: "cendres", nom: "La Fuite des cendres", de: -1230},
        plateformes: [
            {id: "palier.cendres", x: 0, y: -1230, w: 720, palier: true, porte: "trappe.cendres"},
            {id: "cendres.p1", x: 480, y: -1305, w: 140},
            {id: "cendres.p2", x: 250, y: -1383, w: 130},
            {id: "cendres.p3", x: 40, y: -1461, w: 130},
            {id: "cendres.p4", x: 240, y: -1539, w: 120},
            {id: "cendres.p5", x: 520, y: -1750, w: 150},
            {id: "cendres.p6", x: 300, y: -1828, w: 120},
            {id: "cendres.p7", x: 70, y: -1906, w: 130},
            {id: "cendres.p8", x: 260, y: -1984, w: 120},
            {id: "cendres.p9", x: 200, y: -2140, w: 140}
        ],
        rouages: [
            {id: "cendres.m1", zone: "cendres", x1: 380, x2: 500, y1: -2062, y2: -2062, w: 100, speed: 1.3, phase: 0}
        ],
        anneaux: [
            {id: "cendres.anneau-1", x: 430, y: -1670}
        ],
        points: [
            {
                id: "brasier.cendres",
                x: 70,
                y: -1230,
                activation: "atterrir",
                dagues: 15,
                duree: 2.4,
                nom: "La Fuite des cendres"
            }
        ],
        portes: [
            {id: "trappe.cendres", genre: "trappe", y: -1230}
        ],
        objets: [
            {id: "potion.cendres", genre: "potion", x: 95, y: -1924},
            {id: "fragment.cendres", genre: "fragment", x: 350, y: -1855}
        ],
        chandeliers: [
            {id: "cendres.chandelier-1", x: 80, y: -1461, contenu: "dague"},
            {id: "cendres.chandelier-2", x: 645, y: -1750, contenu: "dague"}
        ],
        ennemis: [
            {id: "cendres.ennemi-1", type: "corbeau", x: 620, y: -1490},
            {id: "cendres.ennemi-2", type: "chauve-souris", x: 560, y: -1960}
        ],
        // Chemin prévu, saut après saut : le test de l'acte vérifie qu'il est réalisable
        trajet: [
            "palier.cendres",
            "cendres.p1",
            "cendres.p2",
            "cendres.p3",
            "cendres.p4",
            "cendres.p5",
            "cendres.p6",
            "cendres.p7",
            "cendres.p8",
            "cendres.m1",
            "cendres.p9",
            "palier.cloche"
        ],
        cendres: {depart: "brasier.cendres", plancher: -1230, refuge: -2140}
    };

    // src/contenu/actes/acte-4/parcours/cloche.js
    var cloche_default = {
        zone: {id: "cloche", nom: "La Chambre de la cloche", de: -2215},
        plateformes: [
            {id: "palier.cloche", x: 0, y: -2215, w: 720, palier: true, porte: "trappe.cloche"}
        ],
        rouages: [
            {id: "cloche.m1", zone: "cloche", x1: 150, x2: 260, y1: -2312, y2: -2312, w: 90, speed: 1, phase: 0},
            {id: "cloche.m2", zone: "cloche", x1: 470, x2: 360, y1: -2312, y2: -2312, w: 90, speed: 1, phase: 0}
        ],
        anneaux: [
            {id: "cloche.anneau-1", x: 190, y: -2465},
            {id: "cloche.anneau-2", x: 530, y: -2465}
        ],
        cloches: [
            {id: "cloche.cloche-1", type: "voile", zone: "cloche", x: 140, y: -2215},
            {id: "cloche.cloche-2", type: "voile", zone: "cloche", x: 580, y: -2215}
        ],
        points: [
            {
                id: "brasier.cloche",
                x: 50,
                y: -2215,
                activation: "atterrir",
                dagues: 15,
                duree: 2.4,
                nom: "La Chambre de la cloche"
            }
        ],
        portes: [
            {id: "trappe.cloche", genre: "trappe", y: -2215}
        ],
        objets: [
            {id: "potion.cloche", genre: "potion", x: 660, y: -2233}
        ],
        chandeliers: [
            {id: "cloche.chandelier-1", x: 30, y: -2215, contenu: "dague"},
            {id: "cloche.chandelier-2", x: 690, y: -2215, contenu: "dague"}
        ],
        boss: {
            id: "boss.sonneuse",
            type: "sonneuse",
            zone: "cloche",
            y: -2215,
            arene: {left: 0, right: 720},
            declencheur: {type: "point", point: "brasier.cloche"}
        },
        aube: {id: "cloche.aube", x: 360, y: -2215}
    };

    // src/contenu/actes/acte-4/quetes.js
    var fragment = (zone, trappe, objectif) => ({
        id: `quete.fragment-${zone}`,
        type: "collecter",
        objectif,
        cibles: [`fragment.${zone}`],
        recompense: {ouvrir: trappe}
    });
    var quetes_default2 = [
        fragment("rouages", "trappe.vents", "Trouver le premier fragment du battant"),
        fragment("vents", "trappe.cendres", "Trouver le deuxième fragment du battant"),
        fragment("cendres", "trappe.cloche", "Trouver le dernier fragment du battant"),
        {
            id: "quete.sonneuse",
            type: "vaincre",
            objectif: "Vaincre la Sonneuse",
            cibles: ["boss.sonneuse"],
            recompense: {apparaitre: "cloche.aube"}
        },
        {
            id: "quete.aube",
            type: "activer",
            objectif: "Sonner l’aube",
            cibles: ["cloche.aube"],
            recompense: {victoire: 3.49}
        }
        // 210 images
    ];

    // src/contenu/actes/acte-4/textes.fr.js
    var textes_fr_default2 = {
        // messages en jeu
        fragmentTrouve: (n) => `Fragment du battant (${n} sur 3) : la trappe s’ouvre.`,
        brasier: (point) => `${point.nom}. Brasier ravivé.`,
        trappeScellee: "La trappe est scellée : trouvez le fragment de battant.",
        cendresMontent: "Les cendres montent. Grimpez !",
        frapperAuGlas: "Frappez la cloche quand elle prépare son glas.",
        bossApparait: "La Sonneuse brise le silence. Frappez la petite cloche quand elle prépare son glas.",
        voileDechire: "Le voile se déchire : frappez !",
        heureFigee: "L’heure se fige.",
        clocheDescend: "La grande cloche descend. Sonnez l’aube d’un coup de fouet.",
        aubeSonnee: "L’aube sonne sur Valombre.",
        // interface
        acte: "Acte IV · Le Beffroi",
        compteur: (n, total) => `${n} sur ${total} fragments`,
        barreProgression: "Hauteur gravie",
        barreBoss: "Vie de la Sonneuse",
        objectif: {
            victoire: "L’aube se lève sur Valombre",
            sonner: "Sonnez la grande cloche",
            vulnerable: "Elle est vulnérable : frappez",
            boss: "Frappez la petite cloche pendant l’annonce du glas",
            monter: (zone) => `${zone} · Montez`,
            chercher: (zone) => `${zone} · Trouvez le fragment du battant`
        },
        pause: "Les heures attendent.",
        mort: {titre: "L’heure vous a rattrapé", texte: "Le glas sonne encore. Relevez-vous."},
        victoire: {
            surtitre: "Le serment est tenu",
            titre: "L’aube sonne enfin",
            texte: "Le Veilleur achève ce que son ancêtre avait fui. Les heures reprennent leur course sur Valombre.",
            rejouer: "Rejouer l’acte IV"
        },
        // proposé à la victoire de l'acte précédent
        annonce: {bouton: "Monter au beffroi · Acte IV", texte: "Au loin, un glas retentit. La nuit se referme."},
        aide: {
            titre: "Acte IV · Le Beffroi",
            points: [
                "<b>Grappin :</b> près d’un anneau qui brille, Fouet pour s’accrocher, Saut pour s’élancer, Fouet pour lâcher.",
                "Frappez une cloche pour figer les rouages quelques secondes.",
                "L’automate pare de face : esquivez à travers lui, puis frappez son dos.",
                "Les étendards annoncent le sens des rafales.",
                "La Sonneuse n’est vulnérable qu’après un coup sur la petite cloche pendant l’annonce de son glas."
            ]
        }
    };

    // src/contenu/actes/acte-4/decor.js
    var LARGEUR = 720;
    var HORLOGE_Y = -2465;

    function mur(g, camY, vw, vh, t, dawn) {
        const gr = g.createLinearGradient(0, 0, 0, vh);
        gr.addColorStop(0, dawn > 0 ? "#2b2130" : "#0b1114");
        gr.addColorStop(1, dawn > 0 ? "#6a4436" : "#152023");
        g.fillStyle = gr;
        g.fillRect(-20, -20, vw + 40, vh + 40);
        const span = 330, off = -(camY * 0.4 % span);
        for (let k = -1, y = off - span; y < vh + span; y += span, k++) {
            const n = Math.abs(Math.floor(camY * 0.4 / span) + k);
            for (let i = 0; i < 4; i++) {
                const x = vw * (0.14 + i * 0.25);
                if ((i + n) % 2) {
                    poly(g, [x - 28, y + 190, x - 28, y + 80, x, y + 42, x + 28, y + 80, x + 28, y + 190], dawn > 0 ? "#c98a5a" : "#1d3040");
                    R(g, x - 2, y + 56, 4, 134, "#10181c");
                    R(g, x - 28, y + 120, 56, 4, "#10181c");
                } else rouage(g, x, y + 140, 54 + (i + n) % 3 * 16, t * 0.25 * (i % 2 ? 1 : -1), "rgba(120,98,62,.17)");
            }
        }
    }

    function parois(g, camX, camY, vw, vh) {
        const W = LARGEUR;
        for (const [from, to, edge] of [[camX - 20, 0, -8], [W, camX + vw + 20, 0]]) {
            if (to <= from) continue;
            R(g, from, camY - 20, to - from, vh + 40, "#1a2225");
            for (let y = Math.floor((camY - 40) / 34) * 34; y < camY + vh + 40; y += 34) {
                R(g, from, y, to - from, 2, "#10171a");
                for (let x = Math.floor(from / 62) * 62 + Math.abs(y / 34) % 2 * 31; x < to; x += 62) if (x > from) R(g, x, y, 2, 34, "#10171a");
            }
            R(g, edge === 0 ? W : -8, camY - 20, 8, vh + 40, "#6d5a3c");
        }
        const cy = HORLOGE_Y;
        if (cy > camY - 200 && cy < camY + vh + 200) {
            g.strokeStyle = "rgba(200,172,112,.28)";
            g.lineWidth = 6;
            g.beginPath();
            g.arc(360, cy, 130, 0, 7);
            g.stroke();
            for (let i = 0; i < 12; i++) {
                const a = i * Math.PI / 6;
                R(g, 360 + Math.cos(a) * 112 - 3, cy + Math.sin(a) * 112 - 3, 6, 6, "rgba(200,172,112,.4)");
            }
            g.strokeStyle = "rgba(200,172,112,.45)";
            g.lineWidth = 5;
            g.beginPath();
            g.moveTo(360, cy);
            g.lineTo(360, cy - 92);
            g.moveTo(360, cy);
            g.lineTo(416, cy + 34);
            g.stroke();
        }
    }

    function poutre(g, x, y, w) {
        R(g, x, y, w, 4, "#c2a56a");
        R(g, x, y + 4, w, 10, "#4a3a2c");
        R(g, x, y + 14, w, 3, "#2d241d");
        for (let i = x + 8; i < x + w - 4; i += 28) R(g, i, y + 7, 3, 3, "#a98c58");
    }

    var decor_default2 = {
        fond(g, {world, camY, vw, vh}) {
            mur(g, camY, vw, vh, world.t, world.winTimer ? 1 : 0);
        },
        arriere(g, {camX, camY, vw, vh}) {
            parois(g, camX, camY, vw, vh);
        },
        terrain(g, {world, camY, vh, vu}) {
            if (vu(0, GROUND, LARGEUR)) {
                poutre(g, 0, GROUND, LARGEUR);
                R(g, 0, GROUND + 17, LARGEUR, camY + vh - GROUND, "#161d20");
            }
            for (const q of world.niveau.plateformes) {
                if (!vu(q.x, q.y, q.w)) continue;
                poutre(g, q.x, q.y, q.w);
                if (q.palier && !world.unlocked.has(q.porte)) for (let x = 6; x < q.w; x += 24) R(g, x, q.y + 17, 12, 4, "#8a4a48");
            }
        },
        mobile(g, m, t) {
            for (const x of [m.x + 14, m.x + m.w - 16]) for (let y = m.y - 8; y > m.y - 90; y -= 10) R(g, x, y, 2, 6, "#5b5546");
            rouage(g, m.x + m.w / 2, m.y + 24, 11, m.frozen > 0 ? 0 : t * 2 * m.dir, m.frozen > 0 ? "#8fb3ad" : "#8a7048");
            poutre(g, m.x, m.y, m.w);
            if (m.frozen > 0) R(g, m.x, m.y, m.w, 4, "#a8dcd2");
        },
        voile(world) {
            return world.winTimer ? `rgba(255,220,165,${world.winTimer < 0 ? 0.45 : clamp((3.5 - world.winTimer) / 3.5, 0, 1) * 0.45})` : null;
        }
    };

    // src/contenu/actes/acte-4/reglages.js
    var mecanismes = {
        grappin: {saut: -640, portee: 140, corde: [50, 95], cordeRepos: 62, gravite: 900, elan: 3.2, angleMax: 1.35},
        cloches: {gelRouages: 3},
        vent: {calme: 2.6, alerte: 0.9, souffle: 1.7, force: 125, auSol: 0.35},
        cendres: {departSous: 130, vitesse: 30, acceleration: 0.4, vitesseBonus: 14}
    };
    var sonneuse = {
        pv: 56,
        annonceGlas: 2.1,
        annonceGlasRage: 1.75,
        etourdie: 3.6,
        cycle: ["toll", "swing", "toll", "notes"],
        balancier: {hauteur: 350, longueur: 320, amplitude: 1.08, duree: 2.1, rayon: 34},
        heureFigee: {periode: 6, arret: 1.2}
    };

    // src/contenu/actes/acte-4/acte.js
    var parcoursCloche = {...cloche_default, boss: {...cloche_default.boss, reglages: sonneuse}};
    var zoneCourante = (world) => world.niveau.zones[world.point + 1] ?? world.niveau.zones.at(-1);
    var compter = (world) => {
        const fragments = world.niveau.objets.filter((o) => o.genre === "fragment");
        return [fragments.filter((o) => world.collected.has(o.id)).length, fragments.length];
    };
    var acte_default2 = assembler({
        id: "acte-4",
        titre: "Acte IV",
        parcours: [rouages_default, vents_default, cendres_default, parcoursCloche],
        quetes: quetes_default2,
        textes: textes_fr_default2,
        decor: decor_default2,
        reglages: mecanismes,
        largeur: 720,
        systemes: ["rouages", "cloches", "grappin", "vent", "trappes", "cendres", "brasiers", "aube"],
        chronoActif: (world) => !world.winTimer,
        modes: {
            aventure: {
                depart: {x: 90, y: 380},
                dagues: 15,
                pouvoirs: POUVOIRS,
                // les pouvoirs des trois premiers actes
                intro: ["Un glas retentit. Gravissez le beffroi et retrouvez les trois fragments.", 4],
                entree: {libelle: "Gravir le beffroi", note: "Acte IV ↗︎"},
                record: "acte IV",
                sauvegarde: true
            }
        },
        // pendant le combat, léger recul sur les écrans étroits
        cadrage: (world, {echelle, largeur}) => world.boss ? Math.min(echelle, largeur / 560) : echelle,
        // La caméra monte avec le héros ; au combat elle cadre l'arène
        camera(world, {vw, vh}) {
            const p = world.player, b = world.boss, L = world.niveau.largeur, sol = world.niveau.boss.y;
            const focus = b && !world.bossDead ? (p.x + p.w / 2) * 0.65 + (b.x + b.w / 2) * 0.35 : p.x + p.w / 2;
            const x = vw >= L ? (L - vw) / 2 : clamp(focus - vw / 2, -12, L + 12 - vw);
            const y = b ? sol + 80 - vh : Math.min(GROUND + 80 - vh, p.y + p.h / 2 - vh * 0.58);
            return {x, y, douceurX: 0.12, douceurY: 0.1};
        },
        hud(world) {
            const p = world.player, b = world.boss, zone = zoneCourante(world), O = textes_fr_default2.objectif;
            let objectif;
            if (world.greatBell) objectif = world.winTimer ? O.victoire : O.sonner;
            else if (b) objectif = b.state === "stunned" ? O.vulnerable : O.boss;
            else objectif = world.collected.has(`fragment.${zone.id}`) ? O.monter(zone.nom) : O.chercher(zone.nom);
            return {
                acte: textes_fr_default2.acte,
                pause: `Acte IV · ${zone.nom}`,
                compteur: textes_fr_default2.compteur(...compter(world)),
                barre: b ? b.hp / b.maxHp : clamp((GROUND - (p.y + p.h)) / (GROUND - world.niveau.boss.y), 0, 1),
                barreLabel: b ? textes_fr_default2.barreBoss : textes_fr_default2.barreProgression,
                objectif
            };
        },
        bilan: (world) => ["Fragments", compter(world).join(" sur ")]
    });

    // src/contenu/campagne.js
    var campagne_default = [acte_default, acte_default2];

    // src/moteur/entrees.js
    function creerEntrees() {
        return {
            held: {left: false, right: false, jump: false, whip: false, dagger: false, dash: false},
            pressed: {},
            sources: {},
            // une action reste active tant qu'une touche ou un doigt la maintient
            set(action, source, down) {
                const set = this.sources[action] || (this.sources[action] = /* @__PURE__ */ new Set());
                if (down) {
                    if (!set.size) this.pressed[action] = true;
                    set.add(source);
                } else set.delete(source);
                this.held[action] = set.size > 0;
            },
            take(action) {
                const p = !!this.pressed[action];
                this.pressed[action] = false;
                return p;
            },
            clear() {
                this.pressed = {};
                for (const k in this.sources) {
                    this.sources[k].clear();
                    this.held[k] = false;
                }
            }
        };
    }

    var KEYMAP = {
        ArrowLeft: "left",
        KeyA: "left",
        ArrowRight: "right",
        KeyD: "right",
        Space: "jump",
        ArrowUp: "jump",
        KeyW: "jump",
        KeyJ: "whip",
        KeyX: "whip",
        KeyK: "dagger",
        KeyC: "dagger",
        ShiftLeft: "dash",
        ShiftRight: "dash",
        KeyL: "dash"
    };

    // src/moteur/evenements.js
    function creerBus() {
        const ecouteurs = /* @__PURE__ */ new Map();
        return {
            on(nom, fn) {
                if (!ecouteurs.has(nom)) ecouteurs.set(nom, /* @__PURE__ */ new Set());
                ecouteurs.get(nom).add(fn);
                return () => ecouteurs.get(nom).delete(fn);
            },
            emit(nom, donnees) {
                for (const fn of ecouteurs.get(nom) || []) fn(donnees);
            }
        };
    }

    // src/moteur/camera.js
    function creerCamera() {
        return {x: 0, y: 0, recaler: true};
    }

    function suivre(camera, cible2, douceurX = 0.12, douceurY = 0.1) {
        if (camera.recaler) {
            camera.x = cible2.x;
            camera.y = cible2.y;
            camera.recaler = false;
            return;
        }
        camera.x += (cible2.x - camera.x) * douceurX;
        camera.y += (cible2.y - camera.y) * douceurY;
    }

    // src/moteur/sauvegarde.js
    var VERSION = 2;
    var CLE = "noctis.sauvegarde";
    var ANCIENS = {
        "noctis.best": "actes-1-3.aventure",
        "noctis.bestDuel": "actes-1-3.duel",
        "noctis.bestActe4": "acte-4.aventure"
    };
    var MIGRATIONS = {};
    var vide = () => ({version: VERSION, records: {}, termines: [], reprise: null});

    function creerSauvegarde(stockage = globalThisStorage()) {
        let memoire = null, verrouillee = false;
        const brut = (cle) => {
            try {
                return stockage.getItem(cle);
            } catch {
                return null;
            }
        };
        const charger = () => {
            const texte = brut(CLE);
            if (texte) {
                try {
                    let d2 = JSON.parse(texte);
                    if (d2.version > VERSION) {
                        verrouillee = true;
                        return vide();
                    }
                    while (d2.version < VERSION && MIGRATIONS[d2.version]) d2 = MIGRATIONS[d2.version](d2);
                    if (d2.version === VERSION) return {...vide(), ...d2};
                } catch {
                }
                return vide();
            }
            const d = vide();
            for (const [ancien, cle] of Object.entries(ANCIENS)) {
                const t = parseFloat(brut(ancien));
                if (t >= 0) d.records[cle] = t;
            }
            return d;
        };
        const donnees = () => memoire || (memoire = charger());
        const ecrire = () => {
            if (verrouillee) return;
            try {
                stockage.setItem(CLE, JSON.stringify(donnees()));
            } catch {
            }
        };
        return {
            lire: donnees,
            // renvoie true si le temps est un nouveau record
            record(cle, temps) {
                if (donnees().records[cle] <= temps) return false;
                donnees().records[cle] = temps;
                ecrire();
                return true;
            },
            reprise: () => donnees().reprise,
            enregistrerReprise(etat) {
                donnees().reprise = etat;
                ecrire();
            },
            // le temps et les chutes de la partie en cours restent comptés même si l'on quitte entre deux brasiers
            majBilan(temps, chutes) {
                const r = donnees().reprise;
                if (!r) return;
                Object.assign(r, {temps, chutes});
                ecrire();
            },
            // un acte gagné en partie « sauvegardée » n'a plus de point de reprise
            terminer(niveau) {
                const d = donnees();
                if (!d.termines.includes(niveau)) d.termines.push(niveau);
                if (d.reprise?.niveau === niveau) d.reprise = null;
                ecrire();
            }
        };
    }

    function globalThisStorage() {
        try {
            return globalThis.localStorage;
        } catch {
            return null;
        }
    }

    // src/moteur/boucle.js
    function demarrerBoucle({enCours, simuler, apresImage, rendre, mesure}) {
        let dernier = 0, reste = 0, images = 0, duree = 0, horloge = 0;
        const image = (maintenant) => {
            const dt = dernier ? Math.min(0.1, (maintenant - dernier) / 1e3) : STEP;
            dernier = maintenant;
            horloge += dt;
            images++;
            duree += dt;
            if (duree >= 0.5) {
                mesure(Math.round(images / duree));
                images = 0;
                duree = 0;
            }
            if (enCours()) {
                reste += dt;
                while (reste >= STEP && enCours()) {
                    simuler(STEP);
                    reste -= STEP;
                }
                apresImage(dt);
            } else reste = 0;
            rendre(horloge);
            requestAnimationFrame(image);
        };
        requestAnimationFrame(image);
        return {
            reprendre() {
                dernier = 0;
            }
        };
    }

    // src/moteur/son.js
    var Sound = {
        on: false,
        ctx: null,
        master: null,
        noiseBuf: null,
        timer: null,
        step: 0,
        nextTime: 0,
        mood: "calm",
        enable(on) {
            this.on = on;
            if (on) {
                try {
                    if (!this.ctx) {
                        const AC = window.AudioContext || window.webkitAudioContext;
                        this.ctx = new AC();
                        this.master = this.ctx.createGain();
                        this.master.connect(this.ctx.destination);
                        this.noiseBuf = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
                        const d = this.noiseBuf.getChannelData(0);
                        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
                    }
                    this.ctx.resume();
                    this.master.gain.value = 0.5;
                    this.nextTime = this.ctx.currentTime + 0.1;
                    if (!this.timer) this.timer = setInterval(() => this.schedule(), 60);
                } catch {
                    this.on = false;
                }
            } else if (this.ctx) {
                this.master.gain.value = 0;
                clearInterval(this.timer);
                this.timer = null;
            }
            return this.on;
        },
        tone(freq, dur, {type = "square", vol = 0.15, slide = 0, at = 0, attack = 5e-3} = {}) {
            if (!this.on || !this.ctx) return;
            const t = at || this.ctx.currentTime;
            const o = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            o.type = type;
            o.frequency.setValueAtTime(freq, t);
            if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
            g.gain.setValueAtTime(1e-4, t);
            g.gain.exponentialRampToValueAtTime(vol, t + attack);
            g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
            o.connect(g).connect(this.master);
            o.start(t);
            o.stop(t + dur + 0.02);
        },
        noise(dur, {vol = 0.2, freq = 1200, q = 1, slide = 0} = {}) {
            if (!this.on || !this.ctx) return;
            const t = this.ctx.currentTime;
            const s = this.ctx.createBufferSource();
            const f = this.ctx.createBiquadFilter();
            const g = this.ctx.createGain();
            s.buffer = this.noiseBuf;
            f.type = "bandpass";
            f.frequency.setValueAtTime(freq, t);
            if (slide) f.frequency.exponentialRampToValueAtTime(Math.max(60, freq + slide), t + dur);
            f.Q.value = q;
            g.gain.setValueAtTime(vol, t);
            g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
            s.connect(f).connect(g).connect(this.master);
            s.start(t);
            s.stop(t + dur);
        },
        play(name, {freq = 440, vol = 0.14} = {}) {
            switch (name) {
                case "cloche":
                    this.bell(freq, vol);
                    break;
                case "glas":
                    this.bell(130, 0.32);
                    break;
                case "parade":
                    this.tone(1250, 0.12, {type: "square", vol: 0.08, slide: -500});
                    this.noise(0.08, {freq: 3500, vol: 0.2});
                    break;
                case "crochet":
                    this.noise(0.1, {freq: 2600, vol: 0.2, q: 3});
                    this.tone(700, 0.1, {type: "triangle", vol: 0.1});
                    break;
                case "rafale":
                    this.noise(1.6, {freq: 350, slide: 500, vol: 0.16, q: 0.8});
                    break;
                case "jump":
                    this.tone(220, 0.14, {slide: 180, vol: 0.07});
                    break;
                case "jump2":
                    this.tone(330, 0.16, {slide: 260, vol: 0.07});
                    break;
                case "whip":
                    this.noise(0.16, {freq: 700, slide: 3200, vol: 0.25, q: 2});
                    break;
                case "dagger":
                    this.tone(900, 0.09, {type: "sawtooth", slide: -400, vol: 0.06});
                    break;
                case "dash":
                    this.noise(0.2, {freq: 400, slide: 900, vol: 0.18});
                    break;
                case "hit":
                    this.noise(0.1, {freq: 1800, vol: 0.3});
                    this.tone(160, 0.1, {slide: -80});
                    break;
                case "hurt":
                    this.tone(300, 0.3, {type: "sawtooth", slide: -220, vol: 0.2});
                    break;
                case "kill":
                    this.noise(0.3, {freq: 600, slide: -450, vol: 0.28});
                    break;
                case "pickup":
                    [660, 880, 1320].forEach((f, i) => this.tone(f, 0.14, {
                        type: "triangle",
                        at: this.ctx && this.ctx.currentTime + i * 0.06
                    }));
                    break;
                case "relic":
                    [440, 554, 659, 880, 1109].forEach((f, i) => this.tone(f, 0.4, {
                        type: "triangle",
                        at: this.ctx && this.ctx.currentTime + i * 0.1
                    }));
                    break;
                case "brazier":
                    this.noise(0.8, {freq: 300, slide: 700, vol: 0.2});
                    this.tone(220, 0.7, {type: "triangle", slide: 220});
                    break;
                case "gate":
                    this.noise(1.2, {freq: 160, vol: 0.4});
                    break;
                case "slam":
                    this.noise(0.45, {freq: 130, vol: 0.55});
                    this.tone(70, 0.4, {type: "sine", slide: -30, vol: 0.35});
                    break;
                case "warn":
                    this.tone(520, 0.12, {type: "sawtooth", vol: 0.07});
                    break;
                case "fire":
                    this.noise(0.3, {freq: 900, slide: -500, vol: 0.15});
                    break;
            }
        },
        bell(freq, vol) {
            this.tone(freq, 1.5, {type: "sine", vol});
            this.tone(freq * 2.76, 0.7, {type: "sine", vol: vol * 0.45});
            this.tone(freq * 0.5, 1.8, {type: "triangle", vol: vol * 0.5});
        },
        // Boucle originale en ré mineur : basse, arpèges, nappe d'orgue
        schedule() {
            if (!this.on || !this.ctx) return;
            const boss = this.mood === "boss";
            const len = boss ? 0.15 : 0.24;
            if (this.nextTime < this.ctx.currentTime) this.nextTime = this.ctx.currentTime + 0.05;
            const chords = [[146.8, 174.6, 220], [116.5, 146.8, 174.6], [98, 116.5, 146.8], [110, 138.6, 164.8]];
            const arp = [0, 1, 2, 1, 0, 2, 1, 2];
            while (this.nextTime < this.ctx.currentTime + 0.2) {
                const i = this.step % 8;
                const chord = chords[Math.floor(this.step / 8) % 4];
                const at = this.nextTime;
                if (i === 0) {
                    chord.forEach((f) => this.tone(f, len * 8, {type: "triangle", vol: 0.035, at, attack: 0.4}));
                    this.tone(chord[0] / 2, len * 7, {type: "sine", vol: 0.12, at, attack: 0.05});
                }
                if (boss && i % 2 === 0) this.tone(chord[0] / 2, len * 1.4, {type: "sawtooth", vol: 0.045, at});
                this.tone(chord[arp[i]] * (this.step % 32 >= 16 ? 4 : 2), len * 0.9, {
                    type: boss ? "square" : "triangle",
                    vol: boss ? 0.022 : 0.03,
                    at
                });
                this.nextTime += len;
                this.step++;
            }
        }
    };

    // src/gameplay/textes.fr.js
    var textes_fr_default3 = {
        plusDeDagues: "Plus de dagues. Brisez les chandeliers.",
        pieux: "Les pieux vous ont mordu.",
        potion: "Potion écarlate : vie restaurée.",
        daguesReprises: "Vous reprenez vos dagues.",
        daguesVolees: (n) => `Un corbeau vous vole ${n} dague${n > 1 ? "s" : ""}. Abattez-le !`,
        rouagesFiges: "Les rouages se figent."
    };

    // src/gameplay/heros/deplacement.js
    var Deplacement = {
        // Un système peut prendre la main sur le héros (le grappin par exemple)
        moveHero(dt) {
            if (this.systems.some((s) => s.controlerHeros?.(this, dt))) return;
            const p = this.player, input = this.input;
            const held = input.held.jump;
            if (p.boost) input.held.jump = true;
            this.updatePlayer(dt);
            input.held.jump = held;
            if (p.ground || p.vy >= 0) p.boost = false;
        },
        updatePlayer(dt) {
            const p = this.player, input = this.input, dir = (input.held.right ? 1 : 0) - (input.held.left ? 1 : 0);
            p.inv = Math.max(0, p.inv - dt);
            p.stun = Math.max(0, p.stun - dt);
            p.dashCd = Math.max(0, p.dashCd - dt);
            p.throwCd = Math.max(0, p.throwCd - dt);
            p.coyote = p.ground ? 0.09 : Math.max(0, p.coyote - dt);
            p.buffer = Math.max(0, p.buffer - dt);
            if (input.take("jump")) p.buffer = 0.12;
            if (p.ground && p.rider) p.x += p.rider.dx;
            const wantDash = input.take("dash"), wantWhip = input.take("whip"), wantDagger = input.take("dagger");
            if (p.stun <= 0) {
                if (dir && p.attack <= 0 && p.dash <= 0) p.face = dir;
                if (wantDash && p.dashCd <= 0 && (p.ground || p.airDash)) {
                    if (dir) p.face = dir;
                    p.dash = 0.2;
                    p.dashCd = delaiEsquive(this);
                    p.inv = Math.max(p.inv, 0.3);
                    p.attack = 0;
                    if (!p.ground) p.airDash = false;
                    this.sound("dash");
                }
                if (wantWhip && p.attack <= 0 && p.dash <= 0) {
                    if (dir) p.face = dir;
                    p.attack = p.attackDur;
                    p.attackTime = 0;
                    p.hits = /* @__PURE__ */ new Set();
                    this.sound("whip");
                }
                if (wantDagger && p.throwCd <= 0) {
                    if (p.daggers > 0) {
                        p.daggers--;
                        p.throwCd = 0.28;
                        this.sound("dagger");
                        this.daggersFlying.push({
                            x: p.x + (p.face > 0 ? p.w : -18),
                            y: p.y + 15,
                            w: 18,
                            h: 6,
                            vx: 540 * p.face,
                            life: 0.85
                        });
                    } else this.say("plusDeDagues");
                }
                const target = dir * 190;
                p.vx = p.attack > 0 && p.ground ? 0 : target;
                if (p.buffer > 0 && p.dash <= 0) {
                    if (p.coyote > 0) {
                        p.vy = -525;
                        p.jumps = 1;
                        p.buffer = 0;
                        p.coyote = 0;
                        p.ground = false;
                        this.sound("jump");
                        this.burst(p.x + p.w / 2, p.y + p.h, "#7c8c84", 5, 60);
                    } else if (p.jumps < 2) {
                        p.vy = -475;
                        p.jumps = 2;
                        p.buffer = 0;
                        this.sound("jump2");
                        this.burst(p.x + p.w / 2, p.y + p.h, "#c9b68a", 9, 90, 80);
                    }
                }
                if (!input.held.jump && p.vy < -190) p.vy = -190;
            }
            if (p.attack > 0) {
                p.attack -= dt;
                p.attackTime += dt;
                const k = p.attackTime / p.attackDur;
                if (k > 0.34 && k < 0.78) {
                    const len = porteeFouet(this);
                    this.strike({
                        x: p.face > 0 ? p.x + p.w - 2 : p.x + 2 - len,
                        y: p.y + 7,
                        w: len,
                        h: 26
                    }, degats(this), p.hits);
                }
            }
            if (p.dash > 0) {
                p.dash -= dt;
                p.vx = 500 * p.face;
                p.vy = 0;
                this.particles.push({
                    x: p.x + p.w / 2,
                    y: p.y + rand(8, 38),
                    vx: -p.face * 30,
                    vy: 0,
                    life: 0.2,
                    color: "#8fb3ad",
                    size: 5,
                    grav: 0
                });
            } else p.vy = Math.min(p.vy + GRAVITY * dt, 720);
            const prevBottom = p.y + p.h;
            p.x += p.vx * dt;
            const limites = {min: 0, max: this.niveau.largeur - p.w};
            if (this.arenaLocked) {
                const a = this.niveau.boss.arene;
                limites.min = a.left;
                limites.max = a.right - p.w;
            } else this.hook("limiterHeros", limites);
            p.x = clamp(p.x, limites.min, limites.max);
            p.y += p.vy * dt;
            const bottom = p.y + p.h;
            p.ground = false;
            p.rider = null;
            if (p.vy >= 0) {
                const land = (x, y, w) => p.x + p.w > x + 2 && p.x < x + w - 2 && prevBottom <= y + 1 && bottom >= y;
                const set = (y) => {
                    p.y = y - p.h;
                    p.vy = 0;
                    p.ground = true;
                    p.jumps = 0;
                    p.airDash = true;
                };
                for (const q of this.niveau.plateformes) if (!p.ground && land(q.x, q.y, q.w)) set(q.y);
                for (const m of this.movers) if (!p.ground && land(m.x, m.y, m.w)) {
                    set(m.y);
                    p.rider = m;
                }
                for (const {de, a} of this.niveau.sols) if (!p.ground && land(de, GROUND, a - de)) {
                    set(GROUND);
                    p.safeX = clamp(p.x, de + 24, a - p.w - 24);
                }
            }
            if (!p.ground && p.jumps === 0 && p.coyote <= 0) p.jumps = 1;
            if (p.y > GROUND + 45) {
                this.hurt(1, p.x, true);
                if (!p.dead) {
                    Object.assign(p, {x: p.safeX, y: GROUND - p.h, vx: 0, vy: 0, dash: 0, inv: 1.4, ground: true});
                    this.say("pieux");
                }
            }
        }
    };

    // src/gameplay/ennemis/squelette.js
    var squelette_default = {
        stats: {w: 22, h: 46, hp: 2, souls: 100},
        maj(world, e, dt, {dx, dy}) {
            const sol = world.niveau.sols.find(({de, a}) => e.ox >= de && e.ox <= a);
            const sees = Math.abs(dx) < 260 && Math.abs(dy) < 70;
            let v = 0;
            if (sees) {
                e.face = Math.sign(dx) || 1;
                v = Math.abs(dx) > 14 ? e.face * 62 : 0;
            } else {
                if (e.x > e.ox + 70) e.face = -1;
                else if (e.x < e.ox - 70) e.face = 1;
                v = e.face * 34;
            }
            if (e.lanceur && e.cd <= 0 && Math.abs(dx) < 330 && Math.abs(dx) > 90) {
                e.cd = 2.6;
                e.throwing = 0.35;
                e.face = Math.sign(dx);
                world.shots.push({
                    kind: "os",
                    x: e.x + e.w / 2,
                    y: e.y + 6,
                    vx: clamp(dx * 0.95, -270, 270),
                    vy: -390,
                    g: 850,
                    r: 6
                });
            }
            if (e.throwing > 0) v = 0;
            const nx = clamp(e.x + v * dt, sol.de + 2, sol.a - e.w - 2);
            e.moving = Math.abs(nx - e.x) > 0.1;
            e.x = nx;
        },
        dessiner(g, e, t) {
            const s = Math.sin(t * 9 + e.seed) * (e.moving ? 4 : 0), bone = "#c9cdbf", dim = "#98a39c";
            R(g, -6 - s, -15, 4, 13, dim);
            R(g, 3 + s, -15, 4, 13, bone);
            R(g, -8 - s, -3, 7, 3, dim);
            R(g, 2 + s, -3, 7, 3, bone);
            R(g, -7, -18, 14, 4, bone);
            R(g, -1, -32, 3, 15, dim);
            for (let y = -31; y < -19; y += 4) R(g, -8, y, 17, 2, bone);
            R(g, -7, -45, 15, 12, bone);
            R(g, -4, -33, 10, 3, dim);
            R(g, -1, -41, 4, 4, "#14181c");
            R(g, 5, -41, 3, 4, "#14181c");
            const raise = e.throwing > 0 ? -12 : 0;
            R(g, 4, -29 + raise, 12, 3, bone);
            R(g, 15, -40 + raise, 3, 36, "#aeb9c4");
            R(g, 10, -28 + raise, 12, 3, "#b49a6c");
        }
    };

    // src/gameplay/ennemis/chauve-souris.js
    var chauve_souris_default = {
        stats: {w: 28, h: 22, hp: 1, souls: 80},
        maj(world, e, dt, {dx, dy, dist}) {
            if (e.state === "idle") {
                e.x = lerp(e.x, e.ox + Math.sin(world.t * 1.3 + e.seed) * 45, dt * 2);
                e.y = lerp(e.y, e.oy + Math.sin(world.t * 3 + e.seed) * 12, dt * 3);
                if (e.cd <= 0 && dist < 240) {
                    e.state = "dive";
                    e.cd = 1.1;
                    const k = 215 / (dist || 1);
                    e.vx = dx * k;
                    e.vy = dy * k;
                }
            } else {
                e.x += e.vx * dt;
                e.y = Math.min(e.y + e.vy * dt, GROUND - e.h - 4);
                e.vy -= 90 * dt;
                if (e.cd <= 0) {
                    e.state = "idle";
                    e.cd = 1.5;
                }
            }
        },
        dessiner(g, e, t) {
            const f = Math.sin(t * 17 + e.seed) * 9;
            for (const d of [-1, 1]) poly(g, [d * 4, -12, d * 18, -19 - f, d * 30, -10 - f * 0.7, d * 21, -10 - f * 0.4, d * 17, -3 - f * 0.3, d * 11, -9, d * 7, -3], "#758a96");
            R(g, -6, -17, 12, 14, "#3d4c58");
            R(g, -6, -22, 3, 6, "#3d4c58");
            R(g, 3, -22, 3, 6, "#3d4c58");
            R(g, -4, -14, 2, 2, "#ff8a70");
            R(g, 2, -14, 2, 2, "#ff8a70");
        }
    };

    // src/gameplay/ennemis/spectre.js
    var spectre_default = {
        stats: {w: 28, h: 44, hp: 3, souls: 150},
        eclats: "#b4d2e0",
        maj(world, e, dt, {dx, dy, dist}) {
            e.face = Math.sign(dx) || 1;
            const near = dist < 320;
            const tx = near ? dx / (dist || 1) * 58 : (e.ox - e.x) * 0.8,
                ty = near ? dy / (dist || 1) * 48 : (e.oy - e.y) * 0.8;
            e.x += tx * dt;
            e.y += (ty + Math.sin(world.t * 2.5 + e.seed) * 18) * dt;
        },
        dessiner(g, e, t) {
            g.globalAlpha *= 0.72 + Math.sin(t * 3 + e.seed) * 0.12;
            glow(g, 0, -24, 34, "150,200,230", 0.25);
            const wave = (i) => Math.sin(t * 7 + i * 1.7 + e.seed) * 3;
            poly(g, [-13, -34, -7, -46, 5, -47, 13, -36, 15, -6 + wave(0), 8, -13, 3, -2 + wave(1), -3, -12, -9, -1 + wave(2), -17, -8 + wave(3)], "#b4d2e0");
            R(g, -4, -39, 13, 12, "#1a2638");
            R(g, -1, -35, 3, 3, "#e8f8ff");
            R(g, 5, -35, 3, 3, "#e8f8ff");
            R(g, 8, -24, 12, 3, "#b4d2e0");
        }
    };

    // src/gameplay/ennemis/gargouille.js
    var gargouille_default = {
        stats: {w: 32, h: 46, hp: 3, souls: 200},
        recul: false,
        maj(world, e, dt, {dx, dist, px, py}) {
            e.face = Math.sign(dx) || 1;
            if (e.charge > 0) {
                e.charge -= dt;
                if (e.charge <= 0) {
                    const ox = e.x + e.w / 2 + e.face * 16, oy = e.y + 12, d = Math.hypot(px - ox, py - oy) || 1;
                    world.shots.push({
                        kind: "feu",
                        x: ox,
                        y: oy,
                        vx: (px - ox) / d * 205,
                        vy: (py - oy) / d * 205,
                        g: 0,
                        r: 7
                    });
                    world.sound("fire");
                    e.cd = 2.2;
                }
            } else if (e.cd <= 0 && dist < 370) e.charge = 0.6;
        },
        dessiner(g, e) {
            const charge = e.charge > 0;
            R(g, -18, -8, 36, 8, "#4a5560");
            R(g, -14, -11, 28, 4, "#5d6a74");
            poly(g, [-7, -34, -26, -52, -22, -30, -26, -20, -9, -21], "#55616d");
            R(g, -11, -34, 22, 24, "#6f7d86");
            R(g, -11, -34, 8, 24, "#58656f");
            R(g, -2, -46, 18, 15, "#7b8991");
            poly(g, [0, -45, -4, -57, 6, -46], "#8d9ba0");
            poly(g, [11, -45, 16, -56, 15, -42], "#8d9ba0");
            R(g, 7, -41, 4, 3, charge ? "#ffd27a" : "#c4545a");
            R(g, 9, -35, 9, 3, charge ? "#ff8a3c" : "#2a323a");
            R(g, 5, -16, 12, 5, "#7b8991");
            if (charge) glow(g, 14, -34, 22, "255,140,60", 0.55);
        }
    };

    // src/gameplay/ennemis/automate.js
    var automate_default = {
        stats: {w: 28, h: 48, hp: 4, souls: 220, vitesse: 45, delaiDemiTour: 0.7},
        porteeY: 600,
        pare(world, e) {
            const p = world.player;
            if (Math.sign(p.x + p.w / 2 - (e.x + e.w / 2)) !== e.face) return false;
            world.sound("parade");
            world.burst(e.x + e.w / 2 + e.face * 14, e.y + 24, "#ffe3a0", 8, 140);
            return true;
        },
        maj(world, e, dt, {dx}) {
            const p = world.player;
            const sees = Math.abs(dx) < 260 && Math.abs(p.y + p.h - (e.y + e.h)) < 60;
            let wanted = e.face;
            if (sees) wanted = Math.sign(dx) || e.face;
            else if (e.x + e.w / 2 >= e.max) wanted = -1;
            else if (e.x + e.w / 2 <= e.min) wanted = 1;
            if (wanted !== e.face) {
                e.turn += dt;
                if (e.turn >= e.delaiDemiTour) {
                    e.face = wanted;
                    e.turn = 0;
                }
                e.moving = false;
                return;
            }
            e.turn = 0;
            const nx = clamp(e.x + e.face * e.vitesse * dt, e.min - e.w / 2, e.max - e.w / 2);
            e.moving = Math.abs(nx - e.x) > 0.1;
            e.x = nx;
        },
        dessiner(g, e, t) {
            const s = e.moving ? Math.sin(t * 8) * 3 : 0;
            R(g, -9 - s, -14, 6, 14, "#5b5148");
            R(g, 3 + s, -14, 6, 14, "#756858");
            R(g, -12, -36, 23, 23, "#8a7048");
            R(g, -12, -36, 7, 23, "#6a553a");
            rouage(g, -2, -25, 6, t * 3, "#d3a96a");
            R(g, -8, -48, 16, 12, "#a08555");
            R(g, 1, -44, 6, 3, e.turn > 0 ? "#ff8a70" : "#a8dcd2");
            rouage(g, -13, -30, 7, -t * 4, "#6c747a");
            R(g, 10, -42, 7, 36, "#9aa7ad");
            R(g, 12, -40, 3, 32, "#d0dade");
            R(g, 10, -26, 7, 4, "#d3a96a");
        }
    };

    // src/gameplay/ennemis/corbeau.js
    var corbeau_default = {
        stats: {w: 28, h: 20, hp: 2, souls: 120, vitesse: 190, vol: 3},
        porteeY: 600,
        contact: false,
        // le contact est un vol, géré ci-dessous
        maj(world, e, dt, {dx, dy, dist}) {
            const p = world.player, d = dist || 1;
            e.face = Math.sign(e.state === "flee" ? e.vx : dx) || 1;
            if (e.state === "idle") {
                e.x = lerp(e.x, e.ox + Math.sin(world.t * 1.1 + e.seed) * 60, dt * 1.5);
                e.y = lerp(e.y, e.oy + Math.sin(world.t * 2.4 + e.seed) * 10, dt * 1.5);
                if (e.cd <= 0 && d < 260) {
                    e.state = "swoop";
                    e.cd = 1.8;
                    world.sound("warn");
                }
            } else if (e.state === "swoop") {
                e.vx = lerp(e.vx, dx / d * e.vitesse, dt * 4);
                e.vy = lerp(e.vy, dy / d * e.vitesse, dt * 4);
                e.x += e.vx * dt;
                e.y += e.vy * dt;
                if (e.cd <= 0) {
                    e.state = "idle";
                    e.cd = 2;
                }
            } else {
                e.x = clamp(e.x + e.vx * dt, 10, world.niveau.largeur - 40);
                e.y += e.vy * dt;
                if (e.cd <= 0) {
                    e.state = "idle";
                    e.cd = 3;
                }
            }
            if (!overlap(p, e) || p.inv > 0 || p.dash > 0 || e.state !== "swoop") return;
            if (p.daggers > 0) {
                const n = Math.min(e.vol, p.daggers);
                p.daggers -= n;
                e.loot += n;
                world.sound("dagger");
                world.say("daguesVolees", 2.4, n);
            } else world.hurt(1, e.x + e.w / 2);
            Object.assign(e, {state: "flee", cd: 1.6, vx: (dx > 0 ? -1 : 1) * 120, vy: -90});
        },
        mort(world, e) {
            if (!e.loot) return;
            world.player.daggers = Math.min(daguesMax(world), world.player.daggers + e.loot);
            world.say("daguesReprises", 1.6);
            e.loot = 0;
        },
        dessiner(g, e, t) {
            const f = Math.sin(t * 15 + e.seed) * 8;
            poly(g, [-3, -12, -17, -18 - f, -26, -9 - f * 0.6, -13, -7, -4, -5], "#2b2b3a");
            poly(g, [-2, -12, 6, -23 - f, 14, -19 - f * 0.6, 6, -8], "#3a3a4e");
            R(g, -9, -13, 18, 9, "#34344a");
            R(g, 6, -18, 9, 8, "#45455e");
            poly(g, [15, -16, 23, -13, 15, -11], "#d3a96a");
            R(g, 10, -16, 3, 2, "#ffe3a0");
            poly(g, [-9, -9, -19, -3, -8, -5], "#2b2b3a");
            if (e.loot) {
                R(g, 18, -10, 2, 10, "#d5e2ea");
                R(g, 16, -3, 6, 2, "#b49a6c");
            }
        }
    };

    // src/gameplay/ennemis/index.js
    var ENNEMIS = {
        squelette: squelette_default,
        "chauve-souris": chauve_souris_default,
        spectre: spectre_default,
        gargouille: gargouille_default,
        automate: automate_default,
        corbeau: corbeau_default
    };

    function creerEnnemis(definitions) {
        return definitions.map((def, i) => {
            const {stats} = ENNEMIS[def.type], x = def.x - stats.w / 2, y = def.y - stats.h;
            return {
                ...stats,
                ...def,
                x,
                y,
                ox: x,
                oy: y,
                vx: 0,
                vy: 0,
                face: -1,
                seed: i * 1.7,
                cd: 1 + i % 3 * 0.5,
                charge: 0,
                throwing: 0,
                flash: 0,
                state: "idle",
                turn: 0,
                loot: 0
            };
        });
    }

    function majEnnemis(world, dt) {
        const p = world.player, px = p.x + p.w / 2, py = p.y + p.h / 2;
        for (const e of world.enemies) {
            if (e.hp <= 0) continue;
            const type = ENNEMIS[e.type];
            const dx = px - (e.x + e.w / 2), dy = py - (e.y + e.h / 2);
            if (Math.abs(dx) > 750 || Math.abs(e.y - p.y) > (type.porteeY || Infinity)) continue;
            e.flash = Math.max(0, e.flash - dt);
            e.cd -= dt;
            e.throwing = Math.max(0, e.throwing - dt);
            type.maj(world, e, dt, {dx, dy, dist: Math.hypot(dx, dy), px, py});
            if (type.contact !== false && overlap(p, {
                x: e.x + 3,
                y: e.y + 3,
                w: e.w - 6,
                h: e.h - 6
            })) world.hurt(1, e.x + e.w / 2);
        }
    }

    // src/gameplay/boss/commun.js
    function blesser(world, b, dmg, box) {
        b.hp = Math.max(0, b.hp - dmg);
        b.flash = 0.12;
        world.sound("hit");
        world.burst(clamp(box.x + box.w / 2, b.x, b.x + b.w), box.y + box.h / 2, "#ffb45c", 10, 160);
        if (b.hp <= 0) world.killBoss();
    }

    function effondrement(world, b, couleurs) {
        world.shake = 14;
        world.sound("slam");
        world.music("calm");
        for (let i = 0; i < 6; i++) world.burst(b.x + rand(0, b.w), b.y + rand(0, b.h), couleurs[i % 2], 24, 220, 60);
    }

    function changerEtat(world, b, state, timer) {
        Object.assign(b, {state, timer});
        if (state.startsWith("tell")) world.sound("warn");
    }

    // src/gameplay/boss/gardien/dessin.js
    function dessinerGardien(g, b, t) {
        const rage = b.hp < b.maxHp / 2;
        g.save();
        g.translate(Math.round(b.x + b.w / 2), Math.round(b.y + b.h));
        g.scale(b.face, 1);
        glow(g, 0, -55, 90, rage ? "230,70,40" : "150,90,110", rage ? 0.3 : 0.18);
        const s = b.state === "walk" ? Math.sin(t * 7) * 5 : 0;
        const crouch = b.state === "tell-leap" || b.state === "tell-charge" ? 6 : 0;
        poly(g, [-14, -76 + crouch, -48 - Math.sin(t * 3) * 6, -4, -30, -12, -24, -2, -6, -30], "#521d28");
        R(g, -19 - s, -30, 14, 28, "#23242e");
        R(g, 7 + s, -30, 14, 28, "#32323f");
        R(g, -23 - s, -6, 21, 6, "#55505a");
        R(g, 5 + s, -6, 21, 6, "#6a626c");
        g.translate(0, crouch);
        R(g, -23, -70, 46, 42, "#3d3b49");
        R(g, -23, -70, 14, 42, "#2b2a36");
        R(g, -23, -34, 46, 6, "#8a6a42");
        R(g, -4, -60, 14, 14, rage ? "#ff7a3c" : "#a8484a");
        R(g, 0, -56, 6, 6, "#ffd27a");
        R(g, -30, -76, 22, 14, "#57505f");
        R(g, 10, -76, 22, 14, "#6b6270");
        R(g, 10, -76, 22, 3, "#c9a05a");
        R(g, -30, -76, 22, 3, "#c9a05a");
        R(g, -13, -95, 27, 24, "#4c4857");
        R(g, -1, -86, 17, 5, "#0c0a0e");
        R(g, 3, -85, 4, 3, "#ffb45c");
        R(g, 11, -85, 4, 3, "#ffb45c");
        poly(g, [-12, -92, -30, -102, -28, -118, -19, -104, -6, -95], "#c9bfa8");
        poly(g, [11, -94, 29, -104, 27, -120, 19, -106, 6, -96], "#e0d6bc");
        let ang = 0.15;
        if (b.state === "tell-slash") ang = -1.9;
        else if (b.state === "slash") ang = 1.55;
        else if (b.state === "charge" || b.state === "tell-charge") ang = 1.5;
        else if (b.state === "tell-cast" || b.state === "tell-rain") ang = -0.35;
        g.save();
        g.translate(20, -52);
        g.rotate(ang);
        R(g, -3, -58, 5, 92, "#6b5238");
        poly(g, [-3, -58, -20, -66, -22, -82, -3, -76], "#b9c2cc");
        poly(g, [2, -58, 14, -70, 2, -92, -3, -78], "#d9e0e6");
        R(g, -7, -4, 13, 10, "#8a8090");
        g.restore();
        if (b.state === "tell-slash") glow(g, -8, -112, 22, "255,110,80", 0.7);
        if (b.state === "tell-cast" || b.state === "tell-rain") glow(g, 8, -122, 30, "255,150,60", 0.8);
        g.restore();
    }

    // src/gameplay/boss/gardien/index.js
    var VIE = 60;
    var gardien_default = {
        ames: 2e3,
        textes: ["bossApparait", "bossVaincu"],
        ondes: ["#ff9a4c", "#ffe3a0"],
        creer(world, def) {
            return {
                x: def.x,
                y: def.y - 92,
                sol: def.y,
                w: 46,
                h: 92,
                vx: 0,
                vy: 0,
                hp: VIE,
                maxHp: VIE,
                face: -1,
                state: "intro",
                timer: 1.5,
                flash: 0,
                last: ""
            };
        },
        apparaitre(world) {
            world.arenaLocked = true;
            world.music("boss");
            world.sound("gate");
            world.say("bossApparait", 2.6);
        },
        maj(world, b, dt) {
            const p = world.player, arene = world.niveau.boss.arene, sol = b.sol;
            if (b.hp <= 0) return;
            const rage = b.hp < b.maxHp / 2, dx = p.x + p.w / 2 - (b.x + b.w / 2), dist = Math.abs(dx);
            const L = arene.left + 8, Rr = arene.right - b.w - 8;
            b.flash = Math.max(0, b.flash - dt);
            b.timer -= dt;
            const facePlayer = () => {
                b.face = Math.sign(dx) || 1;
            };
            const aller = (state, timer) => changerEtat(world, b, state, timer);
            const recover = (t) => aller("recover", rage ? t * 0.72 : t);
            switch (b.state) {
                case "intro":
                    facePlayer();
                    if (b.timer <= 0) aller("walk", 0.7);
                    break;
                case "walk": {
                    facePlayer();
                    if (dist > 70) b.x = clamp(b.x + b.face * (rage ? 105 : 72) * dt, L, Rr);
                    if (b.timer <= 0 || dist < 75) {
                        const pool = dist < 110 ? ["slash", "slash", "leap"] : ["charge", "leap", "cast", "cast"];
                        if (rage) pool.push("rain", "rain");
                        let pick;
                        do
                            pick = pool[Math.random() * pool.length | 0];
                        while (pick === b.last && Math.random() < 0.75);
                        b.last = pick;
                        aller("tell-" + pick, {
                            slash: 0.55,
                            charge: 0.65,
                            leap: 0.45,
                            cast: 0.6,
                            rain: 0.8
                        }[pick] * (rage ? 0.82 : 1));
                    }
                    break;
                }
                case "recover":
                    if (b.timer <= 0) aller("walk", rand(0.4, 1));
                    break;
                case "tell-slash":
                    if (b.timer <= 0) {
                        aller("slash", 0.2);
                        world.sound("whip");
                    }
                    break;
                case "slash": {
                    const box = {x: b.face > 0 ? b.x + b.w - 6 : b.x - 82, y: b.y + 18, w: 88, h: b.h - 18};
                    if (overlap(p, box)) world.hurt(1, b.x + b.w / 2);
                    if (b.timer <= 0) recover(0.85);
                    break;
                }
                case "tell-charge":
                    if (b.timer <= 0) aller("charge", 1.5);
                    break;
                case "charge": {
                    b.x += b.face * (rage ? 470 : 390) * dt;
                    world.particles.push({
                        x: b.x + b.w / 2,
                        y: sol - 4,
                        vx: -b.face * rand(20, 90),
                        vy: -rand(10, 60),
                        life: 0.35,
                        color: "#a8705a",
                        size: 4,
                        grav: 60
                    });
                    if (b.x <= L || b.x >= Rr || b.timer <= 0) {
                        b.x = clamp(b.x, L, Rr);
                        world.shake = 8;
                        world.sound("slam");
                        recover(1.1);
                    }
                    break;
                }
                case "tell-leap":
                    facePlayer();
                    if (b.timer <= 0) {
                        b.vy = -640;
                        b.vx = clamp(dx / 0.85, -430, 430);
                        aller("leap", 2);
                    }
                    break;
                case "leap":
                    b.vy += GRAVITY * dt;
                    b.y += b.vy * dt;
                    b.x = clamp(b.x + b.vx * dt, L, Rr);
                    if (b.y >= sol - b.h && b.vy > 0) {
                        b.y = sol - b.h;
                        world.shake = 11;
                        world.sound("slam");
                        for (const d of [-1, 1]) world.waves.push({
                            x: b.x + b.w / 2 + d * 28,
                            y: sol - 22,
                            w: 20,
                            h: 22,
                            vx: d * (rage ? 300 : 245),
                            life: 1.7
                        });
                        recover(1);
                    }
                    break;
                case "tell-cast":
                    facePlayer();
                    if (b.timer <= 0) {
                        const n = rage ? 5 : 3, ox = b.x + b.w / 2 + b.face * 16, oy = b.y - 14;
                        for (let i = 0; i < n; i++) {
                            const flight = 0.75 + i * 0.17, tx = p.x + p.w / 2 + (i - (n - 1) / 2) * 34;
                            world.shots.push({
                                kind: "feu",
                                x: ox,
                                y: oy,
                                vx: (tx - ox) / flight,
                                vy: (sol - 24 - oy - 0.5 * 600 * flight * flight) / flight,
                                g: 600,
                                r: 9
                            });
                        }
                        world.sound("fire");
                        recover(1.15);
                    }
                    break;
                case "tell-rain":
                    if (b.timer <= 0) {
                        for (let i = 0; i < 9; i++) {
                            const x = i === 0 ? p.x + p.w / 2 : rand(arene.left + 30, arene.right - 30);
                            world.shots.push({
                                kind: "braise",
                                x,
                                y: sol - 440,
                                vx: 0,
                                vy: 260,
                                g: 160,
                                r: 8,
                                delay: 0.7 + i * 0.13,
                                heavy: true
                            });
                        }
                        world.sound("fire");
                        recover(1.7);
                    }
                    break;
            }
            if (b.state !== "intro" && overlap(p, {
                x: b.x + 8,
                y: b.y + 12,
                w: b.w - 16,
                h: b.h - 12
            })) world.hurt(1, b.x + b.w / 2);
        },
        recevoirCoup(world, b, dmg, box) {
            blesser(world, b, dmg, box);
        },
        surMort(world, b) {
            effondrement(world, b, ["#8a7a82", "#ffb45c"]);
            world.say("bossVaincu", 2.4);
        },
        dessiner(g, world) {
            const b = world.boss;
            if (world.bossDead) return;
            g.save();
            if (b.flash > 0) g.globalAlpha = 0.55;
            dessinerGardien(g, b, world.t);
            g.restore();
        }
    };

    // src/gameplay/systemes/grappin.js
    var reglages = (world) => world.niveau.reglages.grappin;

    function cible(world) {
        const p = world.player, cx = p.x + p.w / 2, cy = p.y + p.h / 2;
        let best = null, dist = reglages(world).portee;
        for (const ring of world.niveau.anneaux) {
            const d = Math.hypot(cx - ring.x, cy - ring.y);
            if (ring.y < cy - 12 && d <= dist) {
                best = ring;
                dist = d;
            }
        }
        return best;
    }

    function accrocher(world) {
        const p = world.player, input = world.input;
        if (!input.pressed.whip || p.stun > 0 || p.dash > 0 || p.dead) return false;
        const ring = cible(world);
        if (!ring) return false;
        input.take("whip");
        input.take("jump");
        const dx = p.x + p.w / 2 - ring.x, dy = p.y + p.h / 2 - ring.y;
        const len = clamp(Math.hypot(dx, dy), ...reglages(world).corde);
        const a = Math.atan2(dx, dy);
        world.swing = {ring, len, a, av: p.vx / len * 0.6};
        Object.assign(p, {attack: 0, ground: false, rider: null, buffer: 0, coyote: 0, boost: false});
        world.sound("crochet");
        return true;
    }

    function lacher(world, elan) {
        const p = world.player;
        world.swing = null;
        Object.assign(p, {
            vy: elan ? reglages(world).saut : 0,
            jumps: 1,
            airDash: true,
            boost: elan,
            coyote: 0,
            buffer: 0
        });
        if (elan) {
            world.sound("jump2");
            world.burst(p.x + p.w / 2, p.y + p.h, "#c9b68a", 8, 90, 80);
        }
    }

    function balancer(world, dt) {
        const s = world.swing, p = world.player, input = world.input, G = reglages(world);
        for (const k of ["inv", "stun", "dashCd", "throwCd"]) p[k] = Math.max(0, p[k] - dt);
        if (input.take("jump")) return lacher(world, true);
        if (input.take("whip")) return lacher(world, false);
        if (input.pressed.dash) return lacher(world, false);
        input.take("dagger");
        const dir = (input.held.right ? 1 : 0) - (input.held.left ? 1 : 0);
        if (dir) p.face = dir;
        s.av += (-(G.gravite / s.len) * Math.sin(s.a) + dir * G.elan) * dt;
        s.av *= 0.99;
        s.a = clamp(s.a + s.av * dt, -G.angleMax, G.angleMax);
        s.len = lerp(s.len, G.cordeRepos, Math.min(1, dt * 3));
        p.x = clamp(s.ring.x + Math.sin(s.a) * s.len - p.w / 2, 0, world.niveau.largeur - p.w);
        p.y = s.ring.y + Math.cos(s.a) * s.len - p.h / 2;
        p.vx = 0;
        p.vy = 0;
        p.ground = false;
    }

    function anneau(g, ring, active, t) {
        for (let y = ring.y - 14; y > ring.y - 74; y -= 9) R(g, ring.x - 1, y, 2, 6, "#6c747a");
        if (active) glow(g, ring.x, ring.y, 30, "240,205,130", 0.55 + Math.sin(t * 10) * 0.15);
        g.strokeStyle = active ? "#ffe3a0" : "#aab4ba";
        g.lineWidth = 4;
        g.beginPath();
        g.arc(ring.x, ring.y, 10, 0, 7);
        g.stroke();
    }

    var grappin_default = {
        reglages: "grappin",
        controlerHeros(world, dt) {
            if (world.swing) {
                balancer(world, dt);
                return true;
            }
            return accrocher(world);
        },
        dessiner(g, world, scene) {
            const portee = world.swing ? world.swing.ring : cible(world);
            for (const r of world.niveau.anneaux) if (scene.vu(r.x - 12, r.y)) anneau(g, r, r === portee, world.t);
            if (portee && !world.swing) {
                g.fillStyle = "#ffe3a0";
                g.font = "13px Lato, sans-serif";
                g.textAlign = "center";
                g.fillText("FOUET", portee.x, portee.y + 28);
            }
        },
        // la lanière tendue vers l'anneau
        dessinerDevant(g, world) {
            const s = world.swing, p = world.player;
            if (!s) return;
            g.strokeStyle = "#ffb45c";
            g.lineWidth = 3;
            g.beginPath();
            g.moveTo(s.ring.x, s.ring.y);
            g.lineTo(p.x + p.w / 2 + p.face * 6, p.y + 14);
            g.stroke();
        }
    };

    // src/gameplay/systemes/rouages.js
    function figer(world, zone, secondes) {
        for (const m of world.movers) if (m.zone === zone) m.frozen = secondes;
    }

    var rouages_default2 = {
        creer(world) {
            world.movers = world.niveau.rouages.map((m) => ({
                ...m,
                x: m.x1,
                y: m.y1,
                dx: 0,
                dy: 0,
                clock: m.phase,
                vu: 0,
                dir: 1,
                frozen: 0
            }));
        },
        avantHeros(world, dt) {
            for (const m of world.movers) {
                const ecoule = world.niveau.horlogeContinue ? world.t - m.vu : dt;
                m.vu = world.t;
                if (m.frozen > 0) {
                    m.frozen -= dt;
                    m.dx = m.dy = 0;
                    continue;
                }
                m.clock += ecoule * m.speed * m.dir;
                const k = 0.5 - 0.5 * Math.cos(m.clock), x = lerp(m.x1, m.x2, k), y = lerp(m.y1, m.y2, k);
                m.dx = x - m.x;
                m.dy = y - m.y;
                m.x = x;
                m.y = y;
            }
            const p = world.player;
            if (p.ground && p.rider) p.y = p.rider.y - p.h;
        },
        dessiner(g, world, scene) {
            for (const m of world.movers) if (scene.vu(m.x, m.y, m.w)) world.niveau.decor.mobile(g, m, world.t);
        }
    };

    // src/gameplay/cloche-dessin.js
    function cloche(g, x, y, scale, angle, lit) {
        g.save();
        g.translate(x, y);
        g.scale(scale, scale);
        if (lit) glow(g, 0, 20, 40, "255,215,130", 0.65);
        g.rotate(angle);
        R(g, -2, -4, 4, 8, "#6c747a");
        poly(g, [-6, 4, 6, 4, 11, 14, 12, 26, 17, 33, -17, 33, -12, 26, -11, 14], lit ? "#f0cf80" : "#a97e45");
        poly(g, [-6, 4, -2, 4, -5, 26, -9, 33, -17, 33, -12, 26, -11, 14], "#7c5a32");
        R(g, -18, 31, 36, 4, "#d3a96a");
        R(g, -3, 35, 6, 5, "#5b4328");
        g.restore();
    }

    // src/gameplay/boss/sonneuse/dessin.js
    function dessinerSonneuse(g, b, t) {
        const stunned = b.state === "stunned", toll = b.state === "tell-toll";
        g.save();
        g.translate(Math.round(b.x + b.w / 2), Math.round(b.y + b.h));
        g.scale(b.face, 1);
        if (!stunned) glow(g, 0, -42, 62, "150,130,230", 0.3);
        const wv = (i) => Math.sin(t * 4 + i) * 4;
        g.translate(0, stunned ? 8 : 0);
        poly(g, [-9, -56, 10, -56, 17, -26, 28 + wv(0), -2, 12, -12, 5, 6 + wv(1), -4, -10, -16, 2 + wv(2), -20, -14, -32 + wv(3), -6, -16, -34], stunned ? "#5a4a58" : "#35274f");
        poly(g, [-9, -56, 0, -56, -6, -12, -20, -14, -16, -34], "#241a38");
        R(g, -7, -53, 15, 4, "#c9b68a");
        R(g, -3, -49, 5, 26, "#8a7048");
        R(g, -11, -76, 22, 20, "#1c1428");
        R(g, -4, -73, 13, 16, "#e4dccb");
        R(g, -1, -68, 3, stunned ? 1 : 3, "#1a1020");
        R(g, 5, -68, 3, stunned ? 1 : 3, "#1a1020");
        R(g, 1, -62, 4, 2, "#7a2d3a");
        poly(g, [-11, -76, -8, -88, -3, -78, 1, -92, 5, -78, 10, -87, 11, -76], "#8a7048");
        R(g, 8, -46, 14, 4, "#e4dccb");
        cloche(g, 24, toll ? -68 : -44, 0.75, toll ? Math.sin(t * 16) * 0.5 : 0.1, toll);
        g.restore();
        if (stunned) for (let i = 0; i < 3; i++) {
            const a = t * 4 + i * 2.1;
            R(g, b.x + b.w / 2 + Math.cos(a) * 24 - 2, b.y - 4 + Math.sin(a) * 6, 5, 5, "#ffe3a0");
        }
    }

    function dessinerBalancier(g, a, x, y, pivot, ghost) {
        const px = pivot.x, py = pivot.y;
        g.save();
        if (ghost) g.globalAlpha = 0.35;
        g.strokeStyle = "#8a7048";
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(px, py);
        g.lineTo(x, y);
        g.stroke();
        g.translate(x, y);
        g.rotate(-a);
        g.fillStyle = "#c3ced6";
        g.beginPath();
        g.arc(0, -14, 40, 0.35, Math.PI - 0.35);
        g.quadraticCurveTo(0, 4, 38, 0);
        g.fill();
        R(g, -7, -14, 14, 16, "#d3a96a");
        g.restore();
    }

    // src/gameplay/boss/sonneuse/index.js
    var centre = (def) => (def.arene.left + def.arene.right) / 2;

    function lame(def, progress, dir) {
        const B = def.reglages.balancier, a = -dir * B.amplitude * Math.cos(Math.PI * progress);
        return {a, x: centre(def) + Math.sin(a) * B.longueur, y: def.y - B.hauteur + Math.cos(a) * B.longueur};
    }

    function etourdir(world, b) {
        changerEtat(world, b, "stunned", world.niveau.boss.reglages.etourdie);
        world.shake = 8;
        world.sound("slam");
        world.say("voileDechire", 1.8);
    }

    function onde(world, b) {
        const x = b.x + b.w / 2, y = b.sol - 22;
        for (const d of [-1, 1]) world.waves.push({x: x + d * 22, y, w: 20, h: 22, vx: d * 245, life: 3});
        world.shake = 9;
        world.sound("glas");
    }

    function heureFigee(world, b, dt) {
        const def = world.niveau.boss, H = def.reglages.heureFigee;
        if (!b.raged) {
            b.raged = true;
            b.hour = 0;
            world.say("heureFigee", 1.8);
        }
        b.hour -= dt;
        if (b.hour > 0) return;
        b.hour = H.periode;
        figer(world, def.zone, H.arret);
        for (const m of world.movers) if (m.zone === def.zone) m.dir *= -1;
        world.sound("cloche", {freq: 220, vol: 0.12});
    }

    var sonneuse_default = {
        ames: 3e3,
        textes: ["bossApparait", "frapperAuGlas", "voileDechire", "heureFigee"],
        ondes: ["#a99be0", "#eee8ff"],
        creer(world, def) {
            const R2 = def.reglages, x = centre(def) - 20;
            return {
                x,
                y: def.y - 230,
                sol: def.y,
                w: 40,
                h: 80,
                hp: R2.pv,
                maxHp: R2.pv,
                state: "intro",
                timer: 2.4,
                step: 0,
                face: -1,
                flash: 0,
                tx: x,
                swingDir: 1,
                blade: null,
                volley: 0,
                hour: R2.heureFigee.periode,
                raged: false
            };
        },
        apparaitre(world) {
            world.music("boss");
            world.sound("glas");
            world.say("bossApparait", 4);
        },
        maj(world, b, dt) {
            const p = world.player, def = world.niveau.boss, C = def.reglages, floor = b.sol;
            if (b.hp <= 0) return;
            const rage = b.hp <= b.maxHp / 2, cx = b.x + b.w / 2, dx = p.x + p.w / 2 - cx;
            b.flash = Math.max(0, b.flash - dt);
            b.timer -= dt;
            if (rage) heureFigee(world, b, dt);
            if (b.state !== "stunned") b.face = Math.sign(dx) || 1;
            const hover = floor - 190 + Math.sin(world.t * 2) * 10;
            const float = (y, k = 3) => {
                b.y = lerp(b.y, y, Math.min(1, dt * k));
            };
            const aller = (state, timer) => changerEtat(world, b, state, timer);
            switch (b.state) {
                case "intro":
                    float(hover);
                    if (b.timer <= 0) aller("drift", 0.8);
                    break;
                case "drift":
                    float(hover);
                    b.x = lerp(b.x, b.tx, Math.min(1, dt * 2.2));
                    if (b.timer <= 0) {
                        const next = C.cycle[b.step++ % C.cycle.length];
                        if (next === "swing") b.swingDir *= -1;
                        aller("tell-" + next, next === "toll" ? rage ? C.annonceGlasRage : C.annonceGlas : next === "swing" ? 1.2 : 0.7);
                    }
                    break;
                case "tell-toll":
                    float(floor - 150, 2);
                    if (b.timer <= 0) {
                        onde(world, b);
                        b.volley = rage ? 1 : 0;
                        aller("toll", 0.6);
                    }
                    break;
                case "toll":
                    if (b.timer <= 0) {
                        if (b.volley > 0) {
                            b.volley--;
                            onde(world, b);
                            b.timer = 0.6;
                        } else aller("recover", 1.2);
                    }
                    break;
                case "tell-swing":
                    float(floor - 300);
                    if (b.timer <= 0) {
                        aller("swing", C.balancier.duree);
                        world.sound("whip");
                    }
                    break;
                case "swing": {
                    float(floor - 300);
                    b.blade = lame(def, clamp(1 - b.timer / C.balancier.duree, 0, 1), b.swingDir);
                    const px = clamp(b.blade.x, p.x, p.x + p.w), py = clamp(b.blade.y, p.y, p.y + p.h);
                    if (Math.hypot(b.blade.x - px, b.blade.y - py) < C.balancier.rayon - 6 && p.inv <= 0 && p.dash <= 0) {
                        if (world.swing) lacher(world, false);
                        world.hurt(1, b.blade.x);
                    }
                    if (b.timer <= 0) {
                        b.blade = null;
                        aller("recover", 0.9);
                    }
                    break;
                }
                case "tell-notes":
                    float(hover);
                    if (b.timer <= 0) {
                        const n = rage ? 5 : 3, ox = cx, oy = b.y + 26,
                            base = Math.atan2(p.y + p.h / 2 - oy, p.x + p.w / 2 - ox);
                        for (let i = 0; i < n; i++) {
                            const a = base + (i - (n - 1) / 2) * 0.3;
                            world.shots.push({
                                kind: "note",
                                x: ox,
                                y: oy,
                                vx: Math.cos(a) * 185,
                                vy: Math.sin(a) * 185,
                                g: 0,
                                r: 8,
                                life: 3.5
                            });
                        }
                        world.sound("cloche", {freq: 880, vol: 0.1});
                        aller("recover", 1.2);
                    }
                    break;
                case "stunned":
                    float(floor - b.h, 9);
                    if (b.timer <= 0) aller("recover", 0.8);
                    break;
                case "recover":
                    float(hover, 2);
                    if (b.timer <= 0) {
                        const c = centre(def);
                        b.tx = rand(c - 210, c + 170);
                        aller("drift", rage ? 0.7 : 1.2);
                    }
                    break;
            }
            const calm = b.state === "stunned" || b.state === "intro";
            if (!calm && overlap(p, {x: b.x + 8, y: b.y + 10, w: b.w - 16, h: b.h - 20})) world.hurt(1, cx);
        },
        // Le voile la protège : elle n'est blessée qu'étourdie
        recevoirCoup(world, b, dmg, box) {
            if (b.state === "stunned") return blesser(world, b, dmg, box);
            world.sound("parade");
            world.burst(b.x + b.w / 2, box.y + box.h / 2, "#a99be0", 10, 130, 40);
        },
        surCloche(world, b) {
            if (b.state === "tell-toll") etourdir(world, b);
            else if (b.hp > 0) world.say("frapperAuGlas", 2);
        },
        surMort(world, b) {
            b.blade = null;
            effondrement(world, b, ["#e6c98c", "#a99be0"]);
        },
        dessiner(g, world) {
            const b = world.boss, def = world.niveau.boss, t = world.t;
            if (world.bossDead) return;
            const pivot = {x: centre(def), y: def.y - def.reglages.balancier.hauteur};
            if (b.state === "tell-swing") for (let k = 0; k <= 4; k++) {
                const q = lame(def, k / 4, b.swingDir);
                dessinerBalancier(g, q.a, q.x, q.y, pivot, true);
            }
            g.save();
            if (b.flash > 0) g.globalAlpha = 0.55;
            dessinerSonneuse(g, b, t);
            g.restore();
            if (b.blade) dessinerBalancier(g, b.blade.a, b.blade.x, b.blade.y, pivot, false);
        }
    };

    // src/gameplay/boss/index.js
    var BOSS = {gardien: gardien_default, sonneuse: sonneuse_default};

    // src/gameplay/heros/combat.js
    var Combat = {
        // Un coup porté dans une zone : parades, boss, décors réactifs, ennemis, chandeliers, projectiles
        strike(box, dmg, memory) {
            let touched = false;
            for (const e of this.enemies) {
                const type = ENNEMIS[e.type];
                if (!type.pare || e.hp <= 0 || memory.has(e) || !overlap(box, e) || !type.pare(this, e)) continue;
                memory.add(e);
                touched = true;
            }
            const b = this.boss;
            if (b && b.hp > 0 && !memory.has(b) && overlap(box, b)) {
                memory.add(b);
                touched = true;
                BOSS[this.niveau.boss.type].recevoirCoup(this, b, dmg, box);
            }
            if (this.hook("frappe", box, memory)) touched = true;
            for (const e of this.enemies) {
                if (e.hp <= 0 || memory.has(e) || !overlap(box, e)) continue;
                const type = ENNEMIS[e.type];
                memory.add(e);
                touched = true;
                e.hp -= dmg;
                e.flash = 0.15;
                const away = Math.sign(e.x - this.player.x) || 1;
                if (type.recul !== false) e.x += away * 9;
                this.burst(e.x + e.w / 2, e.y + e.h / 2, "#f0e0b8", 6);
                if (e.hp <= 0) {
                    this.souls += e.souls;
                    this.sound("kill");
                    this.burst(e.x + e.w / 2, e.y + e.h / 2, type.eclats || "#c9cdbf", 18, 180);
                    if (Math.random() < 0.3) this.items.push({
                        kind: Math.random() < 0.7 ? "dague" : "coeur",
                        x: e.x + e.w / 2,
                        y: e.y + e.h / 2,
                        vy: -180
                    });
                    type.mort?.(this, e);
                    this.signal("vaincu", e.id);
                } else this.sound("hit");
            }
            this.candles = this.candles.filter((c) => {
                if (!overlap(box, c.box)) return true;
                touched = true;
                this.sound("hit");
                this.burst(c.x, c.y - 30, "#ffc870", 12);
                this.items.push({kind: c.contenu, x: c.x, y: c.y - 30, vy: -200});
                return false;
            });
            for (const s of this.shots) if (!s.heavy && overlap(box, {
                x: s.x - s.r,
                y: s.y - s.r,
                w: s.r * 2,
                h: s.r * 2
            })) {
                s.dead = true;
                touched = true;
                this.souls += 10;
                this.burst(s.x, s.y, "#ffd0a0", 6);
            }
            if (touched) this.hitstop = 0.035;
            return touched;
        },
        hurt(dmg, fromX, force) {
            const p = this.player;
            if (p.dead || this.bossDead || !force && (p.inv > 0 || p.dash > 0)) return;
            p.hp = Math.max(0, p.hp - dmg);
            p.inv = 1.2;
            p.stun = 0.22;
            p.attack = 0;
            p.vx = (p.x + p.w / 2 < fromX ? -1 : 1) * 170;
            p.vy = -240;
            p.ground = false;
            this.swing = null;
            p.boost = false;
            this.shake = 7;
            this.sound("hurt");
            this.burst(p.x + p.w / 2, p.y + 20, "#d9777a", 14, 170);
            if (p.hp <= 0) {
                p.dead = true;
                p.vy = -200;
                this.deathTimer = 1.1;
                this.deaths++;
            }
        }
    };

    // src/gameplay/objets/index.js
    var acquisition = (world, it) => {
        world.souls += 500;
        world.player.hp = 6;
        world.sound("relic");
    };
    var OBJETS = {
        potion: {
            ramasser(world) {
                const p = world.player;
                if (p.hp >= 6) return false;
                p.hp = Math.min(6, p.hp + 3);
                world.sound("pickup");
                world.say("potion");
            }
        },
        coeur: {
            ramasser(world) {
                const p = world.player;
                p.hp = Math.min(6, p.hp + 1);
                world.souls += 20;
                world.sound("pickup");
            }
        },
        dague: {
            ramasser(world) {
                const p = world.player;
                p.daggers = Math.min(daguesMax(world), p.daggers + 5);
                world.sound("pickup");
            }
        },
        ame: {
            ramasser(world) {
                world.souls += 150;
                world.sound("pickup");
            }
        },
        relique: {
            precieux: true,
            textes: ["reliqueTrouvee"],
            ramasser(world, it) {
                acquisition(world, it);
                world.acquire(it);
                world.say("reliqueTrouvee", 3.4, it);
            }
        },
        fragment: {
            precieux: true,
            hauteur: 32,
            textes: ["fragmentTrouve"],
            ramasser(world, it) {
                acquisition(world, it);
                world.acquire(it);
            },
            apres(world) {
                const trouves = world.niveau.objets.filter((q) => q.genre === "fragment" && world.collected.has(q.id)).length;
                world.say("fragmentTrouve", 3, trouves);
            }
        }
    };
    var Objets = {
        // Inscrit un objet unique parmi les acquis et prévient les quêtes
        acquire(it) {
            this.collected.add(it.id);
            if (it.pouvoir) accorder(this, it.pouvoir);
            this.signal("ramasse", it.id);
            this.emit("objet.ramasse", it.id);
        },
        updateItems(dt) {
            const p = this.player, niveau = this.niveau;
            this.items = this.items.filter((it) => {
                if (!it.fixed) {
                    const prev = it.y;
                    it.vy = Math.min((it.vy || 0) + 700 * dt, 260);
                    it.y += it.vy * dt;
                    let floor = null;
                    for (const q of niveau.plateformes) if (it.x > q.x && it.x < q.x + q.w && prev <= q.y - 12 && it.y >= q.y - 14) floor = q.y - 14;
                    if (niveau.sols.some(({de, a}) => it.x > de && it.x < a) && it.y > GROUND - 14) floor = GROUND - 14;
                    if (floor !== null) {
                        it.y = floor;
                        it.vy = 0;
                    }
                    if (it.y > GROUND + 100) return false;
                }
                const genre = OBJETS[it.kind], h = genre.hauteur || 28;
                if (!overlap(p, {x: it.x - 12, y: it.y - h / 2, w: 24, h})) return true;
                if (genre.ramasser(this, it) === false) return true;
                this.burst(it.x, it.y, genre.precieux ? "#ffe3a0" : "#c9e0da", genre.precieux ? 30 : 8, 130, 60);
                genre.apres?.(this, it);
                return false;
            });
        }
    };

    // src/gameplay/projectiles.js
    var Projectiles = {
        updateProjectiles(dt) {
            const p = this.player, sols2 = this.niveau.sols, arene = this.niveau.boss?.arene;
            for (const s of this.shots) if (s.life !== void 0 && (s.life -= dt) <= 0) s.dead = true;
            for (const d of this.daggersFlying) {
                d.life -= dt;
                d.x += d.vx * dt;
                if (this.strike(d, degats(this), /* @__PURE__ */ new Set())) d.life = 0;
                if (this.hook("bloqueProjectile", d)) d.life = 0;
            }
            this.daggersFlying = this.daggersFlying.filter((d) => d.life > 0);
            for (const s of this.shots) {
                if (s.delay > 0) {
                    s.delay -= dt;
                    continue;
                }
                s.vy += s.g * dt;
                s.x += s.vx * dt;
                s.y += s.vy * dt;
                if (s.kind !== "os" && Math.random() < 0.5) this.particles.push({
                    x: s.x,
                    y: s.y,
                    vx: rand(-15, 15),
                    vy: rand(-30, 0),
                    life: 0.3,
                    color: "#ff9a4c",
                    size: 3,
                    grav: 0
                });
                if (overlap(p, {
                    x: s.x - s.r + 2,
                    y: s.y - s.r + 2,
                    w: s.r * 2 - 4,
                    h: s.r * 2 - 4
                }) && p.inv <= 0 && p.dash <= 0) {
                    this.hurt(1, s.x);
                    s.dead = true;
                }
                const onGround = s.y > GROUND - 4 && sols2.some(({de, a}) => s.x > de && s.x < a);
                if (onGround || s.y > GROUND + 140 || Math.abs(s.x - p.x) > 900) {
                    s.dead = true;
                    if (onGround) this.burst(s.x, GROUND - 3, s.kind === "os" ? "#c9cdbf" : "#ff9a4c", 7, 90);
                }
            }
            this.shots = this.shots.filter((s) => !s.dead);
            for (const w of this.waves) {
                w.life -= dt;
                w.x += w.vx * dt;
                if (overlap(p, {x: w.x - w.w / 2, y: w.y + 4, w: w.w, h: w.h - 4})) this.hurt(1, w.x);
            }
            this.waves = this.waves.filter((w) => w.life > 0 && (!arene || w.x > arene.left && w.x < arene.right));
        }
    };

    // src/gameplay/systemes/cloches.js
    function sonner(world, bell) {
        if (bell.swing > 0.6) return;
        bell.swing = 1;
        world.sound("cloche", {freq: bell.type === "rouages" ? 660 : 520});
        world.burst(bell.x, bell.y - 26, "#e6c98c", 10, 110, 60);
        if (bell.type === "rouages") {
            figer(world, bell.zone, world.niveau.reglages.cloches.gelRouages);
            world.say("rouagesFiges", 1.4);
        } else if (world.boss) BOSS[world.niveau.boss.type].surCloche?.(world, world.boss, bell);
    }

    function potence(g, b, t, lit) {
        R(g, b.x - 20, b.y - 56, 4, 56, "#4a3a2c");
        R(g, b.x - 20, b.y - 56, 24, 4, "#4a3a2c");
        cloche(g, b.x, b.y - 52, 1, Math.sin(t * 18) * b.swing * 0.45, lit);
    }

    var cloches_default = {
        reglages: "cloches",
        creer(world) {
            world.bells = world.niveau.cloches.map((b) => ({
                ...b,
                swing: 0,
                box: {x: b.x - 13, y: b.y - 46, w: 26, h: 40}
            }));
        },
        avantHeros(world, dt) {
            for (const b of world.bells) b.swing = Math.max(0, b.swing - dt * 1.4);
        },
        frappe(world, box, memory) {
            let touche = false;
            for (const bell of world.bells) {
                if (memory.has(bell) || !overlap(box, bell.box)) continue;
                memory.add(bell);
                touche = true;
                sonner(world, bell);
            }
            return touche;
        },
        dessiner(g, world, scene) {
            const annonce = world.boss?.state === "tell-toll";
            for (const b of world.bells) if (scene.vu(b.x - 20, b.y)) potence(g, b, world.t, b.type === "voile" && annonce);
        }
    };

    // src/gameplay/systemes/vent.js
    function rafales(g, wind, zone, largeur, camX, camY, vw, vh, t) {
        if (wind.phase !== "warn" && wind.phase !== "blow") return;
        const strong = wind.phase === "blow", n = strong ? 34 : 10;
        for (let i = 0; i < n; i++) {
            const x = camX + ((i * 173 + wind.dir * t * (strong ? 620 : 150)) % vw + vw) % vw, y = camY + i * 89 % vh;
            R(g, x, y, strong ? 40 : 18, 1.5, `rgba(200,225,230,${strong ? 0.4 : 0.25})`);
        }
        for (let y = zone.bas - 80; y > zone.haut; y -= 170) {
            for (const x of [6, largeur - 12]) {
                const reach = wind.dir * (strong ? 46 : 24) + Math.sin(t * 20 + y) * 4;
                R(g, x + 2, y - 4, 3, 46, "#8a7048");
                poly(g, [x + 4, y, x + 4 + reach, y + 8, x + 4 + reach * 0.7, y + 16, x + 4 + reach, y + 26, x + 4, y + 30], "#7a3340");
            }
        }
    }

    var vent_default = {
        reglages: "vent",
        creer(world) {
            world.wind = {clock: 0, phase: "calm", dir: 1};
        },
        apresHeros(world, dt) {
            const w = world.wind, p = world.player, feet = p.y + p.h, V = world.niveau.reglages.vent,
                zone = world.niveau.vent;
            if (!(feet <= zone.bas + 1 && feet > zone.haut)) {
                w.clock = 0;
                w.phase = "off";
                return;
            }
            w.clock += dt;
            const total = V.calme + V.alerte + V.souffle, t = w.clock % total;
            const phase = t < V.calme ? "calm" : t < V.calme + V.alerte ? "warn" : "blow";
            w.dir = Math.floor(w.clock / total) % 2 ? 1 : -1;
            if (phase === "blow" && w.phase !== "blow") world.sound("rafale");
            w.phase = phase;
            if (phase === "blow" && !world.swing && p.dash <= 0) {
                p.x = clamp(p.x + w.dir * V.force * (p.ground ? V.auSol : 1) * dt, 0, world.niveau.largeur - p.w);
            }
        },
        dessinerFond(g, world, {camX, camY, vw, vh}) {
            rafales(g, world.wind, world.niveau.vent, world.niveau.largeur, camX, camY, vw, vh, world.t);
        }
    };

    // src/gameplay/systemes/trappes.js
    var trappes_default = {
        textes: ["trappeScellee"],
        creer(world) {
            world.alerteTrappe = 0;
        },
        apresHeros(world) {
            const p = world.player;
            for (const porte of world.niveau.portes) {
                if (porte.genre !== "trappe" || world.unlocked.has(porte.id) || p.y >= porte.y + 12 || p.y + p.h <= porte.y) continue;
                p.y = porte.y + 12;
                p.vy = Math.max(0, p.vy);
                p.boost = false;
                if (world.swing) lacher(world, false);
                if (world.t >= world.alerteTrappe) {
                    world.alerteTrappe = world.t + 3;
                    world.sound("parade");
                    world.say("trappeScellee", 2.6);
                }
            }
        }
    };

    // src/gameplay/systemes/cendres.js
    function nappe(g, y, camX, camY, vw, vh, t) {
        if (y > camY + vh) return;
        const pts = [camX - 20, camY + vh + 40];
        for (let x = camX - 20; x <= camX + vw + 40; x += 20) pts.push(x, y + Math.sin(x * 0.045 + t * 3) * 7 + Math.sin(x * 0.11 - t * 5) * 3);
        pts.push(camX + vw + 40, camY + vh + 40);
        glow(g, camX + vw / 2, y, Math.max(120, vw * 0.55), "255,120,50", 0.28);
        poly(g, pts, "rgba(76,52,50,.95)");
        for (let i = 0; i < 46; i++) {
            const x = camX + (i * 97 + t * 20) % vw, dy = (i * 53 - t * (30 + i % 5 * 12)) % 140;
            R(g, x, y + dy - 40, 3, 3, i % 3 ? "#ff9a4c" : "#ffe3a0");
        }
    }

    var cendres_default2 = {
        textes: ["cendresMontent"],
        reglages: "cendres",
        apresHeros(world, dt) {
            const p = world.player, feet = p.y + p.h, def = world.niveau.cendres, C = world.niveau.reglages.cendres;
            const depart = world.niveau.points.findIndex((q) => q.id === def.depart);
            if (world.point > depart) {
                world.ash = null;
                return;
            }
            if (!world.ash) {
                if (world.point === depart && feet < def.plancher - 20 && feet > def.refuge) {
                    world.ash = {y: def.plancher + C.departSous, t: 0, stopped: false};
                    world.sound("gate");
                    world.say("cendresMontent", 2.4);
                }
                return;
            }
            const a = world.ash;
            if (feet <= def.refuge + 1) a.stopped = true;
            if (!a.stopped) {
                a.t += dt;
                a.y -= (C.vitesse + Math.min(C.vitesseBonus, a.t * C.acceleration)) * dt;
            }
            if (a.stopped || feet < a.y + 8) return;
            if (world.swing) lacher(world, false);
            world.hurt(1, p.x + p.w / 2);
            if (!p.dead && p.vy > -200) {
                p.vy = -620;
                p.jumps = 1;
                p.airDash = true;
                p.boost = true;
            }
        },
        dessinerPremierPlan(g, world, {camX, camY, vw, vh}) {
            if (world.ash) nappe(g, world.ash.y, camX, camY, vw, vh, world.t);
        }
    };

    // src/gameplay/systemes/brasiers.js
    function brasier(g, x, lit, t) {
        R(g, x - 40, GROUND - 28, 80, 7, "#a4a98c");
        R(g, x - 33, GROUND - 21, 66, 21, "#5f6f68");
        R(g, x - 33, GROUND - 21, 66, 3, "#46554f");
        const f = Math.sin(t * 9 + x) * 3, f2 = Math.sin(t * 13 + x) * 2, k = lit ? 1 : 0.62;
        glow(g, x, GROUND - 50, 46 * k + 8, "240,170,90", lit ? 0.38 : 0.14);
        poly(g, [x - 12, GROUND - 28, x - 9, GROUND - 28 - 22 * k + f2, x + 2 + f, GROUND - 28 - 44 * k, x + 8, GROUND - 28 - 22 * k, x + 11, GROUND - 28], lit ? "#e8a95c" : "#8a7458");
        if (lit) poly(g, [x - 6, GROUND - 28, x + 1 - f2, GROUND - 54, x + 6, GROUND - 28], "#ffe3a0");
    }

    var atteint = {
        toucher: (p, q) => Math.abs(p.x + p.w / 2 - q.x) < 44 && p.y + p.h > q.y - 80,
        atterrir: (p, q) => p.ground && Math.abs(p.y + p.h - q.y) <= 1
    };
    var brasiers_default = {
        textes: ["brasier"],
        declencheurs(world) {
            const p = world.player, points = world.niveau.points;
            for (let i = world.point + 1; i < points.length; i++) {
                const q = points[i];
                if (i <= world.point || !atteint[q.activation](p, q)) continue;
                world.point = i;
                p.hp = 6;
                p.daggers = Math.max(p.daggers, q.dagues);
                world.sound("brazier");
                world.burst(q.x, q.y - 50, "#ffcf80", 26, 150, -40);
                world.say("brasier", q.duree, q);
                world.signal("atteint", q.id);
                world.emit("point.atteint", q.id);
            }
        },
        dessiner(g, world, scene) {
            world.niveau.points.forEach((q, i) => {
                if (!scene.vu(q.x - 40, q.y, 80)) return;
                g.save();
                g.translate(0, q.y - GROUND);
                brasier(g, q.x, world.point >= i, world.t);
                if (q.etiquette) {
                    g.fillStyle = "#d3a96a";
                    g.font = "14px Lato, sans-serif";
                    g.textAlign = "center";
                    g.fillText(q.etiquette, q.x - 25, GROUND - 86);
                }
                g.restore();
            });
        }
    };

    // src/gameplay/systemes/aube.js
    var aube_default = {
        textes: ["clocheDescend", "aubeSonnee"],
        apparaitre(world, id) {
            const def = world.niveau.aube;
            if (id !== def.id) return;
            world.greatBell = {drop: 0, box: {x: def.x - 38, y: def.y - 96, w: 76, h: 90}};
            world.say("clocheDescend", 4);
        },
        frappe(world, box) {
            const bell = world.greatBell, def = world.niveau.aube;
            if (!bell || world.winTimer || bell.drop < 1 || !overlap(box, bell.box)) return false;
            world.shake = 12;
            world.sound("glas");
            world.sound("cloche", {freq: 523, vol: 0.2});
            world.burst(def.x, def.y - 50, "#ffe3a0", 60, 320, 20);
            world.say("aubeSonnee", 3);
            world.signal("active", def.id);
            return true;
        },
        declencheurs(world, dt) {
            if (world.greatBell) world.greatBell.drop = Math.min(1, world.greatBell.drop + dt * 0.7);
        },
        dessinerDevant(g, world) {
            if (!world.greatBell) return;
            const def = world.niveau.aube, k = world.greatBell.drop, y = def.y - 96 - (1 - k) * 300;
            for (let yy = y; yy > def.y - 460; yy -= 12) R(g, def.x - 2, yy, 4, 8, "#6c747a");
            cloche(g, def.x, y, 2.25, world.winTimer ? Math.sin(world.t * 5) * 0.3 : 0, k >= 1);
        }
    };

    // src/gameplay/systemes/herse.js
    var herses = (world) => world.niveau.portes.filter((q) => q.genre === "herse");

    function dessinerHerse(g, {x, w}, open, joyaux, total, t) {
        R(g, x - 26, 20, 26, GROUND - 20, "#57393c");
        R(g, x + w, 20, 26, GROUND - 20, "#57393c");
        R(g, x - 34, 6, w + 68, 28, "#6d4a48");
        poly(g, [x - 20, 6, x + w / 2, -48, x + w + 20, 6], "#57393c");
        const lift = open * (GROUND - 90);
        g.save();
        g.beginPath();
        g.rect(x - 2, 34, w + 4, GROUND - 34);
        g.clip();
        R(g, x, 34 - lift, w, GROUND - 34, "#1c1216");
        for (let i = 3; i < w; i += 8) R(g, x + i, 34 - lift, 3, GROUND - 34, "#8a7a62");
        for (let y = 60; y < GROUND; y += 46) R(g, x, y - lift, w, 3, "#8a7a62");
        g.restore();
        const moitie = Math.ceil(total / 2);
        for (let i = 0; i < total; i++) {
            const droite = i >= moitie, on = i < joyaux, gx = x - 13 + (droite ? w + 26 : 0),
                gy = 200 + (droite ? i - moitie : i) * 34;
            if (on) glow(g, gx, gy, 18, "240,200,120", 0.5 + Math.sin(t * 3 + i) * 0.1);
            poly(g, [gx, gy - 9, gx + 6, gy, gx, gy + 9, gx - 6, gy], on ? "#ffe3a0" : "#24161a");
        }
    }

    var herse_default = {
        textes: ["porteOuverte", "porteClose"],
        creer(world) {
            world.gates = herses(world).map((def) => ({
                ...def,
                alerte: false,
                open: world.player.x > def.x || world.unlocked.has(def.id) && world.niveau.points[world.point]?.id === def.pointOuvert ? 1 : 0
            }));
        },
        declencheurs(world, dt) {
            const p = world.player;
            for (const h of world.gates) {
                const ouverte = world.unlocked.has(h.id);
                if (ouverte && p.x > h.x - 220 && h.open === 0) {
                    h.open = 1e-3;
                    world.sound("gate");
                    world.say("porteOuverte", 2.6);
                }
                if (h.open > 0 && h.open < 1) {
                    h.open = Math.min(1, h.open + dt * 0.9);
                    world.shake = Math.max(world.shake, 2);
                }
                const pres = p.x > h.x - 90 && p.x < h.x;
                if (pres && !ouverte && !h.alerte) world.say("porteClose", 3.4, world.manquants(h.id));
                h.alerte = pres;
            }
        },
        limiterHeros(world, limites) {
            const p = world.player;
            for (const h of world.gates) {
                if (h.open >= 0.9) continue;
                if (p.x < h.x) limites.max = Math.min(limites.max, h.x - p.w);
                else limites.min = Math.max(limites.min, h.x + h.w);
            }
        },
        bloqueProjectile(world, d) {
            return world.gates.some((h) => h.open < 0.9 && overlap(d, {x: h.x, y: 0, w: h.w, h: GROUND}));
        },
        dessinerFond(g, world) {
            for (const h of world.gates) {
                const quete = Object.values(world.quests).find((q) => q.def.recompense?.ouvrir === h.id);
                dessinerHerse(g, h, h.open, quete?.faites.size ?? 0, quete?.def.cibles.length ?? 0, world.t);
            }
        }
    };

    // src/gameplay/systemes/index.js
    var SYSTEMES = {
        rouages: rouages_default2,
        cloches: cloches_default,
        grappin: grappin_default,
        vent: vent_default,
        trappes: trappes_default,
        cendres: cendres_default2,
        brasiers: brasiers_default,
        aube: aube_default,
        herse: herse_default
    };

    // src/gameplay/quetes/index.js
    var TYPES = {
        collecter: "ramasse",
        // objets ramassés
        vaincre: "vaincu",
        // ennemis ou boss abattus
        activer: "active",
        // mécanismes déclenchés
        atteindre: "atteint"
        // brasiers rejoints
    };
    var RECOMPENSES = {
        ouvrir: (world, porte) => world.unlocked.add(porte),
        victoire: (world, delai) => {
            world.winTimer = delai;
        },
        apparaitre: (world, id) => world.hook("apparaitre", id)
    };
    var Quetes = {
        initQuetes() {
            this.quests = Object.fromEntries((this.niveau.quetes || []).map((def) => [def.id, {
                def,
                faites: /* @__PURE__ */ new Set(),
                terminee: false
            }]));
        },
        signal(evenement, cible2) {
            this.emit("progression", {evenement, cible: cible2});
            for (const q of Object.values(this.quests)) {
                if (q.terminee || TYPES[q.def.type] !== evenement || !q.def.cibles.includes(cible2)) continue;
                q.faites.add(cible2);
                if (!q.def.cibles.every((c) => q.faites.has(c))) continue;
                q.terminee = true;
                for (const [genre, valeur] of Object.entries(q.def.recompense || {})) RECOMPENSES[genre](this, valeur);
                this.emit("quete.terminee", q.def.id);
            }
        },
        // Combien de cibles manquent à la quête qui ouvre cette porte ?
        manquants(porte) {
            const q = Object.values(this.quests).find((x) => x.def.recompense?.ouvrir === porte);
            return q ? q.def.cibles.filter((c) => !q.faites.has(c)).length : 0;
        }
    };

    // src/gameplay/monde.js
    var Base = {
        // ---------- Annonces ----------
        emit(nom, donnees) {
            this.events.emit(nom, donnees);
        },
        sound(nom, options) {
            this.emit("son", {nom, options});
        },
        music(ambiance) {
            this.emit("musique", ambiance);
        },
        text(cle, ...args) {
            const t = this.niveau.textes?.[cle] ?? textes_fr_default3[cle] ?? cle;
            return typeof t === "function" ? t(...args) : t;
        },
        say(cle, duree, ...args) {
            this.emit("message", {texte: this.text(cle, ...args), duree});
        },
        burst(x, y, color, n = 8, speed = 120, grav = 300) {
            for (let i = 0; i < n; i++) {
                const a = rand(0, Math.PI * 2), v = rand(speed * 0.3, speed);
                this.particles.push({
                    x,
                    y,
                    vx: Math.cos(a) * v,
                    vy: Math.sin(a) * v - 40,
                    life: rand(0.25, 0.7),
                    color,
                    size: rand(1.5, 3.5),
                    grav
                });
            }
        },
        // Exécute un crochet sur tous les systèmes actifs du niveau, dans l'ordre déclaré
        hook(nom, ...args) {
            let reponse = false;
            for (const s of this.systems) if (s[nom]?.(this, ...args)) reponse = true;
            return reponse;
        },
        // ---------- Reprise au dernier brasier (les acquis sont conservés) ----------
        restore() {
            const p = this.player, mode = this.config, niveau = this.niveau;
            const point = niveau.points[this.point];
            const x = point ? point.x - p.w / 2 : mode.depart.x, y = (point ? point.y : mode.depart.y) - p.h;
            Object.assign(p, {
                x,
                y,
                safeX: x,
                vx: 0,
                vy: 0,
                face: 1,
                ground: true,
                jumps: 0,
                coyote: 0,
                buffer: 0,
                rider: null,
                boost: false,
                hp: 6,
                inv: 1,
                stun: 0,
                attack: 0,
                attackTime: 0,
                attackDur: 0.34,
                hits: /* @__PURE__ */ new Set(),
                throwCd: 0,
                dash: 0,
                dashCd: 0,
                airDash: true,
                dead: false,
                burning: this.powers.has("braise")
            });
            p.daggers = Math.max(p.daggers || 0, mode.dagues);
            this.enemies = mode.ennemis === false ? [] : creerEnnemis(niveau.ennemis);
            this.candles = niveau.chandeliers.map((c) => ({...c, box: {x: c.x - 9, y: c.y - 44, w: 18, h: 44}}));
            this.items = niveau.objets.filter((o) => !this.collected.has(o.id)).map((o) => ({
                ...o,
                kind: o.genre,
                fixed: true
            }));
            this.daggersFlying = [];
            this.shots = [];
            this.waves = [];
            this.particles = [];
            this.movers = [];
            this.bells = [];
            this.swing = null;
            this.ash = null;
            this.wind = null;
            this.gates = [];
            this.greatBell = null;
            this.boss = null;
            this.bossDead = false;
            this.arenaLocked = false;
            this.winTimer = 0;
            this.deathTimer = 0;
            this.shake = 0;
            this.hitstop = 0;
            this.hook("creer");
        },
        // ---------- Une image de simulation ----------
        update(dt) {
            this.t += dt;
            this.shake = Math.max(0, this.shake - dt * 24);
            for (const q of this.particles) {
                q.life -= dt;
                q.vy += q.grav * dt;
                q.x += q.vx * dt;
                q.y += q.vy * dt;
            }
            this.particles = this.particles.filter((q) => q.life > 0);
            if (this.hitstop > 0) {
                this.hitstop -= dt;
                return;
            }
            const p = this.player;
            if (p.dead) {
                this.deathTimer -= dt;
                if (this.niveau.chuteDuCorps) {
                    p.vy += GRAVITY * dt;
                    p.y = Math.min(p.y + p.vy * dt, GROUND - p.h);
                }
                if (this.deathTimer <= 0 && this.deathTimer > -1) {
                    this.deathTimer = -2;
                    this.emit("heros.mort");
                }
                return;
            }
            if (this.niveau.chronoActif(this)) this.time += dt;
            this.hook("avantHeros", dt);
            this.moveHero(dt);
            this.hook("apresHeros", dt);
            majEnnemis(this, dt);
            if (this.boss) BOSS[this.niveau.boss.type].maj(this, this.boss, dt);
            this.updateProjectiles(dt);
            this.updateItems(dt);
            p.burning = this.powers.has("braise");
            this.hook("declencheurs", dt);
            this.checkBossTrigger();
            if (this.winTimer > 0) {
                this.winTimer -= dt;
                if (this.winTimer <= 0) {
                    this.winTimer = -1;
                    this.emit("partie.gagnee");
                }
            }
        },
        checkBossTrigger() {
            const def = this.niveau.boss;
            if (!def || this.boss) return;
            const d = def.declencheur;
            if (d.type === "position" ? this.player.x > d.x : this.niveau.points[this.point]?.id === d.point) this.spawnBoss();
        },
        spawnBoss() {
            const def = this.niveau.boss, boss = BOSS[def.type];
            this.boss = boss.creer(this, def);
            boss.apparaitre(this);
        },
        killBoss() {
            const boss = BOSS[this.niveau.boss.type];
            this.bossDead = true;
            this.shots = [];
            this.waves = [];
            this.souls += boss.ames;
            boss.surMort(this, this.boss);
            this.signal("vaincu", this.niveau.boss.id);
        },
        // ---------- Sauvegarde ----------
        exporter() {
            return {
                niveau: this.niveau.id,
                mode: this.mode,
                point: this.niveau.points[this.point]?.id ?? null,
                pouvoirs: [...this.powers],
                acquis: [...this.collected],
                ouvertes: [...this.unlocked],
                quetes: Object.fromEntries(Object.entries(this.quests).map(([id, q]) => [id, [...q.faites]])),
                ames: this.souls,
                temps: this.time,
                chutes: this.deaths,
                dagues: this.player.daggers
            };
        }
    };
    var Monde = Object.assign(Base, Deplacement, Combat, Objets, Projectiles, Quetes);

    function creerMonde(niveau, {mode = "aventure", input, events = creerBus(), ames = 0, reprise = null} = {}) {
        const config = niveau.modes[mode];
        if (!config) throw new Error(`Mode inconnu pour ${niveau.id} : ${mode}`);
        const world = Object.assign(Object.create(Monde), {
            niveau,
            mode,
            config,
            input,
            events,
            systems: niveau.systemes.map((id) => SYSTEMES[id]),
            t: 0,
            time: 0,
            souls: ames,
            deaths: 0,
            point: -1,
            powers: pouvoirs(config.pouvoirs),
            collected: /* @__PURE__ */ new Set(),
            unlocked: /* @__PURE__ */ new Set(),
            player: {w: 20, h: 44}
        });
        world.initQuetes();
        for (const id of config.acquis || []) {
            world.collected.add(id);
            world.signal("ramasse", id);
        }
        if (reprise) {
            world.point = niveau.points.findIndex((q) => q.id === reprise.point);
            world.powers = pouvoirs(reprise.pouvoirs ?? config.pouvoirs);
            world.collected = new Set(reprise.acquis);
            world.unlocked = new Set(reprise.ouvertes);
            for (const [id, faites] of Object.entries(reprise.quetes ?? {})) {
                const q = world.quests[id];
                if (q) {
                    q.faites = new Set(faites);
                    q.terminee = q.def.cibles.every((c) => q.faites.has(c));
                }
            }
            Object.assign(world, {souls: reprise.ames ?? 0, time: reprise.temps ?? 0, deaths: reprise.chutes ?? 0});
            world.player.daggers = reprise.dagues;
        }
        world.restore();
        return world;
    }

    // src/interface/dom.js
    var $ = (id) => document.getElementById(id);

    function bouton(libelle, action) {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = libelle;
        b.addEventListener("click", action);
        return b;
    }

    // src/interface/textes.fr.js
    var textes_fr_default4 = {
        records: "Vos records : ",
        continuer: "Continuer",
        reprise: "Reprise au dernier brasier.",
        maintenirR: "Maintenez R pour revenir au brasier.",
        esquivePrete: "Esquive prête",
        esquiveEnCours: "Esquive en cours",
        vie: (n) => `Vie : ${n} sur 6`,
        ames: (n) => `${String(n).padStart(4, "0")} âmes`,
        pause: {
            surtitre: "Pause",
            reprendre: "Reprendre",
            brasier: "Revenir au dernier brasier",
            regles: "Les règles de la nuit"
        },
        retourTitre: "Retour au titre",
        reprendreBrasier: "Reprendre au brasier (R)",
        bilan: {temps: "Temps", ames: "Âmes", chutes: "Chutes", record: "Nouveau record sur cet appareil."},
        aide: {
            surtitre: "Aide",
            titre: "Les règles de la nuit",
            fermer: "Fermer",
            commandes: "Commandes",
            nuit: "La nuit",
            touches: [
                ["← → ou Q D", "Se déplacer"],
                ["Espace ou ↑", "Sauter, puis sauter une seconde fois en l’air"],
                ["J", "Fouet"],
                ["K", "Lancer une dague"],
                ["Maj", "Esquive : un élan qui vous rend intouchable un instant"],
                ["Échap", "Pause"],
                ["R", "Reprendre au dernier brasier (maintenir en jeu)"]
            ],
            tactile: "Au tactile, utilisez les boutons sous l’écran.",
            points: [
                "Les chandeliers brisés lâchent dagues, vie ou âmes.",
                "Les brasiers soignent. Votre progression est enregistrée sur cet appareil : « Continuer » la reprend au dernier brasier.",
                "Le fouet détruit os et boules de feu."
            ]
        }
    };

    // src/interface/titre.js
    var echapper = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

    function entree({libelle, note, principale}, id, action) {
        const b = document.createElement("button");
        b.type = "button";
        b.dataset.entree = id;
        b.className = principale ? "cta" : "duel";
        b.innerHTML = principale ? `<span>${echapper(libelle)}</span><span aria-hidden="true">→</span>` : `<span>${echapper(libelle)}</span><small>${echapper(note || "")}</small>`;
        if (principale) b.id = "btn-start";
        b.addEventListener("click", action);
        return b;
    }

    function repriseValide(campagne, reprise) {
        const niveau = reprise && campagne.find((n) => n.id === reprise.niveau);
        return niveau?.modes[reprise.mode] ? {niveau, reprise} : null;
    }

    function dessinerMenu({campagne, sauvegarde, jouer, continuer}) {
        const boite = $("entries"), suite = repriseValide(campagne, sauvegarde.reprise());
        boite.textContent = "";
        for (const niveau of campagne) {
            for (const [mode, def] of Object.entries(niveau.modes)) {
                if (def.entree) boite.append(entree(def.entree, `${niveau.id}.${mode}`, () => jouer(niveau, mode)));
            }
        }
        if (suite) {
            const parcours = suite.niveau.parcours.find((p) => p.points?.some((q) => q.id === suite.reprise.point)) || suite.niveau.parcours[0];
            boite.firstElementChild.after(entree({
                libelle: textes_fr_default4.continuer,
                note: `${parcours.zone.nom} ↗︎`
            }, "continuer", () => continuer(suite)));
        }
        const records = sauvegarde.lire().records, morceaux = [];
        for (const niveau of campagne) {
            for (const [mode, def] of Object.entries(niveau.modes)) {
                const t = records[`${niveau.id}.${mode}`];
                if (t >= 0) morceaux.push(`${def.record} ${formatTime(t)}`);
            }
        }
        $("record").hidden = !morceaux.length;
        $("record").textContent = textes_fr_default4.records + morceaux.join(" · ");
    }

    // src/interface/titre-decor.js
    function peindreTitre(w, h) {
        const c = makeCanvas(w, h), g = c.getContext("2d"), rnd = rng(5);
        const sky = g.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "#0b1220");
        sky.addColorStop(0.45, "#243248");
        sky.addColorStop(0.72, "#2b3a4e");
        sky.addColorStop(1, "#0a0f18");
        g.fillStyle = sky;
        g.fillRect(0, 0, w, h);
        paintClouds(g, rnd, w, 0, h * 0.55, 46, "rgba(110,130,160,.07)");
        paintClouds(g, rnd, w, h * 0.05, h * 0.4, 20, "rgba(8,13,24,.2)");
        for (let i = 0; i < 70; i++) R(g, rnd() * w, rnd() * h * 0.4, 1, 1, "rgba(220,225,240,.35)");
        const wide = w > h * 1.2;
        const base = h * (wide ? 0.66 : 0.64);
        const s = clamp(Math.min((base - 8) / 285, w / (wide ? 400 : 290)), 0.35, 2.2);
        const cx = w * (wide ? 0.72 : 0.74);
        glow(g, cx - 20 * s, base - 100 * s, 230 * s, "140,165,205", 0.32);
        paintClouds(g, rnd, w, base - 190 * s, base - 70 * s, 16, "rgba(160,180,210,.07)");
        const ridge = (y, amp, color) => {
            const pts = [0, h];
            for (let x = 0; x <= w + 12; x += 12) pts.push(x, y + (rnd() - 0.5) * amp + Math.sin(x * 0.025) * amp);
            pts.push(w, h);
            poly(g, pts, color);
        };
        ridge(h * 0.66, 12, "#17202e");
        paintCastle(g, cx, base, s, TONE_TITLE, 0.17);
        R(g, cx + 30 * s, base - 168 * s, 8 * s, 48 * s, "#6e2630");
        poly(g, [cx + 30 * s, base - 120 * s, cx + 34 * s, base - 110 * s, cx + 38 * s, base - 120 * s], "#6e2630");
        paintClouds(g, rnd, w, h * 0.66, h * 0.8, 26, "rgba(150,168,190,.09)");
        const mist = g.createLinearGradient(0, h * 0.72, 0, h);
        mist.addColorStop(0, "rgba(110,135,165,0)");
        mist.addColorStop(0.5, "rgba(110,135,165,.34)");
        mist.addColorStop(1, "rgba(40,55,75,.2)");
        g.fillStyle = mist;
        g.fillRect(0, h * 0.72, w, h * 0.28);
        const by = h * 0.79, aw = Math.max(34, 52 * s);
        const bx = w * 0.18;
        for (let x = bx; x < w + aw; x += aw) {
            const jag = (rnd() - 0.5) * 7 * s;
            g.fillStyle = "#0e141e";
            g.beginPath();
            g.rect(x, by + jag, aw + 1, h - by);
            g.moveTo(x + aw * 0.14, h);
            g.lineTo(x + aw * 0.14, by + 34 * s);
            g.arc(x + aw * 0.5, by + 34 * s, aw * 0.36, Math.PI, 0);
            g.lineTo(x + aw * 0.86, h);
            g.closePath();
            g.fill("evenodd");
            R(g, x, by + jag, aw, 2, "#34404f");
            for (let i = 0; i < 5; i++) if (rnd() < 0.7) R(g, x + i * aw / 5, by + jag - 5 * s, aw / 9, 5 * s, "#111826");
            for (let i = 0; i < 16; i++) R(g, x + rnd() * aw, by + 5 + rnd() * 16 * s, 4, 1.5, "#222d3b");
        }
        for (let i = 0; i < 520; i++) {
            const t = rnd(), x = w - t * t * w * 0.42 - rnd() * 20,
                y = by + 4 + (1 - t) * rnd() * (h - by) * 0.7 + t * rnd() * 14;
            R(g, x, y, 1 + rnd() * 3, 1 + rnd() * 2, ["#4c1c24", "#6b2429", "#33151f", "#823230"][rnd() * 4 | 0]);
        }
        const fade = g.createLinearGradient(0, h * 0.84, 0, h);
        fade.addColorStop(0, "rgba(7,10,17,0)");
        fade.addColorStop(1, "rgba(7,10,17,.85)");
        g.fillStyle = fade;
        g.fillRect(0, h * 0.84, w, h * 0.16);
        return c;
    }

    function oiseaux(g, t, w, h) {
        g.strokeStyle = "#0a0f18";
        g.lineWidth = 1.5;
        for (let i = 0; i < 6; i++) {
            const x = (i * 137 + t * (12 + i * 2)) % (w + 80) - 40, y = h * (0.12 + i % 3 * 0.09) + Math.sin(t + i) * 6;
            const f = Math.sin(t * 6 + i * 2) * 3;
            g.beginPath();
            g.moveTo(x - 6, y - f);
            g.lineTo(x, y);
            g.lineTo(x + 6, y - f);
            g.stroke();
        }
    }

    // src/gameplay/heros/dessin.js
    function dessinerHeros(g, p, t, whipLen) {
        g.save();
        g.translate(Math.round(p.x + p.w / 2), Math.round(p.y + p.h));
        g.scale(p.face, 1);
        if (p.dead) {
            g.rotate(-1.45);
            g.translate(0, -4);
        }
        const run = p.ground && Math.abs(p.vx) > 20, step = run ? Math.sin(t * 16) * 5 : p.ground ? 0 : 4;
        const flap = Math.sin(t * (run ? 13 : 3)) * 3 + (run || !p.ground ? 8 : 0);
        poly(g, [-5, -34, -17 - flap, -8 - (p.ground ? 0 : 6), -9 - flap * 0.4, -7, -3, -17], "#8f3a40");
        R(g, -8 - step * 0.5, -15, 6, 13, "#2d3a45");
        R(g, 2 + step * 0.5, -15, 6, 13, "#394753");
        R(g, -9 - step, -3, 9, 3, "#b49a6c");
        R(g, 1 + step, -3, 9, 3, "#c9ad7a");
        R(g, -8, -33, 16, 18, "#4b5d69");
        R(g, -8, -33, 5, 18, "#3a4954");
        R(g, -9, -18, 18, 4, "#b49a6c");
        R(g, -6, -42, 12, 9, "#dcc29c");
        R(g, 2, -39, 2, 2, "#1a1a20");
        R(g, -7, -42, 3, 7, "#5a3a30");
        R(g, -12, -45, 25, 4, "#5a3236");
        R(g, -7, -52, 14, 8, "#472a30");
        R(g, -7, -46, 14, 2, "#c9a05a");
        const a = p.attack;
        if (a > 0) {
            const k = p.attackTime / p.attackDur;
            if (k < 0.28) {
                R(g, -12, -34, 8, 5, "#c9b68a");
                g.strokeStyle = "#b8945a";
                g.lineWidth = 2.5;
                g.beginPath();
                g.moveTo(-11, -32);
                g.quadraticCurveTo(-34, -52, -44, -26);
                g.stroke();
            } else {
                R(g, 5, -32, 11, 5, "#c9b68a");
                const ext = clamp((k - 0.28) / 0.2, 0, 1), len = whipLen * ext, sag = k > 0.72 ? (k - 0.72) * 80 : 0;
                g.strokeStyle = p.burning ? "#ffb45c" : "#d8b878";
                g.lineWidth = 3;
                g.lineCap = "round";
                g.beginPath();
                g.moveTo(15, -30);
                g.quadraticCurveTo(15 + len * 0.5, -36 + sag, 11 + len, -29 + sag * 1.4);
                g.stroke();
                R(g, 9 + len, -31 + sag * 1.4, 5, 4, p.burning ? "#ffe0a0" : "#f0e0b8");
            }
        } else {
            R(g, 5, -31, 5, 12, "#c9b68a");
            g.strokeStyle = "#b8945a";
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(8, -20);
            g.bezierCurveTo(26, -18, 24, 2, 11, -3);
            g.bezierCurveTo(5, -6, 8, -12, 14, -9);
            g.stroke();
        }
        g.restore();
    }

    // src/gameplay/objets/dessin.js
    function dessinerChandelier(g, x, y, t) {
        R(g, x - 7, y - 3, 14, 3, "#77735a");
        R(g, x - 2, y - 24, 4, 21, "#77735a");
        R(g, x - 8, y - 26, 16, 3, "#a49a72");
        R(g, x - 3, y - 33, 6, 7, "#d9d2bc");
        const f = Math.sin(t * 11 + x);
        glow(g, x, y - 38, 24, "255,180,90", 0.3);
        poly(g, [x - 3, y - 34, x + f, y - 44, x + 3, y - 34], "#ffc870");
    }

    function dessinerObjet(g, k, x, y, t) {
        if (k === "fragment") return fragment2(g, x, y, t);
        const bob = Math.sin(t * 3 + x) * 2.5;
        g.save();
        g.translate(x, y + bob);
        const ring = (rgb) => {
            glow(g, 0, 0, 27, rgb, 0.35);
            g.strokeStyle = `rgba(${rgb},.55)`;
            g.lineWidth = 1;
            g.beginPath();
            g.arc(0, 0, 15, 0, 7);
            g.stroke();
        };
        if (k === "potion") {
            ring("217,119,122");
            R(g, -3, -11, 6, 4, "#c9b68a");
            R(g, -2, -7, 4, 3, "#d8dcd8");
            R(g, -6, -4, 12, 13, "#d9777a");
            R(g, -3, -1, 3, 7, "#f6c0c0");
        } else if (k === "relique") {
            ring("230,200,140");
            poly(g, [0, -12, 8, 0, 0, 12, -8, 0], "#e6c98c");
            poly(g, [0, -7, 4, 0, 0, 7, -4, 0], "#fff2cc");
        } else if (k === "dague") {
            ring("170,200,215");
            g.rotate(0.7);
            R(g, -2, -11, 4, 15, "#d5e2ea");
            R(g, -6, 4, 12, 3, "#b49a6c");
            R(g, -2, 7, 4, 5, "#7a5a40");
        } else if (k === "coeur") {
            ring("217,119,122");
            R(g, -7, -5, 6, 7, "#e0636a");
            R(g, 1, -5, 6, 7, "#e0636a");
            R(g, -5, 0, 10, 5, "#e0636a");
            R(g, -2, 4, 4, 4, "#e0636a");
        } else {
            ring("143,179,173");
            poly(g, [0, -9, 6, 2, 0, 8, -6, 2], "#a8dcd2");
        }
        g.restore();
    }

    function fragment2(g, x, base, t) {
        const y = base + Math.sin(t * 3 + x) * 3;
        glow(g, x, y, 32, "255,220,140", 0.5);
        g.strokeStyle = "rgba(230,200,140,.6)";
        g.lineWidth = 1;
        g.beginPath();
        g.arc(x, y, 17, t, t + 5);
        g.stroke();
        poly(g, [x - 4, y - 11, x + 3, y - 11, x + 1, y - 2, x + 7, y + 8, x - 3, y + 11, x - 7, y + 3, x - 2, y - 2], "#f0cf80");
    }

    // src/gameplay/projectiles-dessin.js
    function dessinerDague(g, d) {
        const f = Math.sign(d.vx), tip = f > 0 ? d.x + d.w : d.x;
        R(g, d.x + 2, d.y + 2, d.w - 4, 3, "#d5e2ea");
        poly(g, [tip, d.y + 3.5, tip - f * 6, d.y, tip - f * 6, d.y + 7], "#eef6fa");
        R(g, f > 0 ? d.x + 2 : d.x + d.w - 5, d.y, 3, 7, "#b49a6c");
    }

    function boule(g, s) {
        glow(g, s.x, s.y, s.r * 3, "255,130,50", 0.55);
        g.fillStyle = "#ffb45c";
        g.beginPath();
        g.arc(s.x, s.y, s.r, 0, 7);
        g.fill();
        R(g, s.x - 3, s.y - 3, 5, 5, "#fff0c0");
    }

    var GENRES = {
        os(g, s, t) {
            g.save();
            g.translate(s.x, s.y);
            g.rotate(t * 14);
            R(g, -8, -2, 16, 4, "#d8dccb");
            R(g, -9, -4, 4, 8, "#d8dccb");
            R(g, 5, -4, 4, 8, "#d8dccb");
            g.restore();
        },
        feu: boule,
        braise: boule,
        note(g, s) {
            glow(g, s.x, s.y, s.r * 3, "170,140,255", 0.55);
            g.fillStyle = "#cfc2ff";
            g.beginPath();
            g.arc(s.x, s.y + 3, s.r * 0.7, 0, 7);
            g.fill();
            R(g, s.x + 3, s.y - 10, 3, 13, "#cfc2ff");
            R(g, s.x + 3, s.y - 10, 9, 3, "#cfc2ff");
        }
    };

    function dessinerProjectile(g, s, t) {
        if (s.delay > 0) {
            const a = 0.35 + Math.sin(t * 22) * 0.2;
            R(g, s.x - 14, GROUND - 3, 28, 3, `rgba(255,150,70,${a + 0.3})`);
            R(g, s.x - 1, GROUND - 30, 2, 24, `rgba(255,150,70,${a * 0.6})`);
            return;
        }
        GENRES[s.kind](g, s, t);
    }

    function dessinerOnde(g, w, t, [corps, coeur] = ["#ff9a4c", "#ffe3a0"]) {
        const base = w.y + w.h, h = w.h + Math.sin(t * 30) * 3;
        poly(g, [w.x - 16, base, w.x - 5, base - h * 0.6, w.x + Math.sign(w.vx) * 5, base - h - 5, w.x + 8, base - h * 0.5, w.x + 16, base], corps);
        poly(g, [w.x - 7, base, w.x, base - h * 0.7, w.x + 7, base], coeur);
    }

    // src/interface/rendu.js
    function dessinerMonde(g, canvas, world, camera, {echelle, enJeu}) {
        const niveau = world.niveau, decor = niveau.decor, p = world.player, t = world.t;
        const s = niveau.cadrage ? niveau.cadrage(world, {echelle, largeur: canvas.width}) : echelle;
        const vw = canvas.width / s, vh = canvas.height / s;
        const cible2 = niveau.camera(world, {vw, vh});
        suivre(camera, cible2, cible2.douceurX, cible2.douceurY);
        const {x: camX, y: camY} = camera;
        const secousse = reducedMotion || !enJeu ? 0 : world.shake;
        const shx = rand(-secousse, secousse) * 0.5, shy = rand(-secousse, secousse) * 0.5;
        const scene = {
            world,
            camX,
            camY,
            vw,
            vh,
            shx,
            shy,
            // l'élément de largeur w posé en (x, y) est-il proche de l'écran ?
            vu: (x, y, w = 0) => x + w > camX - 80 && x < camX + vw + 80 && y > camY - 120 && y < camY + vh + 120
        };
        const systemes = (crochet) => {
            for (const sys of world.systems) sys[crochet]?.(g, world, scene);
        };
        g.setTransform(s, 0, 0, s, 0, 0);
        decor.fond(g, scene);
        g.setTransform(s, 0, 0, s, Math.round((shx - camX) * s), Math.round((shy - camY) * s));
        decor.arriere?.(g, scene);
        systemes("dessinerFond");
        decor.terrain(g, scene);
        systemes("dessiner");
        for (const c of world.candles) if (scene.vu(c.x, c.y)) dessinerChandelier(g, c.x, c.y, t);
        for (const it of world.items) if (scene.vu(it.x, it.y)) dessinerObjet(g, it.kind, it.x, it.y, t);
        for (const e of world.enemies) {
            if (e.hp <= 0 || !scene.vu(e.x, e.y, e.w)) continue;
            g.save();
            g.translate(Math.round(e.x + e.w / 2), Math.round(e.y + e.h));
            g.scale(e.face, 1);
            if (e.flash > 0) g.globalAlpha = 0.45;
            ENNEMIS[e.type].dessiner(g, e, t);
            g.restore();
        }
        const boss = world.boss && BOSS[niveau.boss.type];
        boss?.dessiner(g, world);
        systemes("dessinerDevant");
        g.save();
        if (p.inv > 0 && !p.dead && p.dash <= 0 && Math.floor(t * 18) % 2) g.globalAlpha = 0.4;
        dessinerHeros(g, p, t, porteeFouet(world));
        g.restore();
        for (const d of world.daggersFlying) dessinerDague(g, d);
        for (const q of world.shots) dessinerProjectile(g, q, t);
        for (const w of world.waves) dessinerOnde(g, w, t, boss?.ondes);
        systemes("dessinerPremierPlan");
        for (const q of world.particles) {
            g.globalAlpha = clamp(q.life * 3, 0, 1);
            R(g, q.x - q.size / 2, q.y - q.size / 2, q.size, q.size, q.color);
        }
        g.globalAlpha = 1;
        decor.apres?.(g, scene);
        const voile = decor.voile?.(world);
        if (voile) {
            g.setTransform(1, 0, 0, 1, 0, 0);
            g.fillStyle = voile;
            g.fillRect(0, 0, canvas.width, canvas.height);
        }
    }

    // src/interface/hud.js
    function creerHud() {
        let cache = {};
        const poser = (cle, valeur, appliquer) => {
            if (cache[cle] !== valeur) {
                cache[cle] = valeur;
                appliquer(valeur);
            }
        };
        const texte = (id) => (v) => {
            $(id).textContent = v;
        };
        return {
            vider() {
                cache = {};
            },
            afficher(world) {
                const p = world.player, h = world.niveau.hud(world);
                poser("vie", p.hp, (v) => {
                    [...$("pips").children].forEach((el, i) => el.classList.toggle("off", i >= v));
                    $("pips").setAttribute("aria-label", textes_fr_default4.vie(v));
                });
                poser("esquive", Math.round((1 - p.dashCd / delaiEsquive(world)) * 50) * 2, (v) => {
                    $("dodge-fill").style.width = v + "%";
                });
                poser("prete", p.dashCd <= 0, (v) => {
                    $("dodge-label").textContent = v ? textes_fr_default4.esquivePrete : textes_fr_default4.esquiveEnCours;
                });
                poser("acte", h.acte, texte("act"));
                poser("compteur", h.compteur, texte("relics"));
                poser("boss", !!world.boss, (v) => $("bar").classList.toggle("boss", v));
                poser("barre", Math.round(h.barre * 400) / 4, (v) => {
                    $("bar-fill").style.width = v + "%";
                });
                poser("barreTitre", h.barreLabel, (v) => {
                    $("bar").setAttribute("title", v);
                });
                poser("objectif", h.objectif, texte("objective"));
                poser("temps", formatTime(world.time), texte("time"));
                poser("ames", world.souls, (v) => {
                    $("souls").textContent = textes_fr_default4.ames(v);
                });
                poser("dagues", p.daggers, texte("ammo"));
            }
        };
    }

    // src/interface/panneaux.js
    function pause(world, {reprendre, brasier: brasier2, aide: aide2, titre}) {
        return {
            surtitre: world.niveau.hud(world).pause,
            titre: textes_fr_default4.pause.surtitre,
            corps: `<p>${world.niveau.textes.pause}</p>`,
            actions: [[textes_fr_default4.pause.reprendre, reprendre], [textes_fr_default4.pause.brasier, brasier2], [textes_fr_default4.pause.regles, aide2], [textes_fr_default4.retourTitre, titre]]
        };
    }

    function aide(campagne, depuisTitre, fermer) {
        const A = textes_fr_default4.aide, [premier, ...autres] = campagne;
        const liste = (points) => `<ul>${points.map((p) => `<li>${p}</li>`).join("")}</ul>`;
        const corps = `<p>${premier.textes.aide.objectif}</p>
    <h3>${A.commandes}</h3>
    <dl>${A.touches.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
    <p>${A.tactile}</p>
    <h3>${A.nuit}</h3>
    ${liste([...A.points, ...premier.textes.aide.points])}
    ${autres.map((n) => n.textes.aide ? `<h3>${n.textes.aide.titre}</h3>${liste(n.textes.aide.points)}` : "").join("")}`;
        return {
            surtitre: A.surtitre,
            titre: A.titre,
            corps,
            actions: [[depuisTitre ? A.fermer : textes_fr_default4.pause.reprendre, fermer]]
        };
    }

    function defaite(world, {brasier: brasier2, titre}) {
        const M = world.niveau.textes.mort;
        return {
            surtitre: `${formatTime(world.time)} · ${world.souls} âmes`,
            titre: M.titre,
            corps: `<p>${M.texte}</p>`,
            actions: [[world.config.relancer || textes_fr_default4.reprendreBrasier, brasier2], [textes_fr_default4.retourTitre, titre]]
        };
    }

    function victoire(world, {record, suivant, monter, rejouer, titre}) {
        const V = world.niveau.textes.victoire, annonce = suivant?.textes.annonce;
        const lignes = [[textes_fr_default4.bilan.temps, formatTime(world.time)], [textes_fr_default4.bilan.ames, world.souls], [textes_fr_default4.bilan.chutes, world.deaths], world.niveau.bilan(world)];
        const corps = `<p>${V.texte}</p><dl>${lignes.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>` + (record ? `<p><b>${textes_fr_default4.bilan.record}</b></p>` : "") + (annonce ? `<p><i>${annonce.texte}</i></p>` : "");
        const actions = [[V.rejouer, rejouer], [textes_fr_default4.retourTitre, titre]];
        if (annonce) actions.unshift([annonce.bouton, monter]);
        return {surtitre: V.surtitre, titre: V.titre, corps, actions};
    }

    // src/interface/clavier.js
    function brancherClavier(jeu2) {
        window.addEventListener("keydown", (e) => {
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.code === "Escape" || e.code === "KeyP" && !e.repeat) {
                e.preventDefault();
                if (jeu2.etat === "play") jeu2.pause();
                else if (jeu2.etat === "pause") jeu2.reprendre();
                else if (jeu2.etat === "help") jeu2.fermerAide();
                return;
            }
            if (e.code === "KeyR") {
                if (jeu2.etat === "dead" || jeu2.etat === "pause") jeu2.auBrasier();
                else if (jeu2.etat === "play") {
                    jeu2.toucheR = true;
                    if (!e.repeat) jeu2.annoncer(textes_fr_default4.maintenirR, 1.2);
                }
                return;
            }
            const a = KEYMAP[e.code];
            if (a && jeu2.etat === "play") {
                e.preventDefault();
                if (!e.repeat) jeu2.input.set(a, e.code, true);
            }
        });
        window.addEventListener("keyup", (e) => {
            if (e.code === "KeyR") {
                jeu2.toucheR = false;
                return;
            }
            const a = KEYMAP[e.code];
            if (a) jeu2.input.set(a, e.code, false);
        });
    }

    // src/interface/tactile.js
    function brancherTactile(jeu2) {
        const pad = $("touch"), doigts = /* @__PURE__ */ new Map();
        const lacher2 = (id) => {
            const btn = doigts.get(id);
            if (!btn) return;
            jeu2.input.set(btn.dataset.key, "touch" + id, false);
            doigts.delete(id);
            if (![...doigts.values()].includes(btn)) btn.classList.remove("on");
        };
        const appuyer = (id, btn) => {
            doigts.set(id, btn);
            btn.classList.add("on");
            if (jeu2.etat === "play") jeu2.input.set(btn.dataset.key, "touch" + id, true);
        };
        pad.addEventListener("pointerdown", (e) => {
            const btn = e.target.closest("button[data-key]");
            if (!btn) return;
            e.preventDefault();
            if (btn.hasPointerCapture?.(e.pointerId)) btn.releasePointerCapture(e.pointerId);
            appuyer(e.pointerId, btn);
        });
        window.addEventListener("pointermove", (e) => {
            if (!doigts.has(e.pointerId)) return;
            const btn = document.elementFromPoint(e.clientX, e.clientY)?.closest("#touch button[data-key]");
            if (btn && btn !== doigts.get(e.pointerId)) {
                lacher2(e.pointerId);
                appuyer(e.pointerId, btn);
            }
        });
        window.addEventListener("pointerup", (e) => lacher2(e.pointerId));
        window.addEventListener("pointercancel", (e) => lacher2(e.pointerId));
        pad.addEventListener("contextmenu", (e) => e.preventDefault());
        return {relacher: () => [...doigts.keys()].forEach(lacher2)};
    }

    // src/interface/jeu.js
    function creerJeu({campagne, sauvegarde = creerSauvegarde()}) {
        const input = creerEntrees(), events = creerBus(), camera = creerCamera(), hud = creerHud();
        let canvas, g, boucle, tactile, illustration, echelle = 1, retour = "title", maintienR = 0, delaiMessage = 0;
        let suivie = false;
        const enregistrer = () => {
            if (!jeu2.world.config.sauvegarde) return;
            sauvegarde.enregistrerReprise(jeu2.world.exporter());
            suivie = true;
        };
        const noterBilan = () => {
            if (suivie) sauvegarde.majBilan(jeu2.world.time, jeu2.world.deaths);
        };
        const jeu2 = {
            etat: "title",
            // title | play | pause | help | dead | win
            input,
            events,
            sauvegarde,
            campagne,
            world: null,
            toucheR: false,
            changer(etat) {
                jeu2.etat = etat;
                const auTitre = etat === "title" || etat === "help" && retour === "title";
                $("stage").dataset.mode = auTitre ? "title" : "game";
                document.querySelector(".app").toggleAttribute("data-playing", !auTitre);
                $("title").hidden = !auTitre;
                $("panel").hidden = etat === "play" || etat === "title";
                if (etat === "play") canvas.focus({preventScroll: true});
                input.clear();
                maintienR = 0;
            },
            // ---------- Parties ----------
            jouer(niveau, mode = "aventure", options = {}) {
                jeu2.world = creerMonde(niveau, {mode, input, events, ...options});
                suivie = !!options.reprise;
                Sound.mood = "calm";
                hud.vider();
                camera.recaler = true;
                jeu2.changer("play");
                if (options.reprise) jeu2.annoncer(textes_fr_default4.reprise, 2.4);
                else jeu2.annoncer(...jeu2.world.config.intro);
            },
            continuer({niveau, reprise}) {
                jeu2.jouer(niveau, reprise.mode, {reprise});
            },
            // passage à l'acte suivant : les âmes suivent, et la progression est aussitôt gardée
            monter(niveau, ames) {
                jeu2.jouer(niveau, "aventure", {ames});
                enregistrer();
            },
            reprendre() {
                jeu2.changer("play");
            },
            auBrasier() {
                jeu2.world.restore();
                Sound.mood = "calm";
                camera.recaler = true;
                jeu2.changer("play");
            },
            titre() {
                Sound.mood = "calm";
                $("toast").classList.remove("show");
                dessinerMenu({campagne, sauvegarde, jouer: jeu2.jouer, continuer: jeu2.continuer});
                jeu2.changer("title");
                $("btn-start").focus({preventScroll: true});
            },
            // ---------- Panneaux ----------
            panneau(etat, {surtitre, titre, corps, actions}) {
                $("panel-kicker").textContent = surtitre;
                $("panel-title").textContent = titre;
                $("panel-body").innerHTML = corps;
                const boite = $("panel-actions");
                boite.textContent = "";
                boite.append(...actions.map(([libelle, fn]) => bouton(libelle, fn)));
                $("toast").classList.remove("show");
                jeu2.changer(etat);
                $("panel").scrollTop = 0;
                boite.firstElementChild?.focus({preventScroll: true});
            },
            pause() {
                if (jeu2.etat !== "play") return;
                noterBilan();
                jeu2.panneau("pause", pause(jeu2.world, {
                    reprendre: jeu2.reprendre,
                    brasier: jeu2.auBrasier,
                    aide: jeu2.aide,
                    titre: jeu2.titre
                }));
            },
            aide() {
                if (jeu2.etat === "help") return jeu2.fermerAide();
                if (jeu2.etat === "dead" || jeu2.etat === "win") return;
                retour = jeu2.etat === "title" ? "title" : "play";
                jeu2.panneau("help", aide(campagne, retour === "title", jeu2.fermerAide));
            },
            fermerAide() {
                if (retour === "title") {
                    jeu2.changer("title");
                    $("btn-start").focus({preventScroll: true});
                } else jeu2.reprendre();
            },
            defaite() {
                noterBilan();
                jeu2.panneau("dead", defaite(jeu2.world, {brasier: jeu2.auBrasier, titre: jeu2.titre}));
            },
            victoire() {
                const w = jeu2.world, niveau = w.niveau, suivant = campagne[campagne.indexOf(niveau) + 1];
                const record = sauvegarde.record(`${niveau.id}.${w.mode}`, w.time);
                if (w.config.sauvegarde) {
                    sauvegarde.terminer(niveau.id);
                    suivie = false;
                }
                jeu2.panneau("win", victoire(w, {
                    record,
                    suivant,
                    monter: () => jeu2.monter(suivant, w.souls),
                    rejouer: () => jeu2.jouer(niveau, w.mode),
                    titre: jeu2.titre
                }));
            },
            annoncer(texte, secondes = 2.2) {
                const el = $("toast");
                el.textContent = texte;
                el.classList.add("show");
                delaiMessage = secondes;
            },
            son() {
                const actif = Sound.enable(!Sound.on);
                document.querySelectorAll("[data-sound-state]").forEach((e) => {
                    e.textContent = actif ? "on" : "off";
                });
                document.querySelectorAll('[data-action="sound"]').forEach((e) => e.setAttribute("aria-pressed", String(actif)));
            },
            // ---------- Affichage ----------
            redimensionner() {
                const cadre = $("view").getBoundingClientRect();
                const w = Math.max(1, cadre.width), h = Math.max(1, cadre.height);
                const dpr = Math.min(2, window.devicePixelRatio || 1);
                canvas.width = Math.round(w * dpr);
                canvas.height = Math.round(h * dpr);
                echelle = Math.min(w / VIEW_MIN_W, h / VIEW_H) * dpr;
                const k = clamp(600 / Math.max(w, h), 0.5, 1.2);
                illustration = peindreTitre(Math.round(w * k), Math.round(h * k));
                camera.recaler = true;
            },
            rendre(horloge) {
                if (!illustration) return;
                g.setTransform(1, 0, 0, 1, 0, 0);
                g.imageSmoothingEnabled = false;
                if ($("stage").dataset.mode === "title") return rendreTitre(horloge);
                dessinerMonde(g, canvas, jeu2.world, camera, {echelle, enJeu: jeu2.etat === "play"});
                hud.afficher(jeu2.world);
            },
            demarrer() {
                canvas = $("game");
                g = canvas.getContext("2d");
                const actions = {help: jeu2.aide, pause: jeu2.pause, sound: jeu2.son};
                document.querySelectorAll("[data-action]").forEach((el) => el.addEventListener("click", () => {
                    actions[el.dataset.action]();
                    if (jeu2.etat === "play") canvas.focus({preventScroll: true});
                }));
                brancherClavier(jeu2);
                tactile = brancherTactile(jeu2);
                const absence = () => {
                    jeu2.toucheR = false;
                    tactile.relacher();
                    input.clear();
                    jeu2.pause();
                };
                window.addEventListener("blur", absence);
                document.addEventListener("visibilitychange", () => {
                    if (document.hidden) absence();
                    else boucle.reprendre();
                });
                new ResizeObserver(() => {
                    jeu2.redimensionner();
                    jeu2.rendre(0);
                }).observe($("view"));
                dessinerMenu({campagne, sauvegarde, jouer: jeu2.jouer, continuer: jeu2.continuer});
                jeu2.redimensionner();
                boucle = demarrerBoucle({
                    enCours: () => jeu2.etat === "play",
                    simuler: (dt) => jeu2.world.update(dt),
                    apresImage(dt) {
                        maintienR = jeu2.toucheR ? maintienR + dt : 0;
                        if (maintienR > 0.65) {
                            jeu2.toucheR = false;
                            jeu2.auBrasier();
                        }
                        if (delaiMessage > 0 && (delaiMessage -= dt) <= 0) $("toast").classList.remove("show");
                    },
                    rendre: jeu2.rendre,
                    mesure(fps) {
                        if (jeu2.etat === "title") $("fps").textContent = `${fps} FPS · ${Math.round(1e3 / Math.max(1, fps))} ms`;
                    }
                });
                return jeu2;
            }
        };

        function rendreTitre(horloge) {
            const t = reducedMotion ? 0 : horloge;
            g.drawImage(illustration, 0, 0, canvas.width, canvas.height);
            const k = canvas.width / illustration.width;
            g.setTransform(k, 0, 0, k, 0, 0);
            oiseaux(g, t, illustration.width, illustration.height);
            for (let i = 0; i < 5; i++) {
                const x = (i * 190 + t * (6 + i * 2)) % (illustration.width + 300) - 150;
                glow(g, x, illustration.height * (0.7 + i % 3 * 0.045), 75, "150,170,195", 0.1);
            }
        }

        events.on("son", ({nom, options}) => Sound.play(nom, options));
        events.on("musique", (ambiance) => {
            Sound.mood = ambiance;
        });
        events.on("message", ({texte, duree}) => jeu2.annoncer(texte, duree));
        events.on("point.atteint", enregistrer);
        events.on("objet.ramasse", enregistrer);
        events.on("heros.mort", jeu2.defaite);
        events.on("partie.gagnee", jeu2.victoire);
        return jeu2;
    }

    // src/main.js
    var jeu = creerJeu({campagne: campagne_default}).demarrer();
    document.fonts?.ready.then(() => jeu.rendre(0));
    if (window.NOCTIS_TEST) window.noctis = jeu;
})();
