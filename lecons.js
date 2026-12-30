// Une leçon = un objet. Champs :
// id (ne jamais changer), niv, mat, titre, retenir[], qcm[[question, bonne, fausses[], explication]],
// exos[[consigne, réponse ou [réponses acceptées], explication]] ou exos(): même format, tiré au hasard,
// facultatif : schema et dernier élément d'une question = dessin (voir dessin() dans index.html), liens[[nom, adresse]], dessin: clé de l'image de la carte,
// strict: true si les accents comptent, ouvert: question à expliquer avec ses mots, attendu: ce qu'on doit y trouver.
const alea = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const signe = n => n < 0 ? `(−${-n})` : `${n}`;
const LECONS = [
  {
    id: "5-pc-circuits", niv: "5e", mat: "Physique-chimie", dessin: "Circuits", titre: "Les circuits en boucle simple",
    schema: ["circuit", { c: "DEL", fleche: true }],
    retenir: [
      "Le sens de rotation d'un moteur dépend du sens de branchement de la pile.",
      "Pour inverser la rotation, on permute les deux bornes de la pile, ou celles du moteur. Le courant a donc un sens précis.",
      "Une DEL (diode électroluminescente) ne laisse circuler le courant que dans un seul sens : celui de la flèche de son symbole.",
      "Branchée dans le sens passant, la DEL s'allume : elle laisse circuler le courant.",
      "Branchée dans le sens bloquant, la DEL reste éteinte : elle ne laisse pas circuler le courant.",
      "Par convention, en dehors du générateur, le courant circule de la borne + vers la borne −.",
    ],
    qcm: [
      ["Regarde ce circuit. La DEL est-elle allumée ?", "Oui, elle est dans le sens passant", ["Non, elle est dans le sens bloquant", "Non, l'interrupteur est ouvert", "Non, il manque une borne à la pile"], "Le courant part de la borne + et arrive dans le sens de la flèche de la DEL : elle s'allume.", ["circuit", { c: "DEL" }]],
      ["Et dans ce circuit, la DEL est-elle allumée ?", "Non, elle est dans le sens bloquant", ["Oui, elle est dans le sens passant", "Non, l'interrupteur est ouvert", "Oui, mais elle éclaire moins"], "Le courant arrive à l'opposé de la flèche du symbole : la DEL le bloque.", ["circuit", { c: "DEL", cinv: true }]],
      ["Pourquoi cette DEL est-elle éteinte ?", "L'interrupteur est ouvert", ["La DEL est dans le sens bloquant", "La pile est branchée à l'envers", "Une DEL ne s'allume jamais avec une pile"], "La DEL est bien placée, mais le circuit n'est pas fermé : le courant ne circule pas.", ["circuit", { c: "DEL", ouvert: true }]],
      ["On inverse les deux bornes de la pile. Que fait le moteur ?", "Il tourne dans l'autre sens", ["Il s'arrête", "Il tourne plus vite", "Rien ne change"], "Le sens de rotation dépend du sens du courant, donc du branchement de la pile.", ["circuit", { c: "M" }]],
      ["En dehors de la pile, dans quel sens circule le courant ?", "De la borne + vers la borne −", ["De la borne − vers la borne +", "Dans les deux sens à la fois", "Cela dépend de l'interrupteur"], "C'est une convention : du + vers le −, à l'extérieur du générateur."],
      ["Que veut dire DEL ?", "Diode électroluminescente", ["Diode électrique lente", "Détecteur électrique de lumière", "Double éclairage lumineux"], "Électroluminescente : qui produit de la lumière grâce à l'électricité."],
    ],
    exos: [
      ["Ici, la pile et la DEL sont toutes les deux inversées. La DEL est-elle allumée ? Réponds par oui ou non.", ["oui", "oui elle est allumée"], "La borne + est en bas. Le courant remonte donc dans la DEL, dans le sens de sa flèche.", ["circuit", { c: "DEL", cinv: true, pinv: true }]],
      ["Complète : une DEL laisse circuler le courant dans le sens de la … de son symbole.", ["flèche", "la flèche"], "La flèche du symbole montre le sens passant."],
      ["La DEL est éteinte alors que l'interrupteur est fermé et la pile neuve. Elle est branchée dans le sens…", ["bloquant", "sens bloquant", "le sens bloquant"], "Dans le sens bloquant, le courant ne circule pas."],
      ["En dehors de la pile, de quelle borne part le courant ? Écris + ou −.", ["+", "plus", "borne +", "la borne +", "la +", "le +"], "Le courant va de la borne + vers la borne −."],
    ],
    ouvert: "Comment peux-tu faire tourner un moteur dans un sens, puis dans l'autre ? Explique aussi pourquoi ça marche.",
    attendu: "On inverse les deux bornes de la pile (ou celles du moteur). Le courant circule alors dans l'autre sens, donc le moteur aussi.",
  },
  {
    id: "5-svt-dioxygene", niv: "5e", mat: "SVT", titre: "Comment l'organisme s'approvisionne en dioxygène",
    retenir: [
      "L'air entre par le nez ou la bouche. Il passe par la trachée, les bronches, les bronchioles, puis arrive dans les alvéoles pulmonaires.",
      "À l'inspiration, le diaphragme se contracte et s'abaisse : les poumons se remplissent d'air.",
      "Dans les alvéoles, le dioxygène de l'air passe dans le sang. Le dioxyde de carbone fait le trajet inverse.",
      "Cet échange est efficace : les alvéoles ont une très grande surface, une paroi très fine et beaucoup de petits vaisseaux sanguins.",
      "Le sang transporte ensuite le dioxygène jusqu'à tous les organes.",
      "L'air expiré contient moins de dioxygène et plus de dioxyde de carbone que l'air inspiré.",
    ],
    qcm: [
      ["Dans quel ordre l'air circule-t-il ?", "Trachée, bronches, bronchioles, alvéoles", ["Bronches, trachée, alvéoles, bronchioles", "Alvéoles, bronchioles, bronches, trachée", "Trachée, alvéoles, bronches, bronchioles"], "Les conduits sont de plus en plus fins, jusqu'aux alvéoles."],
      ["Où le dioxygène passe-t-il dans le sang ?", "Dans les alvéoles pulmonaires", ["Dans la trachée", "Dans le nez", "Dans l'estomac"], "Seules les alvéoles ont une paroi assez fine, en contact avec le sang."],
      ["Comparé à l'air inspiré, l'air expiré contient…", "moins de dioxygène et plus de dioxyde de carbone", ["plus de dioxygène et moins de dioxyde de carbone", "exactement les mêmes gaz en même quantité", "seulement du dioxyde de carbone"], "Une partie du dioxygène est passée dans le sang. Il en reste quand même dans l'air expiré."],
      ["Pourquoi les échanges sont-ils efficaces dans les alvéoles ?", "Grande surface, paroi fine et beaucoup de vaisseaux", ["Paroi épaisse et solide", "Petite surface bien protégée", "L'air y reste enfermé longtemps"], "Dépliées, toutes les alvéoles couvriraient à peu près la surface d'une grande salle."],
      ["Quel muscle s'abaisse quand on inspire ?", "Le diaphragme", ["Le biceps", "Le cœur", "La trachée"], "Le diaphragme est sous les poumons. En s'abaissant, il agrandit la cage thoracique."],
      ["Qu'est-ce qui transporte le dioxygène jusqu'aux muscles ?", "Le sang", ["L'air", "Les nerfs", "Les bronches"], "Le sang relie les poumons à tous les organes."],
    ],
    exos: [
      ["Comment s'appellent les minuscules sacs au bout des bronchioles ?", ["alvéoles", "les alvéoles", "alvéole", "alvéoles pulmonaires", "les alvéoles pulmonaires"], "Les alvéoles pulmonaires, là où se font les échanges avec le sang."],
      ["Comment s'appelle le gros conduit qui relie la gorge aux deux bronches ?", ["trachée", "la trachée"], "La trachée se divise ensuite en deux bronches, une par poumon."],
      ["Quel gaz passe du sang vers l'air des alvéoles ?", ["dioxyde de carbone", "le dioxyde de carbone", "CO2", "gaz carbonique", "le gaz carbonique"], "Le dioxyde de carbone, qu'on rejette en expirant."],
      ["L'air inspiré contient environ 21 % de dioxygène, l'air expiré environ 16 %. Quelle est la différence, en % ?", ["5", "5%"], "21 − 16 = 5. Cette part du dioxygène est passée dans le sang."],
    ],
    ouvert: "Raconte le voyage du dioxygène, de l'air jusqu'à un muscle.",
    attendu: "Nez ou bouche, trachée, bronches, bronchioles, alvéoles, passage dans le sang, puis transport par le sang jusqu'au muscle.",
  },
  {
    id: "5-techno-stockage", niv: "5e", mat: "Technologie", titre: "Optimiser l'espace de stockage",
    retenir: [
      "La taille d'un fichier se mesure en octets (o). Un octet vaut 8 bits.",
      "1 ko = 1 000 o, 1 Mo = 1 000 ko, 1 Go = 1 000 Mo, 1 To = 1 000 Go. Certains cours utilisent 1 024 : suis celui de ton prof.",
      "Du plus petit au plus grand : o, ko, Mo, Go, To.",
      "Souvent, un texte pèse quelques ko, une photo quelques Mo et un film un ou plusieurs Go.",
      "Pour comparer deux fichiers, on les met d'abord dans la même unité.",
      "Pour gagner de la place : supprimer l'inutile, compresser les fichiers, réduire la qualité des images et des vidéos.",
    ],
    liens: [
      ["Exercice 1 : Octet ? Kilooctets ?", "https://learningapps.org/view6004440"],
      ["Exercice 2 : classer les tailles", "https://learningapps.org/view6004789"],
      ["Exercice 3 : classer, niveau 2", "https://learningapps.org/view672563"],
      ["Exercice 4 : classer, niveau 3", "https://learningapps.org/view1178600"],
    ],
    qcm: [
      ["Combien y a-t-il d'octets dans 1 ko ?", "1 000", ["10", "100", "1 000 000"], "Kilo veut dire mille, comme dans kilomètre."],
      ["Quelle est la plus grande de ces tailles ?", "1 Go", ["1 Mo", "1 ko", "1 o"], "1 Go = 1 000 Mo."],
      ["Quel est l'ordre du plus petit au plus grand ?", "ko, Mo, Go, To", ["Mo, ko, Go, To", "ko, Go, Mo, To", "To, Go, Mo, ko"], "Kilo, méga, giga, téra : on multiplie par 1 000 à chaque fois."],
      ["Quel fichier pèse en général le plus lourd ?", "Un film en haute définition", ["Une page de texte", "Une photo", "Une chanson"], "Une vidéo, c'est des milliers d'images avec du son."],
      ["Quel est le plus gros fichier ?", "2 Mo", ["900 ko", "1 500 ko", "50 000 o"], "2 Mo = 2 000 ko, donc plus que 1 500 ko."],
      ["Comment réduire la place d'un fichier sans le supprimer ?", "Le compresser", ["Le renommer", "Le mettre sur le bureau", "L'ouvrir moins souvent"], "La compression, comme un fichier .zip, réduit la taille."],
    ],
    exos() {
      const a = alea(2, 9), b = alea(2, 9), c = alea(2, 9), n = [2, 4, 5][alea(0, 2)];
      return [
        [`Convertis : ${a} Go = … Mo`, [`${a * 1000}`, `${a * 1000}Mo`, `${a * 1024}`, `${a * 1024}Mo`], `1 Go = 1 000 Mo, donc ${a} × 1 000 = ${a * 1000}.`],
        [`Convertis : ${b} ko = … o`, [`${b * 1000}`, `${b * 1000}o`, `${b * 1024}`, `${b * 1024}o`], `1 ko = 1 000 o, donc ${b} × 1 000 = ${b * 1000}.`],
        [`Convertis : ${c}000 Mo = … Go`, [`${c}`, `${c}Go`], `On divise par 1 000 : ${c}000 ÷ 1 000 = ${c}.`],
        [`Une photo pèse ${n} Mo. Combien de photos tiennent dans 1 Go (1 000 Mo) ?`, [`${1000 / n}`, `${1000 / n} photos`], `1 000 ÷ ${n} = ${1000 / n}.`],
      ];
    },
    ouvert: "Ta tablette est presque pleine. Que fais-tu pour gagner de la place ? Donne deux solutions et explique-les.",
    attendu: "Par exemple : supprimer les vidéos inutiles, car ce sont les fichiers les plus lourds, compresser, réduire la qualité, ou déplacer des fichiers sur une clé USB.",
  },
  {
    id: "5-maths-scratch", niv: "5e", mat: "Maths", dessin: "Scratch", titre: "Programmer avec Scratch",
    schema: ["scratch", [[0, "ev", "quand le drapeau vert est cliqué"], [0, "st", "stylo en position d'écriture"], [0, "ct", "répéter 4 fois"], [1, "mv", "avancer de 50 pas"], [1, "mv", "tourner de 90 degrés"]]],
    retenir: [
      "Un programme est une suite d'instructions exécutées dans l'ordre, de haut en bas.",
      "Il démarre avec un événement, souvent « quand le drapeau vert est cliqué ».",
      "La boucle « répéter 4 fois » recommence 4 fois les blocs placés à l'intérieur.",
      "Le bloc « si … alors » exécute ses instructions seulement si la condition est vraie.",
      "Une variable garde une valeur en mémoire, par exemple un score, et cette valeur peut changer.",
      "Pour tracer un polygone régulier, le lutin tourne à chaque sommet de 360 ÷ nombre de côtés. Pour un carré : 360 ÷ 4 = 90 degrés.",
    ],
    qcm: [
      ["Quelle figure ce programme trace-t-il ?", "Un carré", ["Un triangle", "Un cercle", "Une ligne droite"], "4 côtés de même longueur et 4 angles de 90 degrés.", ["scratch", [[0, "st", "stylo en position d'écriture"], [0, "ct", "répéter 4 fois"], [1, "mv", "avancer de 50 pas"], [1, "mv", "tourner de 90 degrés"]]]],
      ["De combien de pas le lutin avance-t-il en tout ?", "60", ["10", "16", "6"], "6 fois 10 pas : 6 × 10 = 60.", ["scratch", [[0, "ct", "répéter 6 fois"], [1, "mv", "avancer de 10 pas"]]]],
      ["Combien vaut score à la fin ?", "10", ["2", "5", "7"], "On part de 0 et on ajoute 2, cinq fois : 5 × 2 = 10.", ["scratch", [[0, "va", "mettre score à 0"], [0, "ct", "répéter 5 fois"], [1, "va", "ajouter 2 à score"]]]],
      ["Que se passe-t-il si âge vaut 10 ?", "Le lutin ne dit rien", ["Le lutin dit « Entre ! »", "Le programme efface âge", "Le lutin dit « 12 »"], "10 n'est pas plus grand que 12 : la condition est fausse, donc le bloc est ignoré.", ["scratch", [[0, "ct", "si âge > 12 alors"], [1, "lk", "dire « Entre ! »"]]]],
      ["À quoi sert une boucle ?", "À répéter des instructions sans les réécrire", ["À arrêter le programme", "À changer de costume", "À choisir une couleur"], "Elle rend le programme plus court et plus facile à modifier."],
      ["Quel bloc faut-il pour que le lutin laisse une trace ?", "Stylo en position d'écriture", ["Avancer de 10 pas", "Répéter 10 fois", "Dire bonjour"], "Sans le stylo, le lutin se déplace mais ne dessine rien."],
    ],
    exos() {
      const r = alea(3, 9), p = alea(2, 9) * 10, d = alea(1, 9), k = alea(3, 6), m = alea(2, 5), [n, nom] = [[3, "triangle équilatéral"], [5, "pentagone régulier"], [6, "hexagone régulier"], [8, "octogone régulier"]][alea(0, 3)], c = alea(3, 12) * 10;
      return [
        ["De combien de pas le lutin avance-t-il en tout ?", [`${r * p}`, `${r * p} pas`], `${r} × ${p} = ${r * p}.`, ["scratch", [[0, "ct", `répéter ${r} fois`], [1, "mv", `avancer de ${p} pas`]]]],
        ["Combien vaut score à la fin ?", `${d + k * m}`, `${d} + ${k} × ${m} = ${d + k * m}.`, ["scratch", [[0, "va", `mettre score à ${d}`], [0, "ct", `répéter ${k} fois`], [1, "va", `ajouter ${m} à score`]]]],
        [`De combien de degrés faut-il tourner à chaque sommet pour tracer un ${nom} (${n} côtés) ?`, [`${360 / n}`, `${360 / n}°`, `${360 / n} degrés`], `360 ÷ ${n} = ${360 / n}.`],
        [`Le lutin trace un carré de ${c} pas de côté. Quel est son périmètre, en pas ?`, [`${4 * c}`, `${4 * c} pas`], `4 × ${c} = ${4 * c}.`],
      ];
    },
    ouvert: "Écris les étapes d'un programme qui trace un triangle équilatéral, et explique l'angle que tu choisis.",
    attendu: "Stylo en position d'écriture, répéter 3 fois : avancer, tourner de 120 degrés. L'angle vient de 360 ÷ 3 = 120.",
  },
  {
    id: "5-maths-relatifs", niv: "5e", mat: "Maths", titre: "Les nombres relatifs",
    retenir: [
      "Un nombre relatif a un signe (+ ou −) et une distance à zéro.",
      "Deux nombres opposés ont la même distance à zéro et des signes contraires : 7 et −7.",
      "Entre deux nombres négatifs, le plus petit est le plus éloigné de zéro : −9 < −2.",
      "Même signe : on ajoute les distances et on garde le signe. (−3) + (−5) = −8.",
      "Signes contraires : on soustrait les distances et on prend le signe du nombre le plus éloigné de zéro. 4 + (−6) = −2.",
      "Soustraire un nombre, c'est ajouter son opposé : 5 − (−2) = 5 + 2 = 7.",
    ],
    qcm: [
      ["Quel est l'opposé de −7 ?", "7", ["−7", "0", "1/7"], "Même distance à zéro, signe contraire."],
      ["Quel est le plus petit nombre ?", "−9", ["−2", "0", "5"], "Pense au thermomètre : −9 °C est plus froid que −2 °C."],
      ["Combien font (−3) + (−5) ?", "−8", ["8", "2", "−2"], "Même signe : 3 + 5 = 8, et on garde le signe −."],
      ["Combien font 4 + (−6) ?", "−2", ["2", "10", "−10"], "6 − 4 = 2, et −6 est le plus loin de zéro, donc −2."],
      ["Combien font 5 − (−2) ?", "7", ["3", "−3", "−7"], "Soustraire −2, c'est ajouter 2."],
      ["Quelle est la distance à zéro de −4 ?", "4", ["−4", "0", "8"], "Une distance n'est jamais négative."],
    ],
    exos() {
      const a = -alea(2, 12), b = -alea(2, 12), c = alea(2, 9), d = -(c + alea(1, 9)), e = -alea(2, 9), f = -alea(2, 9), t = alea(2, 8), u = t + alea(2, 9);
      const w = n => n < 0 ? `−${-n}` : `${n}`;
      return [
        [`Calcule ${signe(a)} + ${signe(b)}`, w(a + b), `Même signe : ${-a} + ${-b} = ${-a - b}, et on garde le signe −.`],
        [`Calcule ${c} + ${signe(d)}`, w(c + d), `Signes contraires : ${-d} − ${c} = ${-d - c}, et on prend le signe −.`],
        [`Calcule ${signe(e)} − ${signe(f)}`, w(e - f), `Soustraire ${w(f)}, c'est ajouter ${-f} : ${w(e)} + ${-f} = ${w(e - f)}.`],
        [`Il fait ${t} °C. La température baisse de ${u} °C. Combien fait-il en °C ?`, w(t - u), `${t} − ${u} = ${w(t - u)}.`],
      ];
    },
    ouvert: "Explique à quelqu'un pourquoi −9 est plus petit que −2.",
    attendu: "Sur une droite graduée, −9 est plus à gauche. Ou l'exemple du thermomètre : −9 °C est plus froid.",
  },
  {
    id: "5-fr-passe", niv: "5e", mat: "Français", titre: "Imparfait et passé simple", strict: true,
    retenir: [
      "Dans un récit, l'imparfait sert à décrire et à parler des habitudes.",
      "Le passé simple raconte les actions principales, celles qui font avancer l'histoire.",
      "Imparfait : -ais, -ais, -ait, -ions, -iez, -aient, pour tous les verbes.",
      "Passé simple des verbes en -er : -ai, -as, -a, -âmes, -âtes, -èrent.",
      "Autres verbes : souvent en -it / -irent (il finit, ils prirent), en -ut / -urent (il voulut) ou en -int / -inrent (il vint).",
    ],
    qcm: [
      ["À quoi sert surtout l'imparfait dans un récit ?", "À décrire et à parler des habitudes", ["À raconter une action soudaine", "À parler du futur", "À donner un ordre"], "Le décor est à l'imparfait, les actions principales sont au passé simple."],
      ["« Soudain, il … un cri. »", "entendit", ["entendait", "entendra", "entend"], "« Soudain » annonce une action qui fait avancer l'histoire : passé simple."],
      ["« Finir » au passé simple, avec « ils » :", "finirent", ["finissaient", "finiront", "finissèrent"], "Finissaient est à l'imparfait, et finissèrent n'existe pas."],
      ["« Manger » à l'imparfait, avec « nous » :", "mangions", ["mangeons", "mangâmes", "mangeâmes"], "À l'imparfait : -ions. Devant un i, le g garde le son j sans e."],
      ["« Chaque matin, elle … son chien. »", "promenait", ["promena", "promènera", "promènerait"], "« Chaque matin » indique une habitude : imparfait."],
      ["« Prendre » au passé simple, avec « je » :", "pris", ["prenais", "prit", "prendai"], "Je pris, tu pris, il prit."],
    ],
    exos: [
      ["Mets à l'imparfait : Ils (être) fatigués.", "étaient", "Radical ét- et terminaison -aient."],
      ["Mets au passé simple : Elle (chanter) toute la soirée.", "chanta", "Verbe en -er avec « elle » : -a."],
      ["Mets à l'imparfait : Nous (faire) la vaisselle.", "faisions", "Radical fais- et terminaison -ions."],
      ["Mets au passé simple : Ils (venir) nous aider.", "vinrent", "Venir : il vint, ils vinrent."],
    ],
    ouvert: "Écris deux phrases d'une histoire : une à l'imparfait et une au passé simple. Dis pourquoi tu as choisi ces temps.",
    attendu: "Une description ou une habitude à l'imparfait, puis une action soudaine au passé simple.",
  },
  {
    id: "5-hist-empires", niv: "5e", mat: "Histoire", titre: "Byzance et l'Empire carolingien",
    retenir: [
      "L'Empire byzantin est l'héritier de l'Empire romain d'Orient. Sa capitale est Constantinople.",
      "L'empereur byzantin, le basileus, a un pouvoir politique et un rôle religieux. Justinien règne au VIe siècle.",
      "Charlemagne, roi des Francs, est couronné empereur à Rome par le pape Léon III, le 25 décembre 800.",
      "Son palais principal est à Aix-la-Chapelle. Des envoyés, les missi dominici, surveillent les comtes.",
      "En 843, le traité de Verdun partage l'Empire entre ses trois petits-fils.",
    ],
    qcm: [
      ["En quelle année Charlemagne devient-il empereur ?", "800", ["476", "843", "1000"], "Il est couronné le jour de Noël de l'an 800."],
      ["Qui couronne Charlemagne ?", "Le pape Léon III", ["L'empereur Justinien", "Son père Pépin", "Le patriarche de Constantinople"], "Le couronnement a lieu à Rome."],
      ["Quelle est la capitale de l'Empire byzantin ?", "Constantinople", ["Rome", "Athènes", "Aix-la-Chapelle"], "C'est aujourd'hui Istanbul, en Turquie."],
      ["Qui est Justinien ?", "Un empereur byzantin", ["Un pape", "Un roi franc", "Un petit-fils de Charlemagne"], "Il règne au VIe siècle et fait bâtir la basilique Sainte-Sophie."],
      ["Que font les missi dominici ?", "Ils surveillent les comtes au nom de l'empereur", ["Ils élisent le pape", "Ils commandent la flotte", "Ils copient des livres"], "Leur nom veut dire « envoyés du maître »."],
      ["Que se passe-t-il au traité de Verdun, en 843 ?", "L'Empire carolingien est partagé en trois", ["Charlemagne est couronné", "Constantinople est prise", "L'Empire est réuni"], "Les trois petits-fils de Charlemagne se partagent ses territoires."],
    ],
    exos: [
      ["En quelle année Charlemagne est-il couronné empereur ?", ["800", "en 800", "l'an 800"], "Le 25 décembre 800."],
      ["Dans quelle ville a lieu ce couronnement ?", ["Rome", "à Rome"], "À Rome, par le pape."],
      ["Quelle est la capitale de l'Empire byzantin ?", ["Constantinople"], "Constantinople, aujourd'hui Istanbul."],
      ["Quel traité partage l'Empire carolingien en 843 ?", ["Verdun", "traité de Verdun", "le traité de Verdun"], "Le traité de Verdun."],
    ],
    ouvert: "Compare Charlemagne et l'empereur byzantin : cite un point commun et une différence.",
    attendu: "Point commun : ils se disent héritiers de Rome, sont chrétiens et liés à la religion. Différence : la capitale, l'époque, ou le rôle du pape dans le couronnement.",
  },
  {
    id: "5-pc-etats", niv: "5e", mat: "Physique-chimie", titre: "Les changements d'état de l'eau",
    retenir: [
      "L'eau existe à l'état solide, liquide et gazeux.",
      "Solide vers liquide : fusion. Liquide vers solide : solidification.",
      "Liquide vers gaz : vaporisation. Gaz vers liquide : liquéfaction.",
      "Pendant un changement d'état, la masse ne change pas, mais le volume change.",
      "L'eau pure gèle à 0 °C et bout à 100 °C au niveau de la mer. Pendant le changement d'état, sa température reste la même.",
    ],
    qcm: [
      ["Comment s'appelle le passage de solide à liquide ?", "La fusion", ["La solidification", "La vaporisation", "La liquéfaction"], "La glace qui fond : c'est une fusion."],
      ["Comment s'appelle le passage de liquide à gaz ?", "La vaporisation", ["La fusion", "La liquéfaction", "La solidification"], "L'ébullition et l'évaporation sont deux formes de vaporisation."],
      ["Un glaçon fond dans un verre fermé. Que devient la masse ?", "Elle reste la même", ["Elle augmente", "Elle diminue", "Elle devient nulle"], "La matière est toujours là : la masse se conserve."],
      ["Que devient le volume de l'eau quand elle gèle ?", "Il augmente", ["Il diminue", "Il reste le même", "Il devient nul"], "C'est pour cela qu'une bouteille pleine peut éclater au congélateur."],
      ["De l'eau pure bout au niveau de la mer. Que fait sa température ?", "Elle reste à 100 °C", ["Elle continue de monter", "Elle redescend à 0 °C", "Elle monte puis descend"], "Il y a un palier de température pendant l'ébullition."],
      ["Quel état n'a ni forme propre ni volume propre ?", "Le gaz", ["Le solide", "Le liquide", "La glace"], "Un gaz occupe toute la place disponible."],
    ],
    exos: [
      ["Comment s'appelle le passage de liquide à solide ?", ["solidification", "la solidification"], "L'eau qui gèle : c'est une solidification."],
      ["Comment s'appelle le passage de gaz à liquide ?", ["liquéfaction", "la liquéfaction", "condensation", "la condensation"], "C'est ce qui fait la buée sur une vitre froide."],
      ["À combien de degrés Celsius la glace d'eau pure fond-elle ?", ["0", "0°C", "0 degré", "zéro"], "Fusion et solidification se font toutes les deux à 0 °C."],
      ["On fait fondre 50 g de glace. Quelle masse d'eau obtient-on, en grammes ?", ["50", "50g", "50 grammes"], "La masse se conserve : 50 g."],
    ],
    ouvert: "Explique pourquoi il ne faut pas mettre une bouteille d'eau pleine au congélateur.",
    attendu: "En gelant, l'eau garde la même masse mais son volume augmente : la bouteille peut éclater.",
  },
];
