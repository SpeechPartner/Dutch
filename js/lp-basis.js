// Stap 0 "Eerst de basis" per gespreksonderwerp (Leren), voor de app in het Nederlands. Gemaakt met
// tests/indeling/basis/patch-basis-talen.py uit talen/nl.txt. Zelfde opbouw als in de Spaanse app:
// LP_BASIS_W = stukje -> betekenis; LP_BASIS = per onderwerp de regels (nummers in RULES) en de zinnen.
var LP_BASIS_W = {
"Hallo!": {
"nl": "hello",
"en": "hello",
"de": "hallo",
"fr": "salut",
"es": "hola"
},
"Ik": {
"nl": "I",
"en": "I",
"de": "ich",
"fr": "je",
"es": "yo"
},
"ben": {
"nl": "am (from zijn: who or what you are)",
"en": "am (from zijn: who or what you are)",
"de": "bin (von zijn: wer oder was du bist)",
"fr": "suis (de zijn : qui ou ce que tu es)",
"es": "soy (de zijn: quién o qué eres)"
},
"heet": {
"nl": "am called (from heten)",
"en": "am called (from heten)",
"de": "heiße (von heten)",
"fr": "m'appelle (de heten)",
"es": "me llamo (de heten)"
},
"Hoe": {
"nl": "how",
"en": "how",
"de": "wie",
"fr": "comment",
"es": "cómo"
},
"heet je?": {
"nl": "are you called (je = informal you; the verb loses its -t)",
"en": "are you called (je = informal you; the verb loses its -t)",
"de": "heißt du (je = du; das Verb verliert sein -t)",
"fr": "tu t'appelles (je = tu ; le verbe perd son -t)",
"es": "te llamas (je = tú; el verbo pierde la -t)"
},
"Waar": {
"nl": "where",
"en": "where",
"de": "wo",
"fr": "où",
"es": "dónde"
},
"kom je": {
"nl": "do you come (question: verb first)",
"en": "do you come (question: verb first)",
"de": "kommst du (Frage: Verb vorne)",
"fr": "viens-tu (question : verbe en premier)",
"es": "vienes (pregunta: verbo primero)"
},
"vandaan?": {
"nl": "from (waar … vandaan = where from)",
"en": "from (waar … vandaan = where from)",
"de": "her (waar … vandaan = woher)",
"fr": "d'où (waar … vandaan = d'où)",
"es": "de dónde (waar … vandaan = de dónde)"
},
"Aangenaam": {
"nl": "nice to meet you (literally: pleasant)",
"en": "nice to meet you (literally: pleasant)",
"de": "freut mich (wörtlich: angenehm)",
"fr": "enchanté(e) (littéralement : agréable)",
"es": "mucho gusto (literalmente: agradable)"
},
"Een": {
"nl": "a, an",
"en": "a, an",
"de": "ein, eine",
"fr": "un, une",
"es": "un, una"
},
"een": {
"nl": "a, an",
"en": "a, an",
"de": "ein, eine",
"fr": "un, une",
"es": "un, una"
},
"kaartje,": {
"nl": "ticket (het kaartje; -je = small)",
"en": "ticket (het kaartje; -je = small)",
"de": "Fahrkarte (het kaartje; -je = klein)",
"fr": "billet (het kaartje ; -je = petit)",
"es": "billete (het kaartje; -je = pequeño)"
},
"alstublieft": {
"nl": "please (polite)",
"en": "please (polite)",
"de": "bitte (höflich)",
"fr": "s'il vous plaît",
"es": "por favor"
},
"retour": {
"nl": "return ticket",
"en": "return ticket",
"de": "Rückfahrkarte",
"fr": "aller-retour",
"es": "ida y vuelta"
},
"Hoe laat": {
"nl": "what time (literally: how late)",
"en": "what time (literally: how late)",
"de": "um wie viel Uhr (wörtlich: wie spät)",
"fr": "à quelle heure (littéralement : comment tard)",
"es": "a qué hora (literalmente: qué tan tarde)"
},
"vertrekt": {
"nl": "leaves (from vertrekken)",
"en": "leaves (from vertrekken)",
"de": "fährt ab (von vertrekken)",
"fr": "part (de vertrekken)",
"es": "sale (de vertrekken)"
},
"de trein?": {
"nl": "the train (de trein)",
"en": "the train (de trein)",
"de": "der Zug (de trein)",
"fr": "le train (de trein)",
"es": "el tren (de trein)"
},
"Heel erg bedankt": {
"nl": "thank you very much",
"en": "thank you very much",
"de": "vielen Dank",
"fr": "merci beaucoup",
"es": "muchas gracias"
},
"Pardon,": {
"nl": "excuse me",
"en": "excuse me",
"de": "Entschuldigung",
"fr": "pardon",
"es": "perdone"
},
"waar is": {
"nl": "where is",
"en": "where is",
"de": "wo ist",
"fr": "où est",
"es": "dónde está"
},
"het museum?": {
"nl": "the museum (het: neuter word)",
"en": "the museum (het: neuter word)",
"de": "das Museum (het: sächlich)",
"fr": "le musée (het : neutre)",
"es": "el museo (het: neutro)"
},
"Rechtdoor": {
"nl": "straight on",
"en": "straight on",
"de": "geradeaus",
"fr": "tout droit",
"es": "todo recto"
},
"Naar links": {
"nl": "to the left",
"en": "to the left",
"de": "nach links",
"fr": "à gauche",
"es": "a la izquierda"
},
"of": {
"nl": "or",
"en": "or",
"de": "oder",
"fr": "ou",
"es": "o"
},
"naar rechts": {
"nl": "to the right",
"en": "to the right",
"de": "nach rechts",
"fr": "à droite",
"es": "a la derecha"
},
"Is het": {
"nl": "is it (question: verb first)",
"en": "is it (question: verb first)",
"de": "ist es (Frage: Verb vorne)",
"fr": "est-ce que c'est (question : verbe en premier)",
"es": "está, es (pregunta: verbo primero)"
},
"ver?": {
"nl": "far",
"en": "far",
"de": "weit",
"fr": "loin",
"es": "lejos"
},
"Naar het hotel,": {
"nl": "to the hotel",
"en": "to the hotel",
"de": "zum Hotel",
"fr": "à l'hôtel",
"es": "al hotel"
},
"heb": {
"nl": "have (from hebben)",
"en": "have (from hebben)",
"de": "habe (von hebben)",
"fr": "ai (de hebben)",
"es": "tengo (de hebben)"
},
"geen haast": {
"nl": "no hurry (geen with a noun)",
"en": "no hurry (geen with a noun)",
"de": "keine Eile (geen bei einem Nomen)",
"fr": "pas pressé (geen avec un nom)",
"es": "ninguna prisa (geen con un sustantivo)"
},
"Hoeveel": {
"nl": "how much",
"en": "how much",
"de": "wie viel",
"fr": "combien",
"es": "cuánto"
},
"is het?": {
"nl": "is it",
"en": "is it",
"de": "ist es",
"fr": "c'est",
"es": "es"
},
"Dank u.": {
"nl": "thank you (u = polite you)",
"en": "thank you (u = polite you)",
"de": "danke (u = Sie)",
"fr": "merci (u = vous)",
"es": "gracias (u = usted)"
},
"Dag!": {
"nl": "bye, goodbye",
"en": "bye, goodbye",
"de": "tschüss",
"fr": "au revoir",
"es": "adiós"
},
"koffie,": {
"nl": "coffee (de koffie)",
"en": "coffee (de koffie)",
"de": "Kaffee (de koffie)",
"fr": "café (de koffie)",
"es": "café (de koffie)"
},
"Met melk": {
"nl": "with milk",
"en": "with milk",
"de": "mit Milch",
"fr": "avec du lait",
"es": "con leche"
},
"Om mee te nemen": {
"nl": "to take away",
"en": "to take away",
"de": "zum Mitnehmen",
"fr": "à emporter",
"es": "para llevar"
},
"Voor hier": {
"nl": "for here",
"en": "for here",
"de": "für hier",
"fr": "sur place",
"es": "para tomar aquí"
},
"tafel": {
"nl": "table (de tafel)",
"en": "table (de tafel)",
"de": "Tisch (de tafel)",
"fr": "table (de tafel)",
"es": "mesa (de tafel)"
},
"voor twee,": {
"nl": "for two",
"en": "for two",
"de": "für zwei",
"fr": "pour deux",
"es": "para dos"
},
"wil graag": {
"nl": "would like (literally: want gladly)",
"en": "would like (literally: want gladly)",
"de": "möchte (wörtlich: will gern)",
"fr": "voudrais (littéralement : veux volontiers)",
"es": "quisiera (literalmente: quiero con gusto)"
},
"water": {
"nl": "water (het water)",
"en": "water (het water)",
"de": "Wasser (het water)",
"fr": "eau (het water)",
"es": "agua (het water)"
},
"Wat lekker!": {
"nl": "how tasty!",
"en": "how tasty!",
"de": "wie lecker!",
"fr": "que c'est bon !",
"es": "¡qué rico!"
},
"De rekening,": {
"nl": "the bill (de rekening)",
"en": "the bill (de rekening)",
"de": "die Rechnung (de rekening)",
"fr": "l'addition (de rekening)",
"es": "la cuenta (de rekening)"
},
"Wat": {
"nl": "what",
"en": "what",
"de": "was",
"fr": "que, quoi",
"es": "qué"
},
"kost": {
"nl": "costs (from kosten)",
"en": "costs (from kosten)",
"de": "kostet (von kosten)",
"fr": "coûte (de kosten)",
"es": "cuesta (de kosten)"
},
"het?": {
"nl": "it",
"en": "it",
"de": "es",
"fr": "ça",
"es": "eso"
},
"het": {
"nl": "it",
"en": "it",
"de": "es",
"fr": "ça",
"es": "lo"
},
"Met de pinpas,": {
"nl": "by (debit) card",
"en": "by (debit) card",
"de": "mit Karte",
"fr": "par carte",
"es": "con tarjeta"
},
"Contant": {
"nl": "in cash",
"en": "in cash",
"de": "bar",
"fr": "en espèces",
"es": "en efectivo"
},
"tasje,": {
"nl": "bag (het tasje; -je = small)",
"en": "bag (het tasje; -je = small)",
"de": "Tüte (het tasje)",
"fr": "sac (het tasje)",
"es": "bolsa (het tasje)"
},
"Goedendag": {
"nl": "good day, hello",
"en": "good day, hello",
"de": "guten Tag",
"fr": "bonjour",
"es": "buenos días"
},
"reservering": {
"nl": "booking (de reservering)",
"en": "booking (de reservering)",
"de": "Reservierung (de reservering)",
"fr": "réservation (de reservering)",
"es": "reserva (de reservering)"
},
"Hier is": {
"nl": "here is",
"en": "here is",
"de": "hier ist",
"fr": "voici",
"es": "aquí está"
},
"mijn paspoort": {
"nl": "my passport (het paspoort)",
"en": "my passport (het paspoort)",
"de": "mein Pass (het paspoort)",
"fr": "mon passeport (het paspoort)",
"es": "mi pasaporte (het paspoort)"
},
"Is er": {
"nl": "is there",
"en": "is there",
"de": "gibt es",
"fr": "il y a",
"es": "hay"
},
"wifi?": {
"nl": "wifi",
"en": "wifi",
"de": "WLAN",
"fr": "wifi",
"es": "wifi"
},
"Wat is er": {
"nl": "what is (there)",
"en": "what is (there)",
"de": "was ist",
"fr": "qu'est-ce qu'il y a",
"es": "qué hay"
},
"aan de hand?": {
"nl": "going on (wat is er aan de hand = what's the matter)",
"en": "going on (wat is er aan de hand = what's the matter)",
"de": "los (wat is er aan de hand = was ist los)",
"fr": "qui se passe (wat is er aan de hand = qu'est-ce qui se passe)",
"es": "pasa (wat is er aan de hand = qué pasa)"
},
"voel me": {
"nl": "feel (from zich voelen)",
"en": "feel (from zich voelen)",
"de": "fühle mich (von zich voelen)",
"fr": "me sens (de zich voelen)",
"es": "me siento (de zich voelen)"
},
"niet goed": {
"nl": "not well",
"en": "not well",
"de": "nicht gut",
"fr": "pas bien",
"es": "no bien"
},
"hoofdpijn": {
"nl": "headache (de hoofdpijn)",
"en": "headache (de hoofdpijn)",
"de": "Kopfschmerzen (de hoofdpijn)",
"fr": "mal de tête (de hoofdpijn)",
"es": "dolor de cabeza (de hoofdpijn)"
},
"koorts": {
"nl": "fever (de koorts)",
"en": "fever (de koorts)",
"de": "Fieber (de koorts)",
"fr": "fièvre (de koorts)",
"es": "fiebre (de koorts)"
},
"afspraak": {
"nl": "appointment (de afspraak)",
"en": "appointment (de afspraak)",
"de": "Termin (de afspraak)",
"fr": "rendez-vous (de afspraak)",
"es": "cita (de afspraak)"
},
"Heeft u": {
"nl": "do you have (u = polite you)",
"en": "do you have (u = polite you)",
"de": "haben Sie (u = Sie)",
"fr": "vous avez (u = vous)",
"es": "tiene usted (u = usted)"
},
"maandag": {
"nl": "Monday",
"en": "Monday",
"de": "Montag",
"fr": "lundi",
"es": "lunes"
},
"tijd?": {
"nl": "time (de tijd)",
"en": "time (de tijd)",
"de": "Zeit (de tijd)",
"fr": "temps (de tijd)",
"es": "tiempo (de tijd)"
},
"Maandag": {
"nl": "on Monday",
"en": "on Monday",
"de": "am Montag",
"fr": "lundi",
"es": "el lunes"
},
"kan ik": {
"nl": "can I (verb in second place)",
"en": "can I (verb in second place)",
"de": "kann ich (Verb an Stelle 2)",
"fr": "je peux (verbe en 2e position)",
"es": "puedo (verbo en 2.º lugar)"
},
"niet": {
"nl": "not",
"en": "not",
"de": "nicht",
"fr": "pas",
"es": "no"
},
"'s Ochtends": {
"nl": "in the morning",
"en": "in the morning",
"de": "am Vormittag",
"fr": "le matin",
"es": "por la mañana"
},
"gaat u open?": {
"nl": "do you open (opengaan = to open)",
"en": "do you open (opengaan = to open)",
"de": "öffnen Sie (opengaan = öffnen)",
"fr": "vous ouvrez (opengaan = ouvrir)",
"es": "abren (opengaan = abrir)"
},
"gaat u dicht?": {
"nl": "do you close (dichtgaan = to close)",
"en": "do you close (dichtgaan = to close)",
"de": "schließen Sie (dichtgaan = schließen)",
"fr": "vous fermez (dichtgaan = fermer)",
"es": "cierran (dichtgaan = cerrar)"
},
"Vandaag": {
"nl": "today",
"en": "today",
"de": "heute",
"fr": "aujourd'hui",
"es": "hoy"
},
"is het": {
"nl": "it is (verb in second place, after Vandaag)",
"en": "it is (verb in second place, after Vandaag)",
"de": "ist es (Verb an Stelle 2, nach Vandaag)",
"fr": "c'est (verbe en 2e position, après Vandaag)",
"es": "está (verbo en 2.º lugar, después de Vandaag)"
},
"gesloten": {
"nl": "closed",
"en": "closed",
"de": "geschlossen",
"fr": "fermé",
"es": "cerrado"
},
"Morgen": {
"nl": "tomorrow",
"en": "tomorrow",
"de": "morgen",
"fr": "demain",
"es": "mañana"
},
"zoek": {
"nl": "look for (from zoeken)",
"en": "look for (from zoeken)",
"de": "suche (von zoeken)",
"fr": "cherche (de zoeken)",
"es": "busco (de zoeken)"
},
"kamer": {
"nl": "room (de kamer)",
"en": "room (de kamer)",
"de": "Zimmer (de kamer)",
"fr": "chambre (de kamer)",
"es": "habitación (de kamer)"
},
"per maand?": {
"nl": "a month",
"en": "a month",
"de": "im Monat",
"fr": "par mois",
"es": "al mes"
},
"Mag ik": {
"nl": "may I, can I (question: verb first)",
"en": "may I, can I (question: verb first)",
"de": "darf ich (Frage: Verb vorne)",
"fr": "je peux (question : verbe en premier)",
"es": "puedo (pregunta: verbo primero)"
},
"hem": {
"nl": "it (hem = de kamer)",
"en": "it (hem = de kamer)",
"de": "ihn, es (hem = de kamer)",
"fr": "la (hem = de kamer)",
"es": "la (hem = de kamer)"
},
"zien?": {
"nl": "see",
"en": "see",
"de": "sehen",
"fr": "voir",
"es": "ver"
},
"Dat is": {
"nl": "that is",
"en": "that is",
"de": "das ist",
"fr": "c'est",
"es": "eso es"
},
"goed": {
"nl": "good, fine",
"en": "good, fine",
"de": "gut",
"fr": "bien",
"es": "bien"
},
"Kom je": {
"nl": "are you coming (question: verb first; jij komt → kom je)",
"en": "are you coming (question: verb first; jij komt → kom je)",
"de": "kommst du (Frage: Verb vorne; jij komt → kom je)",
"fr": "tu viens (question : verbe en premier ; jij komt → kom je)",
"es": "vienes (pregunta: verbo primero; jij komt → kom je)"
},
"zaterdag?": {
"nl": "Saturday",
"en": "Saturday",
"de": "Samstag",
"fr": "samedi",
"es": "sábado"
},
"Ja,": {
"nl": "yes",
"en": "yes",
"de": "ja",
"fr": "oui",
"es": "sí"
},
"heel graag": {
"nl": "I'd love to (literally: very gladly)",
"en": "I'd love to (literally: very gladly)",
"de": "sehr gern",
"fr": "avec plaisir",
"es": "con mucho gusto"
},
"Bedankt": {
"nl": "thanks",
"en": "thanks",
"de": "danke",
"fr": "merci",
"es": "gracias"
},
"voor": {
"nl": "for",
"en": "for",
"de": "für",
"fr": "pour",
"es": "por"
},
"de uitnodiging": {
"nl": "the invitation",
"en": "the invitation",
"de": "die Einladung",
"fr": "l'invitation",
"es": "la invitación"
},
"op vakantie": {
"nl": "on holiday",
"en": "on holiday",
"de": "im Urlaub",
"fr": "en vacances",
"es": "de vacaciones"
},
"Het is": {
"nl": "it is",
"en": "it is",
"de": "es ist",
"fr": "c'est",
"es": "es"
},
"mijn eerste keer": {
"nl": "my first time",
"en": "my first time",
"de": "mein erstes Mal",
"fr": "ma première fois",
"es": "mi primera vez"
},
"hier": {
"nl": "here",
"en": "here",
"de": "hier",
"fr": "ici",
"es": "aquí"
},
"Wil je": {
"nl": "will you, would you (question: verb first)",
"en": "will you, would you (question: verb first)",
"de": "willst du (Frage: Verb vorne)",
"fr": "tu veux (question : verbe en premier)",
"es": "quieres (pregunta: verbo primero)"
},
"een foto": {
"nl": "a photo (de foto)",
"en": "a photo (de foto)",
"de": "ein Foto (de foto)",
"fr": "une photo (de foto)",
"es": "una foto (de foto)"
},
"van me": {
"nl": "of me",
"en": "of me",
"de": "von mir",
"fr": "de moi",
"es": "de mí"
},
"maken?": {
"nl": "take, make (the infinitive goes at the end)",
"en": "take, make (the infinitive goes at the end)",
"de": "machen (die Grundform steht am Ende)",
"fr": "faire (l'infinitif va à la fin)",
"es": "hacer (el infinitivo va al final)"
},
"prachtig": {
"nl": "beautiful",
"en": "beautiful",
"de": "wunderschön",
"fr": "magnifique",
"es": "precioso"
},
"Goedemorgen!": {
"nl": "good morning",
"en": "good morning",
"de": "guten Morgen",
"fr": "bonjour",
"es": "buenos días"
},
"gaat het?": {
"nl": "is it going (hoe gaat het = how are you)",
"en": "is it going (hoe gaat het = how are you)",
"de": "geht es (hoe gaat het = wie geht's)",
"fr": "ça va (hoe gaat het = comment ça va)",
"es": "va (hoe gaat het = qué tal)"
},
"warm": {
"nl": "warm, hot",
"en": "warm, hot",
"de": "warm",
"fr": "chaud",
"es": "calor"
},
"Tot straks": {
"nl": "see you later",
"en": "see you later",
"de": "bis später",
"fr": "à plus tard",
"es": "hasta luego"
},
"in een hotel": {
"nl": "in a hotel",
"en": "in a hotel",
"de": "in einem Hotel",
"fr": "dans un hôtel",
"es": "en un hotel"
},
"gewerkt": {
"nl": "worked (past participle; goes at the end)",
"en": "worked (past participle; goes at the end)",
"de": "gearbeitet (Partizip; steht am Ende)",
"fr": "travaillé (participe passé ; va à la fin)",
"es": "trabajado (participio; va al final)"
},
"werk": {
"nl": "work (from werken)",
"en": "work (from werken)",
"de": "arbeite (von werken)",
"fr": "travaille (de werken)",
"es": "trabajo (de werken)"
},
"graag": {
"nl": "gladly (ik werk graag = I like working)",
"en": "gladly (ik werk graag = I like working)",
"de": "gern",
"fr": "volontiers (ik werk graag = j'aime travailler)",
"es": "con gusto (ik werk graag = me gusta trabajar)"
},
"met mensen": {
"nl": "with people",
"en": "with people",
"de": "mit Menschen",
"fr": "avec des gens",
"es": "con gente"
}
};
var LP_BASIS = {
"kennismaken": {
"r": [
4,
7,
2
],
"z": [
[
"Hallo!",
{
"nl": "Hallo!",
"en": "Hello!",
"de": "Hallo!",
"fr": "Salut !",
"es": "¡Hola!"
},
"Hallo!"
],
[
"Ik ben Anna.",
{
"nl": "Ik ben Anna.",
"en": "I'm Anna.",
"de": "Ich bin Anna.",
"fr": "Je suis Anna.",
"es": "Soy Anna."
},
"Ik|ben|Anna."
],
[
"Ik heet Anna.",
{
"nl": "Ik heet Anna.",
"en": "My name is Anna.",
"de": "Ich heiße Anna.",
"fr": "Je m'appelle Anna.",
"es": "Me llamo Anna."
},
"Ik|heet|Anna."
],
[
"Hoe heet je?",
{
"nl": "Hoe heet je?",
"en": "What's your name?",
"de": "Wie heißt du?",
"fr": "Comment tu t'appelles ?",
"es": "¿Cómo te llamas?"
},
"Hoe|heet je?"
],
[
"Waar kom je vandaan?",
{
"nl": "Waar kom je vandaan?",
"en": "Where are you from?",
"de": "Woher kommst du?",
"fr": "Tu viens d'où ?",
"es": "¿De dónde eres?"
},
"Waar|kom je|vandaan?"
],
[
"Aangenaam.",
{
"nl": "Aangenaam.",
"en": "Nice to meet you.",
"de": "Freut mich.",
"fr": "Enchanté(e).",
"es": "Mucho gusto."
},
"Aangenaam"
]
]
},
"station": {
"r": [
0,
7
],
"z": [
[
"Een kaartje, alstublieft.",
{
"nl": "Een kaartje, alstublieft.",
"en": "A ticket, please.",
"de": "Eine Fahrkarte, bitte.",
"fr": "Un billet, s'il vous plaît.",
"es": "Un billete, por favor."
},
"Een|kaartje,|alstublieft"
],
[
"Een retour.",
{
"nl": "Een retour.",
"en": "A return.",
"de": "Hin und zurück.",
"fr": "Un aller-retour.",
"es": "Ida y vuelta."
},
"Een|retour"
],
[
"Hoe laat vertrekt de trein?",
{
"nl": "Hoe laat vertrekt de trein?",
"en": "What time does the train leave?",
"de": "Wann fährt der Zug ab?",
"fr": "À quelle heure part le train ?",
"es": "¿A qué hora sale el tren?"
},
"Hoe laat|vertrekt|de trein?"
],
[
"Heel erg bedankt.",
{
"nl": "Heel erg bedankt.",
"en": "Thank you very much.",
"de": "Vielen Dank.",
"fr": "Merci beaucoup.",
"es": "Muchas gracias."
},
"Heel erg bedankt"
]
]
},
"weg": {
"r": [
0,
7
],
"z": [
[
"Pardon, waar is het museum?",
{
"nl": "Pardon, waar is het museum?",
"en": "Excuse me, where is the museum?",
"de": "Entschuldigung, wo ist das Museum?",
"fr": "Pardon, où est le musée ?",
"es": "Perdone, ¿dónde está el museo?"
},
"Pardon,|waar is|het museum?"
],
[
"Rechtdoor.",
{
"nl": "Rechtdoor.",
"en": "Straight on.",
"de": "Geradeaus.",
"fr": "Tout droit.",
"es": "Todo recto."
},
"Rechtdoor"
],
[
"Naar links of naar rechts.",
{
"nl": "Naar links of naar rechts.",
"en": "To the left or to the right.",
"de": "Nach links oder nach rechts.",
"fr": "À gauche ou à droite.",
"es": "A la izquierda o a la derecha."
},
"Naar links|of|naar rechts"
],
[
"Is het ver?",
{
"nl": "Is het ver?",
"en": "Is it far?",
"de": "Ist es weit?",
"fr": "C'est loin ?",
"es": "¿Está lejos?"
},
"Is het|ver?"
]
]
},
"taxi": {
"r": [
5,
4
],
"z": [
[
"Naar het hotel, alstublieft.",
{
"nl": "Naar het hotel, alstublieft.",
"en": "To the hotel, please.",
"de": "Zum Hotel, bitte.",
"fr": "À l'hôtel, s'il vous plaît.",
"es": "Al hotel, por favor."
},
"Naar het hotel,|alstublieft"
],
[
"Ik heb geen haast.",
{
"nl": "Ik heb geen haast.",
"en": "I'm not in a hurry.",
"de": "Ich habe es nicht eilig.",
"fr": "Je ne suis pas pressé(e).",
"es": "No tengo prisa."
},
"Ik|heb|geen haast"
],
[
"Hoeveel is het?",
{
"nl": "Hoeveel is het?",
"en": "How much is it?",
"de": "Was macht das?",
"fr": "C'est combien ?",
"es": "¿Cuánto es?"
},
"Hoeveel|is het?"
],
[
"Dank u. Dag!",
{
"nl": "Dank u. Dag!",
"en": "Thanks. Goodbye!",
"de": "Danke. Tschüss!",
"fr": "Merci. Au revoir !",
"es": "Gracias. ¡Adiós!"
},
"Dank u.|Dag!"
]
]
},
"cafe": {
"r": [
0,
2
],
"z": [
[
"Een koffie, alstublieft.",
{
"nl": "Een koffie, alstublieft.",
"en": "A coffee, please.",
"de": "Einen Kaffee, bitte.",
"fr": "Un café, s'il vous plaît.",
"es": "Un café, por favor."
},
"Een|koffie,|alstublieft"
],
[
"Met melk.",
{
"nl": "Met melk.",
"en": "With milk.",
"de": "Mit Milch.",
"fr": "Avec du lait.",
"es": "Con leche."
},
"Met melk"
],
[
"Om mee te nemen.",
{
"nl": "Om mee te nemen.",
"en": "To take away.",
"de": "Zum Mitnehmen.",
"fr": "À emporter.",
"es": "Para llevar."
},
"Om mee te nemen"
],
[
"Voor hier.",
{
"nl": "Voor hier.",
"en": "For here.",
"de": "Für hier.",
"fr": "Sur place.",
"es": "Para tomar aquí."
},
"Voor hier"
]
]
},
"restaurant": {
"r": [
0,
2
],
"z": [
[
"Een tafel voor twee, alstublieft.",
{
"nl": "Een tafel voor twee, alstublieft.",
"en": "A table for two, please.",
"de": "Einen Tisch für zwei, bitte.",
"fr": "Une table pour deux, s'il vous plaît.",
"es": "Una mesa para dos, por favor."
},
"Een|tafel|voor twee,|alstublieft"
],
[
"Ik wil graag water.",
{
"nl": "Ik wil graag water.",
"en": "I'd like water.",
"de": "Ich möchte Wasser.",
"fr": "Je voudrais de l'eau.",
"es": "Quisiera agua."
},
"Ik|wil graag|water"
],
[
"Wat lekker!",
{
"nl": "Wat lekker!",
"en": "How tasty!",
"de": "Wie lecker!",
"fr": "Que c'est bon !",
"es": "¡Qué rico!"
},
"Wat lekker!"
],
[
"De rekening, alstublieft.",
{
"nl": "De rekening, alstublieft.",
"en": "The bill, please.",
"de": "Die Rechnung, bitte.",
"fr": "L'addition, s'il vous plaît.",
"es": "La cuenta, por favor."
},
"De rekening,|alstublieft"
]
]
},
"betalen": {
"r": [
0,
7
],
"z": [
[
"Wat kost het?",
{
"nl": "Wat kost het?",
"en": "How much is it?",
"de": "Was kostet das?",
"fr": "Combien ça coûte ?",
"es": "¿Cuánto cuesta?"
},
"Wat|kost|het?"
],
[
"Met de pinpas, alstublieft.",
{
"nl": "Met de pinpas, alstublieft.",
"en": "By card, please.",
"de": "Mit Karte, bitte.",
"fr": "Par carte, s'il vous plaît.",
"es": "Con tarjeta, por favor."
},
"Met de pinpas,|alstublieft"
],
[
"Contant.",
{
"nl": "Contant.",
"en": "In cash.",
"de": "Bar.",
"fr": "En espèces.",
"es": "En efectivo."
},
"Contant"
],
[
"Een tasje, alstublieft.",
{
"nl": "Een tasje, alstublieft.",
"en": "A bag, please.",
"de": "Eine Tüte, bitte.",
"fr": "Un sac, s'il vous plaît.",
"es": "Una bolsa, por favor."
},
"Een|tasje,|alstublieft"
]
]
},
"hotel": {
"r": [
4,
0,
7
],
"z": [
[
"Goedendag.",
{
"nl": "Goedendag.",
"en": "Good afternoon.",
"de": "Guten Tag.",
"fr": "Bonjour.",
"es": "Buenos días."
},
"Goedendag"
],
[
"Ik heb een reservering.",
{
"nl": "Ik heb een reservering.",
"en": "I have a booking.",
"de": "Ich habe eine Reservierung.",
"fr": "J'ai une réservation.",
"es": "Tengo una reserva."
},
"Ik|heb|een|reservering"
],
[
"Hier is mijn paspoort.",
{
"nl": "Hier is mijn paspoort.",
"en": "Here's my passport.",
"de": "Hier ist mein Pass.",
"fr": "Voici mon passeport.",
"es": "Aquí tiene mi pasaporte."
},
"Hier is|mijn paspoort"
],
[
"Is er wifi?",
{
"nl": "Is er wifi?",
"en": "Is there wifi?",
"de": "Gibt es WLAN?",
"fr": "Il y a du wifi ?",
"es": "¿Hay wifi?"
},
"Is er|wifi?"
]
]
},
"dokter": {
"r": [
5,
4,
2
],
"z": [
[
"Wat is er aan de hand?",
{
"nl": "Wat is er aan de hand?",
"en": "What's the matter?",
"de": "Was ist los?",
"fr": "Qu'est-ce qui ne va pas ?",
"es": "¿Qué pasa?"
},
"Wat is er|aan de hand?"
],
[
"Ik voel me niet goed.",
{
"nl": "Ik voel me niet goed.",
"en": "I don't feel well.",
"de": "Ich fühle mich nicht gut.",
"fr": "Je ne me sens pas bien.",
"es": "No me encuentro bien."
},
"Ik|voel me|niet goed"
],
[
"Ik heb hoofdpijn.",
{
"nl": "Ik heb hoofdpijn.",
"en": "I have a headache.",
"de": "Ich habe Kopfschmerzen.",
"fr": "J'ai mal à la tête.",
"es": "Me duele la cabeza."
},
"Ik|heb|hoofdpijn"
],
[
"Ik heb koorts.",
{
"nl": "Ik heb koorts.",
"en": "I have a fever.",
"de": "Ich habe Fieber.",
"fr": "J'ai de la fièvre.",
"es": "Tengo fiebre."
},
"Ik|heb|koorts"
]
]
},
"afspraak": {
"r": [
2,
7,
5
],
"z": [
[
"Ik wil graag een afspraak.",
{
"nl": "Ik wil graag een afspraak.",
"en": "I'd like an appointment.",
"de": "Ich hätte gern einen Termin.",
"fr": "Je voudrais un rendez-vous.",
"es": "Quisiera una cita."
},
"Ik|wil graag|een|afspraak"
],
[
"Heeft u maandag tijd?",
{
"nl": "Heeft u maandag tijd?",
"en": "Are you free on Monday?",
"de": "Haben Sie am Montag Zeit?",
"fr": "Vous avez du temps lundi ?",
"es": "¿Tiene tiempo el lunes?"
},
"Heeft u|maandag|tijd?"
],
[
"Maandag kan ik niet.",
{
"nl": "Maandag kan ik niet.",
"en": "I can't on Monday.",
"de": "Am Montag kann ich nicht.",
"fr": "Lundi, je ne peux pas.",
"es": "El lunes no puedo."
},
"Maandag|kan ik|niet"
],
[
"'s Ochtends.",
{
"nl": "'s Ochtends.",
"en": "In the morning.",
"de": "Am Vormittag.",
"fr": "Le matin.",
"es": "Por la mañana."
},
"'s Ochtends"
]
]
},
"openingstijden": {
"r": [
7,
2
],
"z": [
[
"Hoe laat gaat u open?",
{
"nl": "Hoe laat gaat u open?",
"en": "What time do you open?",
"de": "Wann öffnen Sie?",
"fr": "À quelle heure vous ouvrez ?",
"es": "¿A qué hora abren?"
},
"Hoe laat|gaat u open?"
],
[
"Hoe laat gaat u dicht?",
{
"nl": "Hoe laat gaat u dicht?",
"en": "What time do you close?",
"de": "Wann schließen Sie?",
"fr": "À quelle heure vous fermez ?",
"es": "¿A qué hora cierran?"
},
"Hoe laat|gaat u dicht?"
],
[
"Vandaag is het gesloten.",
{
"nl": "Vandaag is het gesloten.",
"en": "It's closed today.",
"de": "Heute ist geschlossen.",
"fr": "Aujourd'hui, c'est fermé.",
"es": "Hoy está cerrado."
},
"Vandaag|is het|gesloten"
],
[
"Morgen.",
{
"nl": "Morgen.",
"en": "Tomorrow.",
"de": "Morgen.",
"fr": "Demain.",
"es": "Mañana."
},
"Morgen"
]
]
},
"wonen": {
"r": [
2,
0,
7
],
"z": [
[
"Ik zoek een kamer.",
{
"nl": "Ik zoek een kamer.",
"en": "I'm looking for a room.",
"de": "Ich suche ein Zimmer.",
"fr": "Je cherche une chambre.",
"es": "Busco una habitación."
},
"Ik|zoek|een|kamer"
],
[
"Hoeveel kost het per maand?",
{
"nl": "Hoeveel kost het per maand?",
"en": "How much is it a month?",
"de": "Wie viel kostet es im Monat?",
"fr": "Combien ça coûte par mois ?",
"es": "¿Cuánto cuesta al mes?"
},
"Hoeveel|kost|het|per maand?"
],
[
"Mag ik hem zien?",
{
"nl": "Mag ik hem zien?",
"en": "Can I see it?",
"de": "Kann ich es sehen?",
"fr": "Je peux la voir ?",
"es": "¿Puedo verla?"
},
"Mag ik|hem|zien?"
],
[
"Dat is goed.",
{
"nl": "Dat is goed.",
"en": "That's fine.",
"de": "Das ist gut.",
"fr": "C'est bien.",
"es": "Está bien."
},
"Dat is|goed"
]
]
},
"uitnodiging": {
"r": [
7,
2
],
"z": [
[
"Kom je zaterdag?",
{
"nl": "Kom je zaterdag?",
"en": "Are you coming on Saturday?",
"de": "Kommst du am Samstag?",
"fr": "Tu viens samedi ?",
"es": "¿Vienes el sábado?"
},
"Kom je|zaterdag?"
],
[
"Ja, heel graag.",
{
"nl": "Ja, heel graag.",
"en": "Yes, I'd love to.",
"de": "Ja, sehr gern.",
"fr": "Oui, avec plaisir.",
"es": "Sí, me encantaría."
},
"Ja,|heel graag"
],
[
"Hoe laat?",
{
"nl": "Hoe laat?",
"en": "What time?",
"de": "Um wie viel Uhr?",
"fr": "À quelle heure ?",
"es": "¿A qué hora?"
},
"Hoe laat"
],
[
"Bedankt voor de uitnodiging.",
{
"nl": "Bedankt voor de uitnodiging.",
"en": "Thanks for the invitation.",
"de": "Danke für die Einladung.",
"fr": "Merci pour l'invitation.",
"es": "Gracias por la invitación."
},
"Bedankt|voor|de uitnodiging"
]
]
},
"toerist": {
"r": [
4,
2
],
"z": [
[
"Ik ben op vakantie.",
{
"nl": "Ik ben op vakantie.",
"en": "I'm on holiday.",
"de": "Ich bin im Urlaub.",
"fr": "Je suis en vacances.",
"es": "Estoy de vacaciones."
},
"Ik|ben|op vakantie"
],
[
"Het is mijn eerste keer hier.",
{
"nl": "Het is mijn eerste keer hier.",
"en": "It's my first time here.",
"de": "Es ist mein erstes Mal hier.",
"fr": "C'est ma première fois ici.",
"es": "Es mi primera vez aquí."
},
"Het is|mijn eerste keer|hier"
],
[
"Wil je een foto van me maken?",
{
"nl": "Wil je een foto van me maken?",
"en": "Could you take a photo of me?",
"de": "Machst du ein Foto von mir?",
"fr": "Tu me prends en photo ?",
"es": "¿Me haces una foto?"
},
"Wil je|een foto|van me|maken?"
],
[
"Het is prachtig.",
{
"nl": "Het is prachtig.",
"en": "It's beautiful.",
"de": "Es ist wunderschön.",
"fr": "C'est magnifique.",
"es": "Es precioso."
},
"Het is|prachtig"
]
]
},
"praatjes": {
"r": [
2,
7
],
"z": [
[
"Goedemorgen!",
{
"nl": "Goedemorgen!",
"en": "Good morning!",
"de": "Guten Morgen!",
"fr": "Bonjour !",
"es": "¡Buenos días!"
},
"Goedemorgen!"
],
[
"Hoe gaat het?",
{
"nl": "Hoe gaat het?",
"en": "How are you?",
"de": "Wie geht's?",
"fr": "Ça va ?",
"es": "¿Qué tal?"
},
"Hoe|gaat het?"
],
[
"Het is warm.",
{
"nl": "Het is warm.",
"en": "It's hot.",
"de": "Es ist warm.",
"fr": "Il fait chaud.",
"es": "Hace calor."
},
"Het is|warm"
],
[
"Tot straks.",
{
"nl": "Tot straks.",
"en": "See you later.",
"de": "Bis später.",
"fr": "À plus tard.",
"es": "Hasta luego."
},
"Tot straks"
]
]
},
"sollicitatie": {
"r": [
4,
2,
3
],
"z": [
[
"Goedendag.",
{
"nl": "Goedendag.",
"en": "Good afternoon.",
"de": "Guten Tag.",
"fr": "Bonjour.",
"es": "Buenos días."
},
"Goedendag"
],
[
"Ik heet Anna.",
{
"nl": "Ik heet Anna.",
"en": "My name is Anna.",
"de": "Ich heiße Anna.",
"fr": "Je m'appelle Anna.",
"es": "Me llamo Anna."
},
"Ik|heet|Anna."
],
[
"Ik heb in een hotel gewerkt.",
{
"nl": "Ik heb in een hotel gewerkt.",
"en": "I worked in a hotel.",
"de": "Ich habe in einem Hotel gearbeitet.",
"fr": "J'ai travaillé dans un hôtel.",
"es": "Trabajé en un hotel."
},
"Ik|heb|in een hotel|gewerkt"
],
[
"Ik werk graag met mensen.",
{
"nl": "Ik werk graag met mensen.",
"en": "I like working with people.",
"de": "Ich arbeite gern mit Menschen.",
"fr": "J'aime travailler avec des gens.",
"es": "Me gusta trabajar con gente."
},
"Ik|werk|graag|met mensen"
]
]
}
};
