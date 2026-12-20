// French texts of the cases, keyed by case id.
export default {
  "healthy": {
    team: "6 personnes, sprint de 2 semaines, produit mature.",
    fact: "L'équipe termine d'habitude une vingtaine de tickets par sprint.",
    hint: "Comparez l'épaisseur de « Prévus » et de « Terminés », puis regardez où finissent les rares tickets restants.",
    title: "Un sprint sain",
    proves: [
      "19 des 21 tickets prévus sont terminés (90 %).",
      "Seulement 2 ajouts, terminés tous les deux.",
      "Les 2 tickets restants sont commencés : aucun n'est resté en « To Do ».",
    ],
    suggests: [
      "L'engagement correspond à la capacité de l'équipe.",
      "Le travail avance sans s'accumuler dans un statut.",
    ],
    check: [
      "L'objectif de sprint est-il atteint ? Le diagramme compte des tickets, pas de la valeur.",
    ],
    context: "L'équipe a planifié selon ce qu'elle termine réellement. Deux petites corrections sont arrivées en cours de route et ont trouvé leur place. Deux tickets ont glissé de peu.",
    questions: [
      "Qu'est-ce qui a bien marché et que nous voulons garder ?",
      "Les deux tickets restants sont-ils encore prioritaires ?",
    ],
    actions: [
      "Ne pas chercher 100 % à tout prix : un ou deux tickets restants sont normaux.",
      "Garder ce diagramme comme référence pour lire les suivants.",
    ],
    compare: "un sprint à 100 % n'est pas forcément meilleur que celui-ci.",
  },
  "overcommitted": {
    team: "5 personnes, sprint de 2 semaines.",
    fact: "L'équipe termine d'habitude 14 à 16 tickets par sprint.",
    hint: "Comparez le nombre de tickets prévus à ce que l'équipe termine d'habitude. Qu'est devenu le surplus ?",
    title: "Un sprint surchargé dès le départ",
    proves: [
      "35 tickets prévus, 14 terminés (40 %).",
      "15 tickets finissent en « To Do ».",
      "Un seul ajout : les imprévus n'expliquent rien.",
    ],
    suggests: [
      "L'équipe a travaillé à son rythme normal ; c'est l'engagement qui dépassait le double de sa capacité.",
    ],
    check: [
      "La vélocité ou le nombre de tickets terminés lors des derniers sprints.",
      "Les absences : la capacité était-elle réduite ?",
    ],
    context: "Avant une démonstration importante, le Product Owner a demandé de « tout mettre dans le sprint pour ne rien oublier ». Personne n'a comparé la liste avec la capacité. L'équipe a livré autant que d'habitude, mais le sprint ressemble à un échec.",
    questions: [
      "Sur quoi nous sommes-nous basés pour accepter 35 tickets ?",
      "Si nous n'avions pu en prendre que 15, lesquels aurions-nous choisis ?",
    ],
    actions: [
      "Planifier à partir du nombre de tickets réellement terminés.",
      "Formuler un objectif de sprint, puis ne prendre que ce qui le sert.",
      "Laisser le reste, ordonné, dans le Product Backlog.",
    ],
    compare: "là aussi le prévu n'est pas fait, mais à cause d'une grosse branche « Ajoutés ».",
  },
  "acceptance": {
    team: "6 personnes, sprint de 2 semaines. Le Product Owner accepte chaque ticket.",
    fact: "Le Product Owner suit trois équipes.",
    hint: "Regardez dans quel statut finissent les tickets non terminés. Qui doit agir pour qu'ils avancent ?",
    title: "Des tickets en attente d'acceptation",
    proves: [
      "Seuls 6 des 19 tickets du sprint sont terminés (32 %).",
      "12 des 13 tickets non terminés finissent en « Waiting for acceptance ».",
      "Un seul ticket est encore en développement.",
    ],
    suggests: [
      "Le travail de l'équipe est presque fini ; c'est la dernière étape qui ne suit pas.",
      "Le taux de 32 % sous-estime fortement le travail réalisé.",
    ],
    check: [
      "Le temps passé dans ce statut : les tickets attendent-ils depuis des jours, ou sont-ils tous arrivés la veille de la fin ?",
    ],
    context: "Le Product Owner, partagé entre trois équipes, validait tout le dernier jour. Un imprévu ce jour-là, et presque rien n'a été accepté.",
    questions: [
      "Quand le Product Owner voit-il un ticket pour la première fois ?",
      "Quels tickets pourraient être acceptés par quelqu'un d'autre, selon des critères clairs ?",
    ],
    actions: [
      "Faire accepter les tickets au fil de l'eau, avec un créneau court et régulier.",
      "Écrire les critères d'acceptation avant le sprint.",
      "Limiter le nombre de tickets en attente : au-delà, on aide à valider avant d'en commencer d'autres.",
    ],
    compare: "même forme, mais le goulot est à l'intérieur de l'équipe.",
  },
  "unplanned": {
    team: "5 personnes, sprint de 2 semaines. L'équipe développe et assure le support.",
    fact: "Les demandes arrivent par chat, par e-mail et au détour d'un couloir.",
    hint: "Suivez séparément la branche « Prévus » et la branche « Ajoutés ». Laquelle se termine ?",
    title: "Un sprint envahi par des demandes non planifiées",
    proves: [
      "14 tickets ajoutés pour 19 prévus : 42 % du sprint n'était pas prévu.",
      "12 ajouts sur 14 sont terminés (86 %), contre 6 prévus sur 19 (32 %).",
      "10 tickets finissent en « To Do ».",
    ],
    suggests: [
      "Les ajouts sont passés devant le travail prévu.",
      "L'équipe n'est pas lente : elle a terminé 18 tickets.",
    ],
    check: [
      "Qui a demandé ces ajouts, et étaient-ils vraiment urgents ?",
      "La taille des ajouts : 12 petites corrections ne pèsent pas comme 12 fonctionnalités.",
    ],
    context: "Chaque demande du support paraissait petite et urgente. Les développeurs les prenaient directement, sans passer par le Product Owner. L'équipe était occupée en permanence, mais l'objectif de sprint a été manqué.",
    questions: [
      "Combien de ces demandes pouvaient attendre le sprint suivant ?",
      "Qui décide aujourd'hui de ce qui entre dans le sprint ?",
    ],
    actions: [
      "Un seul point d'entrée : toute demande passe par le Product Owner.",
      "Réserver une part de capacité aux imprévus, d'après l'historique.",
      "Pour chaque ajout, décider ce qui sort du sprint.",
      "Désigner à tour de rôle une personne pour le support.",
    ],
    compare: "beaucoup d'ajouts aussi, mais tout le prévu est terminé.",
  },
  "undercommitted": {
    team: "6 personnes, sprint de 2 semaines.",
    fact: "L'équipe termine d'habitude une vingtaine de tickets par sprint.",
    hint: "La branche « Ajoutés » est épaisse. A-t-elle fait du tort à la branche « Prévus » ?",
    title: "Pas assez de tickets au départ, sprint complété en route",
    proves: [
      "Les 8 tickets prévus sont tous terminés.",
      "12 tickets ajoutés : plus que de tickets prévus.",
      "9 ajouts sur 12 sont terminés.",
    ],
    suggests: [
      "L'équipe est arrivée au bout du Sprint Backlog et l'a rempli au fur et à mesure.",
      "Les ajouts comblent un vide ; ils ne perturbent pas.",
    ],
    check: [
      "Les dates d'ajout : après la fin des tickets prévus (complément) ou dès le premier jour (planification inachevée) ?",
    ],
    context: "Au Sprint Planning, seuls 8 tickets étaient prêts. L'équipe a démarré avec cela, puis a puisé dans le Product Backlog dès le quatrième jour, au gré de ce qui était disponible.",
    questions: [
      "Pourquoi n'y avait-il que 8 tickets prêts ?",
      "Les tickets ajoutés étaient-ils les plus importants, ou seulement les plus faciles à prendre ?",
    ],
    actions: [
      "Tenir un backlog affiné d'avance, avec un à deux sprints de travail prêt.",
      "Planifier selon la capacité habituelle.",
      "Préparer une courte liste ordonnée de « suivants » pour les fins de sprint.",
    ],
    compare: "les ajouts y prennent la place du prévu.",
  },
  "too-much-wip": {
    team: "7 personnes, sprint de 2 semaines. Chacun prend ses propres tickets.",
    fact: "Au daily, tout le monde dit « j'avance ».",
    hint: "Combien de tickets finissent « In Progress », pour combien de personnes ?",
    title: "Trop de tickets en cours en parallèle",
    proves: [
      "15 tickets finissent en « In Progress », pour 7 personnes.",
      "5 tickets terminés sur 23 (22 %).",
      "Seulement 2 tickets en « To Do » : presque tout a été commencé.",
    ],
    suggests: [
      "L'équipe commence plus qu'elle ne finit.",
      "Plus de deux tickets ouverts par personne : on passe d'un sujet à l'autre.",
    ],
    check: [
      "Le nombre de tickets en cours jour après jour : le diagramme ne montre que le dernier instant.",
      "L'âge des tickets en cours.",
      "La taille des tickets : sont-ils simplement trop gros ?",
    ],
    context: "Dès qu'un ticket ralentissait, chacun en ouvrait un autre pour rester occupé. Tout avançait un peu, presque rien n'arrivait au bout, et personne ne s'arrêtait pour aider un collègue à finir.",
    questions: [
      "Quel ticket pourrions-nous finir aujourd'hui si nous nous y mettions à deux ?",
      "Pourquoi ouvrons-nous un nouveau ticket au lieu de terminer celui-ci ?",
    ],
    actions: [
      "Fixer une limite de tickets en cours, par exemple le nombre de personnes, puis l'ajuster.",
      "Au daily, parcourir le tableau de droite à gauche : d'abord ce qui est proche de la fin.",
      "Travailler à plusieurs sur un ticket et découper les plus gros.",
    ],
    compare: "le surplus y reste en « To Do » au lieu d'être commencé.",
  },
  "not-ready": {
    team: "6 personnes, sprint de 2 semaines. L'analyse se fait dans l'équipe.",
    fact: "Le Sprint Planning a duré quatre heures.",
    hint: "Commencez par la colonne de gauche : dans quel état les tickets entrent-ils dans le sprint ?",
    title: "Des tickets pas prêts à être développés",
    proves: [
      "14 des 24 tickets prévus entrent en « To Analyse ».",
      "7 tickets finissent en « To Analyse ».",
      "11 tickets terminés sur 24 (46 %), sans aucun ajout.",
      "La matrice : 9 des 10 tickets entrés en « To Do » sont terminés, contre 2 des 14 entrés en « To Analyse ».",
    ],
    suggests: [
      "La préparation fait la différence : les tickets prêts se terminent bien, les autres peu.",
    ],
    check: [
      "Les deux groupes étaient-ils comparables, en taille et en difficulté ?",
      "Ce qui manque : une règle métier, une maquette, une décision ?",
    ],
    context: "Le backlog n'avait pas été affiné depuis un mois. L'équipe a accepté des titres sans contenu, en comptant les préciser pendant le sprint. Les réponses ont tardé.",
    questions: [
      "De quoi avons-nous besoin pour commencer un ticket sereinement ?",
      "Quand prenons-nous le temps d'affiner ?",
    ],
    actions: [
      "Se mettre d'accord sur ce que « prêt » veut dire, en quelques points.",
      "Prévoir un affinage régulier et court.",
      "Si un sujet est flou mais urgent, prévoir une étude limitée dans le temps plutôt qu'un ticket de développement.",
    ],
    compare: "les tickets y étaient prêts, mais une dépendance les a arrêtés.",
  },
  "stalled": {
    team: "5 personnes, sprint de 2 semaines. L'équipe exploite aussi la production.",
    fact: "La revue de sprint a été annulée : il n'y avait presque rien à montrer.",
    hint: "Comparez la première et la dernière colonne. Puis relisez le fait connu.",
    title: "Rien ne bouge : l'équipe était ailleurs",
    proves: [
      "2 tickets terminés sur 20 (10 %).",
      "La matrice : 18 des 20 tickets sont sur la diagonale, avec le même statut à la fin qu'à l'entrée.",
      "Aucun ajout enregistré.",
    ],
    suggests: [
      "L'équipe a très peu travaillé sur le sprint.",
      "Comme il n'y avait rien à montrer, un simple oubli de mise à jour est peu probable.",
    ],
    check: [
      "Les absences, les incidents, les demandes faites à l'équipe en dehors de Jira.",
      "Les temps enregistrés, s'ils existent.",
    ],
    context: "Un incident majeur en production a occupé toute l'équipe pendant huit jours. Personne n'a créé de ticket : dans Jira, ce travail n'existe pas.",
    questions: [
      "Qu'avons-nous fait pendant ces deux semaines ?",
      "À partir de quand savions-nous que l'objectif n'était plus tenable ?",
    ],
    actions: [
      "Rendre le travail imprévu visible : un ticket, même minimal, par incident.",
      "Renégocier le sprint dès que l'objectif est menacé ; s'il devient obsolète, le Product Owner peut annuler le sprint.",
      "Traiter la cause de l'incident pour éviter qu'il revienne.",
    ],
    compare: "le diagramme est presque identique, mais la cause est tout autre.",
  },
  "absorbed": {
    team: "7 personnes, sprint de 2 semaines. L'équipe développe et assure le support.",
    fact: "L'équipe garde environ un quart de son temps pour les imprévus.",
    hint: "Il y a des ajouts. Sont-ils un problème ici ?",
    title: "Des urgences absorbées sans dégât",
    proves: [
      "6 ajouts sur 23 tickets (26 %), tous terminés.",
      "15 tickets prévus sur 17 terminés (88 %).",
      "Aucun ticket ne reste en « To Do ».",
    ],
    suggests: [
      "La marge prévue pour les imprévus correspond à la réalité.",
    ],
    check: [
      "La part d'ajouts sur plusieurs sprints : la marge est-elle toujours bien réglée ?",
    ],
    context: "L'équipe sait par expérience que le support lui prend environ un quart de son temps. Elle planifie moins, et les urgences passent dans l'espace réservé.",
    questions: [
      "Les urgences ont-elles une cause commune que nous pourrions supprimer ?",
    ],
    actions: [
      "Conserver la marge et la recalculer régulièrement.",
      "Regrouper les urgences par cause pour en réduire le nombre.",
    ],
    compare: "les ajouts y dépassent la marge disponible et évincent le prévu.",
  },
  "review": {
    team: "8 personnes, sprint de 2 semaines. Toute modification doit être relue.",
    fact: "Deux développeurs seniors font l'essentiel des relectures.",
    hint: "Un statut concentre presque tous les tickets non terminés. Combien de personnes s'en occupent ?",
    title: "Un goulot en revue de code",
    proves: [
      "11 des 14 tickets non terminés finissent en « In Review ».",
      "6 tickets terminés sur 20 (30 %).",
      "Aucun ticket ne finit en « In Progress ».",
    ],
    suggests: [
      "Le code est écrit, mais la relecture avance moins vite que le développement.",
    ],
    check: [
      "Le temps d'attente avant la première relecture.",
      "La taille des modifications à relire.",
    ],
    context: "Six personnes produisaient, deux relisaient en plus de leur propre travail. Les modifications étaient grosses, donc leur relecture était repoussée à plus tard.",
    questions: [
      "Qui peut relire, et pourquoi seulement ces personnes ?",
      "Que fait-on quand on a fini son ticket : relire ou en ouvrir un autre ?",
    ],
    actions: [
      "Relire avant de commencer un nouveau ticket.",
      "Partager la relecture entre tous, en binôme pour apprendre.",
      "Faire de plus petites modifications.",
      "Limiter le nombre de tickets « In Review ».",
    ],
    compare: "les tickets s'y accumulent avant même d'arriver en revue.",
  },
  "carry-over": {
    team: "6 personnes, sprint de 2 semaines.",
    fact: "Le sprint précédent s'était mal terminé.",
    hint: "Dans quel statut un ticket neuf devrait-il entrer dans un sprint ? Et ici ?",
    title: "Un sprint lesté par le report du précédent",
    proves: [
      "14 des 22 tickets prévus étaient déjà commencés au démarrage.",
      "12 tickets terminés sur 22 (55 %).",
      "6 tickets finissent en « To Do », sans aucun ajout.",
      "La matrice : 10 des 12 tickets terminés étaient déjà commencés ; sur les 8 entrés en « To Do », seulement 2 sont terminés.",
    ],
    suggests: [
      "Le report risque de se reproduire au sprint suivant.",
    ],
    check: [
      "Ces tickets étaient-ils bien dans le sprint précédent ?",
      "Depuis combien de sprints certains sont-ils reportés ?",
    ],
    context: "Les tickets inachevés ont été basculés dans le nouveau sprint, puis l'équipe a ajouté de nouveaux tickets sans compter le travail restant sur les anciens.",
    questions: [
      "Chaque ticket reporté mérite-t-il encore d'être fait maintenant ?",
      "Avons-nous compté le report dans notre capacité ?",
    ],
    actions: [
      "Décider pour chaque reliquat : finir, redécouper ou remettre au backlog.",
      "Déduire le report de la capacité avant de prendre du neuf.",
      "Chercher la cause du report, et pas seulement le gérer.",
    ],
    compare: "des tickets déjà commencés aussi, mais tout près de la fin, ce qui donne un bon taux trompeur.",
  },
  "too-easy": {
    team: "8 personnes, sprint de 3 semaines.",
    fact: "L'équipe termine d'habitude environ 18 tickets par sprint.",
    hint: "Le diagramme est parfait. Comparez-le au fait connu.",
    title: "100 % terminé, mais un engagement trop prudent",
    proves: [
      "9 tickets prévus, 9 terminés, aucun ajout.",
      "C'est la moitié de ce que l'équipe termine d'habitude.",
    ],
    suggests: [
      "L'engagement était bien en dessous de la capacité, ou les tickets étaient nettement plus gros.",
    ],
    check: [
      "La taille des tickets et les absences.",
      "La date à laquelle le dernier ticket a été terminé.",
      "Le taux de réussite est-il utilisé pour juger l'équipe ?",
    ],
    context: "La direction suivait le pourcentage de tickets terminés. Après deux remarques, l'équipe a appris à promettre peu. Tout était fini à la moitié du sprint, et personne ne l'a signalé.",
    questions: [
      "Que risquons-nous si nous ne terminons pas tout ?",
      "Qu'avons-nous fait une fois le dernier ticket terminé ?",
    ],
    actions: [
      "Regarder l'atteinte de l'objectif plutôt que le pourcentage.",
      "Expliquer aux parties prenantes que 100 % à chaque sprint est un signal, pas un but.",
      "Quand tout est fini, prendre le ticket suivant du backlog.",
    ],
    compare: "même départ léger, mais l'équipe y a complété son sprint.",
  },
  "goal-change": {
    team: "6 personnes, sprint de 3 semaines.",
    fact: "Un nouveau client important a signé au milieu du sprint.",
    hint: "Regardez le nombre de tickets retirés, indiqué sous le diagramme.",
    title: "Un changement d'objectif en cours de sprint",
    proves: [
      "10 tickets ont été retirés du sprint et 9 y ont été ajoutés.",
      "7 ajouts sur 9 sont terminés, contre 5 tickets prévus sur 16.",
      "Hors retraits, 3 tickets seulement ne sont pas terminés.",
    ],
    suggests: [
      "Un échange volontaire : du travail est sorti pour en faire entrer un autre.",
      "« Non terminés » mélange ici retrait et travail inachevé : le lire seul serait trompeur.",
    ],
    check: [
      "Les dates : les retraits et les ajouts ont-ils eu lieu au même moment ?",
      "L'objectif de sprint a-t-il été reformulé ?",
    ],
    context: "Avec la signature du client, la priorité a changé. Le Product Owner et l'équipe ont retiré dix tickets prévus et en ont pris neuf nouveaux. La décision était sensée, mais deux tickets déjà entamés ont été laissés en plan.",
    questions: [
      "L'ancien objectif avait-il encore un sens ? Fallait-il annuler le sprint ?",
      "Aurions-nous pu attendre le sprint suivant ?",
    ],
    actions: [
      "Rendre le changement explicite : nouvel objectif, annoncé à tous.",
      "Finir ou ranger proprement le travail entamé.",
      "Si cela se répète, raccourcir les sprints.",
    ],
    compare: "des ajouts aussi, mais rien n'est retiré en échange.",
  },
  "blocked": {
    team: "5 personnes, sprint de 2 semaines. Le produit dépend de deux autres équipes et d'un fournisseur.",
    fact: "L'équipe signale ses blocages dans Jira.",
    hint: "Regardez le plus gros statut de fin parmi les non terminés, puis cherchez le même statut à l'entrée.",
    title: "Des tickets bloqués par l'extérieur",
    proves: [
      "10 des 11 tickets non terminés finissent en « Blocked ».",
      "2 tickets étaient déjà bloqués à l'entrée du sprint.",
      "9 tickets terminés sur 20 (45 %).",
    ],
    suggests: [
      "Le travail s'arrête à cause de dépendances plutôt que par manque de capacité.",
    ],
    check: [
      "La raison de chaque blocage : le diagramme ne dit pas qui bloque.",
      "La durée : depuis quand, et qui relance ?",
    ],
    context: "Le fournisseur a livré son interface avec dix jours de retard, et une autre équipe tardait à ouvrir des accès. Les blocages étaient bien signalés, mais personne n'était chargé de les lever.",
    questions: [
      "Quels blocages étaient prévisibles au Sprint Planning ?",
      "Qui s'occupe de chaque blocage, et pour quand ?",
    ],
    actions: [
      "Ne pas prendre un ticket déjà bloqué sans date de déblocage.",
      "Noter la cause et un responsable pour chaque blocage.",
      "Repérer les dépendances pendant l'affinage et se coordonner tôt.",
      "Développer avec une interface simulée en attendant.",
    ],
    compare: "l'équipe y attend aussi quelqu'un, mais en toute fin de parcours.",
  },
  "nearly-done": {
    team: "6 personnes, sprint de 2 semaines.",
    fact: "L'équipe est félicitée pour son bon taux de réussite.",
    hint: "Le taux est bon. Mais quel travail restait-il à faire au premier jour ?",
    title: "Un bon taux, porté par des tickets presque finis",
    proves: [
      "16 tickets terminés sur 21 (76 %).",
      "13 tickets entrent déjà en « In Test » ou « Waiting for acceptance ».",
      "La matrice : 14 des 16 tickets terminés étaient déjà commencés ; sur les 7 entrés en « To Do », seulement 2 sont terminés.",
    ],
    suggests: [
      "Le taux mesure surtout la fin du travail du sprint précédent.",
    ],
    check: [
      "Ces tickets étaient-ils bien dans le sprint précédent ?",
      "La date à laquelle ils ont été terminés : dans les premiers jours ?",
    ],
    context: "Beaucoup de tickets avaient manqué de peu la fin du sprint précédent. Ils ont été terminés en deux jours et comptés ici. Sur les 7 tickets neufs, 2 seulement sont arrivés au bout.",
    questions: [
      "Qu'avons-nous commencé et fini dans ce même sprint ?",
      "Pourquoi tant de tickets manquent-ils la fin de si peu ?",
    ],
    actions: [
      "Lire le taux avec le statut d'entrée à côté.",
      "Commencer moins de tickets en fin de sprint et aider à finir.",
      "Suivre le temps de cycle, qui ne dépend pas des limites du sprint.",
    ],
    compare: "même origine, mais les tickets y étaient moins avancés.",
  },
  "testing": {
    team: "7 personnes, dont un testeur. Sprint de 2 semaines.",
    fact: "Les tests sont surtout manuels.",
    hint: "Trouvez le statut qui retient les tickets et comparez avec la composition de l'équipe.",
    title: "Un goulot en test",
    proves: [
      "10 des 12 tickets non terminés finissent en « In Test ».",
      "9 tickets terminés sur 21 (43 %).",
      "2 tickets seulement restent en « In Progress ».",
    ],
    suggests: [
      "Les tickets arrivent en test plus vite qu'ils n'en sortent.",
    ],
    check: [
      "Quand ils y arrivent : régulièrement, ou tous les derniers jours ?",
      "Les allers-retours entre test et développement, que le diagramme ne montre pas.",
    ],
    context: "Toute l'équipe livrait à un seul testeur, et la plupart des tickets arrivaient en test les trois derniers jours. Pendant ce temps, les développeurs commençaient déjà la suite.",
    questions: [
      "Qui d'autre dans l'équipe peut tester ?",
      "Que pourrions-nous automatiser en premier ?",
    ],
    actions: [
      "Faire de la qualité l'affaire de toute l'équipe : les développeurs aident à tester.",
      "Limiter les tickets « In Test » ; au-delà, on ne commence rien de neuf.",
      "Automatiser les vérifications répétitives.",
      "Découper pour livrer en test dès les premiers jours.",
    ],
    compare: "même forme, mais l'attente dépend du Product Owner.",
  },
  "stale-statuses": {
    team: "5 personnes, sprint de 2 semaines.",
    fact: "À la revue de sprint, l'équipe a démontré la plupart des fonctionnalités prévues.",
    hint: "Le diagramme et le fait connu racontent-ils la même histoire ?",
    title: "Des statuts qui ne sont pas à jour",
    proves: [
      "Selon Jira, 2 tickets terminés sur 19 (11 %).",
      "Aucun ticket ne finit en revue, en test ou en attente d'acceptation.",
    ],
    suggests: [
      "Jira contredit la démonstration : ce sont sans doute les données qui sont fausses, pas le travail.",
      "Les étapes intermédiaires vides font penser que le tableau n'est pas utilisé au quotidien.",
    ],
    check: [
      "Ouvrir quelques tickets démontrés et regarder leur statut.",
      "La date des changements de statut : sont-ils tous groupés après la fin du sprint ?",
    ],
    context: "L'équipe travaille bien, mais met Jira à jour « quand elle y pense ». Le sprint a été clôturé avant le grand rangement habituel.",
    questions: [
      "À quoi nous sert le tableau ? Que faudrait-il changer pour qu'il nous aide ?",
      "Le workflow a-t-il trop d'étapes ?",
    ],
    actions: [
      "Mettre à jour le tableau pendant le daily, ensemble.",
      "Simplifier le workflow ou automatiser les transitions depuis le code.",
      "Ne tirer aucune conclusion sur l'équipe à partir de ce diagramme.",
    ],
    compare: "le diagramme est presque le même, mais rien n'avait été livré.",
  },
  "mixed": {
    team: "7 personnes, dont un testeur. Sprint de 2 semaines. L'équipe assure aussi le support.",
    fact: "En rétrospective, chacun a une explication différente.",
    hint: "Il y a plus d'un problème. Lisez les colonnes l'une après l'autre et notez un constat pour chacune.",
    title: "Plusieurs problèmes à la fois",
    proves: [
      "Entrée : 4 tickets arrivent en « To Analyse », et 4 finissent dans ce statut. La matrice montre que ce sont les mêmes.",
      "Origine : 9 ajouts sur 29 tickets (31 %). 6 ajouts sont terminés, contre 6 tickets prévus sur 20.",
      "Sortie : 8 des 17 tickets non terminés finissent en « In Test ».",
    ],
    suggests: [
      "Trois causes se cumulent : préparation insuffisante, demandes non planifiées et goulot en test.",
      "Les ajouts aggravent sans doute le goulot, car ils passent aussi par le test.",
    ],
    check: [
      "Laquelle des trois pèse le plus ? Comparer avec les sprints précédents.",
    ],
    context: "Aucune explication n'était fausse. Le support interrompait l'équipe, le seul testeur ne suivait plus, et quelques tickets flous n'ont jamais démarré.",
    questions: [
      "Si nous ne pouvions régler qu'un problème, lequel soulagerait aussi les autres ?",
      "Comment saurons-nous au prochain sprint que cela va mieux ?",
    ],
    actions: [
      "Choisir une seule amélioration à la fois. Ici, commencer par le test : c'est là que le plus de tickets s'arrêtent.",
      "Mettre ensuite un filtre à l'entrée des demandes non planifiées.",
      "Refaire le diagramme au sprint suivant et comparer.",
    ],
    compare: "le goulot en test seul, sans les autres causes.",
  },
};
