/**
 * page-faq.js — the FAQ content for the hub pages whose job is to answer
 * exactly these questions.
 *
 * One source, two consumers: scripts/build-head.js renders it as a visible
 * <section> inside an FAQ:START/FAQ:END block on the page **and** as the
 * `FAQPage` JSON-LD in the same page's HEAD block. Keeping both from one file is
 * the point — structured data that answers a question the page itself does not
 * answer is markup spam, and would drift the moment either half was edited alone.
 *
 * Answers are plain text (they are re-used verbatim inside JSON), so no markup
 * here. Most entries are German, because those pages target German search
 * queries; business-activities.html and it-activities.html are English,
 * matching those two pages' own language (see faqSection() in build-head.js,
 * which picks the heading text and lang attribute from the page's own
 * <html lang> rather than assuming German).
 */

module.exports = {
  'msa-activities.html': [
    {
      q: 'Was ist der MSA?',
      a: 'Der Mittlere Schulabschluss (MSA) ist der Schulabschluss am Ende der 10. Klasse in Berlin '
        + 'und Brandenburg. Am Gymnasium wird er ohne Prüfung erworben; an den anderen Schulformen '
        + 'gehört eine zentrale Englischprüfung mit Hör- und Leseverstehen dazu.',
    },
    {
      q: 'Aus welchen Teilen besteht die MSA-Englischprüfung?',
      a: 'Zur zentralen schriftlichen Prüfung gehören Hörverstehen und Leseverstehen, in '
        + 'Brandenburg je zur Hälfte gewichtet; dazu kommt eine Prüfung im Sprechen. Die '
        + 'Übungseinheiten auf dieser Seite verbinden Hören und Lesen mit einer Schreibaufgabe wie '
        + 'einer E-Mail, einem Blogbeitrag oder einem Kommentar.',
    },
    {
      q: 'Wie oft darf ich einen Hörtext hören?',
      a: 'Zweimal, genau wie in der echten Prüfung. Die Übungen auf dieser Seite setzen dieses Limit '
        + 'automatisch durch: Nach dem zweiten Abspielen lässt sich der Text nicht mehr starten.',
    },
    {
      q: 'Wie wird die MSA-Prüfung bewertet?',
      a: 'Berlin und Brandenburg rechnen unterschiedlich um, deshalb zeigen die Übungen beide Noten. '
        + 'Brandenburg nutzt seit 2025/26 den Schlüssel der VV-Leistungsbewertung: Note 1 ab 96 %, '
        + 'Note 2 ab 80 %, Note 3 ab 60 %, Note 4 ab 45 %, Note 5 ab 16 %. Berlin nutzt eine Tabelle '
        + 'mit 75 Punkten: Note 1 ab 70, Note 2 ab 63, Note 3 ab 55, Note 4 ab 45, Note 5 ab 23 Punkten.',
    },
    {
      q: 'Welches Sprachniveau brauche ich für den MSA in Englisch?',
      a: 'Die MSA-Englischprüfung liegt ungefähr auf Niveau B1 des Gemeinsamen Europäischen '
        + 'Referenzrahmens (GER).',
    },
    {
      q: 'Sind die Übungen kostenlos? Muss ich mich anmelden?',
      a: 'Die Übungen sind kostenlos und ohne Anmeldung nutzbar. Mit der Schaltfläche „Nur üben — ohne '
        + 'Abgabe“ bearbeitest du jede Einheit, ohne einen Namen einzugeben; die Auswertung siehst du '
        + 'trotzdem sofort.',
    },
    {
      q: 'Woher kommen die Hörtexte?',
      a: 'Sie werden direkt im Browser über die Sprachausgabe deines Geräts erzeugt — es wird keine '
        + 'Audiodatei geladen. Stimme und Akzent hängen deshalb von deinem Browser und Betriebssystem '
        + 'ab und klingen nicht wie eine Studioaufnahme. Zum Üben des Prüfungsformats reicht das.',
    },
  ],

  'abitur-mediation.html': [
    {
      q: 'Was ist Mediation (Sprachmittlung) im Abitur?',
      a: 'Bei der Sprachmittlung gibst du den Inhalt eines deutschen Textes auf Englisch wieder — für '
        + 'eine bestimmte Leserschaft und einen bestimmten Zweck, die in der Aufgabe genannt werden. '
        + 'Es ist keine Übersetzung: Du wählst aus, was für den Auftrag relevant ist, und lässt den '
        + 'Rest weg.',
    },
    {
      q: 'Was ist der Unterschied zwischen Sprachmittlung und Übersetzung?',
      a: 'Eine Übersetzung überträgt den ganzen Text möglichst genau. Bei der Sprachmittlung entscheidet '
        + 'der Auftrag: Adressat, Textsorte und Zweck bestimmen, welche Informationen du übernimmst und '
        + 'wie du sie formulierst. Sätze eins zu eins zu übertragen kostet Punkte, auch wenn sie '
        + 'grammatisch richtig sind.',
    },
    {
      q: 'Wie lang soll eine Mediation im Abitur sein?',
      a: 'In den Abituraufgaben sind meist etwa 100 bis 150 Wörter vorgegeben. Halte dich an die '
        + 'Wortangabe im Auftrag — deutlich zu kurz oder zu lang wird in der Bewertung berücksichtigt.',
    },
    {
      q: 'Worauf achten die Prüfer bei der Sprachmittlung?',
      a: 'Auf fünf Dinge: die Auswahl der für den Auftrag relevanten Informationen, ein zum Adressaten '
        + 'passendes Register, eigenständige Formulierungen statt Wort-für-Wort-Übertragung, das '
        + 'Vermeiden von Germanismen und eine kurze Erklärung kulturspezifischer Begriffe.',
    },
    {
      q: 'Was sind Germanismen und wie vermeide ich sie?',
      a: 'Germanismen sind Formulierungen, die direkt aus dem Deutschen übernommen sind und im '
        + 'Englischen falsch oder unidiomatisch klingen — etwa „handy“ statt mobile phone, „become“ '
        + 'für bekommen, „informations“ im Plural oder „since three years“ statt for three years. '
        + 'Wer den Inhalt erst versteht und dann frei auf Englisch formuliert, macht sie seltener als '
        + 'wer Satz für Satz überträgt.',
    },
    {
      q: 'Muss ich deutsche Begriffe wie Abitur oder Bundesland erklären?',
      a: 'Ja, wenn die Leserschaft im Auftrag sie nicht kennt. Eine kurze Erklärung im Satz reicht, '
        + 'zum Beispiel „the Abitur, the German school-leaving exam“ oder „a Bundesland, one of '
        + 'Germany’s sixteen federal states“.',
    },
    {
      q: 'Welche Themen kommen in der Mediation vor?',
      a: 'Die vier Übungspakete auf dieser Seite folgen den Berliner und Brandenburger '
        + 'Schwerpunktthemen: Aims and Ambitions, Nations Between Tradition and Change, Science and '
        + 'Technology sowie The Impact of the Media on Society.',
    },
  ],

  'abitur-text-analysis.html': [
    {
      q: 'Was ist eine Text Analysis im Abitur?',
      a: 'Eine Analyse, wie ein Text auf sein Publikum wirkt und mit welchen sprachlichen Mitteln er das '
        + 'erreicht — nicht nur eine Liste gefundener Stilmittel, sondern die Verbindung aus Mittel, '
        + 'Textstelle und Wirkung.',
    },
    {
      q: 'Was bedeuten Purpose, Audience und Tone?',
      a: 'Purpose ist das Ziel des Textes — informieren, überzeugen, unterhalten, aufrütteln. Audience ist '
        + 'die Zielgruppe, erkennbar an Wortwahl und Anrede. Tone ist die Grundhaltung — sachlich, '
        + 'ironisch, dringlich, persönlich. Alle drei bestimmen zusammen, wie ein Text zu lesen ist.',
    },
    {
      q: 'Reicht es, rhetorische Mittel aufzuzählen?',
      a: 'Nein. Ein Stilmittel allein ist noch keine Analyse — erst die Verbindung aus Mittel, Textstelle '
        + 'und Wirkung auf das Publikum zählt. Eine Liste gefundener Begriffe ohne diese Verbindung bringt '
        + 'kaum Punkte.',
    },
    {
      q: 'Wie ist ein Analyseaufsatz aufgebaut?',
      a: 'Eine Einleitung mit Titel, Autor, Textsorte und Thema; ein Hauptteil, der Stilmittel mit ihrer '
        + 'Wirkung verbindet statt sie nur aufzuzählen, mit jeweils einem Punkt pro Absatz; und ein Schluss, '
        + 'der die Gesamtwirkung des Textes einordnet.',
    },
    {
      q: 'Welche rhetorischen Mittel kommen im Abitur am häufigsten vor?',
      a: 'Rhetorical question, anecdote, statistic, metaphor, direct address, tricolon und antithesis — '
        + 'diese sieben Mittel decken die meisten Abiturtexte ab. Jedes hat eine typische Wirkung: eine '
        + 'rhetorische Frage regt zum Nachdenken an, eine Anekdote macht einen Punkt persönlich, ein '
        + 'Tricolon (drei parallele Begriffe) sorgt für Rhythmus und Nachdruck.',
    },
    {
      q: 'Wie lang muss die vollständige Analyse sein?',
      a: 'In den Übungspaketen dieser Seite sind 150–200 Wörter für den letzten Schritt vorgegeben — '
        + 'ähnlich wie im echten Abitur, wo die Wortangabe im Aufgabentext steht.',
    },
  ],

  'abitur-argumentative-writing.html': [
    {
      q: 'Was verlangt ein Argumentationsaufsatz im Abitur?',
      a: 'Beide Seiten eines Themas darstellen, sie mit konkreten Argumenten stützen — nicht nur '
        + 'behaupten — und am Ende eine eigene, klar begründete Position beziehen. Ein Aufsatz, der nur '
        + 'eine Seite zeigt, gilt als unausgewogen.',
    },
    {
      q: 'Wie ist ein Argumentationsaufsatz aufgebaut?',
      a: 'Einleitung mit Themeneinordnung, ein bis zwei Argumente für die eine Position, ein bis zwei '
        + 'Argumente für die andere Position, eine begründete eigene Stellungnahme, und ein Schluss, der '
        + 'die Kernaussage zusammenfasst, ohne neue Argumente einzuführen.',
    },
    {
      q: 'Was unterscheidet ein starkes von einem schwachen Argument?',
      a: 'Ein starkes Argument ist konkret und durch ein Beispiel, eine Zahl oder eine plausible Konsequenz '
        + 'gestützt. „Homework helps students learn“ ist eine bloße Behauptung; „Homework gives students a '
        + 'structured chance to practise skills without the pressure of being watched“ ist ein Argument, '
        + 'weil es erklärt, warum.',
    },
    {
      q: 'Welche Konnektoren passen zu welcher Funktion?',
      a: 'however/on the other hand für Gegensätze, as a result/consequently für Ursache und Wirkung, '
        + 'although/admittedly für ein Zugeständnis, in addition/furthermore für einen weiteren Punkt, und '
        + 'in conclusion/to sum up für den Schluss.',
    },
    {
      q: 'Wie lang muss der vollständige Aufsatz sein?',
      a: 'In den Übungspaketen dieser Seite sind 200–250 Wörter für den letzten Schritt vorgegeben — '
        + 'ähnlich wie im echten Abitur, wo die Wortangabe im Aufgabentext steht.',
    },
  ],

  'abitur-writing-summaries.html': [
    {
      q: 'Was ist eine Summary im Abitur-Englisch?',
      a: 'Eine kurze Wiedergabe der Kernaussagen eines Textes in eigenen Worten — ohne Details, Beispiele '
        + 'oder rhetorische Ausschmückungen des Originals zu übernehmen. Wer Sätze aus dem Original nur '
        + 'leicht verändert übernimmt, verliert Punkte, auch wenn der Inhalt stimmt.',
    },
    {
      q: 'In welcher Zeitform schreibt man eine Summary?',
      a: 'Im Simple Present, selbst wenn der Originaltext in der Vergangenheit geschrieben ist: „The '
        + 'article explains that …“, nicht „explained“.',
    },
    {
      q: 'Darf man in einer Summary die eigene Meinung einbringen?',
      a: 'Nein. Eine Summary gibt die Ideen der Autorin oder des Autors wieder, nicht die eigene Meinung — '
        + '„I think …“ oder „In my opinion …“ gehören nicht hinein.',
    },
    {
      q: 'Was sind Umbrella Sentences?',
      a: 'Sätze, die mehrere Einzelheiten unter einer allgemeinen Aussage bündeln, statt sie einzeln '
        + 'aufzuzählen: statt drei Beispiele aufzulisten, schreibt man „The article gives several examples '
        + 'of this trend.“',
    },
    {
      q: 'Wie unterscheidet man Kernaussage, Detail und Irrelevantes?',
      a: 'Eine Kernaussage gehört unbedingt in die Zusammenfassung. Ein Detail stützt eine Kernaussage, '
        + 'gehört aber meist nicht selbst hinein. Irrelevant für eine Zusammenfassung sind Beispiele, '
        + 'Anekdoten und rhetorische Fragen — sie machen den Originaltext lebendig, tragen aber keine '
        + 'eigene Kernaussage.',
    },
    {
      q: 'Wie lang muss die vollständige Zusammenfassung sein?',
      a: 'In den Übungspaketen dieser Seite sind 100–120 Wörter für den letzten Schritt vorgegeben — '
        + 'ähnlich wie im echten Abitur, wo die Wortangabe im Aufgabentext steht.',
    },
  ],

  'business-activities.html': [
    {
      q: 'Are these Business English exercises free?',
      a: 'Yes, all 20 exercises are free and need no sign-up. Use "Just practise" on any exercise to '
        + 'work through it without entering a name — you still get instant feedback and a score.',
    },
    {
      q: 'Who are these exercises for?',
      a: 'Adult learners and professionals who want to practise workplace English — writing emails, '
        + 'running meetings, negotiating, presenting, or reading a business case study and responding to '
        + 'it in writing. No prior business-English course is required.',
    },
    {
      q: 'Are the exercises based on real business situations?',
      a: 'Several are: the Mercedes exercise works through a real change-management case, and Meetings '
        + 'and Schedules is built around a real internal-communications scenario at a company going through '
        + 'change, rather than a generic textbook dialogue.',
    },
    {
      q: 'How are the exercises scored?',
      a: 'Each exercise grades itself automatically as you go and shows a score and grade at the end, so '
        + 'you get feedback immediately rather than waiting for a teacher to mark it.',
    },
    {
      q: 'Is this the same as the corporate training Shaun offers?',
      a: 'No — these are free self-study exercises. The corporate Business English training (linked above) '
        + 'is a separate, paid programme for companies; the two are independent of each other.',
    },
  ],

  'it-activities.html': [
    {
      q: 'Are these IT English exercises free?',
      a: 'Yes, all 10 units, the writing task and the mixed revision are free and need no sign-up. Use "Just practise" on any exercise to work '
        + 'through it without entering a name — you still get instant feedback and a score.',
    },
    {
      q: 'Who are these exercises for?',
      a: 'Vocational IT trainees (Auszubildende) at roughly B1–B2 level. The reading texts and vocabulary '
        + 'are drawn from real IT workplace situations — tickets, security incidents, hardware faults, '
        + 'stand-up meetings — rather than general office English.',
    },
    {
      q: 'What level are the exercises?',
      a: 'Around B1–B2 on the CEFR scale — appropriate for IT apprentices partway through their training, '
        + 'building on general English toward the vocabulary and reading skills an IT role needs.',
    },
    {
      q: 'Can a trainer see a student\'s results?',
      a: 'Each unit ends with an optional "send to teacher" step, so a trainer can review a class\'s '
        + 'answers — but it is optional, and "Just practise" mode skips it entirely for self-study.',
    },
    {
      q: 'Do the exercises cover AI and modern IT topics?',
      a: 'Yes — alongside networking, cybersecurity and project management basics, there are units on '
        + 'Smart Tech, AI & Industry 4.0 and Conventional & AI-Assisted Programming.',
    },
  ],

  'ielts-vocabulary-glossary.html': [
    {
      q: 'How many words does the glossary cover?',
      a: '85 terms often used in IELTS reading, listening and writing tasks, each with a part of '
        + 'speech, a plain-English definition and an example sentence showing the word in use.',
    },
    {
      q: 'Is this glossary free? Do I need an account?',
      a: 'Yes, it is completely free and needs no sign-up. Nothing you search or click is recorded '
        + 'or sent anywhere — it only runs in your browser.',
    },
    {
      q: 'How does the matching game work?',
      a: 'Each round picks 8 random terms from the glossary. Click a word, then click the definition '
        + 'you think matches it; a correct pair turns green and stays matched, a wrong pair shakes '
        + 'and resets so you can try again. Click "New Round" for a fresh set of 8.',
    },
    {
      q: 'Can I filter the glossary by word type?',
      a: 'Yes — the Glossary tab has chips for noun, verb, adjective, adverb, phrase and phrasal '
        + 'verb, plus a search box that matches against both the word and its definition.',
    },
    {
      q: 'Is my score in the matching game saved anywhere?',
      a: 'No. The score shown during a round is just for you to see how you did — it resets on the '
        + 'next round and is never stored or sent to anyone.',
    },
  ],

  'property-management-vocabulary.html': [
    {
      q: 'What does the property management glossary cover?',
      a: '159 English terms for managing, renting and maintaining buildings, grouped by topic: '
        + 'rooms and parts of a building, kitchen and bathroom, fixtures and fittings, heating and '
        + 'water, repairs, pests, renting and money, legal words, and people and services.',
    },
    {
      q: 'Does it use British or American English?',
      a: 'Mainly British English. Where American English uses a different word, such as elevator '
        + 'for lift, faucet for tap or janitor for caretaker, both are listed.',
    },
    {
      q: 'Can I download the glossary as a PDF?',
      a: 'Yes. The original vocabulary list is available as a free PDF from the link at the top of '
        + 'the page, so you can print it or keep it on your phone.',
    },
    {
      q: 'Where can I practise these words?',
      a: 'The free Property Management exercise has a reading text about a property manager\'s '
        + 'day, a vocabulary task and a short reply to a tenant, at B1 to B2 level. It needs no '
        + 'sign-up.',
    },
  ],

  'commercial-real-estate-vocabulary.html': [
    {
      q: 'What does the commercial real estate glossary cover?',
      a: '92 English terms for commercial property, grouped by topic: leases and rent, people and '
        + 'management, loans and finance, value and returns, buying and legal words, and building '
        + 'operations.',
    },
    {
      q: 'Does it use British or American English?',
      a: 'Both. Most of the list comes from the US market, so where British English uses a '
        + 'different word, such as service charge for CAM charges or heads of terms for letter of '
        + 'intent, the British term is given too.',
    },
    {
      q: 'Can I download the glossary as a PDF?',
      a: 'Yes. The original vocabulary list is available as a free PDF from the link at the top '
        + 'of the page, so you can print it or keep it on your phone.',
    },
    {
      q: 'Where can I practise these words?',
      a: 'The free Property Management exercise has a reading text about a property manager\'s '
        + 'day, a vocabulary task and a short reply to a tenant, at B1 to B2 level. The article '
        + 'English for commercial real estate adds example sentences and phrases for viewings and '
        + 'negotiations.',
    },
  ],

  'useful-phrases-for-business-emails.html': [
    {
      q: 'What phrases does the PDF contain?',
      a: '18 phrases for the six parts of a business email: opening lines, giving information, '
        + 'making a request, confirming arrangements, apologizing and closing. Each is a '
        + 'complete sentence you can copy and adapt.',
    },
    {
      q: 'Can I download the phrases as a PDF?',
      a: 'Yes. The list is available as a free PDF from the button at the top of the page, so '
        + 'you can print it or keep it on your phone.',
    },
    {
      q: 'Which phrases are formal and which are friendly?',
      a: '"I would like to inform you that" and "I apologize for any inconvenience caused" are '
        + 'formal. "Just a quick note to let you know that" and "Just a reminder that" are '
        + 'friendlier and fit people you already work with. The notes next to each phrase say '
        + 'which is which.',
    },
    {
      q: 'Where can I find more email phrases?',
      a: 'The free Business Email Phrase Bank has 40 phrases sorted by situation. The Business '
        + 'English exercises let you practise writing emails with instant feedback.',
    },
  ],

  'project-management-vocabulary.html': [
    {
      q: 'What does the project management glossary cover?',
      a: '36 English terms in plain English, in four groups: planning and scope, schedule and '
        + 'resources, budget and risk, and delivery and review.',
    },
    {
      q: 'What is scope creep?',
      a: 'Extra work added to a project little by little, without a decision about time or money.',
    },
    {
      q: 'What is the difference between a milestone and a deadline?',
      a: 'A milestone is an important point in a project, such as finishing a main stage. A deadline '
        + 'is the latest time or date by which something must be finished.',
    },
  ],

  'esg-vocabulary.html': [
    {
      q: 'What does ESG stand for?',
      a: 'Environmental, social and governance. The three areas are used to judge how responsibly '
        + 'a company is run, and by investors who want to put money into responsible companies.',
    },
    {
      q: 'What does the ESG glossary cover?',
      a: '30 English terms in plain English, grouped by topic: core ideas such as sustainability '
        + 'and the circular economy, ESG investing and finance, and company practice and '
        + 'reporting.',
    },
    {
      q: 'Can I download the glossary as a PDF?',
      a: 'Yes. The original vocabulary list is available as a free PDF from the link at the top '
        + 'of the page, so you can print it or keep it on your phone.',
    },
    {
      q: 'What is greenwashing?',
      a: 'Making false or exaggerated claims about a product\'s environmental benefits to attract '
        + 'customers who care about the environment.',
    },
  ],

  'abitur-englisch-2027.html': [
    {
      q: 'Was sind die Schwerpunktthemen im Englisch-Abitur 2027?',
      a: 'Für Berlin und Brandenburg gelten ab dem Prüfungsjahr 2027 vier Schwerpunktthemen: '
        + 'Aims and ambitions (Fokus USA), Nations between tradition and change (Fokus '
        + 'Großbritannien), Science and technology — visions of the future und The impact of the '
        + 'media on society. Sie folgen den vier Kurshalbjahren der Qualifikationsphase.',
    },
    {
      q: 'Was hat sich im Englisch-Abitur 2027 geändert?',
      a: 'Nations between tradition and change hat jetzt Großbritannien als Bezugskultur (bisher USA), '
        + 'und Science and technology löst das Thema Saving the planet ab. Beide Themenfelder '
        + 'müssen im Unterricht abgedeckt werden. Der USA-Fokus bleibt in Aims and ambitions '
        + 'bestehen; für The impact of the media on society nennt ihn der Brandenburger Fachbrief, '
        + 'die Berliner Schwerpunktliste nicht. Außerdem gelten ein aktualisierter Grundstock an '
        + 'Operatoren und überarbeitete Bewertungskriterien.',
    },
    {
      q: 'Wie ist die schriftliche Englisch-Abiturprüfung aufgebaut?',
      a: 'Sie besteht aus zwei Teilen mit jeweils zwei gleichwertigen Aufgabenstellungen, von denen '
        + 'du pro Teil eine auswählst. Teil 1 ist Leseverstehen und Schreiben — Zusammenfassung, '
        + 'Analyse gestalterischer Mittel und Diskussion oder Stellungnahme. Teil 2 ist '
        + 'Sprachmittlung: Inhalte aus deutschen Texten auswählen und ins Englische übertragen. '
        + 'Die Arbeitszeit beträgt im Leistungskurs 285 und im Grundkurs 255 Minuten.',
    },
    {
      q: 'Wann ist das Englisch-Abitur 2027?',
      a: 'Die schriftliche Abiturprüfung Englisch ist am Freitag, 30. April 2027, um 9:00 Uhr — '
        + 'so steht es in den Prüfungsplänen von Brandenburg und Berlin. Nachschreibetermin ist '
        + 'in Brandenburg der 19. Mai 2027, in Berlin der 20. Mai 2027.',
    },
    {
      q: 'Gibt es Unterschiede zwischen dem Abitur in Berlin und Brandenburg?',
      a: 'Beide Länder greifen auf den gemeinsamen Aufgabenpool der Länder zurück, und die '
        + 'Prüfungsschwerpunkte stimmen weitgehend überein. Ein Unterschied in den veröffentlichten '
        + 'Unterlagen: Der USA-Fokus im 4. Halbjahr steht im Brandenburger Fachbrief, nicht in der '
        + 'Berliner Schwerpunktliste. Verbindlich ist die Fassung deines Bundeslandes.',
    },
    {
      q: 'Was ist Sprachmittlung (Mediation) im Abitur?',
      a: 'Bei der Sprachmittlung gibst du den Inhalt eines deutschen Textes auf Englisch wieder — '
        + 'für eine bestimmte Leserschaft und einen bestimmten Zweck, die in der Aufgabe genannt '
        + 'werden. Es ist keine Übersetzung: Du wählst aus, was für den Auftrag relevant ist, und '
        + 'lässt den Rest weg. Im Zentralabitur bildet sie Teil 2 der Prüfung.',
    },
    {
      q: 'Wo finde ich die offiziellen Prüfungsvorgaben für 2027?',
      a: 'Berlin veröffentlicht die Prüfungsschwerpunkte für Grund- und Leistungskurs auf berlin.de '
        + 'unter Schule, Prüfungen und Abschlüsse, Abitur. Brandenburg stellt die Schwerpunkte '
        + 'und die Bewertungskriterien über den Bildungsserver Berlin-Brandenburg bereit, '
        + 'insbesondere im Fachbrief Englisch Nr. 9 vom August 2025.',
    },
    {
      q: 'Sind die Übungspakete auf dieser Seite kostenlos?',
      a: 'Ja. Alle 16 Pakete laufen kostenlos im Browser und brauchen keine Anmeldung. Zu jedem '
        + 'Schwerpunktthema gibt es je ein Paket für Text Analysis, Argumentative Writing, '
        + 'Summary und Mediation.',
    },
  ],

  'abitur-operatoren.html': [
    {
      q: 'Was sind Operatoren im Englisch-Abitur?',
      a: 'Operatoren sind die Signalverben der Aufgabenstellung, etwa analyze, summarize, comment '
        + 'oder discuss. Sie legen verbindlich fest, welche Leistung erwartet wird — eine Antwort, '
        + 'die den Operator verfehlt, erfüllt die inhaltliche Anforderung der Teilaufgabe nicht, '
        + 'auch wenn sie sprachlich fehlerfrei ist.',
    },
    {
      q: 'Welche Operatoren gelten im Englisch-Abitur ab 2027?',
      a: 'Im Kompetenzbereich Schreiben gelten ab dem Prüfungsjahr 2027: outline/summarize/sum up, '
        + 'point out, describe, explain, analyze/examine, compare, comment (on), discuss, '
        + 'assess/evaluate und write (+ text type). In der Sprachmittlung kommen outline/present/'
        + 'summarize/sum up und write (+ text type) vor. Grundlage ist der überarbeitete '
        + 'Grundstock von Operatoren des IQB.',
    },
    {
      q: 'Welche Operatoren wurden 2027 gestrichen?',
      a: 'Aus dem Grundstock für den ländergemeinsamen Aufgabenpool wurden interpret, illustrate '
        + 'und give/write a characterization of entfernt. In den neuen Beispielaufgaben laufen '
        + 'Figurenanalysen über analyze, und wo früher interpret stand, steht im Cartoon-Beispiel jetzt comment.',
    },
    {
      q: 'Was ist der Unterschied zwischen summarize und analyze?',
      a: 'Summarize gibt die Kernaussagen des Textes knapp und neutral wieder. Analyze untersucht, '
        + 'wie der Text wirkt — mit Belegen aus dem Text und Bezug zu Sprache und Form, also '
        + 'Stilmitteln und ihrer Wirkung. Wer bei analyze nur zusammenfasst, verliert Punkte bei '
        + 'der inhaltlichen Leistung.',
    },
    {
      q: 'Was ist der Unterschied zwischen discuss und comment?',
      a: 'Bei discuss wägst du Argumente für beide Seiten ab und kommst zu einem begründeten '
        + 'Urteil. Bei comment legst du deine eigene, begründete Position dar und stützt sie mit '
        + 'Belegen. Gegenargumente kannst du einbeziehen, musst es aber nicht: Laut Brandenburger '
        + 'Fachbrief Nr. 9 darf ein Comment eine Seite vertreten, wenn sie gründlich begründet ist.',
    },
    {
      q: 'Gelten die Operatoren für Grundkurs und Leistungskurs gleichermaßen?',
      a: 'Ja. Die Operatorenliste unterscheidet nicht zwischen Grund- und Leistungskurs: Die '
        + 'Kurse bearbeiten unterschiedliche Aufgaben, aber jeder Operator verlangt in beiden '
        + 'dieselbe Leistung.',
    },
    {
      q: 'Wo finde ich die offizielle Operatorenliste für das Abitur 2027?',
      a: 'Beim IQB unter den begleitenden Dokumenten zum Fach Englisch: „Grundstock von '
        + 'Operatoren — neu“, gültig ab Prüfungsjahr 2027. Brandenburg erläutert die Neuerungen '
        + 'zusätzlich im Fachbrief Englisch Nr. 9 auf dem Bildungsserver Berlin-Brandenburg.',
    },
  ],

  'msa-englisch-2027.html': [
    {
      q: 'Wann ist die schriftliche MSA-Prüfung Englisch 2027 in Berlin?',
      a: 'Die schriftliche Prüfung Englisch (MSA und eBBR) findet in Berlin am Dienstag, dem '
        + '13. April 2027, um 10:00 Uhr statt. Der zentrale Nachtermin für alle, die mit '
        + 'ärztlichem Attest entschuldigt waren, ist der 20. Mai 2027.',
    },
    {
      q: 'Wann ist die Englisch-Abschlussprüfung 2027 in Brandenburg?',
      a: 'In Brandenburg wird Englisch am Donnerstag, dem 29. April 2027, schriftlich geprüft. '
        + 'Der zentrale Nachtermin ist der 20. Mai 2027; die Schulen können stattdessen auch '
        + 'eigene Nachschreibeaufgaben zu einem anderen Termin stellen. Die Ergebnisse werden '
        + 'frühestens am 7. Juni 2027 bekanntgegeben.',
    },
    {
      q: 'Was wird in der schriftlichen MSA-Prüfung Englisch geprüft?',
      a: 'In Brandenburg prüft die zentrale schriftliche Prüfung Hörverstehen und Leseverstehen, '
        + 'je zur Hälfte gewichtet. In Berlin umfasst sie Hörverstehen, Leseverstehen und Schreiben '
        + 'einschließlich Sprachmittlung. Deine Lehrkraft kennt die Hefte der letzten Jahre.',
    },
    {
      q: 'Gibt es auch eine mündliche MSA-Prüfung in Englisch?',
      a: 'In Berlin ja: Die Überprüfung der Sprechfertigkeit ist eine Partnerprüfung von in der '
        + 'Regel 10 bis 12 Minuten, höchstens 15, ab dem 15. Februar 2027 an der eigenen Schule. '
        + 'In Brandenburg gibt es eine mündliche Fremdsprachenprüfung ebenfalls ab dem '
        + '15. Februar; die Sprache wählst du selbst.',
    },
    {
      q: 'Wie läuft die Sprechprüfung im MSA Englisch in Berlin ab?',
      a: 'Sie ist eine Partnerprüfung ohne Vorbereitungszeit, in der Regel 10 bis 12 Minuten lang, '
        + 'höchstens 15. Nach Fragen zu deiner Person einigt ihr euch zu zweit anhand eines Bildes '
        + 'auf eine Lösung, beschreibt dann jede und jeder ein eigenes Foto und diskutiert zum '
        + 'Schluss darüber. Die Lehrkraft gibt nur die Impulse.',
    },
    {
      q: 'Was passiert, wenn ich am Prüfungstag krank bin?',
      a: 'Du brauchst ein ärztliches Attest, das die Prüfungsunfähigkeit bescheinigt — in Berlin '
        + 'muss es spätestens drei Unterrichtstage nach dem Prüfungstag in der Schule sein. '
        + 'Nachgeschrieben wird für Englisch am 20. Mai 2027; in Brandenburg kann die Schule auch '
        + 'einen eigenen Termin festlegen.',
    },
    {
      q: 'Muss ich am Gymnasium die MSA-Prüfung schreiben?',
      a: 'Nein. In Berlin gibt es die MSA-Prüfungen am Gymnasium seit dem Schuljahr 2024/25 '
        + 'nicht mehr; den MSA erhält man mit der Versetzung in die 11. Klasse. In Brandenburg '
        + 'entfallen die Prüfungen am Ende der 10. Klasse am Gymnasium seit 2025/26. An '
        + 'Oberschulen, Gesamtschulen, Integrierten Sekundarschulen und Gemeinschaftsschulen '
        + 'wird weiter geprüft.',
    },
    {
      q: 'Sind die MSA-Übungseinheiten auf dieser Seite kostenlos?',
      a: 'Ja. Alle 21 Einheiten laufen kostenlos im Browser und brauchen keine Anmeldung. Die '
        + 'meisten verbinden Hören, Lesen und Schreiben, dazu kommen eine Sprech-Einheit und eine '
        + 'Wiederholung. Jede gibt Sofort-Feedback und zeigt deine Note nach der Brandenburger und der '
        + 'Berliner Bewertung.',
    },
  ],
  'ielts-activities.html': [
    {
      q: 'Are these IELTS exercises free?',
      a: 'Yes. Every exercise is free and needs no sign-up. Use "Just practise" to work through one '
        + 'without entering a name — you still get instant marking and an explanation for each wrong answer.',
    },
    {
      q: 'Which IELTS test do they prepare me for?',
      a: 'IELTS Academic, the version most universities ask for. The Writing Task 1 practice uses graphs and '
        + 'tables, as in the Academic test. General Training practice may follow later.',
    },
    {
      q: 'Will the exercises tell me my band score?',
      a: 'Only the full reading practice test does. It shows an estimated band for Reading, based on average '
        + 'scores published by ielts.org. Treat it as a rough guide, not an official result. The shorter '
        + 'exercises show which answers are right or wrong, and the writing tasks come with a self-check '
        + 'list. They do not give a band.',
    },
    {
      q: 'Are these official IELTS materials?',
      a: 'No. All texts, graphs and questions are written for this site. IELTS is jointly owned by the British '
        + 'Council, IDP IELTS and Cambridge University Press & Assessment, and EnglishOnline.training is not '
        + 'affiliated with them. For the official test format, see ielts.org.',
    },
    // German, for searchers who type "IELTS Übungen" or "IELTS Vorbereitung" (Shaun,
    // 2026-10-13). Only the FAQ is German; the exercises stay English-only.
    {
      lang: 'de',
      q: 'Kostenlose IELTS-Übungen: Was finde ich hier?',
      a: 'Kostenlose Online-Übungen zur Vorbereitung auf IELTS Academic, ohne Anmeldung: Leseverstehen '
        + '(True/False/Not Given, Matching Headings, Satz- und Zusammenfassungs-Ergänzung), Writing Task 1 '
        + '(Liniendiagramme, Balkendiagramme und Tabellen, Prozessdiagramme), Writing Task 2 (Meinungsaufsatz, '
        + 'Diskussionsaufsatz, Problem-Lösungs-Aufsatz), Listening Part 1 (Formular ausfüllen), Speaking Part 2 (Cue Card), eine gemischte Wiederholung und ein Wortschatz-Glossar. '
        + 'Die Übungen selbst sind auf Englisch, '
        + 'denn auch in der Prüfung hörst, liest, schreibst und sprichst du nur Englisch.',
    },
    {
      lang: 'de',
      q: 'Wie nutze ich die Übungen zur IELTS-Vorbereitung?',
      a: 'Übe einen Aufgabentyp nach dem anderen. Jede Übung korrigiert deine Antworten sofort und erklärt '
        + 'deine Fehler. Die Übungen sind für das Selbststudium auf etwa B2–C1 gedacht. Prüfungsformat, '
        + 'Termine und Anmeldung findest du auf ielts.org.',
    },
  ],

  // Abitur hub: German content on a page whose <html lang> is "en", so each entry says so.
  'abitur-activities.html': [
    {
      lang: 'de',
      q: 'Was finde ich auf dieser Seite?',
      a: 'Interaktive Übungen zu den vier Schreibaufgaben im Englisch-Abitur: Text Analysis, Argumentative '
        + 'Writing, Writing Summaries und Mediation. Insgesamt 18 Übungen zu den vier Zentralabitur-Themen, '
        + 'jede mit fünf Schritten und sofortigem Feedback.',
    },
    {
      lang: 'de',
      q: 'Welche Themen decken die Übungen ab?',
      a: 'Die vier Themen des Zentralabiturs in Berlin und Brandenburg: Aims and Ambitions, Nations Between '
        + 'Tradition and Change, Science and Technology und The Impact of the Media on Society.',
    },
    {
      lang: 'de',
      q: 'Sind die Abitur-Übungen kostenlos?',
      a: 'Ja, die Übungen sind kostenlos.',
    },
    {
      lang: 'de',
      q: 'Bekomme ich hier eine Abiturnote?',
      a: 'Nein. Du bekommst Sofort-Feedback zu jedem Schritt. Am Ende prüfst du deinen eigenen Text mit '
        + 'einem Bewertungsbogen; die Seite vergibt keine Note.',
    },
  ],

  'uni-activities.html': [
    {
      q: 'What do these exercises cover?',
      a: 'Academic writing (hedging, cause and effect, paraphrasing and summarising, describing data and '
        + 'trends, evaluating sources) and professional communication (business relationships, multi-word '
        + 'verbs, a hotel case study, project management vocabulary and presentation skills).',
    },
    {
      q: 'Who are they for?',
      a: 'University students who study or work in English.',
    },
    {
      q: 'Do I need to sign up?',
      a: 'No. Use "Just practise" to work through an exercise without entering your name.',
    },
    {
      q: 'How should I use them before an exam?',
      a: 'Start with the skill you need for your next assignment. Before an exam, use the mixed revision, '
        + 'which takes questions from several exercises.',
    },
  ],

  'esl-grammar-activities.html': [
    {
      q: 'Which grammar topics are covered?',
      a: 'Articles, wh-questions, participle clauses, present simple vs present continuous, countable and '
        + 'uncountable nouns, pronouns, present tenses, simple past, present perfect, past perfect, future '
        + 'forms, conditionals, the passive, modal verbs and reported speech.',
    },
    {
      q: 'Are the exercises free?',
      a: 'Yes. Every exercise is free and needs no sign-up.',
    },
    {
      q: 'Who are these exercises for?',
      a: 'English learners who want practice on the grammar points that cause them the most trouble.',
    },
    {
      q: 'Which topic should I start with?',
      a: 'Start with the structure you get wrong most often.',
    },
  ],
};
