// Beispieltests: eigene Texte, orientiert an Themen des österreichischen Lehrplans.
// Aufbau: c = Fach, g = Schulstufe, n = Testname, p = Seiten (erste Zeile = Überschrift)
const BEISPIELE=[
/* ---------- Volksschule 1.–2. Klasse ---------- */
{c:'Deutsch',g:'vs12',n:'Nomen und Artikel',p:[
`Namenwörter
Namenwörter heißen auch Nomen. Nomen schreiben wir immer groß. Menschen, Tiere, Pflanzen und Dinge sind Nomen. Der Hund, die Blume und das Haus sind Nomen.`,
`Die Begleiter
Vor einem Nomen steht oft ein Begleiter. Die Begleiter heißen der, die und das. Wir sagen der Ball, die Katze und das Buch. Begleiter nennt man auch Artikel.`,
`Einzahl und Mehrzahl
Ein Hund ist allein. Viele Hunde sind die Mehrzahl. Aus der Maus werden die Mäuse. Aus dem Kind werden die Kinder. In der Mehrzahl ist der Begleiter immer die.`]},
{c:'Mathematik',g:'vs12',n:'Plus und Minus bis 20',p:[
`Zusammenzählen
Beim Plusrechnen zählen wir zusammen. 3 plus 4 ist 7. Das Ergebnis vom Plusrechnen heißt Summe. Wir können auch mit den Fingern zählen.`,
`Wegnehmen
Beim Minusrechnen nehmen wir etwas weg. 9 minus 5 ist 4. Das Ergebnis vom Minusrechnen heißt Differenz. Minus ist das Gegenteil von Plus.`,
`Der Zehner
Zehn Einer sind ein Zehner. Die Zahl 14 hat einen Zehner und vier Einer. Die Zahl 20 hat zwei Zehner. Beim Rechnen über den Zehner hilft die Zehnerstopp-Methode.`]},
{c:'Sachunterricht',g:'vs12',n:'Die Jahreszeiten',p:[
`Der Frühling
Im Frühling wird es wärmer. Die Blumen beginnen zu blühen. Die Vögel kommen aus dem Süden zurück. Das Schneeglöckchen ist eine der ersten Blumen.`,
`Der Sommer
Der Sommer ist die heißeste Jahreszeit. Die Tage sind lang und die Nächte kurz. Im Sommer haben die Kinder Ferien. Auf den Feldern reift das Getreide.`,
`Herbst und Winter
Im Herbst werden die Blätter bunt und fallen von den Bäumen. Der Igel sucht sich ein Versteck für den Winterschlaf. Im Winter ist es kalt und es schneit oft. Ein Jahr hat vier Jahreszeiten.`]},
{c:'Englisch',g:'vs12',n:'Farben und Zahlen',p:[
`Farben auf Englisch
Rot heißt auf Englisch red. Blau heißt auf Englisch blue. Gelb heißt auf Englisch yellow. Grün heißt auf Englisch green.`,
`Zahlen auf Englisch
Eins heißt auf Englisch one. Zwei heißt auf Englisch two. Drei heißt auf Englisch three. Zehn heißt auf Englisch ten.`,
`Begrüßen
Zur Begrüßung sagen wir Hello. Zum Abschied sagen wir Goodbye. Danke heißt auf Englisch thank you. Bitte heißt auf Englisch please.`]},
{c:'Religion',g:'vs12',n:'Feste im Jahreskreis',p:[
`Advent und Weihnachten
Der Advent ist die Zeit vor Weihnachten. Am Adventkranz brennen vier Kerzen. Zu Weihnachten feiern Christen die Geburt von Jesus. Weihnachten feiern wir im Dezember.`,
`Ostern
Ostern ist ein wichtiges Fest der Christen. Zu Ostern feiern Christen, dass Jesus auferstanden ist. Zu Ostern bemalen viele Familien Eier. Ostern ist im Frühling.`,
`Miteinander
In der Gemeinschaft helfen wir einander. Wir teilen und hören einander zu. Freundschaft bedeutet, füreinander da zu sein.`]},

/* ---------- Volksschule 3.–4. Klasse ---------- */
{c:'Deutsch',g:'vs34',n:'Wortarten',p:[
`Nomen
Nomen bezeichnen Lebewesen, Dinge und Gefühle. Auch Gefühle wie Freude und Angst sind Nomen. Nomen schreibt man groß. Ein Nomen hat ein Geschlecht: männlich, weiblich oder sächlich.`,
`Verben
Verben sagen, was jemand tut oder was geschieht. Laufen, schreiben und schlafen sind Verben. Verben schreibt man klein. Die Grundform eines Verbs heißt Nennform. Verben verändern sich in der Gegenwart und in der Vergangenheit.`,
`Adjektive
Adjektive beschreiben, wie etwas ist. Groß, schnell und freundlich sind Adjektive. Adjektive schreibt man klein. Viele Adjektive kann man steigern: groß, größer, am größten. Das nennt man die Steigerung.`]},
{c:'Mathematik',g:'vs34',n:'Malrechnen und Geometrie',p:[
`Das Einmaleins
Beim Malrechnen zählen wir gleiche Zahlen schnell zusammen. 4 mal 5 ist 20. Das Ergebnis vom Malrechnen heißt Produkt. Das Einmaleins sollte man auswendig können.`,
`Teilen
Beim Teilen verteilen wir gerecht. 20 geteilt durch 4 ist 5. Das Ergebnis vom Teilen heißt Quotient. Teilen ist die Umkehrung vom Malrechnen.`,
`Flächen und Körper
Ein Quadrat hat vier gleich lange Seiten und vier rechte Winkel. Ein Rechteck hat vier rechte Winkel. Ein Dreieck hat drei Ecken. Ein Würfel hat sechs Flächen, acht Ecken und zwölf Kanten. Eine Kugel hat keine Ecken.`]},
{c:'Sachunterricht',g:'vs34',n:'Der Wald',p:[
`Der Wald
Ein Wald ist eine große Fläche, auf der viele Bäume wachsen. In Österreich ist fast die Hälfte des Landes mit Wald bedeckt.
Die Stockwerke des Waldes
Der Wald ist wie ein Haus mit mehreren Stockwerken aufgebaut. Ganz unten liegt die Bodenschicht mit Laub, Moosen und Pilzen. Darüber wächst die Krautschicht mit Farnen, Gräsern und Blumen. Die Strauchschicht besteht aus Sträuchern wie Holunder und Haselnuss. Ganz oben ist die Baumschicht mit den Kronen der Bäume.
Laubbäume und Nadelbäume
Laubbäume haben breite Blätter, die im Herbst bunt werden und abfallen. Zu den Laubbäumen gehören die Buche, die Eiche und der Ahorn. Nadelbäume haben schmale Nadeln. Die Fichte und die Tanne behalten ihre Nadeln auch im Winter. Die Lärche ist der einzige heimische Nadelbaum, der im Herbst seine Nadeln verliert.`,
`Die Tiere im Wald
Im Wald leben viele Tiere. Das Reh ist ein scheues Tier und frisst Gräser, Knospen und junge Triebe. Der Fuchs jagt in der Dämmerung Mäuse und Kaninchen. Das Eichhörnchen sammelt im Herbst Nüsse und versteckt sie als Vorrat für den Winter.
Der Specht klopft mit seinem kräftigen Schnabel Löcher in die Rinde. So findet er Insekten und Larven. Die Eule ist ein Nachttier. Sie kann in der Dunkelheit sehr gut sehen und hören.
Ein Nahrungsnetz zeigt, wer wen frisst. Die Maus frisst Samen, der Fuchs frisst die Maus.`,
`Warum der Wald wichtig ist
Der Wald ist für uns Menschen sehr wichtig. Die Bäume erzeugen Sauerstoff, den wir zum Atmen brauchen. Der Wald speichert Wasser wie ein Schwamm und schützt so vor Hochwasser. In den Bergen schützt der Schutzwald die Dörfer vor Lawinen und Muren.
Ein Förster kümmert sich um den Wald. Er pflanzt junge Bäume und achtet darauf, dass der Wald gesund bleibt. Holz ist ein wichtiger Rohstoff. Aus Holz macht man Möbel, Papier und Brennholz.`]},
{c:'Sachunterricht',g:'vs34',n:'Österreich und seine Bundesländer',p:[
`Österreich
Österreich liegt in der Mitte von Europa. Die Hauptstadt von Österreich ist Wien. Österreich hat neun Bundesländer. Jedes Bundesland hat eine Landeshauptstadt.`,
`Die Bundesländer
Oberösterreich hat die Landeshauptstadt Linz. Salzburg hat die Landeshauptstadt Salzburg. Tirol hat die Landeshauptstadt Innsbruck. Die Steiermark hat die Landeshauptstadt Graz. Kärnten hat die Landeshauptstadt Klagenfurt. Vorarlberg ist das westlichste Bundesland. Das Burgenland ist das östlichste Bundesland.`,
`Berge und Flüsse
Der Großglockner ist mit 3798 Metern der höchste Berg Österreichs. Die Donau ist der längste Fluss Österreichs. Die Donau fließt durch Linz und Wien. Der größte See Österreichs ist der Neusiedler See.`]},
{c:'Englisch',g:'vs34',n:'My family and my home',p:[
`Die Familie
Die Mutter heißt auf Englisch mother. Der Vater heißt auf Englisch father. Die Schwester heißt auf Englisch sister. Der Bruder heißt auf Englisch brother. Die Großmutter heißt auf Englisch grandmother.`,
`Das Zuhause
Das Haus heißt auf Englisch house. Die Küche heißt auf Englisch kitchen. Das Badezimmer heißt auf Englisch bathroom. Das Schlafzimmer heißt auf Englisch bedroom.`,
`Sich vorstellen
Mit My name is sagen wir unseren Namen. Mit I am nine years old sagen wir, wie alt wir sind. Mit I live in Austria sagen wir, dass wir in Österreich wohnen.`]},
{c:'Religion',g:'vs34',n:'Weltreligionen',p:[
`Das Christentum
Das Christentum ist die größte Religion der Welt. Christen glauben an Gott und an Jesus Christus. Die heilige Schrift der Christen ist die Bibel. Christen feiern den Gottesdienst in der Kirche.`,
`Das Judentum
Das Judentum ist eine der ältesten Religionen. Die heilige Schrift der Juden ist die Tora. Juden beten in der Synagoge. Der Sabbat ist der Ruhetag der Juden.`,
`Der Islam
Muslime glauben an Gott, den sie Allah nennen. Die heilige Schrift der Muslime ist der Koran. Muslime beten in der Moschee. Im Fastenmonat Ramadan fasten Muslime tagsüber.`]},

/* ---------- Mittelschule 1.–2. Klasse ---------- */
{c:'Deutsch',g:'ms12',n:'Satzglieder',p:[
`Subjekt und Prädikat
Ein Satz besteht aus Satzgliedern. Das Prädikat ist das Verb im Satz und sagt, was geschieht. Das Subjekt ist der Satzgegenstand und antwortet auf die Frage wer oder was. Im Satz der Hund bellt ist der Hund das Subjekt und bellt das Prädikat.`,
`Die Objekte
Das Dativobjekt antwortet auf die Frage wem. Das Akkusativobjekt antwortet auf die Frage wen oder was. Im Satz Lisa schenkt ihrem Bruder ein Buch ist ihrem Bruder das Dativobjekt und ein Buch das Akkusativobjekt.`,
`Die Umstellprobe
Mit der Umstellprobe findet man die Satzglieder. Dabei stellt man die Wörter eines Satzes um, ohne dass sich der Sinn ändert. Wörter, die immer zusammenbleiben, bilden ein Satzglied. Das Prädikat steht im Aussagesatz immer an zweiter Stelle.`]},
{c:'Mathematik',g:'ms12',n:'Brüche',p:[
`Was ist ein Bruch
Ein Bruch beschreibt einen Teil eines Ganzen. Die Zahl unter dem Bruchstrich heißt Nenner. Der Nenner sagt, in wie viele Teile das Ganze geteilt wird. Die Zahl über dem Bruchstrich heißt Zähler. Der Zähler sagt, wie viele Teile genommen werden.`,
`Kürzen und Erweitern
Beim Kürzen teilt man Zähler und Nenner durch dieselbe Zahl. Beim Erweitern multipliziert man Zähler und Nenner mit derselben Zahl. Der Wert des Bruches bleibt dabei gleich. Ein halb ist gleich zwei Viertel.`,
`Brüche addieren
Brüche mit gleichem Nenner heißen gleichnamig. Gleichnamige Brüche addiert man, indem man die Zähler addiert. Der Nenner bleibt gleich. Ungleichnamige Brüche muss man zuerst auf einen gemeinsamen Nenner bringen.`]},
{c:'Englisch',g:'ms12',n:'Simple Present und Present Progressive',p:[
`Das Simple Present
Das Simple Present verwendet man für Gewohnheiten und Dinge, die regelmäßig passieren. Signalwörter sind always, often und every day. Bei he, she und it hängt man ein s an das Verb. Der Satz she plays football zeigt diese Regel.`,
`Das Present Progressive
Das Present Progressive verwendet man für Handlungen, die gerade jetzt passieren. Man bildet es mit am, is oder are und der ing-Form des Verbs. Signalwörter sind now und at the moment. Der Satz I am reading zeigt diese Zeitform.`,
`Fragen bilden
Fragen im Simple Present bildet man mit do oder does. Does verwendet man bei he, she und it. Verneinungen bildet man mit don't oder doesn't.`]},
{c:'Biologie',g:'ms12',n:'Die Zelle',p:[
`Bausteine des Lebens
Alle Lebewesen bestehen aus Zellen. Die Zelle ist die kleinste Einheit des Lebens. Zellen kann man mit dem Mikroskop sehen. Der Mensch besteht aus vielen Billionen Zellen.`,
`Die Tierzelle
Der Zellkern steuert alle Vorgänge in der Zelle. Im Zellkern liegt die Erbinformation. Die Zellmembran umgibt die Zelle und kontrolliert, was hinein und hinaus gelangt. Das Zellplasma füllt die Zelle aus. Die Mitochondrien sind die Kraftwerke der Zelle.`,
`Die Pflanzenzelle
Pflanzenzellen haben zusätzlich eine feste Zellwand. Die Zellwand gibt der Pflanzenzelle ihre Form. In den Chloroplasten findet die Fotosynthese statt. Die Chloroplasten enthalten den grünen Farbstoff Chlorophyll. Die große Vakuole speichert Wasser.`]},
{c:'Geographie',g:'ms12',n:'Die Erde und Karten',p:[
`Der Planet Erde
Die Erde ist der dritte Planet von der Sonne aus. Die Erde dreht sich in 24 Stunden einmal um sich selbst. Dadurch entstehen Tag und Nacht. Für eine Runde um die Sonne braucht die Erde ein Jahr.`,
`Kontinente und Ozeane
Die Erde hat sieben Kontinente. Der größte Kontinent ist Asien. Österreich liegt auf dem Kontinent Europa. Der größte Ozean ist der Pazifik. Mehr als zwei Drittel der Erdoberfläche sind mit Wasser bedeckt.`,
`Karten lesen
Eine Karte ist eine verkleinerte Darstellung der Erdoberfläche. Der Maßstab zeigt, wie stark die Karte verkleinert ist. Die Legende erklärt die Zeichen auf der Karte. Der Äquator teilt die Erde in eine Nordhalbkugel und eine Südhalbkugel.`]},
{c:'Geschichte',g:'ms12',n:'Die Steinzeit',p:[
`Die Altsteinzeit
In der Altsteinzeit lebten die Menschen als Jäger und Sammler. Sie zogen den Tieren nach und hatten keinen festen Wohnort. Ihre Werkzeuge stellten sie aus Stein, Knochen und Holz her. Die Menschen lernten, das Feuer zu nutzen.`,
`Die Jungsteinzeit
In der Jungsteinzeit wurden die Menschen sesshaft. Sie bauten Getreide an und hielten Haustiere. Diesen großen Wandel nennt man die neolithische Revolution. Die Menschen bauten Häuser und stellten Gefäße aus Ton her.`,
`Funde in Österreich
Die Venus von Willendorf ist eine kleine Figur aus der Altsteinzeit. Sie wurde in der Wachau in Niederösterreich gefunden. Ötzi ist eine Gletschermumie aus der Kupfersteinzeit. Ötzi wurde 1991 in den Ötztaler Alpen entdeckt.`]},
{c:'Physik',g:'ms12',n:'Körper und Stoffe',p:[
`Aggregatzustände
Stoffe können fest, flüssig oder gasförmig sein. Diese Formen nennt man Aggregatzustände. Eis ist fest, Wasser ist flüssig und Wasserdampf ist gasförmig. Wasser gefriert bei 0 Grad Celsius und siedet bei 100 Grad Celsius.`,
`Übergänge
Beim Schmelzen wird ein fester Stoff flüssig. Beim Verdampfen wird ein flüssiger Stoff gasförmig. Beim Kondensieren wird ein Gas wieder flüssig. Beim Erstarren wird eine Flüssigkeit fest.`,
`Masse und Volumen
Die Masse gibt an, wie schwer ein Körper ist. Die Masse misst man in Kilogramm. Das Volumen gibt an, wie viel Raum ein Körper einnimmt. Das Volumen misst man zum Beispiel in Litern.`]},
{c:'Religion',g:'ms12',n:'Werte und Verantwortung',p:[
`Werte
Werte sind Dinge, die uns im Leben wichtig sind. Ehrlichkeit, Hilfsbereitschaft und Respekt sind Werte. Werte helfen uns, gute Entscheidungen zu treffen.`,
`Die Goldene Regel
Die Goldene Regel lautet: Behandle andere so, wie du selbst behandelt werden möchtest. Die Goldene Regel findet man in vielen Religionen. Sie ist eine Grundlage für ein faires Miteinander.`,
`Verantwortung für die Schöpfung
Viele Religionen sehen die Natur als Schöpfung, die wir schützen sollen. Wer Müll vermeidet und Energie spart, übernimmt Verantwortung. Nachhaltigkeit bedeutet, nur so viel zu verbrauchen, wie nachwachsen kann.`]},

/* ---------- Mittelschule 3.–4. Klasse ---------- */
{c:'Deutsch',g:'ms34',n:'Textsorten: Erörterung und Bericht',p:[
`Der Bericht
Ein Bericht informiert sachlich über ein Ereignis. Er beantwortet die W-Fragen: wer, was, wann, wo, wie und warum. Ein Bericht steht meistens im Präteritum. Persönliche Meinungen gehören nicht in einen Bericht.`,
`Die Erörterung
Eine Erörterung setzt sich mit einer Streitfrage auseinander. Dabei sammelt man Argumente für und gegen eine Sache. Ein gutes Argument besteht aus Behauptung, Begründung und Beispiel. Am Schluss zieht man ein eigenes Fazit.`,
`Zitieren
Wer fremde Gedanken verwendet, muss die Quelle angeben. Ein wörtliches Zitat steht in Anführungszeichen. Ohne Quellenangabe gilt ein übernommener Text als Plagiat.`]},
{c:'Mathematik',g:'ms34',n:'Lineare Funktionen und Pythagoras',p:[
`Lineare Funktionen
Eine lineare Funktion hat die Form y gleich k mal x plus d. Der Graph einer linearen Funktion ist eine Gerade. Die Zahl k heißt Steigung. Die Zahl d gibt an, wo die Gerade die y-Achse schneidet.`,
`Der Satz des Pythagoras
Der Satz des Pythagoras gilt in jedem rechtwinkligen Dreieck. Die längste Seite gegenüber dem rechten Winkel heißt Hypotenuse. Die beiden anderen Seiten heißen Katheten. Die Summe der Kathetenquadrate ist gleich dem Hypotenusenquadrat.`,
`Ein Beispiel
Ein Dreieck hat die Katheten 3 Zentimeter und 4 Zentimeter. Dann ist die Hypotenuse 5 Zentimeter lang. Das Zahlentripel 3, 4 und 5 nennt man pythagoräisches Tripel.`]},
{c:'Englisch',g:'ms34',n:'Past Tenses',p:[
`Das Simple Past
Das Simple Past verwendet man für abgeschlossene Handlungen in der Vergangenheit. Bei regelmäßigen Verben hängt man ed an. Signalwörter sind yesterday, last week und ago. Unregelmäßige Verben muss man lernen, zum Beispiel go und went.`,
`Das Present Perfect
Das Present Perfect verbindet die Vergangenheit mit der Gegenwart. Man bildet es mit have oder has und dem Partizip. Signalwörter sind already, ever, never und just.`,
`Das Past Progressive
Das Past Progressive beschreibt eine Handlung, die in der Vergangenheit gerade ablief. Man bildet es mit was oder were und der ing-Form. Oft wird es von einer kurzen Handlung im Simple Past unterbrochen.`]},
{c:'Biologie',g:'ms34',n:'Der menschliche Körper',p:[
`Das Herz und der Blutkreislauf
Das Herz ist ein Hohlmuskel und pumpt das Blut durch den Körper. Die Arterien führen das Blut vom Herzen weg. Die Venen führen das Blut zum Herzen zurück. Die roten Blutkörperchen transportieren den Sauerstoff.`,
`Die Atmung
Bei der Atmung nehmen wir Sauerstoff auf und geben Kohlenstoffdioxid ab. In der Lunge gelangt der Sauerstoff über die Lungenbläschen ins Blut. Das Zwerchfell ist der wichtigste Atemmuskel.`,
`Das Immunsystem
Das Immunsystem schützt den Körper vor Krankheitserregern. Die weißen Blutkörperchen bekämpfen Bakterien und Viren. Eine Impfung trainiert das Immunsystem, ohne dass man krank wird. Antikörper erkennen bestimmte Erreger wieder.`]},
{c:'Geographie',g:'ms34',n:'Wirtschaft und Globalisierung',p:[
`Die Wirtschaftssektoren
Die Wirtschaft teilt man in drei Sektoren ein. Der primäre Sektor umfasst Landwirtschaft, Forstwirtschaft und Bergbau. Der sekundäre Sektor umfasst Industrie und Gewerbe. Der tertiäre Sektor umfasst alle Dienstleistungen. In Österreich arbeiten die meisten Menschen im Dienstleistungssektor.`,
`Globalisierung
Globalisierung bedeutet, dass Länder weltweit immer enger verflochten sind. Waren werden über große Entfernungen transportiert. Ein T-Shirt wird oft in mehreren Ländern hergestellt.`,
`Fairer Handel
Fairer Handel soll Bäuerinnen und Bauern in ärmeren Ländern gerechte Preise sichern. Das Fairtrade-Siegel kennzeichnet solche Produkte. Kaffee, Kakao und Bananen gibt es oft aus fairem Handel.`]},
{c:'Geschichte',g:'ms34',n:'Die Erste Republik und der Zweite Weltkrieg',p:[
`Das Ende der Monarchie
Nach dem Ersten Weltkrieg zerfiel die Habsburgermonarchie. Am 12. November 1918 wurde die Republik Deutschösterreich ausgerufen. Die junge Republik hatte große wirtschaftliche Probleme. Viele Menschen waren arbeitslos.`,
`Diktatur und Anschluss
1933 schaltete Engelbert Dollfuß das Parlament aus. Im März 1938 marschierten deutsche Truppen in Österreich ein. Diesen Vorgang nennt man den Anschluss an das Deutsche Reich. Österreich hörte damit auf, als eigener Staat zu existieren.`,
`Krieg und Neubeginn
Der Zweite Weltkrieg dauerte von 1939 bis 1945. Im Holocaust ermordeten die Nationalsozialisten etwa sechs Millionen Jüdinnen und Juden. Nach dem Krieg wurde Österreich von vier Mächten besetzt. 1955 erhielt Österreich mit dem Staatsvertrag seine volle Freiheit zurück.`]},
{c:'Physik',g:'ms34',n:'Elektrizität',p:[
`Der Stromkreis
Strom fließt nur in einem geschlossenen Stromkreis. Ein einfacher Stromkreis besteht aus einer Stromquelle, Leitungen und einem Verbraucher. Ein Schalter öffnet und schließt den Stromkreis. Metalle sind gute Leiter.`,
`Spannung und Stromstärke
Die elektrische Spannung misst man in Volt. Die Stromstärke misst man in Ampere. Der Widerstand wird in Ohm angegeben. Eine Steckdose in Österreich hat eine Spannung von 230 Volt.`,
`Sicherheit
Strom aus der Steckdose ist lebensgefährlich. Eine Sicherung unterbricht den Stromkreis bei zu großer Stromstärke. Der Fehlerstromschutzschalter schützt Menschen vor gefährlichen Stromschlägen.`]},
{c:'Chemie',g:'ms34',n:'Atome und das Periodensystem',p:[
`Atome
Alle Stoffe bestehen aus winzigen Teilchen, den Atomen. Ein Atom besteht aus einem Atomkern und einer Atomhülle. Im Atomkern befinden sich Protonen und Neutronen. In der Atomhülle bewegen sich die Elektronen.`,
`Das Periodensystem
Im Periodensystem sind alle chemischen Elemente geordnet. Jedes Element hat ein Symbol, zum Beispiel H für Wasserstoff und O für Sauerstoff. Die Ordnungszahl gibt die Anzahl der Protonen an. Die Edelgase stehen in der letzten Spalte.`,
`Reaktionen
Bei einer chemischen Reaktion entstehen neue Stoffe. Eine Verbrennung ist eine Reaktion mit Sauerstoff. Wasser besteht aus Wasserstoff und Sauerstoff. Die chemische Formel von Wasser ist H2O.`]},
{c:'Religion',g:'ms34',n:'Ethik und Menschenrechte',p:[
`Die Menschenrechte
Die Allgemeine Erklärung der Menschenrechte wurde 1948 von den Vereinten Nationen beschlossen. Menschenrechte gelten für alle Menschen, egal woher sie kommen. Zu den Menschenrechten gehören das Recht auf Leben und die Meinungsfreiheit.`,
`Gewissen
Das Gewissen ist eine innere Stimme, die uns sagt, was richtig und falsch ist. Ein Dilemma ist eine Lage, in der man zwischen zwei schwierigen Möglichkeiten wählen muss.`,
`Zivilcourage
Zivilcourage bedeutet, mutig für andere einzutreten. Wer Zivilcourage zeigt, hilft, wenn jemand ungerecht behandelt wird. Dabei soll man sich selbst nicht in Gefahr bringen und Hilfe holen.`]}
];
