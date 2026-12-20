// Dutch texts of the cases, keyed by case id.
export default {
  "healthy": {
    team: "6 personen, sprint van 2 weken, volwassen product.",
    fact: "Het team rondt gewoonlijk een twintigtal tickets per sprint af.",
    hint: "Vergelijk de breedte van ‘Gepland’ en ‘Afgerond’ en kijk dan waar de weinige resterende tickets eindigen.",
    title: "Een gezonde sprint",
    proves: [
      "19 van de 21 geplande tickets zijn afgerond (90%).",
      "Slechts 2 toevoegingen, allebei afgerond.",
      "De 2 resterende tickets zijn begonnen: geen enkel staat nog in ‘To Do’.",
    ],
    suggests: [
      "Wat het team heeft toegezegd, past bij zijn capaciteit.",
      "Het werk stroomt door zonder zich in één status op te stapelen.",
    ],
    check: [
      "Is het sprintdoel gehaald? Het diagram telt tickets, geen waarde.",
    ],
    context: "Het team heeft gepland op basis van wat het werkelijk afrondt. Twee kleine correcties kwamen onderweg binnen en vonden hun plaats. Twee tickets haalden het einde net niet.",
    questions: [
      "Wat ging er goed dat we willen behouden?",
      "Hebben de twee resterende tickets nog prioriteit?",
    ],
    actions: [
      "Niet koste wat het kost 100% nastreven: een of twee resterende tickets zijn normaal.",
      "Dit diagram bewaren als referentie om de volgende te lezen.",
    ],
    compare: "een sprint met 100% is niet per se beter dan deze.",
  },
  "overcommitted": {
    team: "5 personen, sprint van 2 weken.",
    fact: "Het team rondt gewoonlijk 14 tot 16 tickets per sprint af.",
    hint: "Vergelijk het aantal geplande tickets met wat het team gewoonlijk afrondt. Wat is er met het teveel gebeurd?",
    title: "Een sprint die vanaf de start overladen is",
    proves: [
      "35 tickets gepland, 14 afgerond (40%).",
      "15 tickets eindigen in ‘To Do’.",
      "Eén enkele toevoeging: ongepland werk verklaart niets.",
    ],
    suggests: [
      "Het team werkte in zijn normale tempo; er was meer dan het dubbele van zijn capaciteit toegezegd.",
    ],
    check: [
      "De velocity of het aantal afgeronde tickets in de laatste sprints.",
      "Afwezigheden: was de capaciteit lager?",
    ],
    context: "Voor een belangrijke demo vroeg de Product Owner om ‘alles in de sprint te zetten, zodat er niets vergeten wordt’. Niemand vergeleek de lijst met de capaciteit. Het team leverde evenveel als anders, maar de sprint lijkt een mislukking.",
    questions: [
      "Waarop baseerden we ons toen we 35 tickets aanvaardden?",
      "Als we er maar 15 hadden kunnen nemen, welke hadden we dan gekozen?",
    ],
    actions: [
      "Plannen op basis van het aantal tickets dat werkelijk wordt afgerond.",
      "Een sprintdoel formuleren en dan alleen nemen wat daaraan bijdraagt.",
      "De rest geordend in de Product Backlog laten.",
    ],
    compare: "ook daar is het geplande werk niet af, maar door een brede tak ‘Toegevoegd’.",
  },
  "acceptance": {
    team: "6 personen, sprint van 2 weken. De Product Owner accepteert elk ticket.",
    fact: "De Product Owner volgt drie teams op.",
    hint: "Kijk in welke status de niet-afgeronde tickets eindigen. Wie moet iets doen om ze vooruit te helpen?",
    title: "Tickets die op acceptatie wachten",
    proves: [
      "Slechts 6 van de 19 tickets in de sprint zijn afgerond (32%).",
      "12 van de 13 niet-afgeronde tickets eindigen in ‘Waiting for acceptance’.",
      "Nog maar één ticket is in ontwikkeling.",
    ],
    suggests: [
      "Het werk van het team is bijna klaar; het is de laatste stap die niet volgt.",
      "Het percentage van 32% onderschat het geleverde werk sterk.",
    ],
    check: [
      "De tijd in deze status: wachten de tickets al dagen, of kwamen ze allemaal de dag voor het einde binnen?",
    ],
    context: "De Product Owner, verdeeld over drie teams, keurde alles op de laatste dag goed. Die dag kwam er iets tussen, en bijna niets werd geaccepteerd.",
    questions: [
      "Wanneer ziet de Product Owner een ticket voor het eerst?",
      "Welke tickets zou iemand anders kunnen accepteren, op basis van duidelijke criteria?",
    ],
    actions: [
      "Tickets doorlopend laten accepteren, op een kort en vast moment.",
      "De acceptatiecriteria voor de sprint opschrijven.",
      "Het aantal wachtende tickets beperken: daarboven helpt men eerst bij de acceptatie voordat men aan andere begint.",
    ],
    compare: "dezelfde vorm, maar de bottleneck zit binnen het team.",
  },
  "unplanned": {
    team: "5 personen, sprint van 2 weken. Het team doet ontwikkeling en support.",
    fact: "De vragen komen binnen via chat, via e-mail en in de gang.",
    hint: "Volg de tak ‘Gepland’ en de tak ‘Toegevoegd’ apart. Welke wordt afgerond?",
    title: "Een sprint overspoeld door ongeplande vragen",
    proves: [
      "14 toegevoegde tickets tegenover 19 geplande: 42% van de sprint was niet gepland.",
      "12 van de 14 toevoegingen zijn afgerond (86%), tegenover 6 van de 19 geplande tickets (32%).",
      "10 tickets eindigen in ‘To Do’.",
    ],
    suggests: [
      "De toevoegingen kregen voorrang op het geplande werk.",
      "Het team is niet traag: het rondde 18 tickets af.",
    ],
    check: [
      "Wie vroeg om deze toevoegingen, en waren ze echt dringend?",
      "De omvang van de toevoegingen: 12 kleine correcties wegen niet zo zwaar als 12 nieuwe functies.",
    ],
    context: "Elke supportvraag leek klein en dringend. De ontwikkelaars pakten ze rechtstreeks op, buiten de Product Owner om. Het team was voortdurend bezig, maar het sprintdoel werd niet gehaald.",
    questions: [
      "Hoeveel van deze vragen konden wachten tot de volgende sprint?",
      "Wie beslist vandaag wat er in de sprint komt?",
    ],
    actions: [
      "Eén toegangspunt: elke vraag gaat via de Product Owner.",
      "Een deel van de capaciteit voor ongepland werk reserveren, op basis van het verleden.",
      "Bij elke toevoeging beslissen wat er uit de sprint gaat.",
      "Om de beurt één persoon aanduiden voor support.",
    ],
    compare: "ook daar veel toevoegingen, maar al het geplande werk is afgerond.",
  },
  "undercommitted": {
    team: "6 personen, sprint van 2 weken.",
    fact: "Het team rondt gewoonlijk een twintigtal tickets per sprint af.",
    hint: "De tak ‘Toegevoegd’ is breed. Heeft die de tak ‘Gepland’ geschaad?",
    title: "Te weinig tickets bij de start, sprint onderweg aangevuld",
    proves: [
      "De 8 geplande tickets zijn allemaal afgerond.",
      "12 toegevoegde tickets: meer dan er gepland waren.",
      "9 van de 12 toevoegingen zijn afgerond.",
    ],
    suggests: [
      "Het team was door de Sprint Backlog heen en vulde die gaandeweg aan.",
      "De toevoegingen vullen een leegte op; ze verstoren niets.",
    ],
    check: [
      "De data van de toevoegingen: nadat de geplande tickets klaar waren (aanvulling) of al vanaf de eerste dag (onafgewerkte planning)?",
    ],
    context: "Bij de Sprint Planning waren er maar 8 tickets klaar om te starten. Het team begon daarmee en putte vanaf de vierde dag uit de Product Backlog, naargelang wat er beschikbaar was.",
    questions: [
      "Waarom waren er maar 8 tickets klaar om te starten?",
      "Waren de toegevoegde tickets de belangrijkste, of alleen de gemakkelijkste om op te pakken?",
    ],
    actions: [
      "De backlog vooraf verfijnd houden, met voor een tot twee sprints werk dat klaarstaat.",
      "Plannen volgens de gebruikelijke capaciteit.",
      "Een korte, geordende lijst met ‘volgende’ tickets voorbereiden voor het einde van de sprint.",
    ],
    compare: "daar nemen de toevoegingen de plaats in van het geplande werk.",
  },
  "too-much-wip": {
    team: "7 personen, sprint van 2 weken. Iedereen neemt zijn eigen tickets.",
    fact: "Op de daily zegt iedereen: ‘Ik schiet op.’",
    hint: "Hoeveel tickets eindigen in ‘In Progress’, en voor hoeveel personen?",
    title: "Te veel tickets tegelijk in uitvoering",
    proves: [
      "15 tickets eindigen in ‘In Progress’, voor 7 personen.",
      "5 van de 23 tickets afgerond (22%).",
      "Slechts 2 tickets in ‘To Do’: bijna alles is begonnen.",
    ],
    suggests: [
      "Het team begint meer dan het afmaakt.",
      "Meer dan twee open tickets per persoon: men springt van het ene onderwerp naar het andere.",
    ],
    check: [
      "Het aantal tickets in uitvoering, dag na dag: het diagram toont alleen het laatste moment.",
      "De leeftijd van de tickets in uitvoering.",
      "De omvang van de tickets: zijn ze gewoon te groot?",
    ],
    context: "Zodra een ticket vertraagde, opende iedereen een ander om bezig te blijven. Alles ging een beetje vooruit, bijna niets raakte af, en niemand stopte om een collega te helpen afronden.",
    questions: [
      "Welk ticket zouden we vandaag kunnen afmaken als we er met twee aan werken?",
      "Waarom openen we een nieuw ticket in plaats van dit af te maken?",
    ],
    actions: [
      "Een limiet voor tickets in uitvoering bepalen, bijvoorbeeld het aantal personen, en die daarna bijsturen.",
      "Op de daily het bord van rechts naar links overlopen: eerst wat bijna klaar is.",
      "Met meerderen aan een ticket werken en de grootste opsplitsen.",
    ],
    compare: "daar blijft het teveel in ‘To Do’ staan in plaats van te worden begonnen.",
  },
  "not-ready": {
    team: "6 personen, sprint van 2 weken. De analyse gebeurt in het team.",
    fact: "De Sprint Planning duurde vier uur.",
    hint: "Begin met de linkerkolom: in welke toestand komen de tickets de sprint binnen?",
    title: "Tickets die niet klaar zijn voor ontwikkeling",
    proves: [
      "14 van de 24 geplande tickets komen binnen in ‘To Analyse’.",
      "7 tickets eindigen in ‘To Analyse’.",
      "11 van de 24 tickets afgerond (46%), zonder enige toevoeging.",
      "De matrix: 9 van de 10 tickets die binnenkwamen in ‘To Do’ zijn afgerond, tegenover 2 van de 14 uit ‘To Analyse’.",
    ],
    suggests: [
      "De voorbereiding maakt het verschil: de tickets die klaar waren, worden goed afgerond, de andere zelden.",
    ],
    check: [
      "Waren de twee groepen vergelijkbaar, in omvang en in moeilijkheid?",
      "Wat er ontbreekt: een bedrijfsregel, een mock-up, een beslissing?",
    ],
    context: "De backlog was al een maand niet verfijnd. Het team aanvaardde titels zonder inhoud, met het idee ze tijdens de sprint te verduidelijken. De antwoorden lieten op zich wachten.",
    questions: [
      "Wat hebben we nodig om met een gerust hart aan een ticket te beginnen?",
      "Wanneer nemen we de tijd om te verfijnen?",
    ],
    actions: [
      "Afspreken wat ‘klaar om te starten’ betekent, in enkele punten.",
      "Korte en regelmatige verfijningssessies inplannen.",
      "Is een onderwerp vaag maar dringend, dan een in de tijd beperkt onderzoek plannen in plaats van een ontwikkelticket.",
    ],
    compare: "daar waren de tickets klaar om te starten, maar een afhankelijkheid hield ze tegen.",
  },
  "stalled": {
    team: "5 personen, sprint van 2 weken. Het team beheert ook de productieomgeving.",
    fact: "De Sprint Review werd geannuleerd: er was bijna niets te tonen.",
    hint: "Vergelijk de eerste en de laatste kolom. Lees daarna het bekende feit opnieuw.",
    title: "Niets beweegt: het team was elders",
    proves: [
      "2 van de 20 tickets afgerond (10%).",
      "De matrix: 18 van de 20 tickets staan op de diagonaal, met aan het einde dezelfde status als bij binnenkomst.",
      "Geen enkele toevoeging geregistreerd.",
    ],
    suggests: [
      "Het team heeft heel weinig aan de sprint gewerkt.",
      "Omdat er niets te tonen was, is gewoon vergeten bij te werken weinig waarschijnlijk.",
    ],
    check: [
      "Afwezigheden, incidenten, vragen aan het team buiten Jira om.",
      "De geregistreerde tijd, als die er is.",
    ],
    context: "Een groot incident in productie hield het hele team acht dagen bezig. Niemand maakte een ticket aan: in Jira bestaat dit werk niet.",
    questions: [
      "Wat hebben we die twee weken gedaan?",
      "Vanaf wanneer wisten we dat het doel niet meer haalbaar was?",
    ],
    actions: [
      "Ongepland werk zichtbaar maken: één ticket, hoe minimaal ook, per incident.",
      "De sprint heronderhandelen zodra het doel in gevaar komt; is het doel achterhaald, dan kan de Product Owner de sprint annuleren.",
      "De oorzaak van het incident aanpakken, zodat het niet terugkomt.",
    ],
    compare: "het diagram is bijna identiek, maar de oorzaak is een heel andere.",
  },
  "absorbed": {
    team: "7 personen, sprint van 2 weken. Het team doet ontwikkeling en support.",
    fact: "Het team houdt ongeveer een kwart van zijn tijd vrij voor ongepland werk.",
    hint: "Er zijn toevoegingen. Zijn ze hier een probleem?",
    title: "Dringende vragen opgevangen zonder schade",
    proves: [
      "6 toevoegingen op 23 tickets (26%), allemaal afgerond.",
      "15 van de 17 geplande tickets afgerond (88%).",
      "Geen enkel ticket blijft in ‘To Do’ staan.",
    ],
    suggests: [
      "De marge voor ongepland werk klopt met de werkelijkheid.",
    ],
    check: [
      "Het aandeel toevoegingen over meerdere sprints: is de marge nog altijd goed gekozen?",
    ],
    context: "Het team weet uit ervaring dat support ongeveer een kwart van zijn tijd kost. Het plant minder, en de dringende vragen passen in de gereserveerde ruimte.",
    questions: [
      "Hebben de dringende vragen een gemeenschappelijke oorzaak die we kunnen wegnemen?",
    ],
    actions: [
      "De marge behouden en regelmatig herberekenen.",
      "De dringende vragen per oorzaak groeperen om hun aantal te verminderen.",
    ],
    compare: "daar zijn de toevoegingen groter dan de beschikbare marge en verdringen ze het geplande werk.",
  },
  "review": {
    team: "8 personen, sprint van 2 weken. Elke wijziging moet worden nagelezen.",
    fact: "Twee senior ontwikkelaars doen het grootste deel van de reviews.",
    hint: "Eén status bevat bijna alle niet-afgeronde tickets. Hoeveel personen houden zich daarmee bezig?",
    title: "Een bottleneck in de codereview",
    proves: [
      "11 van de 14 niet-afgeronde tickets eindigen in ‘In Review’.",
      "6 van de 20 tickets afgerond (30%).",
      "Geen enkel ticket eindigt in ‘In Progress’.",
    ],
    suggests: [
      "De code is geschreven, maar de review gaat trager dan de ontwikkeling.",
    ],
    check: [
      "De wachttijd voor de eerste review.",
      "De omvang van de wijzigingen die moeten worden nagelezen.",
    ],
    context: "Zes personen produceerden, twee deden de reviews boven op hun eigen werk. De wijzigingen waren groot, dus werd de review ervan uitgesteld.",
    questions: [
      "Wie kan reviews doen, en waarom alleen deze personen?",
      "Wat doen we als ons ticket klaar is: een review, of een ander ticket openen?",
    ],
    actions: [
      "Eerst een review doen, dan pas een nieuw ticket beginnen.",
      "De reviews over iedereen verdelen, in duo's om te leren.",
      "Kleinere wijzigingen maken.",
      "Het aantal tickets in ‘In Review’ beperken.",
    ],
    compare: "daar stapelen de tickets zich al op voordat ze bij de review komen.",
  },
  "carry-over": {
    team: "6 personen, sprint van 2 weken.",
    fact: "De vorige sprint was slecht afgelopen.",
    hint: "In welke status hoort een nieuw ticket een sprint binnen te komen? En hier?",
    title: "Een sprint bezwaard door wat overbleef van de vorige",
    proves: [
      "14 van de 22 geplande tickets waren bij de start al begonnen.",
      "12 van de 22 tickets afgerond (55%).",
      "6 tickets eindigen in ‘To Do’, zonder enige toevoeging.",
      "De matrix: 10 van de 12 afgeronde tickets waren al begonnen; van de 8 die binnenkwamen in ‘To Do’ zijn er maar 2 afgerond.",
    ],
    suggests: [
      "De kans bestaat dat er in de volgende sprint opnieuw werk wordt doorgeschoven.",
    ],
    check: [
      "Zaten deze tickets echt in de vorige sprint?",
      "Al hoeveel sprints worden sommige doorgeschoven?",
    ],
    context: "De onafgewerkte tickets werden naar de nieuwe sprint verplaatst. Daarna voegde het team nieuwe tickets toe zonder het resterende werk aan de oude mee te tellen.",
    questions: [
      "Verdient elk doorgeschoven ticket het nog om nu gedaan te worden?",
      "Hebben we het doorgeschoven werk in onze capaciteit meegeteld?",
    ],
    actions: [
      "Voor elk restant beslissen: afmaken, opnieuw opsplitsen of terug naar de backlog.",
      "Het doorgeschoven werk van de capaciteit aftrekken voordat er nieuw werk bij komt.",
      "De oorzaak van het doorschuiven zoeken, en het niet alleen beheren.",
    ],
    compare: "ook daar al begonnen tickets, maar heel dicht bij het einde, wat een goed maar misleidend percentage geeft.",
  },
  "too-easy": {
    team: "8 personen, sprint van 3 weken.",
    fact: "Het team rondt gewoonlijk ongeveer 18 tickets per sprint af.",
    hint: "Het diagram is perfect. Vergelijk het met het bekende feit.",
    title: "100% afgerond, maar te voorzichtig gepland",
    proves: [
      "9 tickets gepland, 9 afgerond, geen enkele toevoeging.",
      "Dat is de helft van wat het team gewoonlijk afrondt.",
    ],
    suggests: [
      "Er was ruim minder toegezegd dan de capaciteit, of de tickets waren duidelijk groter.",
    ],
    check: [
      "De omvang van de tickets en de afwezigheden.",
      "De datum waarop het laatste ticket werd afgerond.",
      "Wordt het percentage gebruikt om het team te beoordelen?",
    ],
    context: "De directie volgde het percentage afgeronde tickets. Na twee opmerkingen leerde het team weinig te beloven. Halverwege de sprint was alles klaar, en niemand meldde het.",
    questions: [
      "Wat riskeren we als we niet alles afronden?",
      "Wat hebben we gedaan toen het laatste ticket klaar was?",
    ],
    actions: [
      "Kijken of het doel gehaald is, eerder dan naar het percentage.",
      "Aan de stakeholders uitleggen dat 100% in elke sprint een signaal is, geen doel.",
      "Als alles klaar is, het volgende ticket uit de backlog nemen.",
    ],
    compare: "dezelfde lichte start, maar daar vulde het team zijn sprint aan.",
  },
  "goal-change": {
    team: "6 personen, sprint van 3 weken.",
    fact: "Een belangrijke nieuwe klant tekende halverwege de sprint.",
    hint: "Kijk naar het aantal verwijderde tickets, vermeld onder het diagram.",
    title: "Een ander doel tijdens de sprint",
    proves: [
      "10 tickets zijn uit de sprint gehaald en 9 zijn eraan toegevoegd.",
      "7 van de 9 toevoegingen zijn afgerond, tegenover 5 van de 16 geplande tickets.",
      "Zonder de verwijderde tickets zijn er maar 3 niet afgerond.",
    ],
    suggests: [
      "Een bewuste ruil: er ging werk uit om ander werk binnen te laten.",
      "‘Niet afgerond’ vermengt hier verwijderd en onafgewerkt werk: alleen daarnaar kijken zou misleidend zijn.",
    ],
    check: [
      "De data: gebeurden de verwijderingen en de toevoegingen op hetzelfde moment?",
      "Is het sprintdoel opnieuw geformuleerd?",
    ],
    context: "Toen de klant tekende, veranderde de prioriteit. De Product Owner en het team haalden tien geplande tickets uit de sprint en namen er negen nieuwe in op. De beslissing was verstandig, maar twee tickets waaraan al gewerkt werd, bleven liggen.",
    questions: [
      "Had het oude doel nog zin? Had de sprint geannuleerd moeten worden?",
      "Hadden we tot de volgende sprint kunnen wachten?",
    ],
    actions: [
      "De wijziging expliciet maken: een nieuw doel, aan iedereen meegedeeld.",
      "Het begonnen werk afmaken of netjes opbergen.",
      "Als dit zich herhaalt, de sprints korter maken.",
    ],
    compare: "ook daar toevoegingen, maar er gaat niets uit in ruil.",
  },
  "blocked": {
    team: "5 personen, sprint van 2 weken. Het product hangt af van twee andere teams en een leverancier.",
    fact: "Het team meldt zijn blokkeringen in Jira.",
    hint: "Kijk naar de grootste eindstatus bij de niet-afgeronde tickets en zoek dan dezelfde status bij binnenkomst.",
    title: "Tickets die van buitenaf geblokkeerd zijn",
    proves: [
      "10 van de 11 niet-afgeronde tickets eindigen in ‘Blocked’.",
      "2 tickets waren al geblokkeerd toen ze de sprint binnenkwamen.",
      "9 van de 20 tickets afgerond (45%).",
    ],
    suggests: [
      "Het werk stopt door afhankelijkheden, eerder dan door een gebrek aan capaciteit.",
    ],
    check: [
      "De reden van elke blokkering: het diagram zegt niet wie blokkeert.",
      "De duur: sinds wanneer, en wie volgt het op?",
    ],
    context: "De leverancier leverde zijn interface tien dagen te laat, en een ander team deed er lang over om toegang te geven. De blokkeringen waren netjes gemeld, maar niemand was belast met het oplossen ervan.",
    questions: [
      "Welke blokkeringen waren voorspelbaar bij de Sprint Planning?",
      "Wie houdt zich met elke blokkering bezig, en tegen wanneer?",
    ],
    actions: [
      "Geen ticket opnemen dat al geblokkeerd is zonder datum waarop het vrijkomt.",
      "Voor elke blokkering de oorzaak en een verantwoordelijke noteren.",
      "Afhankelijkheden tijdens de verfijning opsporen en vroeg afstemmen.",
      "Intussen ontwikkelen met een gesimuleerde interface.",
    ],
    compare: "ook daar wacht het team op iemand, maar helemaal aan het einde van het proces.",
  },
  "nearly-done": {
    team: "6 personen, sprint van 2 weken.",
    fact: "Het team krijgt felicitaties voor zijn goede percentage afgeronde tickets.",
    hint: "Het percentage is goed. Maar hoeveel werk bleef er op de eerste dag nog te doen?",
    title: "Een goed percentage, gedragen door bijna afgewerkte tickets",
    proves: [
      "16 van de 21 tickets afgerond (76%).",
      "13 tickets komen al binnen in ‘In Test’ of ‘Waiting for acceptance’.",
      "De matrix: 14 van de 16 afgeronde tickets waren al begonnen; van de 7 die binnenkwamen in ‘To Do’ zijn er maar 2 afgerond.",
    ],
    suggests: [
      "Het percentage meet vooral het einde van het werk uit de vorige sprint.",
    ],
    check: [
      "Zaten deze tickets echt in de vorige sprint?",
      "De datum waarop ze werden afgerond: in de eerste dagen?",
    ],
    context: "Veel tickets hadden het einde van de vorige sprint net gemist. Ze werden in twee dagen afgemaakt en hier meegeteld. Van de 7 nieuwe tickets haalden er maar 2 het einde.",
    questions: [
      "Wat hebben we in deze ene sprint zowel begonnen als afgemaakt?",
      "Waarom missen zoveel tickets het einde op zo weinig na?",
    ],
    actions: [
      "Het percentage lezen met de status bij binnenkomst ernaast.",
      "Aan het einde van de sprint minder tickets beginnen en helpen afronden.",
      "De cycle time volgen, die niet van de grenzen van de sprint afhangt.",
    ],
    compare: "dezelfde herkomst, maar daar waren de tickets minder ver gevorderd.",
  },
  "testing": {
    team: "7 personen, onder wie één tester. Sprint van 2 weken.",
    fact: "Er wordt vooral handmatig getest.",
    hint: "Zoek de status die de tickets tegenhoudt en vergelijk met de samenstelling van het team.",
    title: "Een bottleneck bij het testen",
    proves: [
      "10 van de 12 niet-afgeronde tickets eindigen in ‘In Test’.",
      "9 van de 21 tickets afgerond (43%).",
      "Slechts 2 tickets blijven in ‘In Progress’ staan.",
    ],
    suggests: [
      "De tickets komen sneller bij het testen aan dan ze er weer uit gaan.",
    ],
    check: [
      "Wanneer ze daar aankomen: gespreid, of allemaal in de laatste dagen?",
      "Het heen-en-weer tussen test en ontwikkeling, dat het diagram niet toont.",
    ],
    context: "Het hele team leverde aan één tester, en de meeste tickets kwamen in de laatste drie dagen bij het testen aan. Intussen begonnen de ontwikkelaars al aan het volgende.",
    questions: [
      "Wie in het team kan er nog testen?",
      "Wat zouden we als eerste kunnen automatiseren?",
    ],
    actions: [
      "Van kwaliteit een zaak van het hele team maken: de ontwikkelaars helpen testen.",
      "Het aantal tickets in ‘In Test’ beperken; daarboven begint men aan niets nieuws.",
      "De steeds terugkerende controles automatiseren.",
      "Het werk opsplitsen, zodat er al in de eerste dagen iets te testen is.",
    ],
    compare: "dezelfde vorm, maar het wachten hangt af van de Product Owner.",
  },
  "stale-statuses": {
    team: "5 personen, sprint van 2 weken.",
    fact: "Op de Sprint Review toonde het team de meeste geplande functies.",
    hint: "Vertellen het diagram en het bekende feit hetzelfde verhaal?",
    title: "Statussen die niet bijgewerkt zijn",
    proves: [
      "Volgens Jira zijn 2 van de 19 tickets afgerond (11%).",
      "Geen enkel ticket eindigt in review, in test of in afwachting van acceptatie.",
    ],
    suggests: [
      "Jira spreekt de demonstratie tegen: waarschijnlijk zijn de gegevens fout, niet het werk.",
      "De lege tussenstappen doen vermoeden dat het bord niet dagelijks wordt gebruikt.",
    ],
    check: [
      "Enkele getoonde tickets openen en hun status bekijken.",
      "De data van de statuswijzigingen: vallen ze allemaal samen na het einde van de sprint?",
    ],
    context: "Het team werkt goed, maar werkt Jira bij ‘als het eraan denkt’. De sprint werd afgesloten voor de gebruikelijke grote opruiming.",
    questions: [
      "Waarvoor dient het bord? Wat moet er veranderen om er iets aan te hebben?",
      "Heeft de workflow te veel stappen?",
    ],
    actions: [
      "Het bord samen bijwerken tijdens de daily.",
      "De workflow vereenvoudigen of de overgangen vanuit de code automatiseren.",
      "Uit dit diagram geen enkele conclusie over het team trekken.",
    ],
    compare: "het diagram is bijna hetzelfde, maar daar was er niets opgeleverd.",
  },
  "mixed": {
    team: "7 personen, onder wie één tester. Sprint van 2 weken. Het team doet ook support.",
    fact: "Op de retrospective heeft iedereen een andere verklaring.",
    hint: "Er is meer dan één probleem. Lees de kolommen een voor een en noteer bij elke kolom een vaststelling.",
    title: "Meerdere problemen tegelijk",
    proves: [
      "Binnenkomst: 4 tickets komen binnen in ‘To Analyse’, en 4 eindigen in die status. De matrix toont dat het dezelfde zijn.",
      "Herkomst: 9 toevoegingen op 29 tickets (31%). 6 toevoegingen zijn afgerond, tegenover 6 van de 20 geplande tickets.",
      "Einde: 8 van de 17 niet-afgeronde tickets eindigen in ‘In Test’.",
    ],
    suggests: [
      "Drie oorzaken komen samen: onvoldoende voorbereiding, ongeplande vragen en een bottleneck bij het testen.",
      "De toevoegingen maken de bottleneck waarschijnlijk erger, want ook zij moeten getest worden.",
    ],
    check: [
      "Welke van de drie weegt het zwaarst? Vergelijk met de vorige sprints.",
    ],
    context: "Geen enkele verklaring was fout. Support onderbrak het team, de enige tester kon niet meer volgen, en enkele vage tickets zijn nooit begonnen.",
    questions: [
      "Als we maar één probleem konden oplossen, welk zou dan ook de andere verlichten?",
      "Hoe weten we in de volgende sprint dat het beter gaat?",
    ],
    actions: [
      "Eén verbetering tegelijk kiezen. Hier beginnen met het testen: daar blijven de meeste tickets steken.",
      "Daarna een filter zetten op de ongeplande vragen die binnenkomen.",
      "Het diagram in de volgende sprint opnieuw maken en vergelijken.",
    ],
    compare: "alleen de bottleneck bij het testen, zonder de andere oorzaken.",
  },
};
