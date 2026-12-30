// Une leçon = un objet. Champs :
// id (ne jamais changer), niv, mat, titre, retenir[], qcm[[question, bonne, fausses[], explication]],
// exos[[consigne, réponse ou [réponses acceptées], explication]] ou exos(): même format, tiré au hasard,
// strict: true si les accents comptent, ouvert: question à expliquer avec ses mots, attendu: ce qu'on doit y trouver.
const alea = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const signe = n => n < 0 ? `(−${-n})` : `${n}`;
const LECONS = [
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
