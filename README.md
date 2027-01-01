# LernzielKompass

Der LernzielKompass unterstützt Lehrkräfte bei der Planung lernzieldifferenzierten Unterrichts im Förderschwerpunkt Lernen in Sachsen. Er stellt begrenzte Anschlussvorschläge zwischen Lehrplanzielen gegenüber und macht gemeinsame Lerngegenstände, die Lernzielebenen und konkreten Zielhandlungen sowie didaktisch konkretisierte Feinziele und Erfolgskriterien nachvollziehbar.

Lernzielebenen wie „Kennen“ oder „Anwenden“ beschreiben die Anforderungen eines Lehrplanziels. Aufgabenoperatoren wie „nenne“ oder „erkläre“ geben die konkrete Tätigkeit in einer Aufgabe vor. Die bestehenden technischen Feldnamen `gs_operator`, `fsp_operator` und `operator_relation` bleiben aus Kompatibilitätsgründen erhalten. Die Felder können auch Zielhandlungen und Hinweise aus der konkreten Zielzeile enthalten. Gespeicherte Bewertungsentwürfe behalten ihre bisherigen Schlüssel.

**[Veröffentlichte App öffnen](https://geafaellt.github.io/LernzielKompass/)** · **[Aktueller Mathematik-Prüfstand](curriculum/mathematik/README.md)** · **Fachlicher Deutsch-Prüfstand: DE-UZ-052 vom 03.11.2026**

**Stand vom 01.01.2027 · App 1.544 · MA-292 · 567 Anschlusskarten für die Grundschule.** Die Angaben in der Übersicht sind eine Momentaufnahme. Den jeweils letzten Prüfschritt, die nächste Aufgabe und die Nachweise zur veröffentlichten Version enthält das [laufende Prüfprotokoll](curriculum/mathematik/review_progress.json). Frühere Versionsangaben dokumentieren die Entwicklung.

[Zum Fächervergleich](#umfang-der-vorhandenen-lehrplanvergleiche) · [Zur Rückwärtsprüfung FSP → GS](curriculum/fsp-rueckwaerts/README.md)

**Die dokumentierte Deutsch-Einzelprüfung ist einschließlich der Anschlussfragen abgeschlossen.** Die App bleibt ein Instrument zur fachlichen Erprobung. Der Abschluss des festgelegten Prüfumfangs bedeutet weder vollständige Lehrplanabdeckung noch amtliche Freigabe. Die Rückwärts-Einzelprüfung FSP → GS und der PDF-Download gehören nicht zu diesem Abschluss.

## Startseite und Einstieg

App 1.327 öffnet eine kompakte Startseite mit dem Anschlussstellenmodell. Erst „Jetzt lernzieldifferent planen“ führt zur Lehrplanauswahl. Das Modell trennt die curriculare Anschlussstelle vom gemeinsamen Lerngegenstand und zeigt beide Planungsspuren einschließlich Feinziel, Aufgabe/Lernhandlung, Unterstützung und Kriterien. Lernvoraussetzungen, Ressourcen und Barrieren bleiben die durchgehende Prüfperspektive. Die ausführliche Einführung ist aufklappbar. „Zur Startseite“ und ein erneutes Öffnen erhalten eigene Entwürfe; der Einstieg beginnt immer bei der Auswahl.

Das Modell ist eine für den aktuellen GS-Bereich der App verdichtete HTML-Darstellung der von der Projektverantwortlichen bereitgestellten Präsentation „Anschlussstellenmodell_lernzieldifferente_Unterrichtsplanung_praezisiert_v2.pptx“, Folie 1. Der Lehrplanabgleich und alle Fachbestände bleiben unverändert. Die Datei selbst wird nicht veröffentlicht. Prüfung: `scripts/check-startpage-browser.cjs`, vorhandene Browser- und Datenprüfungen. Veröffentlichungsnachweise: `releases/startpage_1.327.json`.

## Gemeinsame Lerngegenstände in Deutsch und Sachunterricht

App 1.330 präzisiert nach Prüfung aller 313 Karten 25 Deutsch- und 100 Sachunterrichtsvorschläge. Sie benennen den gemeinsamen sprachlichen oder sachlichen Gegenstand, ohne Arbeitsaufträge und Hilfsmittel vorzugeben. Bereits geeignete Formulierungen bleiben erhalten; Bedingungen und fachliche Grenzen gelten weiter. [Prüfung und Dokumentation](curriculum/learning_objects/README.md).

## Gemeinsamer Lerngegenstand in Mathematik

App 1.329 ersetzt auf allen 31 Mathematikkarten die Wiederholung des Kartentitels durch eine Formulierung der gemeinsamen mathematischen Sache oder Beziehung. Die Vorschläge bleiben didaktische Konkretisierungen. Zahlenraumgrenzen, Quellen, Lernzielebenen, Feinziele und eigene Entwürfe bleiben erhalten. [Prüfung mit Vorher/Nachher](curriculum/mathematik/review_learning_objects_001.json).

## Feedback zur App

Ab App 1.333 öffnet „Feedback zur App“ am Seitenende einen kurzen Hinweis und verlinkt das Feedbackformular bei Tally in einem neuen Tab. Es werden weder Planungsinhalte noch Kontaktdaten automatisch übertragen; es gibt keine Hintergrundanfragen an Tally. Die Empfängeradresse bleibt ausschließlich in den privaten Tally-Einstellungen. Tally verwaltet das Formular, reCAPTCHA und Benachrichtigungen. Änderungen der Zieladresse und Zustellprüfung erfolgen dort, nicht im öffentlichen Repository. Test: `scripts/check-feedback-browser.cjs`.

## Hinweise und Quellen bei Bedarf

Ab App 1.332 erscheinen unter dem Vergleich der Lernzielebenen keine dauerhaften gelben Hinweisbänder mehr. „Hinweise zum Lehrplananschluss“ enthält die vorhandenen Einordnungen und Grenzen aufklappbar; vollständig enthaltene Doppeltexte werden nur einmal gezeigt. „Amtliche Quellen“ und Quellenbelege der Mathematik-Geltungsbereiche sind ebenfalls aufklappbar. Zahlenraum, Planungsgrenzen und Erläuterungen der Lernzielebenen per Klick bleiben erhalten. Eigene Texte und sämtliche Fachdaten bleiben unverändert. Prüfung: `scripts/check-review-disclosures-browser.cjs`; Nachweise: `releases/review_disclosures_1.332.json`.

## Anschlussstelle prüfen

Ab App 1.328 zeigt Schritt 2 zunächst nur die ausgewählte Karte. „anderen Anschluss wählen“ blendet die passenden Karten ein; nach einer Auswahl schließt sich die Liste wieder. Ohne Auswahl bleiben die verfügbaren Karten direkt zugänglich. Eigene Planungstexte und Fachbestände bleiben erhalten. Prüfung: `scripts/check-connection-picker-browser.cjs`. Veröffentlichungsnachweis: `releases/connection_picker_1.328.json`.

## Informationen zu offenen FSP-Inhalten

App 1.322 enthält einen aufklappbaren, nach Fach filterbaren Informationsbereich mit zehn vertieft geprüften Fällen: zwei konkrete Spezifizierungen ohne ausdrücklich gleichen GS-Gegenanker, sechs Teil- oder wahlabhängige Bezüge und zwei Abgrenzungsfälle. Jeder Eintrag verlinkt amtliche FSP-Zielzeilen und GS-Gegenbezüge; Hauptziele, Wahlbereiche und Bemerkungen werden unterschieden. Es handelt sich nicht um eine vollständige Negativliste oder abgeschlossene FSP-zu-GS-Einzelprüfung. Entwürfe und Anschlusskarten bleiben davon unabhängig. [Befunde und Grenzen](curriculum/fsp-rueckwaerts/offene_inhalte_2026-11-07.md) · [Daten und Reproduktion](curriculum/fsp-rueckwaerts/README.md)

## Umfang der vorhandenen Lehrplanvergleiche

| Bereich | Vorhandener Umfang | Einordnung des Prüfstands |
| --- | --- | --- |
| Sachunterricht, Grundschule 1–4 | 135 Anschlusskarten; GS Sachunterricht ↔ FSP Deutsch-Heimatkunde/Sachunterricht, ausschließlich Stufenbänder 1/2 und 3/4; Datenbasis v2.46 | Der dokumentierte ZA-Prüfumfang wurde bearbeitet; die Projektverantwortliche hat die 21 ZA-Punkte am 23.10.2026 inhaltlich freigegeben. Das ist keine amtliche Freigabe und keine Aussage vollständiger Zieldeckung. Der Bestand bleibt bei den Deutsch-Erweiterungen unverändert. |
| Deutsch, Grundschule 1–4 | 178 Anschlusskarten; GS 1/2, 3 und 4 ↔ FSP Deutsch-Heimatkunde/Sachunterricht 1/2 und 3/4 | Quellenbasierter Abgleichsentwurf; dokumentierte Einzelprüfung einschließlich Anschlussfragen abgeschlossen. Grenzen und Restumfang siehe unten. |
| Mathematik, Grundschule 1–4 | 254 Anschlusskarten, davon 163 im passenden Stufenband und 91 stufenübergreifend | [MA-292](curriculum/mathematik/review_batch_292.json) · Die Einzelprüfung läuft. [Prüfstand und Fortsetzung](curriculum/mathematik/review_progress.json) |
| Oberschule und weitere Fächer | Weitere Entwicklungsbereiche | Die Oberschule bleibt in der Auswahl deaktiviert. |

Die FSP-Stufenbänder werden nicht als Einzelklassen interpretiert. Stufenübergreifende Zuordnungen und notwendige Wahlbereiche sind zu beachten. Sekundarstufenanschlüsse gehören nicht zum aktuellen Deutsch-Abgleich.

Grundlagen sind die sächsischen Lehrpläne GS Deutsch (Fassung 2026), GS Sachunterricht (Überarbeitung 2019) und FSP Lernen Deutsch-Heimatkunde/Sachunterricht (2019). Der Sächsische Rechtschreibrahmen 2025 wird im Deutsch-Abgleich ergänzend zur fachlichen Abgrenzung herangezogen; er erzeugt keine zusätzlichen FSP-Ziele. Quellenanker und gesicherte Fassungen sind im Repository dokumentiert.

### Mathematik im Überblick (MA-292)

Von 489 GS-Zeilen sind 251 mit dokumentierten Grenzen entschieden. Für 5 bereits bearbeitete Zeilen steht die Abschlussprüfung aus. 233 weitere Zeilen benötigen eine erste Einzelprüfung. Die 238 ausstehenden Entscheidungen sind keine Aussage zur Anzahl fehlender Karten. Im gesonderten Fragenregister ist derzeit keine Frage offen.

GS 3 ab 2064 mit 2065 und 187198 zur Addition und Subtraktion prüfen. Bereits entschiedene Unterzeilen nicht erneut zählen.

Die [Rückwärtsprüfung](curriculum/fsp-rueckwaerts/pruefliste.csv) betrachtet zusätzlich jedes FSP-Ziel aus Sicht der Förderschule. Die 616 FSP-Zeilen werden getrennt von den 489 GS-Mathematikzeilen gezählt.

## Deutsch: abgeschlossener Prüfumfang und dokumentierter Restumfang

Quelle: [review_progress.json](curriculum/deutsch/review_progress.json), [Einzelprüfungen je Zielzeile](curriculum/deutsch/row_audit.csv) und [Prüfpaket DE-UZ-052](curriculum/deutsch/review_batch_052.json).

| Kennzahl | Stand DE-UZ-052 | Bedeutung |
| --- | ---: | --- |
| Vorhandene Deutsch-Karten | 178 | Begrenzte Anschlussvorschläge; keine Zahl vollständig geprüfter Kompetenzen. |
| GS-Zielblöcke mit Erstabgleich | 117 | Die Inventur enthält 488 GS- und 451 FSP-Zeilen. Erstabgleich und Inventur ersetzen keine Einzelprüfung. |
| Zuvor offene Unterzielzeilen erstmals geprüft | 241 | Diese erste Prüfphase ist abgearbeitet; Wiederprüfungen werden nicht erneut mitgezählt. |
| Unterzielzeilen ohne Karte | 136 | Zusammensetzung: 125 begründete Nichtanschlüsse und 11 belegte übergreifende Teilanschlüsse ohne Karte. |
| Davon: begründete Nichtanschlüsse | 125 | Für den jeweils geprüften Zielausschnitt ist kein hinreichend belegter direkter Anschluss nachgewiesen; kein pauschaler Ausschluss jeder didaktischen Verbindung. |
| Davon: übergreifende Teilanschlüsse ohne Karte | 11 | Positive Belege aus übergreifenden Zielen; bewusst keine Anschlusskarte mit einer erfundenen oder aus einer anderen Zielzeile übernommenen Lernzielebene. |
| Offene Anschlussfragen / vorgemerkte Quellen-Nachprüfungen | 0 / 0 | Alle 23 dokumentierten Anschlussfragen sind entschieden; zuletzt 186303 als begrenzter literarischer Anschluss in DE-015. |
| Bereits zugeordnete Unterzielzeilen einzeln geprüft | 130 | Separat von den 241 zuvor offenen Zeilen gezählt. |
| Bereits zugeordnete Unterzielzeilen noch einzeln zu prüfen | **0** | Alle 371 Unterzielzeilen wurden mindestens einmal geprüft; keine Anschlussfrage bleibt offen. |

Die Rechnung lautet **136 = 125 + 11**. Daneben sind 22 übergeordnete Zielblöcke ohne Karte gesondert erfasst; sie werden nicht als Unterziele mitgezählt. Karten, hierarchische Lehrplanzeilen und Zielblöcke sind unterschiedliche Zähleinheiten und erlauben keine einfache Abdeckungsquote.

**Abschluss:** DE-UZ-052 entscheidet die letzte Anschlussfrage zu page908_186303 als begrenzten Anschluss für das Bedeutungsverstehen eines gehörten Märchens. Alle 371 GS-Unterzielzeilen sind einzeln geprüft; complete: true, kein nächster Prüfpunkt. Der Zwischenkontext Vorbereiten bleibt sichtbar, ohne den gesamten Vorbereitungsbereich als abgedeckt zu führen. Eine Rückwärts-Einzelprüfung FSP → GS ist nicht durchgeführt.

## Was die Nachweise aussagen – und was noch offen ist

| Ebene | Belegt bzw. geprüft | Grenze |
| --- | --- | --- |
| Technische Daten- und Funktionsprüfung | Karten-IDs, Quellenreferenzen, Belege für Lernzielebenen und Zielhandlungen, Stufenbänder, eingebettete Daten und JavaScript-Syntax; identische App-Dateien in `index.html` und `dist/index.html`. Dokumentierte Browserprüfungen umfassen Auswahl und Anzeige der neuen Karten DE-175–179 sowie der präzisierten Karte DE-021. Frühere Prüfungen betreffen unter anderem Fachwechsel, getrennte Entwürfe und Planvorschau. | Das belegt technische Konsistenz und die jeweils getesteten Abläufe, keine fachliche Vollständigkeit. Nicht alle Funktionen wurden mit jedem Prüfpaket erneut im Browser getestet. Ein erfolgreicher PDF-Download ist bislang nicht bestätigt. |
| Fachlich belegte Anschlussvorschläge | Einzelbegründungen, konkrete Quellenanker, unterschiedliche Anforderungen, Voraussetzungen und Restumfang stehen in den Prüfpaketen. Auch die 11 übergreifenden Teilanschlüsse ohne Karte sind positive fachliche Ergebnisse. | Ein Teilanschluss gilt nur für den ausdrücklich belegten Ausschnitt. Er bedeutet weder identische Leistungsanforderungen noch vollständige Abdeckung des GS-Ziels. Fehlende Karte bedeutet nicht automatisch fehlenden Anschluss. |
| Abschluss und Grenzen | 371 GS-Unterzielzeilen einschließlich zuvor zugeordneter Zeilen und aller dokumentierten Anschlussfragen geprüft. | Kein Vollabdeckungsanspruch, keine amtliche Freigabe; Rückwärts-Einzelprüfung und PDF-Download sind nicht Teil dieses Abschlusses. |

Für DE-UZ-052 wurden gleichwertige Daten-, Quellenanker-, Syntax- und Regressionsprüfungen sowie die Pages-Aufbereitung im Speicher erfolgreich durchgeführt. Die schreibgeschützte lokale Umgebung erlaubt keinen regulären Python-Build; eine Ausführung der Python-Skripte wird nicht behauptet. Veröffentlichung und Live-Prüfung von DE-015, Abschlussanzeige und Datum sind im Prüfpaket dokumentiert; kein PDF-Test.

## Nutzung und fachliche Rückmeldung

Die Anschlussvorschläge dienen der Unterrichtsplanung und fachlichen Gegenprüfung. Amtliche Lehrplanziele, Unterziele und Bemerkungen bleiben von didaktischen Feinzielen und Erfolgskriterien zu unterscheiden. Die Eignung für die konkrete Lerngruppe beurteilt die Lehrkraft.

**Lernhandlung/Aufgabe und Hilfsmittel bestimmt ausschließlich die Lehrkraft.** Sie werden nicht aus den Anschlusskarten vorgeschlagen oder übernommen. Der Feinziel-Übernahmebutton übernimmt nur Feinziel und Erfolgskriterium. Motivationsentwicklung wird nicht aus einer einzelnen Leistung oder bloßer Teilnahme abgeleitet oder benotet.

Für Rückmeldungen bitte Karten-ID bzw. Zielzeilen-ID, Schulart/Klassenstufe, Lehrplanstelle und die konkrete fachliche Frage oder Korrektur benennen. Besonders hilfreich sind Hinweise zu Lernzielebenen, Zielhandlungen, Voraussetzungen, stufenübergreifenden Anschlüssen und zu weit gefassten Zielausschnitten. Rückmeldungen können als [GitHub-Issue](https://github.com/geafaellt/LernzielKompass/issues) dokumentiert werden.

## Veröffentlichung und Weiterentwicklung

GitHub Pages ist **bereits eingerichtet und veröffentlicht**: [geafaellt.github.io/LernzielKompass](https://geafaellt.github.io/LernzielKompass/). Veröffentlicht wird der Branch `main` aus dem Repository-Stammverzeichnis `/` über die dortige `index.html`.

App 1.294 wurde bereits erfolgreich veröffentlicht. Der vorangehende dokumentierte Veröffentlichungsstand ist **App 1.295**, Deutsch-Modul `DE-2026-11-01.19`, mit angezeigtem Aktualisierungsdatum 01.11.2026. Die Veröffentlichung des App-Commits `4e7a121a47b7329c7dba37b5d8ad83a33c690365` ist durch den [erfolgreichen Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/41344565023) und die Liveprüfung in [DE-UZ-043](curriculum/deutsch/review_batch_043.json) dokumentiert.

DE-UZ-044 aktualisiert sieben bestehende Karten und veröffentlicht App 1.296, Deutsch-Modul `DE-2026-11-02.1`, mit Aktualisierungsdatum 02.11.2026. Die Veröffentlichung von Commit `e25a01f0b076581a1b5c60608b0313b410818aed` ist durch den [erfolgreichen Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/41406578192) und die Liveprüfung aller sieben geänderten Karten in [DE-UZ-044](curriculum/deutsch/review_batch_044.json) dokumentiert. Die gleichwertigen Node-Prüfungen dieses Pakets sind bestanden; der Python-Aufruf ist in dieser Umgebung wegen fehlender Xcode-Werkzeuge nicht verfügbar.

DE-UZ-045 prüft neun weitere zuvor zugeordnete Zeilen erstmals und die Hörverstehensfrage erneut. Sie bleibt offen; ihre beiden möglichen Lesarten sind dokumentiert. App 1.297, Modul `DE-2026-11-02.2`, präzisiert sieben bestehende Karten. Der [Pages-Lauf 41407924083](https://github.com/geafaellt/LernzielKompass/actions/runs/41407924083) veröffentlichte Commit `84ecd56b5ab1d0ce1d14119a07298c5ac37937e8` erfolgreich. Alle sieben geänderten Karten wurden live geöffnet; Zählstände und Prüfgrenzen stehen in [DE-UZ-045](curriculum/deutsch/review_batch_045.json).

DE-UZ-046 prüft elf weitere zuvor zugeordnete Zeilen erstmals und präzisiert acht vorhandene Karten. Die Hörverstehensfrage bleibt ohne neue Evidenz offen und wird nicht erneut gezählt. App 1.298, Modul `DE-2026-11-02.3`, wurde mit Commit `a1876eda7262d9852ba49d3368cd8bcf00dffbe5` im [Pages-Lauf 41425283078](https://github.com/geafaellt/LernzielKompass/actions/runs/41425283078) erfolgreich veröffentlicht. Liveprüfung aller acht geänderten Karten und Prüfgrenzen sind im [Prüfpaket DE-UZ-046](curriculum/deutsch/review_batch_046.json) dokumentiert.

DE-UZ-047 prüft zehn weitere zuvor zugeordnete Zeilen erstmals und präzisiert elf Karten. App 1.299, Modul `DE-2026-11-02.4`, trennt gemeinsame Inhalte und zusätzliche GS-Anforderungen deutlicher. Commit `0e6caccbf208e1b71e5687a6ceefba446186be6b` wurde im [Pages-Lauf 41426687552](https://github.com/geafaellt/LernzielKompass/actions/runs/41426687552) erfolgreich veröffentlicht. Alle elf geänderten Karten wurden in App 1.299 live geöffnet. Fortschritt und Prüfgrenzen stehen in [DE-UZ-047](curriculum/deutsch/review_batch_047.json).

DE-UZ-048 prüft dreizehn weitere zuvor zugeordnete Zeilen erstmals und präzisiert neun Karten. App 1.300, Modul `DE-2026-11-02.5`, unterscheidet insbesondere die Anforderungen an Wortarten, Satzarten und szenisches Gestalten. Commit `f927dd3749c6a908a22063c337b60b7f20f3e1aa` wurde im [Pages-Lauf 41445411424](https://github.com/geafaellt/LernzielKompass/actions/runs/41445411424) erfolgreich veröffentlicht. Alle neun geänderten Karten wurden live geöffnet. Fortschritt und Prüfgrenzen stehen in [DE-UZ-048](curriculum/deutsch/review_batch_048.json).

DE-UZ-049 prüft dreizehn weitere zuvor zugeordnete Zeilen erstmals, präzisiert neun Karten und korrigiert die Wort-/Satzebenen-Zuordnung mit der neuen Karte DE-180. App 1.301, Modul `DE-2026-11-02.6`, erhält alle vorhandenen IDs. Die Veröffentlichung über [Pages-Lauf 41447679721](https://github.com/geafaellt/LernzielKompass/actions/runs/41447679721) war erfolgreich; alle zehn betroffenen Karten wurden live geöffnet. Fortschritt und Prüfgrenzen stehen in [DE-UZ-049](curriculum/deutsch/review_batch_049.json).

DE-UZ-050 prüft zehn weitere zuvor zugeordnete GS4-Zeilen erstmals und präzisiert sieben Karten zu Schreibplanung, Appell, selbstbestimmtem Lesen, Textverstehen, Figurenwertung und Ortssage. DE-168 bleibt bestätigt. App1.302, Modul `DE-2026-11-02.7`, erhält alle Karten-IDs und Zuordnungen. Die Veröffentlichung über [Pages-Lauf 41455118962](https://github.com/geafaellt/LernzielKompass/actions/runs/41455118962) war erfolgreich; alle acht geprüften Karten wurden live geöffnet. Fortschritt und Prüfgrenzen stehen in [DE-UZ-050](curriculum/deutsch/review_batch_050.json).

DE-UZ-051 prüfte die letzten zehn zuvor zugeordneten Unterzielzeilen erstmals und präzisiert sieben Karten zu Leseerfahrungen, Textdeutung, digitalen Textprodukten, Vortrag, Szene und Kommunikationsrollen. DE-170 bleibt bestätigt. App 1.303, Modul `DE-2026-11-02.8`, erhält alle Karten-IDs und GS-Zuordnungen. Eine Anschlussfrage bleibt ungelöst. Die Veröffentlichung über [Pages-Lauf 41498527321](https://github.com/geafaellt/LernzielKompass/actions/runs/41498527321) war erfolgreich; alle acht geprüften Karten wurden live geöffnet. Fortschritt und Prüfgrenzen stehen in [DE-UZ-051](curriculum/deutsch/review_batch_051.json).

DE-UZ-052 entscheidet die letzte Hörverstehensfrage im ausdrücklich begrenzten literarischen Ausschnitt und ergänzt DE-015. App1.304, Modul `DE-2026-11-03.1`. Alle371 Unterzielzeilen und die23 dokumentierten Anschlussfragen sind geprüft bzw. entschieden; keine offene Anschlussfrage. Grenzen und Abschlussnachweise stehen in [DE-UZ-052](curriculum/deutsch/review_batch_052.json). [GitHub Pages](https://github.com/geafaellt/LernzielKompass/actions/runs/41661282109) erfolgreich; DE-015 und Abschlussanzeige live bestätigt. Die regelmäßige Einzelprüfung ist seit03.11.2026 pausiert.

Seit dem 01.11.2026 erfolgen Weiterentwicklungen ausschließlich in `geafaellt/LernzielKompass`, Branch `main`. Die [bisherige Sites-Prüfseite](https://lernzielkompass.dcxn2pwhpk.chatgpt.site) bleibt unverändert auf Site-Version 103 und ist nicht die aktuelle Veröffentlichung.

Für Änderungen an der App ist `dist/index.html` die Quelldatei; `index.html` ist der synchronisierte Pages-Einstieg. Vor einer App-Veröffentlichung:

```sh
python3 scripts/check-deutsch.py
python3 scripts/prepare-pages.py
python3 scripts/check-mathematik.py
```

Anschließend `dist/index.html` und `index.html` gemeinsam committen. `prepare-pages.py` synchronisiert die Dateien und setzt das Veröffentlichungsdatum in Berliner Zeit. Für die Neuerzeugung der Deutschdaten gilt die Reproduktionsfolge in der [Deutsch-Dokumentation](curriculum/deutsch/README.md). Reine Audit- oder README-Änderungen erfordern keine neue App-Version. Die verbindlichen Arbeitsregeln stehen in [AGENTS.md](AGENTS.md).

## Prüfnachweise zum Nachlesen

- [Mathematik: erster Prüfstand, Quellen und Fortsetzung](curriculum/mathematik/README.md)
- [Aktueller Deutsch-Fortschritt und nächster Prüfschritt](curriculum/deutsch/review_progress.json)
- [Deutsch-Zeilenprüfung mit Kartenbezug und Restumfang](curriculum/deutsch/row_audit.csv)
- [Deutsch-Prüfverlauf, technische Nachweise und Reproduktion](curriculum/deutsch/README.md) – chronologisch fortgeschrieben; ältere Abschnitte beschreiben historische Stände.
- [Jüngstes Prüfpaket DE-UZ-052](curriculum/deutsch/review_batch_052.json) und [aktuelle Deutschdaten](curriculum/deutsch/deutsch_module.json)
- [Sachunterricht: Daten, Quellen, Prüfverlauf und Freigabe der 21 ZA-Punkte](curriculum/sachunterricht/baseline.json) – für den Abschluss dieses Prüfumfangs sind `next_review` und `user_approval` vom 23.10.2026 maßgeblich; ältere Inventurtexte enthalten noch frühere offene Arbeitsschritte.
- [Gesicherte Deutsch-Quellenfassungen](curriculum/deutsch/sources/)


## Lernzielebenen im Vergleich · 19.11.2026

Die Anzeige verwendet für alle 407 Anschlusskarten (135 Sachunterricht, 178 Deutsch, 94 Mathematik) die belegenden Zielzeilen aus `curriculum/learning_levels.json`. Jeder Nachweis enthält die Lernzielebene, den Wortlaut, das Klassenstufenband und den Link zur amtlichen Zielzeile. Bei einer Unterzielzeile ohne Lernzielebene wird die nächste übergeordnete Zielzeile mit einer ausdrücklich ausgewiesenen Lernzielebene herangezogen. Die aufklappbaren Belege zeigen auch bei mehreren Zielankern die jeweilige Herkunft.

„Orientieren“, „Erleben“, „Entwickeln“, „Kennenlernen“, „Unterscheiden“ und weitere Zielhandlungen werden nicht als eigenständige Lernzielebenen angezeigt. Die erneute PDF-Prüfung korrigiert DE-112 auf Kennen und DE-113 auf Übertragen. Bei sieben Kartenseiten ist auch übergeordnet keine Lernzielebene aus der Begriffsübersicht ausgewiesen. Bei vier weiteren Mathematikkarten ist die Vererbung aus dem vorherigen Anwenden-Ziel anhand der Gliederung uneindeutig. Diese elf Fälle sind ausdrücklich gekennzeichnet. Die Einzelfallprüfung mit Seitenbelegen steht in [learning_levels_review.json](curriculum/learning_levels_review.json). Mehrere FSP-Stufenbänder werden bei den Bewertungsvorschlägen getrennt berücksichtigt.

Die ursprünglichen Zielformulierungen und vorhandenen Datenfelder bleiben als fachlicher Kontext erhalten. Für neue oder geänderte Anschlusskarten muss der Nachweis in `learning_levels.json` mitgeprüft werden. Die Prüfung `node scripts/check-learning-levels.cjs` kontrolliert alle Kartenseiten, die Quellenangaben und die Anzeige. `prepare-pages.py` bettet den geprüften Datenbestand ein.


Mathematik MA-091 ergänzt den qualitativen Seitenlängenvergleich MA-095 (95 Karten). Lernzielebenen Übertragen/Gestalten bleiben von Zielhandlungen getrennt. [Prüfpaket](curriculum/mathematik/review_batch_091.json); Daten-/Bereichsprüfungen, Lernzielebenen aller408 Karten und gezielte Browserprüfung bestanden. App 1.400 auf main veröffentlicht (e0970ac), [Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/44610253325), Live-Datei bytegleich und Browserprüfungen auch öffentlich bestanden. Fortsetzung bei GS3-Zeichnen187450;23 Anschlussfragen bleiben offen.


Mathematik MA-092 ergänzt MA-096: Parallelogramm zeichnen / Rechteck darstellen, mit getrennten Lernzielebenen Übertragen/Gestalten.96 Karten; [Prüfpaket](curriculum/mathematik/review_batch_092.json). App1.401 auf main veröffentlicht(c23ce21), [Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/44611569102), Live-Datei bytegleich. Daten-/Bereichsprüfungen sowie Lernzielebenen-Anzeige und gezielte Browserprüfungen lokal/live bestanden. Fortsetzung bei Ergänzen187451;23 Anschlussfragen bleiben offen.


Mathematik MA-093 ergänzt MA-097: Dreiecksumriss vervollständigen, ausdrücklich GS3 → FSP1/2.97 Karten; [Prüfpaket](curriculum/mathematik/review_batch_093.json). App1.402 auf main veröffentlicht(9a5835a), [Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/44621694106), Live-Datei bytegleich. Daten-/Bereichsprüfungen sowie Lernzielebenen-Anzeige und gezielte Browserprüfungen lokal/live bestanden. Fortsetzung beim Fachbegriff Parallelogramm187452;23 Anschlussfragen bleiben offen.


Mathematik MA-094: Fachbegriff Parallelogramm187452 gegen beide FSP-Bänder abgegrenzt, kein hinreichend belegter direkter Fachwortanschluss.97 Karten und App1.402 unverändert. [Prüfpaket](curriculum/mathematik/review_batch_094.json); Fortsetzung bei Flächeninhalt/Umfang2027. Alle sechs Daten-/Bereichsprüfungen und die Audit-Konsistenzprüfung bestanden. Modul, Lernzielebenen-Daten und HTML bytegleich; kein neuer Browserlauf. Audit mit Commit311fdf5fe2f281b8fc25979405618eaff9982164 auf main veröffentlicht; [Pages-Lauf44630955851](https://github.com/geafaellt/LernzielKompass/actions/runs/44630955851) erfolgreich. Unveränderte Live-App1.402 bytegleich bestätigt(SHA256 0e98280797516efda8ea37e80525ee2582f18d1958225c1b113712fbd2175948).


Mathematik MA-095: Flächenvergleich187164 gegen beide FSP-Bänder untersucht; die Reichweite allgemeiner Größen-/Figuren- und Verpackungsvergleiche bleibt als Anschlussfrage offen. Lernzielebenen von Zielhandlungen getrennt und PDF-Spalten geprüft.97 Karten und App1.402 unverändert,24 Anschlussfragen. [Prüfpaket](curriculum/mathematik/review_batch_095.json); Fortsetzung187165. Alle sechs Daten-/Bereichsprüfungen und Audit-Konsistenzprüfung bestanden. Die automatisch aktualisierte Datumszeile wurde nach Prüfung als einzige HTML-Änderung für diese reine Auditveröffentlichung zurückgenommen; beide App-Dateien bleiben bytegleich. Kein neuer Browserlauf. Audit mit Commit471ce6d1e7bc2e71910b925d66ba2b127a4aaada auf main veröffentlicht; [Pages-Lauf44656090518](https://github.com/geafaellt/LernzielKompass/actions/runs/44656090518) erfolgreich. Unveränderte Live-App1.402 bytegleich bestätigt(SHA256 0e98280797516efda8ea37e80525ee2582f18d1958225c1b113712fbd2175948).


Mathematik MA-096 ergänzt MA-098: Rechteckfläche in zwei deckungsgleiche Spiegelhälften zerlegen, GS3 → FSP3/4. Lernzielebenen Einblick gewinnen/Kennen getrennt von Zielhandlungen. Flächenvergleich187164 als enger Teilanschluss nachgeprüft; allgemeine Vergleiche bleiben offen.98 Karten,23 Anschlussfragen; [Prüfpaket](curriculum/mathematik/review_batch_096.json). App1.403: Alle sechs Daten-/Bereichsprüfungen und Audit-Konsistenzprüfung bestanden. Gezielte Browserprüfung MA-002/011/098 einschließlich mobiler MA-098-Darstellung320px/390px bestanden; Geltungsbereich auf Karte, bei Zielen und im Planungsoutput sichtbar. Eigene Texte bleiben erhalten, Aufgaben/Hilfsmittel leer. Lernzielebenen-Anzeige aller411 Karten/822 Seiten bestanden; dies ist eine Struktur-/Darstellungsprüfung, keine neue fachliche Einzelprüfung aller Karten. Keine UI-Codeänderung und kein vollständiger98-Karten-Funktionslauf. App1.403 mit Commit3b26e6ff5616bf106d8f7f6f312ab6fbbcb37978 auf main veröffentlicht; [Pages-Lauf44669748044](https://github.com/geafaellt/LernzielKompass/actions/runs/44669748044) erfolgreich. Live-Datei bytegleich(SHA256 cf705d36b35ef6824791bd0649f1e99eee6dcc6d28a3434d274d1f0855134256). Gezielte Browserprüfung MA-002/011/098, mobile MA-098-Darstellung320px/390px und Lernzielebenen-Anzeige aller411 Karten/822 Seiten auch öffentlich bestanden.


Mathematik MA-097 ergänzt MA-099: spiegelbildliche Rechteckteile zusammensetzen, GS3 → FSP3/4. Lernzielebenen Einblick gewinnen/Kennen getrennt von Zielhandlungen.99 Karten,23 Anschlussfragen; [Prüfpaket](curriculum/mathematik/review_batch_097.json). App1.404: Alle sechs Daten-/Bereichsprüfungen und die Audit-Konsistenzprüfung bestanden. Gezielte Browserprüfung MA-002/098/099 einschließlich mobiler MA-099-Darstellung320px/390px bestanden; Geltungsbereich auf Karte, bei Zielen und im Planungsoutput sichtbar. Eigene Texte erhalten, Aufgaben/Hilfsmittel leer. Lernzielebenen-Anzeige aller412 Karten/824 Seiten bestanden; keine neue fachliche Einzelprüfung aller Karten. Keine UI-Codeänderung und kein vollständiger99-Karten-Funktionslauf. App1.404 mit Commit8bdb31f1c7268b6229c3d740ede67a1ea35da152 auf main veröffentlicht; [Pages-Lauf44688597423](https://github.com/geafaellt/LernzielKompass/actions/runs/44688597423) erfolgreich. Live-Datei bytegleich(SHA256 96be4972143e69b03898064a1e84327af578d91072be986bcc50b51ce3a5aa03). Gezielte Browserprüfung MA-002/098/099, mobile MA-099-Darstellung320px/390px und Lernzielebenen-Anzeige aller412 Karten/824 Seiten auch öffentlich bestanden.


Mathematik MA-098 ergänzt MA-100: gleich große Teilflächen bis100 auszählen, GS3 → FSP3/4. GS-Flächenmaßdeutung von FSP-Anzahlbestimmung und Lernzielebenen von Zielhandlungen getrennt.100 Karten,23 Anschlussfragen; [Prüfpaket](curriculum/mathematik/review_batch_098.json). App1.405: Alle sechs Daten-/Bereichsprüfungen und die Audit-Konsistenzprüfung bestanden. Gezielte Browserprüfung MA-087/099/100 einschließlich mobiler MA-100-Darstellung320px/390px bestanden; Geltungsbereich auf Karte, bei Zielen und im Planungsoutput sichtbar. Eigene Texte erhalten, Aufgaben/Hilfsmittel leer. Lernzielebenen-Anzeige aller413 Karten/826 Seiten bestanden; keine neue fachliche Einzelprüfung aller Karten. Keine UI-Codeänderung und kein vollständiger100-Karten-Funktionslauf. App1.405 mit Commitb03ad838651acbe36e955787111ef54744048c0c auf main veröffentlicht; [Pages-Lauf44691360865](https://github.com/geafaellt/LernzielKompass/actions/runs/44691360865) erfolgreich. Live-Datei bytegleich(SHA256 79874145676d679f4bd43eb344fcf3a51f0c379f29f24a4b0dc0c3df31c16d10). Gezielte Browserprüfung MA-087/099/100, mobile MA-100-Darstellung320px/390px und Lernzielebenen-Anzeige aller413 Karten/826 Seiten auch öffentlich bestanden.


Mathematik MA-099: Schätzen187168 im Flächen-/Umfangskontext geprüft; konkrete Umfangsanschlussfrage offen.100 Karten,24 Anschlussfragen; [Prüfpaket](curriculum/mathematik/review_batch_099.json). Reiner Audit, App1.405 unverändert. Alle sechs Daten-/Bereichsprüfungen und Audit-Konsistenzprüfung bestanden. Modul, Lernzielebenen-Daten und HTML bytegleich; kein neuer Browserlauf. Audit mit Commite73d3760e88c7317639d6557156ae8ca571575ae auf main veröffentlicht; [Pages-Lauf44697849566](https://github.com/geafaellt/LernzielKompass/actions/runs/44697849566) erfolgreich. Unveränderte Live-App1.405 bytegleich bestätigt(SHA256 79874145676d679f4bd43eb344fcf3a51f0c379f29f24a4b0dc0c3df31c16d10).


Mathematik MA-100: gesicherten Entwurf einmalig integriert. MA-101 vergleicht ganze Randlängen zweier Dreiecksbegrenzungen; bis100 als didaktischer Rechenrahmen.101 Karten,31 Anschlussfragen,191 Inventurzeilen. [Prüfpaket](curriculum/mathematik/review_batch_100.json). App1.406: Alle sechs Daten-/Bereichsprüfungen und Audit-Konsistenzprüfung bestanden. Gezielte Browserprüfung MA-064/067/101 einschließlich mobiler MA-101-Darstellung320px/390px bestanden. Geltungsbereich auf Karte, bei Zielen und im Planungsoutput sichtbar; eigene Entwürfe erhalten, Aufgaben/Hilfsmittel leer. Lernzielebenen-Anzeige aller414 Karten/828 Seiten bestanden; keine neue fachliche Einzelprüfung aller Karten. Keine UI-Codeänderung und kein vollständiger101-Karten-Funktionslauf. App1.406 mit Commit697055bab44439b3fe447f8365e4d97d7071c9d4 auf main veröffentlicht; [Pages-Lauf44727254718](https://github.com/geafaellt/LernzielKompass/actions/runs/44727254718) erfolgreich. Live-Datei bytegleich(SHA256 55a4a657dec347faa4bf9d9b77bf9d992d9879309b3bdea57e0a9401169de7d5). Gezielte Browserprüfung MA-064/067/101, mobile MA-101-Darstellung320px/390px und Lernzielebenen-Anzeige aller414 Karten/828 Seiten auch öffentlich bestanden.


Mathematik MA-101: Eigenschaften und Fachbegriffe von Körpernetzen geprüft.2034 als konkrete Anschlussfrage offen,2035 direkter Fachwort-Nichtanschluss.101 Karten unverändert,32 Anschlussfragen. [Prüfpaket](curriculum/mathematik/review_batch_101.json). Reiner Audit; App1.406 unverändert. Alle sechs Daten-/Bereichsprüfungen und Audit-Konsistenzprüfung bestanden. Alle101 Karten, Modul, Lernzielebenen-Daten und HTML unverändert; kein neuer Browserlauf. Audit mit Commit353498f4d92c4ad5738aa9e9075c8306c0b5fac1 auf main veröffentlicht; [Pages-Lauf44775758080](https://github.com/geafaellt/LernzielKompass/actions/runs/44775758080) erfolgreich. Unveränderte Live-App1.406 bytegleich bestätigt(SHA256 55a4a657dec347faa4bf9d9b77bf9d992d9879309b3bdea57e0a9401169de7d5).


Mathematik MA-102: begrenzter Pyramiden-Quader-Vergleich MA-102; drei offene Fragen mit Restumfang geklärt, keine neuen Erstprüfungen.102 Karten,29 Anschlussfragen. [Prüfpaket](curriculum/mathematik/review_batch_102.json). App1.407: Alle sechs Daten-/Bereichsprüfungen und Audit-Konsistenzprüfung bestanden. Gezielte Browserprüfung MA-084/095/102 einschließlich mobiler MA-102-Darstellung320px/390px bestanden; Geltungsbereich auf Karte, bei Zielen und im Planungsoutput sichtbar, eigene Texte erhalten und Aufgaben/Hilfsmittel leer. Lernzielebenen-Anzeige aller415 Karten/830 Seiten bestanden; keine neue fachliche Einzelprüfung aller Karten. Keine UI-Codeänderung und kein vollständiger102-Karten-Funktionslauf. App1.407 mit Commit77c4c2e037e1e3a440d5e8384acb611d859aabfa auf main veröffentlicht; [Pages-Lauf44777080601](https://github.com/geafaellt/LernzielKompass/actions/runs/44777080601) erfolgreich. Live-Datei bytegleich(SHA256 90ae7cea29dc09e8519bb81f975d41a128e508dc7fc7df59f9ffb4f2bfe882b9). Gezielte Browserprüfung MA-084/095/102, mobile MA-102-Darstellung320px/390px und Lernzielebenen-Anzeige aller415 Karten/830 Seiten auch öffentlich bestanden.


Mathematik MA-103: begrenzter Kegel-Zylinder-Vergleich. Zwei Fragen mit Restumfang geklärt, keine neuen Erstprüfungen.103 Karten,27 Anschlussfragen. [Prüfpaket](curriculum/mathematik/review_batch_103.json). App1.408: Datenprüfungen und lokale Lernzielebenenprüfung bestanden. Veröffentlicht mit b5c89ef1834cf5d141c3b480067c38a49419fd93; [Pages44950269901](https://github.com/geafaellt/LernzielKompass/actions/runs/44950269901) erfolgreich. Live-HTML bytegleich; gezielter Live-Browserlauf einschließlich Mobilansicht bestanden. Keine UI-Codeänderung; kein vollständiger103-Karten-Funktionstest. Lernzielebenen aller416 Karten/832 Seiten lokal bestanden; zusätzlicher Live-Gesamtlauf wegen Browserstart-Zeitlimit mit EGL/GPU-Initialisierungsfehler nicht abgeschlossen. Zielgerichteter Live-Lauf einschließlich MA-103-Kennen/Anwenden und Mobilansicht bestanden. Weitergehende Restumfänge bleiben offen.


Mathematik MA-104: bekannte Pyramidenform bei verändertem Blickwinkel wiedererkennen; begrenzter Anschluss mit getrenntem übergreifendem Sichtwechselbeleg.104 Karten,26 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_104.json). App1.409: Datenprüfungen, gezielter lokaler/Live-Browserlauf und Lernzielebenenanzeige417 Karten/834 Seiten bestanden. Veröffentlicht mit ea082073e453203087e5012da729ea12c95d00b7; [Pages45011489623](https://github.com/geafaellt/LernzielKompass/actions/runs/45011489623) erfolgreich. Live-HTML bytegleich. Keine UI-Codeänderung; kein vollständiger104-Karten-Funktionstest. Alle103 Bestandskarten unverändert. Lernzielebenenanzeige aller417 Karten/834 Seiten lokal und live geprüft; keine neue vollständige semantische Bestandsprüfung. Weitergehende Restumfänge bleiben offen.


Mathematik MA-105: Netzherstellung/-zeichnung/-prüfung2033 als begründeter Nichtanschluss; Netzeigenschaften2034 bleiben separat offen.25 Anschlussfragen,104 Karten; App1.409 unverändert. [Prüfpaket](curriculum/mathematik/review_batch_105.json). Datenprüfungen und Bestandserhalt bestanden; Auditcommit cf34442a048b33728c27639288e35acee39f76a7 auf main veröffentlicht. [Pages45012244520](https://github.com/geafaellt/LernzielKompass/actions/runs/45012244520) erfolgreich; unveränderte Live-App1.409 bytegleich bestätigt. Kein neuer Browserlauf für reine Auditänderungen; entsprechende Live-Prüfungen in MA-104 bestanden.


Mathematik MA-106: quadratische Würfelseitenflächen bei vorgegebener Netzzuordnung.105 Karten,24 Anschlussfragen. [Prüfpaket](curriculum/mathematik/review_batch_106.json). App1.410: Auf main veröffentlicht mit28343d285ad4a1915d71414ad3b4afdac26b3f7e; [Pages45041439907](https://github.com/geafaellt/LernzielKompass/actions/runs/45041439907) erfolgreich. Ausgelieferte App1.410 bytegleich. Datenprüfungen, gezielter Browserlauf und Lernzielebenenanzeige aller418 Karten/836 Seiten lokal und live bestanden. Keine UI-Codeänderung; kein vollständiger neuer Funktionstest aller105 Mathematikkarten. Alle104 Bestandskarten unverändert. Weitergehende Restumfänge und24 Anschlussfragen bleiben offen.


Mathematik MA-107: eigenes spiegelgleiches Bandornament entwickeln und fortsetzen.106 Karten,25 Anschlussfragen. [Prüfpaket](curriculum/mathematik/review_batch_107.json). App1.411: Auf main veröffentlicht mit8a8993f895f68ccae6bfae03dbf1a593acd549af; [Pages45042409919](https://github.com/geafaellt/LernzielKompass/actions/runs/45042409919) erfolgreich. Ausgelieferte App1.411 bytegleich. Datenprüfungen, gezielter Browserlauf und Lernzielebenenanzeige aller419 Karten/838 Seiten lokal und live bestanden. Keine UI-Codeänderung; kein vollständiger neuer Funktionstest aller106 Mathematikkarten. Alle105 Bestandskarten unverändert. Weitergehende Restumfänge und25 Anschlussfragen bleiben offen.


Mathematik MA-108: Fachwortzeile187180 für gespiegelt/gedreht/verschoben getrennt geprüft; kein hinreichend belegter direkter aktiver Fachwortanschluss. Inhaltliche Symmetrieanschlüsse bleiben erhalten.25 Anschlussfragen,106 Karten; App1.411 unverändert. [Prüfpaket](curriculum/mathematik/review_batch_108.json). Datenprüfungen und Bestandserhalt bestanden; Auditcommit ff77384acb48efdd5a2da85521054c35a1192235 auf main veröffentlicht. [Pages45107484071](https://github.com/geafaellt/LernzielKompass/actions/runs/45107484071) erfolgreich; unveränderte Live-App1.411 nach dem Build bytegleich bestätigt. Kein neuer Browserlauf für reine Auditänderungen; entsprechende Prüfungen inMA-107 bestanden.


Mathematik MA-109: gleiche Verschiebung im eigenen Bandmuster als didaktischer Teilanschluss.107 Karten,25 Fragen; Drehsymmetrie bleibt offen. [Prüfpaket](curriculum/mathematik/review_batch_109.json). App1.412: Sechs Datenprüfungen sowie gezielte lokale und Live-Browserprüfungen bestanden, einschließlich420 Karten/840 Lernzielebenen-Seiten. Appcommit 8bd7fe5cd4d01437c27f91b9fccdb41b5b7a4d0e auf main veröffentlicht. [Pages45142667257](https://github.com/geafaellt/LernzielKompass/actions/runs/45142667257) erfolgreich; Live-App1.412 bytegleich bestätigt. Keine UI-Codeänderung und kein vollständiger Funktionslauf aller107 Mathematikkarten; keine vollständige neue semantische Bestandsprüfung.


Mathematik MA-110: halbe Drehung im eigenen Ornament als didaktischer Teilanschluss.108 Karten,24 Fragen; weiter bei GS3-Zahldarstellungen2038. [Prüfpaket](curriculum/mathematik/review_batch_110.json). App1.413: Sechs Datenprüfungen sowie gezielte lokale und Live-Browserprüfungen bestanden, einschließlich421 Karten/842 Lernzielebenen-Seiten. Appcommit 8d416b6b5412fd203d131ffb6708a68179c637e0 auf main veröffentlicht. [Pages45143879980](https://github.com/geafaellt/LernzielKompass/actions/runs/45143879980) erfolgreich; Live-App1.413 bytegleich bestätigt. Keine UI-Codeänderung und kein vollständiger Funktionslauf aller108 Mathematikkarten; keine vollständige neue semantische Bestandsprüfung.


Mathematik MA-111: Anzahl/Position und numerische Kennzeichnung in GS3 getrennt zugeordnet.110 Karten,24 Fragen; weiter bei2040/2041. [Prüfpaket](curriculum/mathematik/review_batch_111.json). App1.414: Sechs Datenprüfungen sowie gezielte lokale und Live-Browserprüfungen bestanden,einschließlich423 Karten/846 Lernzielebenen-Seiten. Appcommit 9577a38dac2a19eee9e9bc6dbc0283764733a72c auf main veröffentlicht. [Pages45170618379](https://github.com/geafaellt/LernzielKompass/actions/runs/45170618379) erfolgreich; Live-App1.414 bytegleich bestätigt. Keine UI-Codeänderung und kein vollständiger Funktionslauf aller110 Mathematikkarten; keine vollständige neue semantische Bestandsprüfung.


Mathematik MA-112: Ziffernzahlen lesen/sprechen/schreiben in GS3, begrenzter Anschluss aufMA-111 an FSP3/4. GS bis1000/FSP bis100, beide Lernzielebenen Beherrschen. Zwei alte Fragen zur schriftlichen Zahlwortform entschieden;111 Karten,22 offene Fragen. [Prüfpaket](curriculum/mathematik/review_batch_112.json). Weiter bei2044. App1.415: Datenprüfungen und gezielter Funktionsbrowser lokal/live bestanden; Lernzielebenen aller424 Karten/848 Seiten geprüft. Veröffentlicht mit f26f818c5ca0a036120a2d17facb662937c3b108; [Pages45196696515](https://github.com/geafaellt/LernzielKompass/actions/runs/45196696515) erfolgreich. Live-HTML bytegleich, SHA256 b7316d3f0d0c6244152e94b01bc3f105e0d263afbcdc49d36e6e2945a94f3e3b. Keine vollständige erneute Funktions- oder semantische Prüfung sämtlicher Bestandskarten.


Mathematik MA-113: Bildliche Mengendarstellung ↔ Zahl in GS3 aufMA-112 begrenzt zugeordnet, GS bis1000/FSP3/4 bis100, beide Lernzielebenen Beherrschen.112 Karten,22 offene Fragen; weiter bei187183/187184. [Prüfpaket](curriculum/mathematik/review_batch_113.json). App1.416: Datenprüfungen und gezielter Funktionsbrowser lokal/live bestanden; Lernzielebenen aller425 Karten/850 Seiten geprüft. Veröffentlicht mit d8a5de4875e2e314b5ce6eeccf657f72d471b359; [Pages45198458109](https://github.com/geafaellt/LernzielKompass/actions/runs/45198458109) erfolgreich. Live-HTML bytegleich, SHA256 4e76d06fb268bf02a1ff190cf07afef8bc27f91ed14cff234096f847bfebadb0. Keine vollständige erneute Funktions- oder semantische Prüfung sämtlicher Bestandskarten.


Mathematik MA-114: dekadische Stellenwertanteile in GS3 begrenzt zugeordnet (GS1000/FSP3/4 bis100).113 Karten,22 Fragen. Didaktische Kennen-Zuordnungen erhalten und von amtlichen Ebenen getrennt angezeigt. [Prüfpaket](curriculum/mathematik/review_batch_114.json). App1.417: Daten- und lokale sowie Live-Browserprüfungen bestanden; auf main veröffentlicht, Pages erfolgreich und ausgelieferte App bytegleich bestätigt.


MA-114 veröffentlicht: App1.417, Commit `2a6f3ad2a857c72ca54dad9fe463a50a903aedd5`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45225266673). Live-App bytegleich (SHA-256 `35da2131fd75e26540b828b4b08561f80ad79fac21666295d6778e5396ad2c02`). Alle sechs Datenprüfungen sowie vollständige Mathematik-Browserprüfung, Ebenenprüfung und didaktische Zuordnungsprüfung lokal und live bestanden. Bestehende Lehrkrafttexte und manuelle Bewertungen erhalten. Nächster Schritt: erneute Einzelprüfung187185/187186;22 Anschlussfragen und weitergehende Restumfänge offen. Kein Gesamtabschluss behauptet.


Mathematik MA-116: Vorgänger/Nachfolger und begrenzende Nachbarzehner fürGS3 mitGS1000/FSP100 ergänzt.115 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_116.json). App1.418: Daten- und lokale sowie Live-Browserprüfungen bestanden; auf main veröffentlicht, Pages erfolgreich und ausgelieferte App bytegleich bestätigt.


MA-116 veröffentlicht: App1.418, Commit `ea65b3a0ecdd3b0b5b38da6310cd52b2c172f034`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45333697589). Live-App bytegleich, SHA-256 `d471c118ef44c66791b9f3e8d02359cf96b9559527218bb49747ce49bb586d6c`. Alle sechs Datenprüfungen, vollständige Mathematik-Browserprüfung115Karten und Ebenenprüfung428Karten/856Seiten lokal/live bestanden. Nächster Schritt187189 (Doppelte/Hälfte), danach187190/187191.22 offene Anschlussfragen und weitergehende Restumfänge; kein Gesamtabschluss.


Mathematik MA-117: Doppelte/halbe Anzahlen inGS3 begrenzt zugeordnet; GS Beherrschen bis1000/FSP Einblick gewinnen, Grenze100 didaktisch ausBandziel.116 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_117.json). App1.419 auf main veröffentlicht; Pages erfolgreich, ausgelieferte App bytegleich und gezielte Mathematik-/vollständige Ebenen-Browserprüfung lokal/live bestanden.


MA-117 veröffentlicht: App1.419, Commit `0a8a6c9ea19a24771accbffa26ff80f78c1ea4ca`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45347849381). Live-App bytegleich, SHA-256 `b90c5a2c46c942861fd28f4a34a91e3d1d2a5d17ac9e249bfa99571a02705fa7`. Alle sechs Datenprüfungen, gezielte MathematikprüfungMA-011/116 mit bestehenden Regressionen und vollständige Ebenenprüfung429Karten/858Seiten lokal/live bestanden. Keine UI-Codeänderung und kein erneuter vollständiger Mathematikfunktionslauf aller116Karten. Nächster Schritt187190 (Runden), danach187191.22 offene Anschlussfragen und weitergehende Restumfänge; kein Gesamtabschluss.


Mathematik MA-119: Zahlvergleich in Bild-/Zifferndarstellung ergänzt (beide Beherrschen; GS1000/FSP100).117 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_119.json). App1.420: Sechs Datenprüfungen und vollständige Mathematik-/Ebenen-Browserprüfungen lokal bestanden. Veröffentlichung und Liveprüfung bestanden.


MA-119 veröffentlicht: App1.420, Commit `ef0e9ae054f54ab2a6b460e8f88308f4ec983006`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45378166283). Live-App bytegleich, SHA-256 `7da7ef8eb811aa53408c744790a042e8070ffa1934cf5fa81f559a7c8cbca964`. Alle sechs Datenprüfungen, vollständige Mathematikprüfung117Karten und Ebenenprüfung430Karten/860Seiten lokal/live bestanden. Nächster Schritt2052/2055, danach187192–187196;7 neue Inventurzeilen noch ungeprüft.22 Anschlussfragen und weitere Restumfänge bleiben offen, kein Gesamtabschluss.


Mathematik MA-120: Stellenwertdarstellung GS-Anwenden/FSP-Beherrschen getrennt (GS1000/FSP100).118 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_120.json). App1.421: sechs Datenprüfungen, vollständige Mathematikprüfung118Karten und Ebenenprüfung431Karten/862Seiten lokal und live bestanden; Veröffentlichung geprüft.


MA-120 veröffentlicht: App1.421, Commit `c8c521288c79277a6a20658aff9fc44dcdc12c9b`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45561240383). Live-App bytegleich, SHA-256 `ca6c0b2f519541d5d7c3edc044b93f5e6a7c38913e72131d2a2ff50c13692aed`. Alle sechs Datenprüfungen, vollständige Mathematikprüfung118Karten und Ebenenprüfung431Karten/862Seiten lokal/live bestanden. Nächster Schritt187192, danach187193–187196;2052 nur Kontext,2055 begrenzt geprüft.22 Anschlussfragen und weitere Restumfänge bleiben offen, kein Gesamtabschluss.


Mathematik MA-121: wertgleiches dekadisches Bündeln/Entbündeln, GS-Anwenden/FSP-Beherrschen, Grenzen1000/100.119 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_121.json). App1.422: sechs Datenprüfungen, vollständige Mathematikprüfung119Karten und Ebenenprüfung432Karten/864Seiten lokal und live bestanden; Veröffentlichung geprüft.


MA-121 veröffentlicht: App1.422, Commit `0fcce47c31f9d60df3a07345eb4e951f3a055a99`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45564353973). Live-App bytegleich, SHA-256 `200ff6edb6c85e30c476594e7fa56da7ad6a62f70ed8e339e273387a6354b0b3`. Alle sechs Datenprüfungen, vollständige Mathematikprüfung119Karten und Ebenenprüfung432Karten/864Seiten lokal/live bestanden. Nächster Schritt187193/187194, danach187195/187196;187192 begrenzt geprüft.22 Anschlussfragen und weitere Restumfänge bleiben offen, kein Gesamtabschluss.


Mathematik MA-122: Stellenwertprinzip und platzbewahrende Null auf bestehenderMA-118 präzisiert; GS-Anwenden/FSP-Beherrschen, Grenzen1000/100.119 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_122.json). App1.423: Prüfungen und Veröffentlichung bestanden.

MA-122: Alle sechs Datenprüfungen sowie die vollständige Mathematikprüfung (119 Karten) und Ebenenprüfung (432 Karten/864 Seiten) lokal und live bestanden; Veröffentlichung geprüft.


MA-122 veröffentlicht: App1.423, Commit `b72d4166ae0d57aa1e8121559250beb7674c2ca0`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45581369916). Live-App bytegleich, SHA-256 `91753285b5ffd8de86e107fbd339fb4295e1adc5e781b5f699475b664012a36d`. Alle sechs Datenprüfungen, vollständige Mathematikprüfung119Karten und Ebenenprüfung432Karten/864Seiten lokal/live bestanden. Nächster Schritt187195, danach187196;187193/187194 einzeln auf bestehenderMA-118 begrenzt geprüft.22 Anschlussfragen und weitere Restumfänge bleiben offen, kein Gesamtabschluss.


Mathematik MA-123: Darstellungsvernetzung187195 auf bestehenderMA-118 präzisiert; GS-Anwenden/FSP-Beherrschen, Grenzen1000/100.119 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_123.json). App1.424: Prüfungen und Veröffentlichung bestanden.

MA-123: Alle sechs Datenprüfungen sowie die vollständige Mathematikprüfung (119 Karten) und Ebenenprüfung (432 Karten/864 Seiten) lokal und live bestanden; Veröffentlichung geprüft.


MA-123 veröffentlicht: App1.424, Commit `dc45dbda1326188d93f693f4ddfe2f5f0271c482`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45602993519). Live-App bytegleich, SHA-256 `e8eefa57412bbad597ceb0273937cf0443c8fc0b008c197695d3169d4fc361c4`. Alle sechs Datenprüfungen, vollständige Mathematikprüfung119Karten und Ebenenprüfung432Karten/864Seiten lokal/live bestanden. Nächster Schritt187196;187195 einzeln auf bestehenderMA-118 für den beidseitigen Darstellungswechsel begrenzt geprüft.22 Anschlussfragen und weitere Restumfänge bleiben offen, kein Gesamtabschluss.


Mathematik MA-124: Fachbegriffe187196 Tausender/Runden ohne hinreichend belegten direkten Anschluss in beiden FSP-Bändern entschieden. GS-Lernzielebene Anwenden, Zielhandlung Verwenden getrennt.119 Karten,22 Fragen; Fortsetzung2064/2065. [Prüfpaket](curriculum/mathematik/review_batch_124.json). App1.425: lokal und live bestanden; Veröffentlichung geprüft.


MA-124 veröffentlicht: App1.425, Commit `1dbdcbeec24f79de8e39066259cc7bef296cbc51`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45725808667). Live-App bytegleich, SHA-256 `ec0daa549e8848e43db9b794218eb8bab44700a9e6b110b54d5cd50773ab0ab7`. Alle sechs Datenprüfungen, gezielte MathematikprüfungMA-118/119 und Ebenenprüfung432Karten/864Seiten lokal/live bestanden. Der vollständige Mathematik-Funktionstest wurde lokal mehrfach ausgeführt, blieb wegen Klick-/Scroll-Zeitlimits unvollständig und wird auch live nicht als bestanden behauptet. Kein UI-Code geändert. Nächster Schritt2064/2065;187196 für Tausender/Runden ohne hinreichenden direkten Anschluss entschieden.22 Anschlussfragen und weitere Restumfänge bleiben offen, kein Gesamtabschluss. Nachweis abgeschlossen am26.11.2026.


Mathematik MA-125: Addition/Subtraktion in Teilschritten2065 begrenzt aufMA-120, beide amtlichen Lernzielebenen Übertragen, Zahlenräume1000/100.120 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_125.json). App1.426: Lokale und gezielte Liveprüfungen bestanden; Veröffentlichung geprüft.


MA-125 veröffentlicht: App1.426, Commit `157144fe682a55976e028405e29ec9b685e8fee8`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45765415982). Live-App bytegleich, SHA-256 `589a5691f06a76867ff817197c68db87a7b96c855c3ed7cbdec9e58f9db7ea19`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-032/089/120 und Ebenenprüfung433Karten/866Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller120 Mathematikkarten, keine UI-Codeänderung. Nächster Schritt187197;2065 erstmals für den Teilschrittweg begrenzt geprüft,2064 nur Kontext.120 Karten,22 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Kein Gesamtabschluss.


Mathematik MA-126: Rechenwegreflexion187197 im FSP-Wahlbereich Tierwelt begrenzt aufMA-121; amtlichGS Übertragen/FSP Anwenden. GS1000/FSP100 (didaktisch aus Bandziel).121 Karten,22 Fragen. [Prüfpaket](curriculum/mathematik/review_batch_126.json). App1.427: Lokale und gezielte Liveprüfungen bestanden; Veröffentlichung geprüft.


MA-126 veröffentlicht: App1.427, Commit `5fd452dfbb6dba6b8b4c605c894dff091e19111f`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45789271925). Live-App bytegleich, SHA-256 `e52ea2746dac3f51c851f8ae79c874192fa04696edeb4f0e0df3d4561c22b9c7`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-037/120/121 und Ebenenprüfung434Karten/868Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller121Mathematikkarten, keine UI-Codeänderung. Nächster Schritt: Restumfang187197 (Notationsformen/Pflichtbereich); Rechenwegreflexion im Tierwelt-Wahlbereich erstmals begrenzt geprüft,2064 nur Kontext.121 Karten,22 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Kein Gesamtabschluss.


Mathematik MA-127: Beschreiben eigener Teilschrittwege aus187197 auf bestehenderMA-120 ergänzt, beiderseits amtlich Übertragen. Zahlenräume1000/100 ausdrücklich belegt.121 Karten,22 Fragen; keine neue Karte oder Erstzählung. [Prüfpaket](curriculum/mathematik/review_batch_127.json). App1.428: Lokale und gezielte Liveprüfungen bestanden; Veröffentlichung geprüft.


MA-127 veröffentlicht: App1.428, Commit `8bafdc5bdd3bd125b64037c019efe45a156520af`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45795739745). Live-App bytegleich, SHA-256 `68232affad658e502af6660c72a236fc1b2cc14f21903999af55ac2c2e9552b8`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-037/120/121 und Ebenenprüfung434Karten/868Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller121Mathematikkarten, keine UI-Codeänderung. Nächster Schritt: Restumfang187197 (Variantenabwägung/Notationsformen35509); eigene Rechenwege auf bestehenderMA-120 ergänzt, keine neue Karte oder Erstzählung,2064 nur Kontext.121 Karten,22 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Kein Gesamtabschluss.

Mathematik MA-128: Pflichtbereichsabwägung aufMA-122, GS Übertragen/FSP Einblick gewinnen. GS1000/FSP100 didaktisch abgeleitet.122 Karten,23 Fragen; keine neue Erstzählung. Sechs Datenprüfungen, gezielte KartenprüfungMA-120/121/122 und Ebenenprüfung435Karten/870Seiten lokal und live bestanden; Veröffentlichung geprüft.


MA-128 veröffentlicht: App1.429, Commit `c91459564407a258c6ecb57459ba2016b6d4e7ff`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45814581876). Live-App bytegleich, SHA-256 `02b357f87f027a436dda8d0ae89d44686dd77983c76f5e23576a14e1143b2eb6`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-120/121/122 und Ebenenprüfung435Karten/870Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller122Mathematikkarten, keine UI-Codeänderung. Nächster Schritt: Umkehroperation187198; Rest187197 zu Notationen/breiteren Vergleichen ausdrücklich im Fragenregister gesichert.122 Karten,23 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Keine neue Erstzählung187197; kein Gesamtabschluss. Deutsch-Abschluss unverändert.

Mathematik MA-129: Umkehrkontrolle von Addition/Subtraktion aufMA-123, beide amtlich Übertragen. GS1000/FSP100 ausdrücklich; Fehler-/Kontrollwerte eingeschlossen.123 Karten,23 Fragen; eine Erstprüfung187198. Sechs Datenprüfungen, gezielte KartenprüfungMA-038/120/123 und Ebenenprüfung436Karten/872Seiten lokal und live bestanden; Veröffentlichung geprüft.


MA-129 veröffentlicht: App1.430, Commit `efc397ede77a78f47d6334db20aa01648a18828a`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45816040398). Live-App bytegleich, SHA-256 `604af20f644a204425fb04ec1598c0da09552f194c9386ae3ffa598f50b2dfd7`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-038/120/123 und Ebenenprüfung436Karten/872Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller123Mathematikkarten, keine UI-Codeänderung. Nächster Schritt: arithmetische Muster187199 mit187200/187201.123 Karten,23 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Eine Erstprüfung187198; kein Gesamtabschluss. Deutsch-Abschluss unverändert.

Mathematik MA-130: gleichschrittige Zahlenfolgen aufMA-124, amtlich GS Übertragen/FSP Beherrschen. GS1000/FSP100 ausdrücklich; weiterführende Regeln als Restfrage gesichert.124 Karten,24 Fragen; zwei Erstprüfungen187199/187200. Sechs Datenprüfungen, gezielte KartenprüfungMA-016/039/124 und Ebenenprüfung437Karten/874Seiten lokal und live bestanden; Veröffentlichung geprüft.


MA-130 veröffentlicht: App1.431, Commit `320a421d433275d81c98b5abd80a7ae869ea7923`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45824996936). Live-App bytegleich, SHA-256 `270475af09ad97dd70753b6c913b4dfe1d7d3a5bc03af19fbe996de31bc6e3bb`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-016/039/124 und Ebenenprüfung437Karten/874Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller124Mathematikkarten, keine UI-Codeänderung. Nächster Schritt: strukturierte Aufgabenformate187201.124 Karten,24 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Zwei Erstprüfungen187199/187200; eine gemeinsame weiterführende Regelfrage einmal gezählt. Kein Gesamtabschluss. Deutsch-Abschluss unverändert.

Mathematik MA-131: additive Ergebnisverknüpfung aufMA-125, amtlich beide Übertragen; GS1000/FSP20 ausdrücklich, zusätzliche Summandengrenze didaktisch. Eine Erstprüfung187201; Restformate bleiben direkt im Fortsetzungspunkt offen.125 Karten,24 Fragen. AIS-Kopierbutton ausApp1.432 erhalten. Sechs Datenprüfungen, gezielter Kartentest und Ebenenprüfung438 Karten/876 Seiten lokal und live bestanden; Veröffentlichung geprüft.


MA-131 veröffentlicht: App1.433, Commit `1aca6701c9a365d4d4dfa007c236fa2c6c5b52c7`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45839199194). Live-App bytegleich, SHA-256 `ff10ffc2ac09e90787e80c3cebd8dd732924a4e78c197b11a376c2db1bcf1869`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-040/124/125 und Ebenenprüfung438 Karten/876 Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller125 Mathematikkarten, keine UI-Codeänderung. Nächster Schritt: Zielzahlmauern innerhalb strukturierter Aufgabenformate187201.125 Karten,24 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Eine Erstprüfung187201; übrige Formate im direkten Fortsetzungspunkt offen, nicht erneut erstzählen. Kein Gesamtabschluss. Deutsch-Abschluss und AIS-Kopierbutton unverändert.

Mathematik MA-132: fehlender Summand bei vorgegebener Zielsumme aufMA-126, amtlich beide Übertragen; GS1000/FSP100 ausdrücklich. Folgeprüfung187201 ohne Erstzählung. Weiterführende Zielzahlmauern als25.Frage gesichert, nächster Ausschnitt Rechendreiecke.126 Karten. Sechs Datenprüfungen, gezielter Kartentest und Ebenenprüfung439 Karten/878 Seiten lokal und live bestanden; Veröffentlichung geprüft.


MA-132 veröffentlicht: App1.434, Commit `b59762f1b0243f8cd87bee0921d36952aeeef55f`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45845365751). Live-App bytegleich, SHA-256 `a4f2cbb0d1196ba2e9708770296b1f8ffb62c6f3edc8d5997889e8974b65b4b4`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-034/040/120/123/126 und Ebenenprüfung439 Karten/878 Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller126 Mathematikkarten, keine UI-Codeänderung. Nächster Schritt: Rechendreiecke innerhalb strukturierter Aufgabenformate187201.126 Karten,25 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Folgeprüfung187201 ohne neue Erstzählung; weiterführende Zielzahlmauern einmal als neue Frage erfasst. Kein Gesamtabschluss. Deutsch-Abschluss und AIS-Kopierbutton unverändert.

Mathematik MA-133: bestehendeMA-126 um lokale additive Paarbeziehung im Rechendreieck ergänzt. Beide Übertragen und GS1000/FSP100 unverändert; Paarsummenregel didaktisch. Keine neue Karte/Erstzählung. Gekoppelte Dreiecksbeziehungen als26.Frage gesichert.126 Karten; Fortsetzung weitere Zahlenketten. Sechs Datenprüfungen, gezielter Kartentest und Ebenenprüfung439 Karten/878 Seiten lokal und live bestanden; Veröffentlichung geprüft.


MA-133 veröffentlicht: App1.435, Commit `0378f4bc5a38a28e75f8b81783ad15debb5b6b54`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45855776746). Live-App bytegleich, SHA-256 `097a429c03455143cb11dd7d08c3c0a9ff51d1f5ed5875e11070ac478d2a23e3`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-034/125/126 und Ebenenprüfung439 Karten/878 Seiten lokal/live bestanden. Kein neuer vollständiger Funktionslauf aller126 Mathematikkarten, keine UI-Codeänderung. Nächster Schritt: weitere Zahlenketten innerhalb187201.126 Karten,26 offene Anschlussfragen,15 ganze Nichtanschlüsse und220 Inventurzeilen. Folgeprüfung187201 ohne neue Erstzählung oder Karte; bestehendeMA-126 um lokale Dreieckspaarbeziehung ergänzt. Gekoppelte Beziehungen einmal als neue Frage erfasst. Kein Gesamtabschluss. Deutsch-Abschluss und AIS-Kopierbutton unverändert.

Mathematik MA-134: GS3 strukturierte Aufgabenformate187201: Bei genau einem additiven Übergang einer Zahlenkette sind der unmittelbar folgende Wert und der Zuwachs bekannt. Der unmittelbar vorhergehende Wert ist als fehlender Summand durch die Umkehrbeziehung bestimmbar. Dieser lokale Bezug wird auf bestehenderMA-126 ergänzt, ohne neue Karte oder Erstzählung. FSP3/4-35485 unter35479/Übertragen35470 belegt den Umkehrbezug, keine vollständige Rückwärtsstrategie für ganze Zahlenketten. GS3 strukturierte Aufgabenformate187201: subtraktive Übergänge und mehrschrittige Ketten prüfen, vorwärts und rückwärts getrennt. MA-134 ergänzt bestehendeMA-126 ausschließlich für den unmittelbar vorhergehenden Wert eines einzelnen additiven Übergangs bei bekanntem Folgewert und Zuwachs. Kein Nachweis einer ganzen Rückwärts-Kettenstrategie. Beide Übertragen,GS1000/FSP100 ausdrücklich.126 Karten,26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Karte, Erstprüfung oder Frage. App1.436: Sechs Datenprüfungen, gezielte Kartentests und Ebenenprüfung439/878 lokal und live bestanden; Veröffentlichung geprüft. Deutsch-Abschluss DE-UZ-052 bewahren.


MA-134 veröffentlicht: App1.436, Commit `d46f0b7a6c2f506f3d2d245986dcc01fa715d383`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45883757975). Live-App bytegleich, SHA-256 `70aeb549be04ccec8265b19f30e904e98bfc9d684a449df8f4638434dfcc4b71`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-034/125/126 und Ebenenprüfung439 Karten/878 Seiten lokal/live bestanden. Kein neuer vollständiger Mathematik-Funktionslauf, keine UI-Funktionsänderung.126 Karten,26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen unverändert. MA-126 um den unmittelbar vorhergehenden Wert eines einzelnen additiven Kettenschritts ergänzt; keine ganze Rückwärtsstrategie. Nächster Schritt: subtraktive Übergänge und mehrschrittige Ketten187201. Deutsch-Abschluss unverändert; kein Gesamtabschluss.

Mathematik MA-135: GS3 Zahlenketten im Bemerkungsformat187201: Genau ein subtraktiver Übergang wird rückwärts betrachtet. Der unmittelbar folgende Wert ist die bekannte Differenz, der bekannte Abzug der Subtrahend; gesucht ist der vorhergehende Minuend. Er wird durch Addition von Differenz und Subtrahend bestimmt. FSP3/4-35485 unter35479/Übertragen35470 belegt das Nutzen der Beziehung zwischen Aufgabe und Umkehraufgabe. Die Rekonstruktion dieses fehlenden Ausgangswertes wird als didaktischer Teilanschluss aufMA-127 aufgenommen. Keine ganze Rückwärts-Kettenstrategie und keine vollständige GS-Zieldeckung. GS3 strukturierte Aufgabenformate187201: mehrschrittige additive/subtraktive Ketten prüfen, vorwärts und rückwärts einschließlich Umkehrreihenfolge getrennt;35504/35509 neben35485 und beiden Knobel-Wahlbereichen berücksichtigen. MA-135 ergänztMA-127 für den fehlenden Minuenden vor genau einem subtraktiven Übergang. Summe aus Differenz und Subtrahend einschließlich aller relevanten Zwischen-/Kontrollwerte innerhalbGS1000/FSP100; beide Übertragen. Keine neue Erstprüfung oder Frage.127 Karten,26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. App1.437: Sechs Datenprüfungen, gezielte Kartentests und Ebenenprüfung440/880 lokal und live bestanden; Veröffentlichung geprüft. Deutsch-Abschluss DE-UZ-052 bewahren.


MA-135 veröffentlicht: App1.437, Commit `cab968b04aff6d8c40756e36225104359ad6642b`, [erfolgreicher Pages-Lauf](https://github.com/geafaellt/LernzielKompass/actions/runs/45884890671). Live-App bytegleich, SHA-256 `749c920e7adc8bb28660525385bcaa752249b3507df26f3beede5d39f01b259d`. Sechs Datenprüfungen, gezielte MathematikprüfungMA-034/123/125/126/127 und Ebenenprüfung440 Karten/880 Seiten lokal/live bestanden. Kein neuer vollständiger Mathematik-Funktionslauf, keine UI-Funktionsänderung.127 Karten,98 stufenbandpassend,29 stufenübergreifend;26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. MA-127 belegt den lokalen fehlenden Minuenden vor einem subtraktiven Übergang, einschließlich Begrenzung der rekonstruierenden Summe. Nächster Schritt: mehrschrittige additive/subtraktive Ketten187201. Deutsch-Abschluss unverändert; kein Gesamtabschluss.


## Mathematik MA-136 · App 1.438

128 Karten,99 stufengleich,29 stufenübergreifend;26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. NeueMA-128: bekannte zweischrittige gemischte Vorwärtskette; GS Übertragen/FSP Einblick gewinnen. GS bis1000 ausdrücklich, FSP bis100 didaktisch abgeleitet; alle Zwischen-/Endwerte begrenzt. Rückwärtsketten bleiben offen. Deutsch abgeschlossen. App1.438 auf main veröffentlicht mit Commit adee7282c30b9e22da605d41476cc6a9c86bd157. [Pages-Lauf 45944709607](https://github.com/geafaellt/LernzielKompass/actions/runs/45944709607) erfolgreich. Die ausgelieferte App ist bytegleich zum geprüften Stand (5745816 Bytes; SHA-256 d62ba2cfc4285753e8e0dc6f4a7af86034c3c47ad9436dd82bf4cafb1990a800). Sechs Datenprüfungen bestanden; gezielte PrüfungMA-120/122/125/126/127/128 einschließlich Regressionen und Ebenenprüfung441 Karten/882 Seiten lokal/live bestanden. Eigene Lehrkraftentwürfe bleiben erhalten; Aufgaben und Hilfsmittel bleiben leer. Keine UI-Funktionsänderung; Daten und Versionsangabe geändert. Kein neuer vollständiger Funktionslauf aller128 Mathematikkarten, keine neue semantische Vollprüfung des Bestands. Gezielte Kartenprüfung und vollständige Ebenenprüfung lokal/live bestanden. Gesamtabgleich unvollständig.


## Mathematik MA-137 · App 1.439

129 Karten,100 stufengleich,29 stufenübergreifend;26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. NeueMA-129: zwei bekannte gemischte Rückwärtsschritte mit richtigem Zwischenwert und umgekehrter Reihenfolge; beide Übertragen. GS bis1000/FSP bis100 ausdrücklich. Zweischrittverknüpfung didaktisch, kein amtlicher allgemeiner Rückwärtsalgorithmus. Längere Ketten bleiben offen; Deutsch abgeschlossen und unverändert. App1.439 auf main veröffentlicht mit Commit f0be1fbfba33a0536fd01f212eb4b85deaf2567c. [Pages-Lauf 45945765909](https://github.com/geafaellt/LernzielKompass/actions/runs/45945765909) erfolgreich. Die ausgelieferte App ist bytegleich zum geprüften Stand (5758856 Bytes; SHA-256 512416c09791c058a6784a54be34cdb529d3a3ac9defe01236ac59d504529cdd). Sechs Datenprüfungen bestanden; gezielte PrüfungMA-123/126/127/128/129 einschließlich Regressionen und Ebenenprüfung442 Karten/884 Seiten lokal/live bestanden. Eigene Lehrkraftentwürfe bleiben erhalten; Aufgaben und Hilfsmittel bleiben leer. Keine UI-Funktionsänderung; Daten und Versionsangabe geändert. Kein neuer vollständiger Funktionslauf aller129 Mathematikkarten, keine neue semantische Vollprüfung des Bestands. Gezielte Kartenprüfung und vollständige Ebenenprüfung lokal/live bestanden. Gesamtabgleich unvollständig. GS-HTML aktuell zweimal Zeitüberschreitung; fachliche GS-Prüfung anhand des gespeicherten amtlichen PDFs, ohne neuen Download oder Rendernachweis.


## Mathematik MA-138 · App 1.440

BestehendeMA-129 für bekannte endliche lineare Rückwärtsketten präzisiert; konkrete Länge didaktisch festzulegen, keine erfundene Obergrenze und keine unbeschränkte Leistungsforderung. Beide Übertragen;GS bis1000/FSP bis100 ausdrücklich einschließlich aller rekonstruierten Werte.129 Karten und26 Anschlussfragen unverändert. Mehrschrittige Vorwärtsketten und unbekannte Übergangsgrößen/Regeln bleiben offen; Deutsch abgeschlossen und unverändert. App1.440 auf main veröffentlicht mit Commit 6db699288fa3c3a70a96c69d5581fa38dc7f2571. [Pages-Lauf 45954407819](https://github.com/geafaellt/LernzielKompass/actions/runs/45954407819) erfolgreich. Die ausgelieferte App ist bytegleich zum geprüften Stand (5760430 Bytes; SHA-256 00d58b445b7ad21220c3f0e8e6d11d1f892dbd4c283b9039144359a69069dea5). Sechs Datenprüfungen bestanden; gezielte PrüfungMA-123/125/126/127/128/129 einschließlich Regressionen und Ebenenprüfung442 Karten/884 Seiten lokal/live bestanden. Eigene Lehrkraftentwürfe bleiben erhalten; Aufgaben und Hilfsmittel bleiben leer. Keine UI-Funktionsänderung; Daten und Versionsangabe geändert. Kein neuer vollständiger Funktionslauf aller129 Mathematikkarten, keine neue semantische Vollprüfung des Bestands. Gezielte Kartenprüfung und vollständige Ebenenprüfung lokal/live bestanden. Beide amtlichen HTML-Quellen und gespeicherte PDFs gelesen; keine neue PDF-Renderprüfung. Gesamtabgleich unvollständig.


## Mathematik MA-139 · App 1.441

GS3 strukturierte Aufgabenformate187201 fortsetzen: unbekannte Übergangsgrößen und Operationszeichen, danach Regel-/Startwertabhängigkeiten fachlich prüfen. Bekannte endliche lineare Vorwärtsketten sind aufMA-130, Rückwärtsketten aufMA-129 als didaktische Teilanschlüsse eingeordnet; keine weitere Karte nur für eine andere Länge. MA-139 ergänztMA-130: beide Übertragen,GS1000/FSP100 ausdrücklich einschließlich aller Zwischenwerte.130 Karten,101 stufengleich,29 stufenübergreifend,26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Deutsch-Abschluss DE-UZ-052 bewahren. [Prüfpaket](curriculum/mathematik/review_batch_139.json).

App1.441 auf main veröffentlicht: ff310225ee3f4e7d2468b22371558e74c94d7e70. GitHub Pages [Lauf 45969855665](https://github.com/geafaellt/LernzielKompass/actions/runs/45969855665) erfolgreich. Live-App bytegleich mit root/dist (5771486 Bytes; SHA256 ca35c0490cfa5b49a4030ce6480c7c3d4b9ab16a9553c43e74750aa61a34dd75). Sechs Datenprüfungen bestanden; MA-123/125/126/127/128/129/130 und zusätzliche Bestandsfälle007/018/084 sowie alle443 Karten/886 Ebenenseiten lokal und öffentlich geprüft. Aufgaben-/Hilfsmittelfelder bleiben leer, Lehrkraftentwürfe erhalten. Keine UI-Funktionsänderung; Daten und Versionsangabe geändert. Kein neuer vollständiger Funktionslauf aller130 Mathematikkarten, keine neue semantische Vollprüfung des Bestands. Gezielte Kartenprüfung und vollständige Ebenenprüfung lokal/live bestanden. Beide amtlichen HTML-Quellen und gespeicherte PDFs textuell geprüft; kein neuer PDF-Download oder Rendernachweis. Gesamtabgleich unvollständig.


## Mathematik MA-140 · App 1.442

GS3 strukturierte Aufgabenformate187201 fortsetzen: unbekannte Operationszeichen prüfen, einschließlich möglicher Mehrdeutigkeit bei null; danach gekoppelte unbekannte Übergangsgrößen/Zwischenwerte und Regel-/Startwertabhängigkeiten. Lokale unbekannte Zu- und Abzüge bei zwei bekannten benachbarten Werten und bekanntem Zeichen sind als didaktischer fehlende-Summanden-Bezug aufMA-126 eingeordnet. MA-140 präzisiert diese Bestandskarte; beide Übertragen,GS1000/FSP100 ausdrücklich einschließlich aller Zwischen- und Kontrollwerte.130 Karten,101 stufengleich,29 stufenübergreifend,26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Karte oder Erstprüfung187201. Deutsch-Abschluss DE-UZ-052 bewahren. [Prüfpaket](curriculum/mathematik/review_batch_140.json).

App1.442 auf main veröffentlicht: bfc104371fb81596abb4902000747d66f9470fa5. GitHub Pages [Lauf 45971293408](https://github.com/geafaellt/LernzielKompass/actions/runs/45971293408) erfolgreich. Live-App bytegleich mit root/dist (5775156 Bytes; SHA256 7899c2adb3a208ce70e7bcd97a5e1e6c823a3f3eabbc6a746f7f5f74acf8deae). Sechs Datenprüfungen bestanden; MA-123/125/126/127/128/129/130 und zusätzliche Bestandsfälle007/018/084 sowie alle443 Karten/886 Ebenenseiten lokal und öffentlich geprüft. Aufgaben-/Hilfsmittelfelder bleiben leer, Lehrkraftentwürfe erhalten. Keine UI-Funktionsänderung; Daten und Versionsangabe geändert. Kein neuer vollständiger Funktionslauf aller130 Mathematikkarten, keine neue semantische Vollprüfung des Bestands. Gezielte Kartenprüfung und vollständige Ebenenprüfung lokal/live bestanden. Beide amtlichen HTML-Quellen und gespeicherte PDFs textuell geprüft; kein neuer PDF-Download oder Rendernachweis. Gesamtabgleich unvollständig.


## Mathematik MA-141 · App 1.443

GS3 strukturierte Aufgabenformate187201 fortsetzen: gekoppelte unbekannte Übergangsgrößen/Zwischenwerte, danach Regel-/Startwertabhängigkeiten prüfen. MA-141 ergänzt bestehendeMA-122 für die vorgegebene lokale Plus-/Minuswahl im bekannten Sachzusammenhang; GS Übertragen/FSP Einblick gewinnen,GS1000 ausdrücklich/FSP100 didaktisch aus35415. Positive Operanden nur als didaktische Bedingung eindeutiger rechnerischer Wahl; null bleibt mehrdeutig und begründet keinen Zwang zur Zeichenwahl. Allgemeine selbstständige Zeichenrekonstruktion ohne Varianten/Sachbezug ist nicht als direkter Anschluss bestätigt.130 Karten,101 stufengleich,29 stufenübergreifend,26 Fragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Karte oder Erstprüfung187201; Deutsch-Abschluss DE-UZ-052 bewahren. [Prüfpaket](curriculum/mathematik/review_batch_141.json).

App1.443 auf main veröffentlicht: dd0342bf07fac60b9b3ead6adc92223f048b8b85. GitHub Pages [Lauf 45987693735](https://github.com/geafaellt/LernzielKompass/actions/runs/45987693735) erfolgreich. Live-App bytegleich mit root/dist (5781016 Bytes; SHA256 ff6c41253975cbf4cc00d0d1000ccbb64175fd13d91b4f22d2d969023168478d). Sechs Datenprüfungen bestanden; MA-122/123/125/126/127/128/129/130 und zusätzliche Bestandsfälle007/018/084 sowie alle443 Karten/886 Ebenenseiten lokal und öffentlich geprüft. Aufgaben-/Hilfsmittelfelder bleiben leer, Lehrkraftentwürfe erhalten. Keine UI-Funktionsänderung; Daten und Versionsangabe geändert. Kein neuer vollständiger Funktionslauf aller130 Mathematikkarten, keine neue semantische Vollprüfung des Bestands. Gezielte Kartenprüfung und vollständige Ebenenprüfung lokal/live bestanden. GS-HTML zweimal Zeitlimitfehler; gespeicherte amtliche GS-PDF textuell geprüft. FSP-HTML und gespeicherte FSP-PDF geprüft. Kein neuer PDF-Download oder Rendernachweis. Gesamtabgleich unvollständig.


## Fortsetzung MA-142 · Audit

GS3 strukturierte Aufgabenformate187201 fortsetzen: Finden einer zulässigen Belegung bei zwei gekoppelten unbekannten Operanden und unbekanntem Zwischenwert konkret gegen FSP3/4-Knobelstrategien35571/35577/35578/35580 und FSP1/2-38021/38022 prüfen. MA-142 klärt Voraussetzungen und Mehrdeutigkeit der vier Plus-/Minuskombinationen, bestätigt aber noch keinen neuen Kartenanschluss. Eine passende Belegung, alle Belegungen und Eindeutigkeitsbegründung getrennt halten. Danach Regel-/Startwertabhängigkeiten; die offenen Mauer-/Dreiecksfragen bleiben eigenständig.130 Karten,101 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Erstprüfung187201. App1.443 unverändert; Deutsch-Abschluss DE-UZ-052 bewahren.

Gegenprüfung der vier Vorzeichenfälle für M20/M100 bestanden. Keine Änderungen an App, Karten oder Deutsch. Prüf- und Veröffentlichungsstatus siehe curriculum/mathematik/review_batch_142.json.

MA-142 veröffentlicht mit Commit7f12d8f2c3439ff229044977d16740fc391d449d; Pages-Lauf45990274146 erfolgreich. Ausgelieferte App1.443 nach erfolgreicher Veröffentlichung bytegleich zum unveränderten geprüften Stand (5.781.016 Bytes; SHA256 ff6c41253975cbf4cc00d0d1000ccbb64175fd13d91b4f22d2d969023168478d). Vier Datenprüfungen bestanden; keine neue Browserprüfung bei unveränderter App. GS-HTML-Zeitlimitfehler bleibt dokumentiert; amtliche PDF-Bestände textuell und per Prüfsumme geprüft.


## Fortsetzung MA-143

GS3 strukturierte Aufgabenformate187201 fortsetzen: Regel- und Startwertabhängigkeiten in bekannten additiven/subtraktiven Ketten prüfen; Bezug zu187199/187200 getrennt halten. MA-143 ergänztMA-131 für eine passende Belegung zweier unbekannter Operanden und des Zwischenwerts bei bekannten Zeichen. GS Übertragen1000 ausdrücklich/FSP Kennen im gewähltenWahlbereich2,100 didaktisch aus35415. Weiterführende gekoppelte Strukturen,Vollständigkeits-/Eindeutigkeitsansprüche sowie Mauer-/Dreiecksfragen bleiben getrennt offen.131 Karten,102 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganzeNichtanschlüsse,220 Inventurzeilen. Keine neue Erstprüfung187201. Deutsch-Abschluss DE-UZ-052 bewahren.

MA-143: Sechs Datenprüfungen bestanden; gezielte Kartenprüfung mitMA-131 und vollständige Ebenenanzeigeprüfung aller444 Karten/888 Seiten lokal bestanden.130 Bestandskarten,443 bisherige Ebeneneinträge undDeutschdateien unverändert. MA-143: App1.444 veröffentlicht mit Commit78dd83617571e31c3ddb75facab81844ff7325a6. Pages-Lauf46007672088 erfolgreich; Live-Datei bytegleich (5.793.813 Bytes, SHA256 4d2cabc0cf6829c8cc7ac6748ab1bd7c5efe95a208474083f0f884eea01f9e37). Sechs Datenprüfungen sowie gezielte Kartenprüfung und Ebenenanzeigeprüfung444/888 lokal und live bestanden. Keine neue vollständige Funktions-/Fachprüfung aller131 Mathematikkarten. Beide amtlichen HTML-Quellen erreichbar,gespeicherte PDFs textuell geprüft;kein neuerPDF-Download/Rendernachweis. Deutsch bleibt abgeschlossen.


## Fortsetzung MA-144

GS3 strukturierte Aufgabenformate187201 fortsetzen: Startwertvariation bei einem bekannten Subtraktionsschritt prüfen, danach Änderungen durch bekannte mehrschrittige Ketten. MA-144 ergänztMA-132 für einen lokalen Additionsübergang mit festem Zuwachs und Startwertänderung um eins in beiden Richtungen. GS/FSP Übertragen, GS1000/FSP100 ausdrücklich.187200 bleibt für systematische Folgen-/Regelvariation gesondert offen; keine zusätzliche Kartenzuordnung dieser Zeile.132 Karten,103 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganzeNichtanschlüsse,220 Inventurzeilen. Keine neue Erstprüfung187201. Deutsch-Abschluss DE-UZ-052 bewahren.

MA-144: Sechs Datenprüfungen bestanden; gezielte Kartenprüfung und Ebenenanzeigeprüfung445/890 lokal bestanden.131 Bestandskarten undDeutsch unverändert. MA-144 veröffentlicht: App1.445, Commitca5ad725e9565f8ccb063b1bec8e1bd624dd57e2, erfolgreicher Pages-Lauf46009218580. Live-Datei bytegleich (5.805.824 Bytes, SHA256 6374bee5cf15af069928578db8129b4d54bacbdcef7cecd79eeed62c5ce358bb). Sechs Datenprüfungen,gezielte Kartenprüfung und Ebenenanzeigeprüfung445/890 lokal/live bestanden. Keine neue vollständige Funktions-/Fachprüfung aller132 Mathematikkarten. Beide amtlichen HTML-Quellen erreichbar,gespeicherte PDFs textuell geprüft;kein neuer PDF-Download/Rendernachweis. Deutsch bleibt abgeschlossen.


## Fortsetzung MA-145

GS3 strukturierte Aufgabenformate187201 fortsetzen: Fortführung einer Startwertänderung um eins durch eine bekannte mehrschrittige additive/subtraktive Kette prüfen; feste Zeichen und Operanden von veränderten Regeln trennen. MA-145 erweitertMA-132 um den lokalen Subtraktionsnachbarn mit festem Subtrahenden. Beim Vermindern muss die ursprüngliche Differenz mindestens1 sein; positiver Minuend allein genügt nicht. Beide Lernzielebenen Übertragen; GS1000/FSP100 ausdrücklich. Die konkreten Nachbarfälle und Zulässigkeitsbedingungen sind didaktisch.187200 bleibt für systematische Folgen-/Regelvariation gesondert offen.132 Karten,103 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Erstprüfung187201. Deutsch-Abschluss DE-UZ-052 bewahren.

MA-145 veröffentlicht und geprüft: App1.446, Commit 5f261e637006afd4dd5c586d6e76bcb083177616, Pages46014376899 erfolgreich. Ausgelieferte App mit beiden lokalen HTML-Dateien bytegleich (5807939 Bytes, SHA256 b0f382abc92e1e0daf882ae2183b09ca19070e9b8cbdf9712ea6b757f396092d). Sechs Datenprüfungen, gezielte Kartenprüfung und Ebenenanzeigeprüfung445/890 lokal/live bestanden. Quellen- und Prüfgrenzen in review_batch_145.json; kein neuer vollständiger Mathematik-Funktionslauf.


## Fortsetzung MA-146

GS3 strukturierte Aufgabenformate187201 fortsetzen: Wirkung einer gezielten Änderung einer bekannten Übergangsgröße bei sonst festen Zeichen und Operanden prüfen; danach unbekannte beziehungsweise wertabhängige Regeln getrennt von bekannten Ketten behandeln. MA-146 erweitertMA-132 um die Fortführung einer Startwertänderung um eins durch eine konkrete bekannte endliche lineare Plus-/Minuskette. Alle zugehörigen Start-, Zwischen- und Endwerte ändern sich gleichsinnig um eins; jeder Wert muss im Zahlenraum bleiben. Beide Lernzielebenen Übertragen; GS1000/FSP100 ausdrücklich. Verkettung, Länge und Zulässigkeitsbedingungen ausdrücklich didaktisch.187200-Regelvariation sowie Mauer-/Dreiecksfragen bleiben offen.132 Karten,103 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Erstprüfung187201. Deutsch-Abschluss DE-UZ-052 bewahren.

MA-146 veröffentlicht und geprüft: App1.447, Commit 667e377dcd380944eb15c43f28b0e3e78d534e7b, Pages46017297254 erfolgreich. Ausgelieferte App mit beiden lokalen HTML-Dateien bytegleich (5812703 Bytes, SHA256 0583a2fdf9a885341265a439c0ac3488e6530ce8f0d68fd39ec2ff88f68d6284). Sechs Datenprüfungen, gezielte Kartenprüfung und Ebenenanzeigeprüfung445/890 lokal/live bestanden. Quellen- und Prüfgrenzen in review_batch_146.json; kein neuer vollständiger Mathematik-Funktionslauf.


## Fortsetzung MA-147

GS3 strukturierte Aufgabenformate187201 fortsetzen: unbekannte beziehungsweise wertabhängige Übergangsregeln prüfen und von bekannten festen Ketten sowie lokal bereits zugeordneten Unbekannten trennen; Bezug zu187200-Regelvariation gesondert halten. MA-147 erweitertMA-132 um Änderung genau eines bekannten zweiten Operanden um eins bei sonst fester Kette. Bei Addition gleichsinnige, bei Subtraktion gegensinnige Ergebnisänderung; vorherige Werte unverändert, Abweichung ab Änderungsstelle erhalten. Operand und alle betroffenen Zwischen-/Endwerte separat begrenzen. Startwertänderung bleibt alternative didaktische Konkretisierung. Beide Übertragen,GS1000/FSP100 ausdrücklich.132 Karten,103 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Erstprüfung187201. Deutsch-Abschluss DE-UZ-052 bewahren.

MA-147 veröffentlicht und geprüft: App1.448, Commit 5821a1f6d50c02bbb6e3d9eff8a01742995d3445, Pages46027325700 erfolgreich. Ausgelieferte App mit beiden lokalen HTML-Dateien bytegleich (5815708 Bytes, SHA256 1679b6d1f1a972e73a1ebba2ddc6258cab946101a7d0f565df6c2fb62b792708). Sechs Datenprüfungen, gezielte Kartenprüfung und Ebenenanzeigeprüfung445/890 lokal/live bestanden. Quellen- und Prüfgrenzen in review_batch_147.json; kein neuer vollständiger Mathematik-Funktionslauf.


## Fortsetzung MA-148 · Audit

Bei GS3-187200 (mit Bezug187199 und Abgrenzung187201) die Auswahl einer passenden Regel aus einer ausdrücklich vorgegebenen endlichen Menge bekannter Regeln prüfen. FSP3/4-Knobelstrategie35571/35577/35578/35580 und FSP1/2-38021/38022/38035 getrennt bewerten; passende Regel, alle passenden Regeln und Eindeutigkeitsbeweis unterscheiden. Danach bekannte wertabhängige/rekursive Fortsetzung als eigener Ausschnitt. MA-148 bestätigt: MA132 setzt feste zweite Operanden voraus und trägt keine allgemeine wertabhängige Veränderungsregel; freie eindeutige Rekonstruktion ohne Regelklasse ist nicht als Pflichtanforderung hinzuzuerfinden. Die weiterführenden Mauer-/Dreiecks- und gekoppelten Unbekanntenfragen bleiben eigenständig offen.132 Karten,103 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Audit ohne App-Änderung,App1.448 unverändert. Keine neue Erstzählung; Deutsch-Abschluss DE-UZ-052 bewahren.

MA-148: Vier Datenprüfungen und mathematische Abgrenzungsprüfung bestanden. Audit veröffentlicht in Commit 6cdf8fc4e1c8240a935f447934ce3059925cd22b; main und genau sechs geänderte Auditdateien überGitHub bestätigt. App1.448 und Deutsch bytegleich; keine neue Browser-/Liveprüfung oder neuerPages-Nachweis. App-Nachweis bleibtMA147. Details in review_batch_148.json.


## MA-149 · Vorgegebene bekannte Folgenregeln

GS3-187200 Untersuchen von Zahlenfolgen unter187199/Übertragen2064 wird für die Auswahl einer passenden Regel aus ausdrücklich vorgegebenen endlich vielen bekannten Plus-/Minusregeln begrenzt zugeordnet. Jeder Kandidat bedeutet dieselbe feste Addition oder Subtraktion eines bekannten nichtnegativen Operanden an jedem Folgenschritt. FSP3/4-35577/35578/35580 unterKennen35571 belegt gelernte ausgewählte Knobelstrategien und die Beschreibung des eigenen Wegs. Die endliche Regelauswahl und ihre Beschränkung auf feste additive/subtraktive Übergänge sind didaktische Konkretisierungen dieses Strategiebezugs, kein amtlich vorgeschriebenes FSP-Folgenformat.

Amtliche Lernzielebenen: GS Übertragen aus2064 (bekannte Kenntnisse in vergleichbaren Kontexten); FSP Kennen aus35571 (Kenntnisse und Erfahrungen im gelernten Kontext). Beide Definitionstabellen S.V/PDF5. Auswählen, Untersuchen, Probieren und Beschreiben sind Zielhandlungen, keine Lernzielebenen. Einblick gewinnen38021 und Anwenden38017 gehören zu anderen Zielblöcken. GS bis 1 000 ausdrücklich aus2064. FSP bis 100 didaktisch aus dem übergreifenden Bandziel35415 abgeleitet;35571/35577/35578/35580 nennen keine eigene Zahlenraumobergrenze. Keine vollständige GS-Zieldeckung: Zahlen oberhalb100 bis1000, anspruchsvollere und rekursive Bildungsregeln sowie systematische Startzahlvariation sind nicht abgedeckt. Ein kleinerer FSP-Zahlenraum allein ist kein Ausschlussgrund.

Nur bei gewähltem FSP-Wahlbereich 2: Zahlenzauberei. Die Lehrkraft legt einen konkreten endlichen Folgenausschnitt mit mindestens einem Übergang sowie eine überschaubare endliche Auswahl bekannter Regeln fest. Jede Regel und ihre Bedeutung sind bereits bekannt; unklar ist nur, welche zu allen gegebenen Übergängen passt. Mindestens eine zulässige Regel passt. Die Anzahl der Regeln und Folgenglieder wird didaktisch festgelegt, ohne erfundene amtliche Obergrenze. FSP verwendet eine gelernte Strategie im gelernten Kontext, GS in einem vergleichbaren Kontext. Null ist zulässig; gleiche Wirkung verschiedener angebotener Regeln begründet keinen Fehler. Eine passende Regel genügt; keine Forderung nach allen passenden Regeln oder nach Eindeutigkeit. Übereinstimmung nur am ersten Übergang genügt nicht, wenn weitere Übergänge vorgegeben sind. Die Passung zum endlichen Ausschnitt beweist keine allgemeine oder einzig mögliche Bildungsregel. Kein Anspruch auf freie Regelentdeckung, Unlösbarkeitsbeweis, wechselnde oder wertabhängige Operanden, rekursive Fortsetzung oder systematische Startzahlvariation. Eine zufällig passende Auswahl allein zeigt die verfügbare gelernte Strategie noch nicht.

GS3-187200: bekannte wertabhängige/rekursive Fortsetzung als eigenen Ausschnitt prüfen, zunächst die vorgegebene additive Bildung aus zwei vorherigen Gliedern. FSP3/4-35479/35485 und35571/35577/35578/35580 sowie FSP1/2-37885 und38021/38022 getrennt nach Hauptzielebenen, Inhalten und Zahlenräumen prüfen. Keine freie Regelerfindung, allgemeine Eindeutigkeit oder konstante Änderungswirkung ausMA132 voraussetzen. MA149 ergänztMA133 für eine passende Regel aus vorgegebenen bekannten festen Plus-/Minusregeln. Weiterführende Regel-, Mauer-/Dreiecks- und gekoppelte Unbekanntenfragen bleiben eigenständig offen.133 Karten,104 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Erstzählung; Deutsch bleibt abgeschlossen(DE-UZ-052). Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_149.json.

MA-149 veröffentlicht und geprüft: App1.449, Commit a9440237454c35d030f75b8435c9ee19bd3f0f6f, Pages-Lauf46051505837 erfolgreich. Ausgelieferte App mit beiden lokalen HTML-Dateien bytegleich (5827446 Bytes, SHA256 d6761d1b79f66762793f6c94c003fc6fdcb4d248695718920ac57a51cb70918e). Sechs Datenprüfungen, mathematische Gegenprüfung, gezielte Kartenprüfung und Ebenenanzeige446/892 lokal/live bestanden.132 Bestandskarten und Deutsch unverändert. Kein neuer vollständiger Mathematik-Funktionslauf oder semantischer Vollreview; kein neuerPDF-Download/Rendernachweis. Fortsetzung: bekannte wertabhängige/rekursive Folgen. Gesamtabgleich unvollständig.


## MA-150 · Bekannte additive Fortsetzung

GS3-187200 Untersuchen von Zahlenfolgen unter187199/Übertragen2064 wird für die bekannte additive Fortsetzung aus den beiden unmittelbar vorherigen Gliedern begrenzt zugeordnet. Die GS-Bemerkung nennt Fibonacci; sie ist ein Beispiel und kein eigenes Hauptziel. FSP3/4-35578/35580 unterKennen35571 belegt das Zurückführen auf bekannte Aufgaben und die Beschreibung des eigenen Lösungswegs. Die gelernte additive Folgenstruktur wird auf bekannte Additionsbeziehungen zurückgeführt; die Auswahl dieser rekursiven Struktur und eines konkreten endlichen Ausschnitts ist didaktische Konkretisierung des Strategiebezugs. Der FSP-Lehrplan schreibt weder Fibonacci noch eine allgemeine Rekursionskompetenz ausdrücklich vor.

Amtliche Lernzielebenen: GS Übertragen aus2064, bekannte Kenntnisse in vergleichbaren Kontexten verwenden; FSP Kennen aus35571, über Kenntnisse und Erfahrungen im gelernten Kontext verfügen. Definitionen beider Pläne S.V/PDF5. Fortsetzen, Addieren, Zurückführen und Beschreiben sind Zielhandlungen, keine Lernzielebenen. Übertragen35470 und Einblick gewinnen38021 werden nicht auf den Knobelblock35571 übertragen. GS bis 1 000 ausdrücklich aus2064; FSP bis 100 didaktisch aus dem übergreifenden Bandziel35415 abgeleitet.35571/35578/35580 nennen keine eigene Zahlenraumobergrenze. Die100 aus35479 wird nicht als Grenze des Knobel-Wahlbereichs ausgegeben. Keine vollständige GS-Zieldeckung: Zahlen oberhalb100 bis1000, freie Regelentdeckung, allgemeine Regeluntersuchung und systematische Startzahlvariation sind nicht abgedeckt.

Nur bei gewähltem FSP-Wahlbereich 2: Zahlenzauberei. Zwei geordnete Startglieder und die bereits bekannte Regel sind vorgegeben: Jedes weitere Glied ist die Summe der beiden unmittelbar vorherigen Glieder. Regel, Addition und das Weiterrücken des Bezugspaars sind im FSP gelernten Kontext verfügbar; GS verwendet die Kenntnisse im vergleichbaren Kontext. Die Lehrkraft legt vorab einen konkreten endlichen Ausschnitt mit mindestens zwei neu zu bestimmenden Gliedern fest, damit auch ein neu entstandenes Glied erneut eingeht. Diese Mindestzahl ist eine didaktische Prüfkonkretisierung, keine Lehrplanvorgabe; eine allgemeine maximale Folgenlänge ist nicht belegt. Die gesamte gewählte Fortsetzung muss innerhalb des Zahlenrahmens möglich sein. Keine freie Rekonstruktion oder Wahl der Regel, kein allgemeiner Eindeutigkeitsbeweis, kein selbstständiges Entdecken der Fibonacci-Regel, keine systematische Änderung der Startglieder oder Begründung ihrer Wirkungen. Die Startwerte müssen nicht1 und1 sein; auch null ist zulässig. Nur die Summenbildung aus den zwei unmittelbar vorherigen Gliedern ist ausgewählt, keine beliebige Rekursion. Eine Folge korrekter isolierter Summen ohne richtige Zuordnung des jeweils aktuellen Vorgängerpaars belegt den Strukturbezug nicht. Es wird kein unveränderter zweiter Operand wie inMA130/MA132 vorausgesetzt.

RestfrageGS3-187200 gebündelt weiterprüfen: anspruchsvollere/wechselnde bekannte Regeln, systematische Startzahlvariation und selbstständige Regelbeschreibung. Die belegten AusschnitteMA124,MA133,MA134 zusammenführen und verbleibende Anforderungen gegen beide FSP-Bänder differenziert entscheiden; keine neue Karte allein für andere Länge oder anderes Startpaar. Bekannte additive Fortsetzung aus zwei unmittelbaren Vorgängern ist aufMA134 begrenzt geklärt; freie Rekonstruktion und Wirkungen geänderter Startglieder sind davon getrennt. Mauer-/Dreiecks- und gekoppelte Unbekanntenfragen bleiben eigenständig.134 Karten,105 stufengleich,29 stufenübergreifend,27 Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Keine neue Erstzählung; Deutsch bleibt abgeschlossen(DE-UZ-052). Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_150.json.

MA-150 veröffentlicht und geprüft: App1.450, Commit 6cd3290b4e59160302ac2083bfd22f738bbf193b, Pages-Lauf46057059658 erfolgreich. Ausgelieferte App mit beiden lokalen HTML-Dateien bytegleich (5840570 Bytes, SHA256 82f523fbff80f0804fb65ab8e9954d99156a2fb29589e9b02ea24cba91984f7e). Sechs Datenprüfungen, mathematische Gegenprüfung, gezielte Kartenprüfung und Ebenenanzeige447/894 lokal/live bestanden.133 Bestandskarten und Deutsch unverändert. Kein neuer vollständiger Mathematik-Funktionslauf oder semantischer Vollreview; kein neuerPDF-Download/Rendernachweis. Fortsetzung: Restfrage187200 zu anspruchsvolleren/wechselnden Regeln, Startzahlvariation und eigener Regelbeschreibung gebündelt prüfen. Gesamtabgleich unvollständig.


## MA-151 · Regelrest bündeln · Audit

Die Teilfrage nach eigener Regelbeschreibung ist für die jeweils bekannten ausgewählten Zusammenhänge aufMA133/MA134 bereits begrenzt geklärt:35580 unterKennen35571 nennt eigene Lösungswege, die Karten verlangen den Bezug zwischen Regel und Übergängen beziehungsweise aktuellem Vorgängerpaar. Übergreifende Sprachziele35415 unterstützen eigenes Beschreiben und Begründen;37739 betrifft sprachliches Begleiten und unterstütztes Erklären. Daraus folgt weder freie Entdeckung beliebiger Bildungsregeln noch ein allgemeiner Beweis ihrer Gültigkeit. Selbstständiges Beschreiben im gelernten Kontext ist mitKennen vereinbar; das Wort selbstständig allein begründet wederAnwenden nochProblemlösen. Die weitergehende Frage darf nicht wegen einer vermeintlich fehlenden allgemeinen Sprachhandlung pauschal als Nichtanschluss gelten.

Anspruchsvolle Bildungsregeln, Startzahlen nach Regeln verändern undFibonacci stehen beiGS187200 in der Bemerkung, nicht als drei neue Hauptziele. Anspruchsvoll ist keine numerisch bestimmte Schwierigkeitsstufe. Die BestandskartenMA124,MA133,MA134 tragen nur ihre ausgewählten Inhalte. Bekannte wechselnde Regeln können grundsätzlich auf bekannte Rechenbeziehungen zurückgeführt werden; fehlender Formatname imFSP ist kein Ausschlussgrund. Ein konkreter periodischer Regelrest muss deshalb vor einer negativen Gesamtentscheidung geprüft bleiben. Eine bereits vollständig ausgeschriebene endliche Operationsfolge ist rechnerisch eine bekannte Kette; das Ableiten der jeweils nächsten Operation aus einer Periodenregel und bekannter Phase ist ein zusätzlicher Strukturbezug. MA130/MA132 sind bisher nur187201 zugeordnet und werden nicht stillschweigend auf187200 erweitert.

MA132 bestätigt nur eine didaktisch ausgewählte Änderung um eins bei sonst festen Zeichen und zweiten Operanden. Auch eine bekannte periodische Folge fester Operationen kann für eine festgelegte endliche Länge als solche Kette ausgewertet werden, wenn die Startphase unverändert bleibt. Eine Startwertänderung wirkt dann auf jeden Wert gleichsinnig; bei wertabhängigen Operanden oder geänderter Phase gilt dies nicht allgemein. MA134 trägt bekannte additive Rekursion, aber keine systematische Untersuchung geänderter Startglieder. Die GegenprüfungMA150 zeigt rekursive statt konstanter Fehlerfortpflanzung. Wiederholtes Berechnen verschiedener Startfälle und das Erkennen/Begründen einer Veränderungsbeziehung sind getrennte Anforderungen. Der Nachbarbezug stammt aus35485 unterÜbertragen35470; aus dessen Bemerkung folgt keine allgemeine rekursive Variationskompetenz.

GS Übertragen aus2064 bleibt Elternniveau von187199/187200. FSP3/4: Beherrschen35461 für35466;Übertragen35470 für35479/35485;Kennen35571 für35577/35578/35580;Einblick gewinnen35504 für35509;Anwenden35582 nur für denTierwelt-Wahlbereich. FSP1/2: Einblick gewinnen37851 für37885,Beherrschen37931 für37950/37952 undEinblick gewinnen38021 für38022/38035/38037. Anwenden38017 gehört zum getrennten Grafikblock. Beschreiben,Unterscheiden,Vergleichen,Fortsetzen undProbieren sind Zielhandlungen. Definitionen beider PläneS.V/PDF5 geprüft; Zielhandlungen und Selbstständigkeitsgrad ersetzen keine amtliche Hauptzielebene. GS2064 bis1000 ausdrücklich. MA124 nutzt FSP100 ausdrücklich aus35461;MA130/MA132 aus35479. MA133/MA134 leiten100 didaktisch aus35415 ab;Knobelzeilen35571/35577/35578/35580 nennen keine eigene Obergrenze. FSP1/2-37885 nennt20 ausdrücklich;für38021 und seineUnterziele wäre20 didaktisch aus37739 abzuleiten. Beide kleineren Zahlenräume sind kein Ausschlussgrund. Für einen möglichen periodischen Anschluss müssen Operanden und alle Start-,Zwischen-,End-,Probe- undKontrollwerte im jeweiligen Rahmen bleiben; Endwertprüfung allein genügt bei Plus-/Minuswechsel nicht. Keine erfundene maximalePerioden-/Folgenlänge,keinepauschaleStartwertobergrenze,keineAusweitungaufEinheitenoderDezimalzahlen.

GS3-187200: konkret bekannte periodische Plus-/Minusregel mit vorgegebener Startphase prüfen, zunächst wiederkehrendes bekanntes Zweischrittmuster. Wiederverwendung/Erweiterung vonMA130 und gegebenenfallsMA132 gegen35479/35485 unterÜbertragen35470 samtLebensweltbezug sowie35578/35580 unterKennen35571 samtWahlbereich prüfen;FSP1/2-37885 und38021/38022 getrennt. Strukturbezug der Periodenregel nicht aus bloßerKettenrechnung ableiten,keine neueKarte nur fürLänge/Startpaar. Danach systematischeStartvariation außerhalb der festenKettenbegrenzung gesondert entscheiden. EigeneBeschreibung bekannter ausgewählterZusammenhänge aufMA133/134 bereitsbelegt;allgemeineRegelentdeckung/-beweise nichtbelegt.134Karten,105stufengleich,29stufenübergreifend,27Anschlussfragen,15ganzeNichtanschlüsse,220Inventurzeilen. App1.450 unverändert;Deutschabgeschlossen(DE-UZ-052).

Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_151.json.

MA-151: Vier Datenprüfungen sowie Gegenprüfungen periodischer und rekursiver Folgen bestanden. Audit veröffentlicht in Commit 3b29eb29145de325fbc1d5402344a2808e01c80b; genau sechs Auditdateien und ein interner mathematischer Test bestätigt. App1.450 und Deutsch bytegleich; keine neue Browser-/Liveprüfung oder neuerPages-Nachweis. App-Nachweis bleibtMA150. Details in review_batch_151.json.


## MA-152 · Bekannte periodische Folgenregel

MA-152 ergänzt die bestehende Karte MA-134 um eine alternative bekannte periodische Plus-/Minusregel: Ein festgelegter Zuwachs und ein festgelegter Abzug wechseln sich ab; die bekannte Startphase ist Addition. Die Wiederholung der bekannten Zweischrittregel wird auf bekannte Rechenbeziehungen zurückgeführt und im eigenen Lösungsweg beschrieben. GS187200 unter187199/Übertragen2064 und FSP35578/35580 unterKennen35571 tragen den begrenzten Strategieanschluss. Die konkrete Periodenregel, Startphase und endliche Länge sind didaktische Konkretisierungen, kein ausdrücklich amtlich vorgeschriebenes FSP-Folgenformat. Die bisherige additive Bildung aus zwei unmittelbar vorherigen Gliedern bleibt als eigener alternativer Fall erhalten; beide Fälle werden nicht kombiniert.

Amtliche Lernzielebenen bleiben GS Übertragen aus2064 und FSP Kennen aus35571. Übertragen bedeutet Verwendung bekannter Kenntnisse in vergleichbaren Kontexten; Kennen bezieht sich auf den gelernten Kontext (beide Pläne S.V/PDF5). Fortsetzen, Zurückführen und Beschreiben sind Zielhandlungen. Die gegenübergestellten Hauptzielebenen ändern sich durch den Periodenfall nicht. Übertragen35470 aus dem Rechenblock und Einblick gewinnen38021 werden nicht auf35571 übertragen. GS bis 1 000 ausdrücklich aus2064; FSP bis 100 didaktisch aus dem übergreifenden Bandziel35415 abgeleitet.35571/35578/35580 nennen keine eigene Zahlenraumobergrenze. Die100 aus35479 wird nicht als Grenze des Knobel-Wahlbereichs ausgegeben. Keine vollständige GS-Zieldeckung: Zahlen oberhalb100 bis1000, freie Regelentdeckung, allgemeine Regeluntersuchung und systematische Startzahlvariation sind nicht abgedeckt.

Nur bei gewähltem FSP-Wahlbereich 2: Zahlenzauberei. Jeweils einen bekannten Fall auswählen: additive Bildung aus zwei unmittelbaren Vorgängern oder periodischer Wechsel eines festen Zuwachses und eines festen Abzugs. Für den periodischen Fall sind Startwert, beide nichtnegativen Operanden, Reihenfolge und die Startphase Addition vorgegeben und bekannt. Die Lehrkraft legt eine konkrete endliche Länge mit mindestens drei neuen Gliedern fest, damit die Rückkehr zum ersten Schritt erkennbar wird. Diese Mindestzahl und die Zweischrittperiode sind didaktisch, keine amtlichen Längengrenzen. Die Regel ist im FSP gelernten Knobelzusammenhang verfügbar; GS verwendet sie in einem vergleichbaren Kontext. Nur aus einer vollständig ausgeschriebenen Operationsliste richtig zu rechnen zeigt den Bezug zur Periodenregel noch nicht. Keine freie Regelentdeckung, unbekannte Startphase, Änderung der Operanden oder Phase, beliebige Periodenlänge oder systematische Startzahlvariation eingeschlossen. Zahlenwerte müssen nicht periodisch wiederkehren: Bei verschiedenem Zuwachs und Abzug verändert sich der Wert nach jeder vollständigen Periode. Null als Operand ist zulässig; positive Operanden werden nicht als amtliche Untergrenze erfunden. Die vorgegebene Regel und der eigene Weg werden beschrieben; kein allgemeiner Eindeutigkeits- oder Vollständigkeitsbeweis.

GS3-187200: systematische Startzahlvariation außerhalb der bereits belegten festen Kettenbegrenzung abschließend prüfen. Konkrete Änderung eines Startglieds bei bekannter additiver Rekursion von bloßem Neuberechnen und vom Beschreiben/Begründen der veränderten Folge unterscheiden;35578/35580 unterKennen35571,35485 unterÜbertragen35470 und beideFSP-Bänder prüfen. MA134 trägt bekannte additive und periodische Fortsetzung,keine Veränderungsregel. MA132 bleibt bei sonst festen zweiten Operanden. Danach verbleibende187200-Frage mit positiven Teilanschlüssen und begründeten Grenzen abschließen;keine weitere Karte allein fürLänge/Startpaar. Mauer-/Dreiecks- und gekoppelteUnbekanntenfragen bleiben eigenständig.134Karten,105stufengleich,29stufenübergreifend,27Fragen,15ganzeNichtanschlüsse,220Inventurzeilen. Keine neueErstzählung;Deutsch abgeschlossen(DE-UZ-052).

Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_152.json.

### MA-152 · Veröffentlichung und Prüfgrenze

App **1.451** ist auf main veröffentlicht (App-Commit `e37f569c1bc1565df636edc8393a826cad37fde7`, GitHub-Pages-Lauf `46246382416` erfolgreich). Die ausgelieferte App ist bytegleich mit index.html und dist/index.html: 5849341 Bytes, SHA-256 `5c85533d3c007626ae21fcacc7cefd01b93fe7351a5f550d08e5717a67279fff`. Gezielte Karten-/Planungsprüfung einschließlich MA-134 sowie Ebenenanzeige aller 447 Karten / 894 Kartenseiten lokal und live bestanden. Daten-, Deutsch-, Zahlenraum-, Lerngegenstands- sowie beide mathematischen Gegenprüfungen bestanden. Nur MA-134 fachlich geändert;133 andere Mathematikkarten, Quellenbestand und Deutschdateien unverändert.

Prüfgrenze: Ein zusätzlicher vollständiger Mathematik-Funktionslauf brach an einem unveränderten Bedienelement beim automatischen Scrollen ab; ein weiterer Versuch ohne Grafikbeschleunigung scheiterte bereits an der Browserinitialisierung. Der gezielte Test führt nun vor regulären, weiterhin auf Bedienbarkeit geprüften Klicks ein unmittelbares Scrollen aus und bestand lokal/live. Kein vollständiger Funktionsnachweis aller 134 Mathematikkarten für diese Ausgabe; keine Änderung der App-UI-Logik. Kein neuer PDF-Download/Rendernachweis. Details und Fortsetzung in review_batch_152.json; Beginn 28.11., Abschluss der Veröffentlichungsprüfung 29.11.2026. 134 Karten, 27 offene Anschlussfragen; Deutsch bleibt abgeschlossen.


## MA-153 · Startzahlvariation und Abschluss der Folgenfrage · Audit

Ein anderes zulässiges, vorgegebenes Startpaar bei unverändert bekannter additiver Bildung ist bereits innerhalb der variablen Startwerte vonMA-134 möglich. Das erneute korrekte Berechnen jeder einzeln gewählten endlichen Folge samt Beschreibung des bekannten Wegs benötigt keine neue Karte. Das ist kein Nachweis, dass eine Person eine Beziehung zwischen den beiden Folgen erkennt. Eine bereits bekannte feste Plus-/Minusperiode mit anderer zulässiger Startzahl bleibt ebenfalls bekannte Fortsetzung; MA-134 wird dadurch nicht zu einer Karte für Variationsgesetze. MA-132 belegt unter187201 nur die dokumentierten Veränderungen bei festen zweiten Operanden und wird nicht stillschweigend auf rekursive Folgen oder187200 übertragen.

Die lokale Nachbarbeziehung aus37885 und35485 bleibt ein positiver Rechen-/Strategiebeleg. Bei einer additiven Folge aus zwei Vorgängern ändern sich nach einer Startwertänderung jedoch später beide jeweils verwendeten Summanden. Der Effekt ist positionsabhängig und nicht durchgehend derselbe Zuschlag. Daher trägt die bekannte konstante Änderung ausMA-132 diese rekursive Beziehung nicht. 35578/35580 erlaubt gelernte Rückführung und eigene Wegbeschreibung; daraus folgt keine uneingeschränkte Freigabe des selbstständigen Ermittelns und Begründens einer noch unbekannten allgemeinen Startwertabhängigkeit. Eine von der Lehrkraft eigens eingeführte endliche Vergleichsbeziehung wäre eine zusätzliche didaktische Konkretisierung und müsste mit konkret festgelegtem Inhalt und Anspruch geprüft werden; sie wird hier nicht als bereits amtlich ausgewiesenes Feinziel oder automatisch validierter Freitext ausgegeben.

FSP1/2-38001 unter Einblick gewinnen37997 belegt ausdrücklich Mengenänderung und Variation von Rechenaufgaben im Märchenkontext (S.14/PDF26). Das ist ein positiver vorbereitender Variationsbezug, kein Beleg einer rekursiven Änderungsgesetzmäßigkeit und kein kontextfreier Knobelblock. FSP3/4-35505 unter Einblick gewinnen35504 betrifft veränderte Sachverhalte/Fragestellungen bei gleichem Zahlenmaterial (S.21/PDF33); dies ist nicht dieselbe Variation wie geänderte Startzahlen bei gleichbleibender Folgenregel. Die Bemerkung bis zu zwei Rechenschritten gehört zum dortigen Sachstrategieblock. Weder dessen Grenze noch sein Operator werden dem Knobel-Wahlbereich entnommen oder zugeordnet.

GS187200 steht über187199 unter Übertragen2064: bekannte Kenntnisse in vergleichbaren Kontexten verwenden. FSP35578/35580 stehen unter Kennen35571: gelernte Kenntnisse und Zusammenhänge. Beide Definitionstabellen S.V/PDF5. Verändern, Vergleichen, Zurückführen und Beschreiben sind Zielhandlungen, keine Ersatzebenen. Die FSP-Blöcke Übertragen35470, Einblick gewinnen37997/38021/35504 und Kennen35439 bleiben getrennt; ihre Ebenen werden nicht auf35571 übertragen. Selbstständiges Beschreiben im gelernten Kontext allein hebt Kennen nicht auf Anwenden oder Problemlösen.

GS2064 nennt bis1000 ausdrücklich. MA-124 nutzt FSP100 ausdrücklich aus35461, MA-132 aus35479. MA-133/134 leiten100 didaktisch aus dem übergreifenden Ziel35415 ab;35571/35578/35580 nennen keine eigene Obergrenze. FSP1/2-37885 nennt20 ausdrücklich; bei38001/38021 wäre20 aus37739 didaktisch abzuleiten. Für beide verglichenen Folgen müssten sämtliche Start-, Zwischen-, End- und Kontrollwerte im gewählten Rahmen liegen; zulässige Startwerte allein genügen nicht. Interne vorzeichenbehaftete Differenzen und Koeffizienten sind keine neu zugelassenen Lernenden-Zahlenräume oder Feinziele. Keine allgemeine Längenobergrenze erfinden; keine Übertragung auf Einheiten oder Dezimalnotation.

Die seitMA-130 offene Anschlussfrage zu187200 wird mit bestätigten Teilanschlüssen und begründeter Grenze geschlossen. MA-124 trägt bekannte gleichschrittige Folgen, MA-133 die begrenzte Auswahl aus vorgegebenen bekannten festen Plus-/Minusregeln, MA-134 bekannte additive bzw. periodische Fortsetzung samt Wegbeschreibung. Neue zulässige Startwerte sind im jeweils gewählten bekannten Fall möglich, ohne eigene neue Karte. Für darüber hinausgehende freie Regelentdeckung und das selbstständige Ermitteln/Begründen einer allgemeinen rekursiven Startwertabhängigkeit ist aus den geprüften Zielblöcken kein hinreichend bestimmter direkter Anschluss freigegeben. Das ist keine Aussage, dass solche Lernprozesse im FSP unmöglich oder unzulässig wären, und kein Nichtanschluss für die ganze GS-Zeile. Die GS-Bemerkungen anspruchsvolle Bildungsregeln, Startzahlen nach Regeln verändern und Fibonacci sind keine drei zusätzlichen Hauptziele; eine allgemeine Formel oder ein Vollständigkeits-/Eindeutigkeitsbeweis wird nicht zur GS-Pflicht hinzuerfunden. Kleinere Zahlenräume oder fehlende Formatnamen begründen die Grenze nicht.

GS3-187201: offene Zahlenmauerfrage zuerst prüfen. Bekannte lokale Summenbeziehung aufMA-126 von mehreren gekoppelten Reihen bei vorgegebener Zielzahl und veränderlichen unteren Werten trennen. FSP1/2-38017/38019 (Anwenden) und38021/38022/38035/38037 (Einblick gewinnen) sowie FSP3/4-35479/35485 (Übertragen) und35571/35577/35578/35580 (Kennen) jeweils in eigener Hierarchie prüfen; beide Bänder, Voraussetzungen, Zahl der Unbekannten und alle Zwischenwerte beachten. Keine allgemeine freie Mauerkonstruktion oder Vollständigkeitsforderung hinzuerfinden. Danach Rechendreiecke und übrige gekoppelte Kettenfragen.187200 nicht erneut als offen zählen: MA-153 bündelt seine begrenzten Anschlüsse und dokumentierten Grenzen.134 Karten,105 stufengleich,29 stufenübergreifend,26 offene Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. App1.451 unverändert; Deutsch abgeschlossen(DE-UZ-052).

Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_153.json.

### MA-153 · Gesicherter Auditnachweis

Auditcommit `1c227f42e8f6b56325ee0c85ecf1774dfa0d5178` auf main bestätigt: sechs Auditdateien und ein interner mathematischer Test. Sieben Prüfskripte bestanden; darunter Zahlenraumprüfung und 11 760 endliche Startvariationsfälle. Beide amtlichen PDFs frisch abgerufen und relevante Ziel-/Bemerkungsspalten visuell geprüft. Eine offene Anschlussfrage mit Teilanschlüssen und Grenzen abgeschlossen: 26 verbleiben. App 1.451, 134 Mathematikkarten und abgeschlossener Deutschbestand unverändert. Kein neuer Browser-/Live-Nachweis erforderlich; die vollständige Browser-Prüflücke ausMA152 bleibt dokumentiert.


## MA-154 · Gekoppelte Summen in der Zahlenmauer

GS3-187201 wird für eine bekannte additive Zahlenmauer mit genau drei Reihen begrenzt zugeordnet: drei untere Felder, zwei mittlere Felder und eine obere Zielzahl. Die beiden äußeren unteren Werte und die Zielzahl sind gegeben; der untere mittlere Wert und beide Werte der mittleren Reihe fehlen. Jeder obere Wert ist die Summe der beiden unmittelbar darunterliegenden benachbarten Werte. Gesucht ist eine gemeinsame zulässige Belegung. FSP3/4-35577/35578/35580 unterKennen35571 trägt die gelernte ausgewählte Knobelstrategie und die Beschreibung des eigenen Wegs. Die Dreireihenform und Vorgabenverteilung sind didaktische Konkretisierungen, kein ausdrücklich vorgeschriebenes FSP3/4-Mauerformat. Die bereits belegte lokale Umkehrbeziehung aufMA-126 wird nicht als vollständiger Nachweis der gekoppelten Beziehungen ausgegeben.

Amtliche Lernzielebenen: GS Übertragen aus2064, bekannte Kenntnisse in vergleichbaren Kontexten verwenden; FSP Kennen aus35571, über gelernte Kenntnisse und Zusammenhänge verfügen (beide Definitionstabellen S.V/PDF5). Finden, Probieren, Zurückführen und Beschreiben sind Zielhandlungen. FSP1/2-Anwenden38017 und Einblick gewinnen38021 sind verschiedene Zielblöcke; kein Übernehmen einer benachbarten Ebene. Das Fehlen eines Wertes macht den Kontext allein noch nicht zu einem unbekannten Kontext im Sinn von Anwenden. GS bis 1 000 ausdrücklich aus2064. FSP bis 100 didaktisch aus dem übergreifenden Bandziel35415 abgeleitet;35571/35577/35578/35580 nennen keine eigene Obergrenze. Die100 aus35479 wird nicht als Zielzeilengrenze des Knobel-Wahlbereichs ausgegeben. Keine vollständige GS-Zieldeckung: Der GS-Bereich oberhalb100 bis1000 und weiterführende Mauer-/Strukturbeziehungen sind nicht abgedeckt. Kleinerer FSP-Zahlenraum allein ist kein Ausschlussgrund.

Nur bei gewähltem FSP-Wahlbereich 2: Zahlenzauberei. Additive Regel, räumliche Paarzuordnung und die ausgewählte dreireihige Struktur sind bekannt. Zwei äußere untere Werte und obere Zielzahl sind gegeben; genau die untere Mitte und die beiden mittleren Felder fehlen. Mindestens eine zulässige Belegung existiert; die Lehrkraft prüft die Vorgaben vorab. FSP verwendet eine verfügbare gelernte Strategie, GS bekannte Kenntnisse im vergleichbaren Kontext. Alle Werte sind nichtnegative ganze Zahlen, auch null ist zulässig. Eine passende Belegung genügt. Die Wahl von drei Reihen ist didaktisch, keine amtliche allgemeine Höhenbegrenzung. Der fehlende untere Mittelwert geht in beide Summen der mittleren Reihe ein. Er darf nicht als zwei unabhängig wählbare Summanden behandelt werden. Die Zielzahl allein genügt nicht zur Kontrolle: Beide unteren Summenbeziehungen und die obere Summenbeziehung müssen gleichzeitig stimmen. Keine freie Regelentdeckung, freie Konstruktion beliebiger Mauern, mehr als drei Reihen, andere Vorgabenverteilung, systematische Startwert-/Zielzahlvariation oder allgemeine Vollständigkeits-/Eindeutigkeits-/Unlösbarkeitsbegründung eingeschlossen. Eine interne Halbierungs-/Paritätsformel ist kein vorgeschriebener Lernendenweg.

GS3-187201: Zahlenmauerrest bündeln und abschließend prüfen. MA-135 trägt die bekannte dreireihige additive Mauer mit vorgegebener Zielzahl und zwei äußeren unteren Werten. Weniger Vorgaben bzw. freie untere Werte, weitere Reihen und Veränderungsbeziehungen jeweils von bereits bekannten lokalen Ergänzungen unterscheiden; FSP1/2-38017/38019 unterAnwenden,38021 unterEinblick gewinnen und FSP3/4-35571/35577/35578/35580 unterKennen sowie35485 unterÜbertragen getrennt. Keine neue Karte allein für andere Höhe; keinen Auftrag zum Finden aller Mauern hinzuerfinden. Danach Rechendreiecke und übrige gekoppelte Kettenfragen.135 Karten,106 stufengleich,29 stufenübergreifend,26 offene Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Deutsch abgeschlossen(DE-UZ-052);187200 geschlossen halten.

Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_154.json.


### MA-154 · Veröffentlichungsnachweis

App 1.452 ist mit Commit `621a7d258eb2bd715b35359c72db6db19c378b4e` auf main veröffentlicht. GitHub Pages-Lauf `46294942265` erfolgreich; die tatsächlich ausgelieferte App stimmt bytegenau mit `index.html` und `dist/index.html` überein (5862118 Bytes; SHA-256 `0caac43897fa153c9c799a083febea6d52138028b8cd497c05a74c6db2a7e316`). Alle sieben Daten-/Scope-/Mathematikprüfungen bestanden. Vollständige lokale Funktionsprüfung aller 135 Mathematikkarten mit nativer Tastaturaktivierung bestanden; gezielter Browserlauf und Lernzielebenenprüfung für 448 Karten / 896 Seiten lokal und live bestanden. Die separate Automatisierungslücke beim Scrollen für Mausklicks besteht fort. Kein vollständiger Maus- oder Barrierefreiheitsnachweis und keine neue vollständige semantische Prüfung aller Bestandskarten. Deutsch bleibt mit DE-UZ-052 abgeschlossen. Fortsetzung: Zahlenmauerrest 187201, danach Rechendreiecke und übrige gekoppelte Kettenfragen; 26 Anschlussfragen bleiben offen.


## MA-155 · Zahlenmauerformen und Prüfgrenzen

MA-155 prüft die übrigen Zahlenmauerformen als zusammenhängenden Audit: Höhe allein ist weder neue Lernzielebene noch amtlich begrenzte neue Kartenkategorie; die konstante Änderung ausMA-132 gilt nicht allgemein für gekoppelte Mauern. Weniger Vorgaben führen häufig zu mehreren zulässigen Belegungen und sind ein positiver Strategie-Kandidat, kein Nichtanschluss wegen fehlender Eindeutigkeit. MA-126 undMA-135 bleiben in ihren bisherigen Grenzen. Die konkrete Erweiterungsprüfung für eine passende dreireihige Mauer mit nur einer äußeren Vorgabe bzw. nur Zielzahl bleibt offen. Keine allgemeine Vollständigkeits- oder Beweisforderung wird der GS-Bemerkung hinzugefügt.

GS187201 gehört über187199 zu Übertragen2064: bekannte Kenntnisse in vergleichbaren Kontexten verwenden. FSP1/2-38019 gehört zu Anwenden38017, während38022/38035/38037 unter Einblick gewinnen38021 stehen. FSP3/4-35577/35578/35580 gehören zu Kennen35571: gelernte Kenntnisse und Zusammenhänge.35485 gehört über35479 zu Übertragen35470. Definitionen jeweils S.V/PDF5 geprüft. Probieren, Finden, Entdecken, Vergleichen, Beschreiben und Kontrollieren sind Zielhandlungen, keine Ersatzebenen. Ein fehlender Wert macht eine bekannte Struktur nicht automatisch zu einem unbekannten Kontext; mehr Reihen allein ändern keine amtliche Ebene.

GS bis1000 ausdrücklich aus2064. FSP3/4-Knobelziel35571 ohne eigene Obergrenze;100 für arithmetische Konkretisierung didaktisch aus übergreifendem35415. FSP1/2-38017/38021 ebenfalls ohne eigene Zahlenraumobergrenze,20 nur didaktisch aus37739;37885 nennt20 ausdrücklich. MA-126 nutzt100 dagegen ausdrücklich aus35479. Alle gegebenen, gesuchten, verworfenen Probe-, Zwischen-, End- und Kontrollwerte müssen im jeweiligen Rahmen bleiben. Bei einer korrekt aufgebauten additiven Mauer aus nichtnegativen ganzen Basiswerten ist jeder Feldwert höchstens die Spitze; diese mathematische Eigenschaft befreit weder falsche Probeversuche noch andere Kontrollrechnungen von der Einzelprüfung. Zulässige einzelne Basiswerte reichen nicht. Kein allgemeines Höhenmaximum aus20/100 ableiten; Null ist erlaubt. Einheiten und Dezimalnotation sind nicht mitgeprüft.

GS3-187201: den noch offenen Zahlenmauerausschnitt mit weniger Vorgaben konkret bearbeiten: bekannte dreireihige additive Struktur, vorgegebene Zielzahl und nur ein äußerer unterer Wert bzw. ausschließlich Zielzahl; eine zulässige Belegung, keine vollständige Lösungsmenge. MA-135 nicht ohne Prüfung erweitern. Die positive FSP3/4-Strategie35571/35577/35578/35580 unter Kennen mit Wahlbereichvoraussetzung bevorzugt prüfen; FSP1/2-38017/38019 unter Anwenden und38021 unter Einblick gewinnen getrennt mitprüfen. Alle Such-, Zwischen- und Kontrollwerte begrenzen. MA-155 klärt Höhen-/Variationsgrenzen, aber gibt keine neue Kartenvariante frei. Danach Rechendreiecke und weitere gekoppelte Ketten. 135 Karten,106 stufengleich,29 stufenübergreifend,26 offene Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Deutsch abgeschlossen;187200 geschlossen halten.

Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_155.json. App1.452 bleibt unverändert; keine neue App-Version in diesem reinen Audit.


## MA-156 · Zahlenmauer mit weniger Vorgaben

MA-135 wird um weniger äußere Vorgaben erweitert: In einer bekannten dreireihigen additiven Mauer mit vorgegebener Zielzahl können beide, nur eines oder keines der äußeren unteren Felder vorgegeben sein. Der gemeinsame Gegenstand bleibt eine passende Belegung aller gekoppelten Summenbeziehungen mit einer bekannten Strategie. FSP3/4-35577/35578/35580 unter Kennen35571 trägt die gelernte Strategie und eigene Wegbeschreibung; die konkrete Vorgabenverteilung ist didaktisch. Mehrdeutigkeit ist kein Nichtanschluss und kein Anlass, alle Lösungen zu verlangen. 

Nur bei gewähltem FSP-Wahlbereich 2: Zahlenzauberei. Additive Regel, räumliche Paarzuordnung und dreireihige Struktur sind bekannt. Die ausgewählte Strategie ist im gelernten FSP-Kontext verfügbar; GS verwendet Bekanntes in vergleichbarem Kontext. Mindestens eine zulässige Belegung existiert; die Lehrkraft prüft Vorgaben und zugelassenen Suchraum vorab. Null ist zulässig, eine zusätzliche Positivitätsbedingung wird nicht erfunden. Bekannte additive Zahlenmauer mit genau drei Reihen: drei untere Felder, zwei mittlere Summen und eine obere Zielzahl. Die Zielzahl ist gegeben; zusätzlich sind entweder beide, genau eines oder keines der beiden äußeren unteren Felder vorgegeben. Die untere Mitte und beide mittleren Felder sind nicht vorgegeben. Die Lehrkraft legt die Vorgabenverteilung vorab fest; Vorgaben werden unverändert beibehalten. Eine passende gemeinsame Belegung aller fehlenden Felder genügt. Mehrere zulässige Belegungen sind gleichwertig; eine einzelne Musterlösung ist dann nicht einzig richtig. 

Der untere Mittelwert ist in beiden mittleren Summen derselbe. Alle drei Summenbeziehungen und sämtliche Vorgaben müssen gleichzeitig stimmen; die Zielzahl allein genügt nicht zur Kontrolle. Keine freie Regelentdeckung, andere Höhe, andere Vorgabenpositionen oder systematische Veränderungsregel eingeschlossen. Keine Forderung nach sämtlichen Lösungen, Eindeutigkeits- oder Unlösbarkeitsbeweis. Allgemeine Halbierungs-, Paritäts- oder Belegungsformeln sind kein vorgeschriebener Lernendenweg. Drei Reihen und die drei Vorgabenvarianten sind didaktisch ausgewählt, keine amtlichen Höhen- oder Formatgrenzen. 

Die Zahlenmauerfrage ausMA-132 ist mit MA-126 (lokaler Umkehrbezug), MA-135 (bekannte dreireihige Mauer, Zielzahl und null/eine/zwei äußere Vorgaben) und den inMA-155 geprüften Höhen-/Variationsgrenzen abgeschlossen. Keine vollständige GS-Zieldeckung: GS-Bereich über100 bis1000, beliebige weitere Höhen/Vorgabenpositionen und allgemeine Variations-/Vollständigkeitsbeweise nicht abgedeckt. Keine ganze Nichtanschlusszeile; nicht gedeckter Umfang ist dokumentierte Grenze, kein erneuter offener Prüfeintrag ohne konkrete zusätzliche Frage.

GS3-187201: Rechendreiecke als nächste eigenständige Anschlussfrage prüfen. Bekannte additive Zuordnung der drei äußeren Paarsummen zu drei inneren Werten; lokale ErgänzungMA-126 von mehreren gekoppelten Unbekannten trennen. FSP3/4-35571/35577/35578/35580 unter Kennen und35485 unter Übertragen35470, FSP1/2-38017/38019 unter Anwenden und38021/38022/38035/38037 unter Einblick gewinnen getrennt prüfen. Konkrete Vorgabenverteilung, Existenz und alle Probe-/Zwischen-/Kontrollwerte begrenzen; keine allgemeine Halbierungsformel oder Eindeutigkeitsforderung hinzuerfinden. Zahlenmauerfrage durchMA154–156 mit begrenzten Anschlüssen und Grenzen geschlossen;187200 geschlossen halten. Danach übrige gekoppelte Kettenfragen.135 Karten,106 stufengleich,29 stufenübergreifend,25 offene Anschlussfragen,15 ganze Nichtanschlüsse,220 Inventurzeilen. Deutsch abgeschlossen.

Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_156.json.


### MA-156 · Veröffentlichungsnachweis

App 1.453 mit Commit `3bf7a178aee6f85f8eece3f4dbdc17e94b9aa484` veröffentlicht; Pages-Lauf `46359398080` erfolgreich. Live-App, index.html und dist/index.html bytegleich: 5863263 Bytes, SHA-256 `93f15a36c5f7d077f4ecc0977bde8a1365926e998f7da4da46eb4a8ee7e67746`. Acht Build-/Daten-/Scope-/Mathematikprüfungen bestanden; Lernzielebenen aller448 Karten/896 Seiten lokal und live geprüft. Keine UI-Codeänderung; gezielter Funktionslauf MA-126/132/135 einschließlich Regressionen lokal und live mit nativer Tastaturaktivierung bestanden. Kein neuer vollständiger135-Karten-Funktionslauf; MA154 bleibt dessen letzter lokaler Nachweis. Breiterer erster lokaler Lauf hing bei unveränderterMA-131 am Zurück-Schritt; gezielter Wiederholungslauf bestanden. Separate Maus-Scroll-Prüflücke bleibt dokumentiert. Kein vollständiger Barrierefreiheitsnachweis oder neuer semantischer Gesamtaudit. Zahlenmauerfrage mit begrenzten Anschlüssen und Grenzen geschlossen;25 Anschlussfragen bleiben offen. Nächster Prüfschritt: gekoppelte Paarsummen im Rechendreieck. Deutsch abgeschlossen.


## MA-157 · Gekoppelte Paarsummen im Rechendreieck

GS3-187201 wird für eine bekannte additive Rechendreiecksstruktur mit drei gegebenen äußeren Paarsummen und drei unbekannten inneren Werten begrenzt zugeordnet. Jeder innere Wert gehört zu genau zwei der drei Paarsummen; alle Beziehungen müssen gleichzeitig stimmen. FSP3/4-35577/35578/35580 unter Kennen35571 trägt eine gelernte ausgewählte Knobelstrategie und die Beschreibung des eigenen Wegs. Die konkrete Struktur und Vorgabenverteilung sind didaktische Konkretisierungen; kein ausdrücklich vorgeschriebenes FSP3/4-Rechendreiecksformat. Die lokale UmkehrbeziehungMA-126 wird nicht als Nachweis für drei gekoppelte Unbekannte ausgegeben.

Amtliche Lernzielebenen: GS Übertragen aus2064, bekannte Kenntnisse in vergleichbaren Kontexten verwenden; FSP Kennen aus35571, gelernte Kenntnisse und Zusammenhänge. Definitionen jeweils S.V/PDF5. Finden, Probieren, Zurückführen und Beschreiben sind Zielhandlungen. FSP1/2-Anwenden38017 und Einblick gewinnen38021 sind getrennte Hauptziele; ihre Ebenen werden nicht auf35571 übertragen. Unbekannte Zahlen in einer bekannten Struktur bedeuten nicht automatisch Anwenden in unbekanntem Kontext.

GS bis 1 000 ausdrücklich aus2064. FSP bis 100 didaktisch aus übergreifendem35415 abgeleitet;35571/35577/35578/35580 nennen keine eigene Obergrenze. Die100 aus35479 ist keine Zielzeilengrenze des Knobel-Wahlbereichs. Keine vollständige GS-Zieldeckung: Werte oberhalb100 bis1000 und weiterführende Struktur-/Variationsanforderungen sind nicht abgedeckt. Der kleinere FSP-Zahlenraum allein ist kein Ausschlussgrund.

Nur bei gewähltem FSP-Wahlbereich 2: Zahlenzauberei. Die additive Paarzuordnung ist bekannt: Jede äußere Zahl bezeichnet die Summe der beiden ihr zugeordneten inneren Werte. Alle drei äußeren Paarsummen sind gegeben; alle drei inneren Werte fehlen. Mindestens eine gemeinsame Belegung mit nichtnegativen ganzen Zahlen existiert; die Lehrkraft prüft dies sowie den zugelassenen Suchraum vorab. Null ist zulässig. FSP verfügt über eine im gelernten Kontext verfügbare Strategie; GS verwendet Bekanntes in vergleichbarem Kontext.

Alle drei Paarsummen müssen gleichzeitig und mit denselben inneren Werten erfüllt sein. Jede einzelne richtige Paarbeziehung reicht allein nicht. Eine passende Belegung und die nachvollziehbare Beschreibung des eigenen Wegs genügen; ein Zufallstreffer allein belegt die Strategie nicht. Eine allgemeine Halbierungsformel, Paritätsprüfung, Vollständigkeits-, Eindeutigkeits- oder Unlösbarkeitsbegründung wird nicht gefordert. Andere Vorgabenverteilungen, unbekannte Rechenregeln, mehr als drei innere Werte und allgemeine Veränderungsbeziehungen bleiben außerhalb dieses Feinziels.

MA-136 klärt eine passende gemeinsame Belegung der drei inneren Werte bei drei gegebenen äußeren Paarsummen einer bekannten additiven Struktur. Weitere Vorgabenverteilungen und konkrete Veränderungsbeziehungen über den lokalen UmkehrbezugMA-126 hinaus bleiben gesondert offen. Allgemeine Formel-/Vollständigkeits-/Eindeutigkeitsforderungen werden nicht als zusätzliche GS-Pflicht erfunden. Keine ganze Nichtanschlusszeile und keine neue Erstzählung187201.

Nächste Priorität nach Nutzerhinweis: GS1/2-Formenblock1803/1804 (Übertragen) mit ausdrücklich genannten Dreieck-, allgemeinem Viereck- und Kreiszeilen erstmalig systematisch inventarisieren und gegen FSP1/2-37821/37832/37836/37844 (Kennen) prüfen; FSP3/4-35451/35521 als Gegenkandidaten mit eigenem Kontext prüfen. Belegte stufengleiche Formanschlüsse integrieren. Keine Grenze20 pauschal auf geometrische Ziele übertragen, Rechteck/Quadrat nicht ungeprüft als vollständig durch Viereck abgedeckt erklären. Frühere fehlende Karten sind keine Nichtanschlüsse. Danach zu187201-Rechendreiecksrest (weitere Vorgaben/Veränderungsbezüge) und gekoppelten Ketten zurückkehren.136 Karten,107 stufengleich,29 stufenübergreifend,25 offene Anschlussfragen im bisherigen Inventar;231 inventarisierte GS-Zeilen (einschließlich11 neu erfasster offener Formen-Zeilen) sind keine vollständige GS-Gesamtinventur. Deutsch abgeschlossen;187200 undZahlenmauerfrage geschlossen halten.

Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_157.json.

MA-157 inventarisiert zusätzlich alle11 Zielzeilen des GS1/2-Formenblocks1803. Sie bleiben ausdrücklich offen und zählen nicht als fachliche Erstprüfung; insgesamt231Inventurzeilen.


MA-157 veröffentlicht: App1.454 mit Commit 5a6a7fd500c4ef872dc75b5b86e87215e749c4b5; [Pages-Lauf 46374802160](https://github.com/geafaellt/LernzielKompass/actions/runs/46374802160) erfolgreich. Ausgelieferte HTML-Datei bytegleich zu index.html und dist/index.html (5875882Bytes; SHA256 e0120bd3be65318c0fa1d8109b3dfdd0ba34af1f35319ab7ba0534a4de06bce2). Sieben Daten-/Fachprüfungen sowie zielgerichtete Browserprüfungen lokal und live bestanden; Lernzielebenen449Karten/898Seiten lokal und live geprüft. Kein vollständiger136-Karten-Funktionstest und keine neue fachliche Gesamtprüfung behauptet; dokumentierte Headless-Zeigergrenze bleibt bestehen. Formen1/2 als nächste Priorität:11 neu inventarisierte Zielzeilen bleiben offen, nicht als Erstprüfung gezählt. Deutsch bleibt abgeschlossen.


## MA-158 · Grundformen Klasse1/2

MA-137 verbindet stufengleich Dreieck, allgemeines Viereck und Kreis für Erkennen, Benennen und Merkmalsvergleich. Amtliche Lernzielebenen: GS Übertragen aus1803; FSP Kennen aus37821. Übertragen meint bekannte Kenntnisse in vergleichbaren Kontexten verwenden; Kennen meint Kenntnisse und Erfahrungen im gelernten Kontext (Definitionen beider Lehrpläne S.V/PDF5). Erkennen, Benennen, Beschreiben, Vergleichen, Sortieren und Darstellen sind konkrete Zielhandlungen, keine Lernzielebenen. Die untergeordneten Inhaltszeilen haben keine eigenen Ebenen.

Vorausgesetzt sind bekannte Grundformen im vertrauten FSP-Umweltkontext und in GS bekannte Merkmale gerader beziehungsweise gekrümmter Begrenzungen. Betrachtet werden eindeutig erkennbare ebene Figuren oder deren eindeutig abgegrenzte ebene Flächenformen; räumliche Körper werden nicht mit ihren Flächen gleichgesetzt. Die GS verknüpft die bekannten Begrenzungsmerkmale mit den ebenen Figuren; FSP nutzt gelernte Formkenntnisse.

Fachspezifischer qualitativer Formenvergleich. Die Zielzeilen nennen keine numerische Obergrenze. Drei beziehungsweise vier Ecken und Seiten sind Formmerkmale, kein Zahlenraum bis3 oder bis4. Keine pauschale Grenze20 oder100 aus arithmetischen Bandzielen übertragen. Keine Längen, Winkelgrade, Flächeninhalte, Umfangsrechnungen oder Genauigkeitsmaße eingeschlossen.

Keine vollständige GS-Zieldeckung: Darstellen und Zeichnen, besondere Eigenschaften von Rechteck und Quadrat, weitere Vielecke, Radius/Durchmesser und der vollständige Fachwortumfang bleiben gesondert zu prüfen. Der gemeinsame Formerfolg belegt nicht das gesamte Hauptziel Übertragen1803. Die bloße Nennung Viereck im FSP belegt nicht sämtliche besonderen Rechteck- und Quadrateigenschaften.

137Karten,108stufengleich,29stufenübergreifend;231Inventurzeilen unverändert.4Formen-Zeilen erstmals begrenzt geprüft,1803 nur Kontext,6Formen-Zeilen noch ungeprüft.25bekannteAnschlussfragen unverändert; Formenrest zusätzlich offen dokumentiert. Keine neue ganze Nichtanschlussentscheidung. Deutsch abgeschlossen.

Formenblock GS1/2 fortsetzen: Darstellen1804 und Zeichnen186984 gegen FSP1/2-37844 unterKennen37821 prüfen; Bemerkungsbeispiele von verbindlichem Ziel trennen und keine konkreten Aufgaben/Hilfsmittel automatisch vorgeben. FSP3/4-35521/35524ff im eigenen Gestalten-Kontext als Gegenkandidaten prüfen. Danach Rechteck186979,Quadrat186980,Vieleck186981,Radius/Durchmesser186991 und Fachbegriffe186992 jeweils einzeln. MA-137 deckt ausschließlich Grundformerkennung/-benennung/-vergleich ab. Anschließend zum Rechendreiecksrest187201 und gekoppelten Ketten zurückkehren. Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_158.json.


MA-158 veröffentlicht: App1.455 mit Commit 7175493367cf85898bb55a608f92199069ada2d2; [Pages-Lauf 46384333690](https://github.com/geafaellt/LernzielKompass/actions/runs/46384333690) erfolgreich. Live-Datei bytegleich zu index.html und dist/index.html (5884507Bytes, SHA256 4db7c2a850fe1822900bdad12d4d7dfc6c59f8a768536f36df70780090ee30d5). Sechs Datenprüfungen, gezielte Browserprüfungen einschließlich neuer Formenkarte bei320/390 sowie Lernzielebenen450Karten/900Seiten lokal und live bestanden. Ein anfänglicher mobiler Textüberlauf durch die Quellenkennungsfolge wurde korrigiert und erfolgreich nachgeprüft; Quellenanker erhalten. Kein vollständiger137-Karten-Funktionstest und keine neue fachliche Gesamtprüfung behauptet. Nächster Schritt: Darstellen/Zeichnen im Formenblock1/2; sechs Formen-Zeilen noch ungeprüft. Deutsch unverändert abgeschlossen.


## MA-159 · Grundformen zeichnerisch darstellen

MA-138 ergänzt den stufengleichen zeichnerischen Grundformausschnitt GS/FSP1/2. Amtliche Lernzielebenen: GS Übertragen aus1803, FSP Kennen aus37821. Übertragen bezeichnet bekannte Kenntnisse in vergleichbaren Kontexten; Kennen gelernte Kenntnisse und typische Anwendungsmuster (Definitionen beider Lehrpläne S.V/PDF5). Darstellen und Zeichnen sind Zielhandlungen und keine zusätzlichen Lernzielebenen. Zeichnen ist im FSP ein Bemerkungsbeispiel zu37844, keine eigenständige Hauptzielzeile.

Vorausgesetzt sind bekannte Dreieck-, Viereck- und Kreisvorstellungen sowie eine vertraute zeichnerische Darstellungsweise im FSP-Kontext. Die Lehrkraft legt die konkrete Grundform und den zulässigen Unterstützungsrahmen fest. GS verwendet Kenntnisse der Begrenzung durch Linien in einem vergleichbaren Figurenkontext; FSP stellt eine gelernte Grundform dar.

Fachspezifisch: qualitative zeichnerische Formdarstellung. GS186984 und FSP37844 nennen keine numerische Obergrenze. Drei beziehungsweise vier Seiten/Ecken sind Formmerkmale, keine Zahlenraumgrenze. Keine20/100-Grenze aus arithmetischen Zielen übertragen. Keine Längenwerte, Winkelgrade, Radiusmaße, Umfangs- oder Flächenrechnungen und keine erfundene numerische Zeichentoleranz.

Keine vollständige GS-Zieldeckung: Der Anschluss umfasst nur eine als Dreieck, Viereck oder Kreis erkennbare zeichnerische Grundform. Besondere Dreiecks- oder Viereckseigenschaften, weitere Vielecke, maßhaltige Konstruktionen, bestimmte Zeichenverfahren, Radius/Durchmesser, Muster und Ornamente sowie andere Darstellungsformen sind nicht eingeschlossen. Der zeichnerische Teilerfolg belegt nicht das gesamte Hauptziel Übertragen1803.

Gestalten35521→35524 mit35527 Darstellen von Rechtecken/Quadraten und35529 Darstellen von Kreisen mit dem Zirkel ist ein positiver, aber stufenübergreifender Kandidat für speziellere Anforderungen.35529 enthält Radius/Durchmesser als Bemerkung und passiven Wortschatz; bleibt im Folgepaket ausdrücklich offen.35535 betrifft Muster/Fantasiebilder statt einer einzelnen Grundform. Fehlende Stufengleichheit allein ist kein Nichtanschluss.

138Karten,109stufengleich,29stufenübergreifend;231Inventurzeilen. Eine neue Erstprüfung186984, vier bestehende Formen-Zeilen erneut geprüft,1803 nur Kontext.5Formenzeilen ungeprüft;25bisherigeAnschlussfragen unverändert. Deutsch abgeschlossen.

Formenblock GS1/2 fortsetzen: Rechteck186979 undQuadrat186980 hinsichtlich besonderer Merkmale und Darstellen gegen FSP1/2-37832/37836/37844 sowie FSP3/4-35521/35524/35525/35526/35527 einzeln prüfen. Stufengleiche Grundformzuordnung nicht mit besonderen Eigenschaften gleichsetzen; Gestalten35521 nur im eigenen Kontext. Danach Vieleck186981,Radius/Durchmesser186991 (FSP3/4-35529 ausdrücklich mitprüfen) und Fachbegriffe186992; verbleibende Darstellungs-/Zeichenverfahren186984 abgrenzen. Anschließend Rechendreiecksrest187201 und gekoppelte Ketten. Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_159.json.


MA-159 veröffentlicht: App1.456 mit Commit 6127b6eff677511b22ab844b368dd1a7f82f51cc; [Pages-Lauf 46402461709](https://github.com/geafaellt/LernzielKompass/actions/runs/46402461709) erfolgreich. Live-Datei bytegleich zu index.html und dist/index.html (5892335Bytes, SHA256 8aa8283cec52a6e2946babb90209d10ae816de5ad4f372765b7eac90397cfde7). Sechs Datenprüfungen, gezielte Browserprüfungen samt MA-138 bei320/390 und Lernzielebenen451Karten/902Seiten lokal und live bestanden. Kein vollständiger138-Karten-Funktionstest und keine neue fachliche Gesamtprüfung behauptet. Nächster Schritt: Rechteck/Quadrat in GS1/2 gegen beide FSP-Bänder; fünf Formen-Zeilen noch ungeprüft. Deutsch unverändert abgeschlossen.


## MA-160 · Rechteck und Quadrat

MA139 Merkmalsvergleich undMA140 Formdarstellung verbinden GS1/2 mit FSP3/4. Amtliche Lernzielebenen: GS Übertragen aus1803, FSP Gestalten aus35521. Übertragen betrifft bekannte Kenntnisse in vergleichbaren Kontexten. Gestalten bezeichnet selbstständiges Planen, Durchführen und Kontrollieren auf der Grundlage komplexer Kenntnisse (Definitionen beider Pläne S.V/PDF5). Die hier geprüften Unterziele sind nur begrenzte Beiträge zum Hauptziel; sie belegen nicht dessen vollständige Erfüllung. Vergleichen, Benennen, Erkennen, Darstellen und Zeichnen bleiben Zielhandlungen, keine Ersatzebenen.

Stufenübergreifend: GS1/2 → FSP3/4. FSP1/2-37832/37836/37844 belegt Vierecke, Merkmalsvergleich und Darstellung im Grundformkontext; diese positive Basis bleibt aufMA-137/138 erhalten. Rechteck und Quadrat als besondere Vierecke mit rechten Winkeln und spezifischen Seitenbeziehungen sind dort nicht ausdrücklich ausdifferenziert. Dafür werden die konkreten FSP3/4-Zeilen35524/35525/35526/35527 im Gestalten-Kontext gewählt. Kein Ausschluss allein wegen Zahlenraum oder Stufenband.

Vorausgesetzt sind ein gesicherter Vierecksbegriff, die Zuordnung benachbarter und gegenüberliegender Seiten sowie bekannte Vorstellungen von gleicher Länge und rechtem Winkel. FSP bezieht die Figuren auf Gestaltungselemente; eine eigenständige vollständige Fantasieform ist kein Erfolgskriterium dieses Teilanschlusses.

Fachspezifisch: qualitative Seiten- und Winkelbeziehungen von Rechteck und Quadrat. Keine numerische Obergrenze in diesen Zielzeilen; vier Seiten/Ecken ist ein Formmerkmal und kein Zahlenraum. Keine pauschale20/100-Grenze. Keine numerischen Längen, Winkelgrade, Flächen- oder Umfangswerte; keine erfundene Mess- oder Zeichentoleranz.

Rechtecke haben vier gerade Seiten und vier rechte Winkel; gegenüberliegende Seiten sind gleich lang. Beim Quadrat sind zusätzlich alle vier Seiten gleich lang. Ein Quadrat bleibt ein besonderes Rechteck; beide Bezeichnungen dürfen für dieselbe passende Figur zutreffen. Ein nicht quadratisches Rechteck muss nicht vier gleich lange Seiten haben. Farbe, Größe und Lage allein entscheiden nicht über die Figurenart.

Keine vollständige GS-Zieldeckung und kein vollständiger Nachweis von Gestalten35521. Weitere Vielecke, Radius/Durchmesser, systematische Beweise, vollständige Vierecksklassifikation, numerische Maße und bestimmte Konstruktionsverfahren sind nicht eingeschlossen.

140Karten,109stufengleich,31stufenübergreifend;231Inventurzeilen. Zwei neue Erstprüfungen,3Formenzeilen noch ungeprüft;25bekannteAnschlussfragen unverändert. Deutsch abgeschlossen.

GS1/2 Vieleck186981 gegen beide FSP-Bänder prüfen; Grundform-Viereck nicht pauschal auf beliebige Vielecke erweitern. Danach Radius/Durchmesser186991 ausdrücklich gegen FSP3/4-35529 unterGestalten35521 samt passivem Wortschatz prüfen,anschließend Fachbegriffe186992 und restliche Zeichen-/Darstellungsverfahren186984 abgrenzen. MA139/140 klären Rechteck/Quadrat begrenzt stufenübergreifend;keine erneute Erstzählung. Danach Rechendreiecksrest187201 und gekoppelte Ketten. Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_160.json.


MA-160 veröffentlicht und live geprüft: App1.457, Commit 5dba1ab6b91e551efd10bcb2268cf0a8bf2ddc88. [GitHub Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/46423422715). Die ausgelieferte HTML-Datei stimmt bytegenau mit Root und Dist überein (SHA256 04a5ddf02e9533fd2ccccdb877a201d8035ee9c6f202c0511643fcf779e1cd27). Sechs Daten-/Regelprüfungen sowie gezielte Formen-/Regressionskarten und Lernzielebenen453Karten/906Seiten lokal und live bestanden, einschließlich Mobil320/390 und Erhalt eigener Lehrkraftentwürfe. Keine UI-Codeänderung, kein neuer vollständiger140Karten-Funktionslauf, keine neue PDF-Bildprüfung. Native Tastaturaktivierung; separate Zeiger-/Scroll-Prüflücke bleibt offen. Deutsch bleibt abgeschlossen. Nächster Prüfpunkt: Vieleck186981, danach Radius/Durchmesser und Fachbegriffe; Gesamtprüfung Mathematik weiterhin unvollständig.


## MA-161 · Vieleck: Begriffsdeckung und Darstellungsfrage

Kein hinreichender direkter Beleg für einen eigenständigen allgemeinen Vieleckbegriff oder die systematische Benennung/Klassifikation weiterer Vielecke in den geprüften FSP-Bändern. Das ist eine auf diesen Inhaltsaspekt begrenzte Entscheidung, kein ganzer Zeilen-Nichtanschluss. Dreiecke und Vierecke sind mathematisch Vielecke; die bereits belegten Teilklassen aufMA137/138 und Rechteck/Quadrat aufMA139/140 bleiben positiv. Diese Einschlussbeziehung allein belegt weder die curriculare Verallgemeinerung noch weitere Vieleckarten; keine zusätzliche Kartenreferenz oder Doppelzählung daraus.

Der stufengleiche FSP1/2-Kandidat Gestalten37981→Freihandzeichnen37982 ist breiter als die ausdrücklich genannten Grundformen. Deshalb nicht allein wegen fehlendem Wort Vieleck ablehnen. Offen bleibt, ob eine konkret begrenzte polygonale Fantasieform als didaktischer Darstellungsanschluss an GS186981/186984 belegbar ist, ohne den allgemeinen Vieleckbegriff, alle Seitenanzahlen oder das vollständige Gestalten-Hauptziel zu behaupten. Auch35521/35535 im Band3/4 und37984/38011/38015 im jeweiligen Musterkontext gegenprüfen. Ein Muster aus Grundformen ist nicht automatisch eine als einheitliches Vieleck erkannte Außenkontur.

GS Vieleck186981 ist eine Inhaltszeile unter1804 und Hauptziel Übertragen1803, keine eigene Lernzielebene. FSP1/2: Kennen37821 für Grundformen37832/37836/37844; Gestalten37981 für Freihandzeichnen37982 und Muster37984; Anwenden38011 für den Wahlbereich Muster38014/38015. FSP3/4: Gestalten35521 für35524–35535. Definitionen beider Lehrpläne S.V: Kennen im gelernten, Übertragen im vergleichbaren, Anwenden durch Abstraktion/Transfer im unbekannten Kontext; Gestalten umfasst selbstständiges Planen, Durchführen, Kontrollieren auf komplexer Wissensgrundlage. Vergleichen, Benennen, Darstellen und Freihandzeichnen sind Zielhandlungen, keine Ersatzebenen.

140Karten unverändert,231Inventurzeilen. Eine erste Teilprüfung, kein vollständiger Zeilenabschluss; zwei weitere Formen-Zeilen ungeprüft.26offeneAnschlussfragen nach expliziter Aufnahme des bereits offenen Vieleck-Darstellungsrests. Keine neue App-Version;Deutsch abgeschlossen.

GS1/2 Vieleck186981 gezielt für den offenen Darstellungsaspekt fortsetzen: FSP1/2 Gestalten37981 mit Freihandzeichnen37982 sowie37984/38011/38015 gegen FSP3/4 Gestalten35521/35535 prüfen. Konkrete polygonale Fantasieform, allgemeiner Vieleckbegriff und zusammengesetztes Muster getrennt halten; keine Ablehnung nur wegen fehlender ausdrücklicher Figurenbezeichnung. MA161 entscheidet nur die allgemeine Begriffs-/Klassifikationsdeckung ohne hinreichenden direkten Beleg. Danach Radius/Durchmesser186991 gegen35529 samt passivem Wortschatz, dann Fachbegriffe186992 und übrige Zeichenverfahren186984. Keine erneute Erstzählung186981; Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_161.json.


MA-161 Audit auf main gesichert: 6ab1580b92fe9cd9c5d1b8c60dadc776c7c04b6b. Drei Daten-/Regelprüfungen und Integritätsvergleich bestanden. App1.457,140Karten und Deutsch unverändert; keine neue App-Version oder Browser-/Live-Prüfung. Vieleck-Darstellungsfrage bleibt ausdrücklich offen, keine neue Karte und kein vollständiger Zeilenabschluss. Nachweis: review_batch_161.json.


## MA-162 · Polygonale Fantasieform freihändig darstellen

MA-141 bestätigt eine begrenzte polygonale Freihanddarstellung als didaktische Konkretisierung von FSP1/2 Gestalten37981/Freihandzeichnen37982 gegenüber GS1/2 Vieleck186981/Zeichnen186984. Didaktisch ausgewählt ist eine einzelne geschlossene, aus geraden Seiten bestehende Fantasieform ohne Selbstüberschneidung. Diese polygonale Auswahl konkretisiert den breiteren FSP-Gestaltungs- und Freihandzeichenbezug; der FSP-Lehrplan nennt hier weder Vieleck als eigenen Begriff noch eine feste Seitenzahl. Die konkrete Form und ihr Anspruch werden vor der Planung festgelegt. Eine Zusammensetzung mehrerer Grundformen ist nur dann derselbe Gegenstand, wenn tatsächlich eine einzelne geschlossene polygonale Außenkontur betrachtet wird; ein beliebiges Muster genügt nicht. Keine vollständige GS-Zieldeckung: allgemeiner Vieleckbegriff, Benennung oder Klassifikation beliebiger Vieleckarten, vollständiger Fachwortumfang, maßhaltige Konstruktionen, feste Längen/Winkel, Regelmäßigkeit und geometrische Beweise sind nicht eingeschlossen. FSP muss die Form nicht mit einem Vieleck-Fachnamen benennen. Der erkennbare Formenoutput allein beweist weder selbstständige Gesamtplanung noch die vollständige Lernzielebene Gestalten.

Amtliche Lernzielebenen: GS Übertragen aus dem Hauptziel zu linearen und ebenen Figuren; FSP Gestalten aus dem Hauptziel zu Fantasieformen in der Ebene. Übertragen meint bekannte Kenntnisse in vergleichbaren Kontexten verwenden. Gestalten umfasst selbstständiges Planen, Durchführen und Kontrollieren auf der Grundlage komplexer Kenntnisse (Definitionen beider Lehrpläne S. V/PDF 5). Zeichnen und Freihandzeichnen sind Zielhandlungen, keine Lernzielebenen. Die begrenzte Formdarstellung belegt nicht das gesamte Hauptziel Gestalten oder Übertragen.

Vorausgesetzt sind bekannte gerade und gekrümmte Begrenzungen, ein Verständnis von geschlossener Kontur sowie eine verfügbare freihändige Darstellungsweise. Der FSP-Bezug bleibt eine eigene Fantasieform innerhalb des vereinbarten Formrahmens; bloßes Nachzeichnen einer fremden Vorlage wird nicht als vollständiges Gestalten ausgegeben.

Fachspezifischer qualitativer Geltungsbereich: eine konkret festgelegte polygonale Form. Keine numerische Obergrenze für Seiten- oder Eckenzahl, Längen oder Winkel in den Zielzeilen belegt. Keine arithmetische Grenze bis 20 oder 100 übertragen. Geschlossenheit, erkennbare gerade Seiten und fehlende Selbstüberschneidung sind didaktische Formkriterien; keine erfundene numerische Zeichentoleranz. Größe, Lage und konkrete Seitenzahl sind im ausgewählten Formrahmen festzulegen, keine allgemeine Leistungsforderung für beliebig viele Seiten.

141Karten,110stufengleich/31stufenübergreifend;231Inventurzeilen. Keine neue Erstzählung,25offeneAnschlussfragen. ZweiFormen-Zeilen noch ungeprüft. Deutsch abgeschlossen.

GS1/2 Radius/Durchmesser186991 gegen beide FSP-Bänder prüfen, insbesondere FSP3/4 Gestalten35521→35524→35529 samt Bemerkung Beziehung zwischen Radius und Durchmesser und nur passivem Wortschatz. Inhaltsbeziehung, Fachwortgebrauch und Zirkelverfahren getrennt halten; keine numerischen Längen oder Obergrenzen erfinden. Danach Fachbegriffe186992 und übrige Zeichen-/Darstellungsverfahren186984. MA141 klärt den ausgewählten polygonalen Freihandausschnitt stufengleich; Vieleckfrage ausMA161 geschlossen, allgemeine Begriffsdeckung bleibt dokumentierte Grenze. Anschließend Rechendreiecksrest187201 und gekoppelte Ketten; Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_162.json.


MA-162 veröffentlicht und live geprüft: App1.458, Commit 9f24dd33f74b8c5c72e55026c07c0a79f27983e7. [GitHub Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/46596121483). Die ausgelieferte HTML-Datei stimmt bytegenau mit Root und Dist überein (SHA256 0422db75f4d6477ea8ab2268304f7c7b1268c3af5f48219bfaf5825266d3b436). Sechs Daten-/Regelprüfungen sowie gezielte Formen-/Regressionskarten und Lernzielebenen454Karten/908Seiten lokal und live bestanden, einschließlich Mobil320/390 und Erhalt eigener Lehrkraftentwürfe. Keine UI-Codeänderung, kein neuer vollständiger141Karten-Funktionslauf, keine neue PDF-Bildprüfung. Native Tastaturaktivierung; separate Zeiger-/Scroll-Prüflücke bleibt offen. Deutsch bleibt abgeschlossen. Nächster Prüfpunkt: Radius/Durchmesser186991, danach Fachbegriffe und übrige Zeichenverfahren; Gesamtprüfung Mathematik weiterhin unvollständig.


## MA-163 · Radius und Durchmesser

Stufenübergreifend: GS 1/2 → FSP 3/4. FSP 1/2 nennt Kreis als Grundform und dessen Darstellung sowie Freihandzeichnen von Fantasieformen, aber keine ausdrückliche Radius-Durchmesser-Beziehung. Diese positive Grundformbasis bleibt auf MA-137/138 erhalten; die engere Beziehung ist in der FSP-Bemerkung zu Kreisgestaltung im Band 3/4 belegt. Kein Ausschluss wegen unterschiedlicher Zahlenräume.

Amtliche Lernzielebenen: GS Übertragen aus dem Hauptziel zu linearen und ebenen Figuren; FSP Gestalten aus dem Hauptziel zu Fantasieformen. Übertragen betrifft bekannte Kenntnisse in vergleichbaren Kontexten. Gestalten umfasst selbstständiges Planen, Durchführen und Kontrollieren auf komplexer Wissensgrundlage (Definitionen beider Lehrpläne S. V/PDF 5). Die Beziehung zwischen Radius und Durchmesser ist keine eigene FSP-Hauptzielzeile: Sie steht in der Bemerkung zum Darstellen von Kreisen mit dem Zirkel. Zeigen, Zuordnen, Darstellen, Verdoppeln und Halbieren sind keine Ersatzangaben für Lernzielebenen. Dieser Ausschnitt belegt nicht das gesamte Übertragen- oder Gestalten-Hauptziel.

Didaktisch konkretisiert wird die Beziehung an einem einzelnen Kreis: Ein Durchmesser verläuft durch den Mittelpunkt und verbindet zwei gegenüberliegende Punkte der Kreislinie. Der Mittelpunkt teilt ihn in zwei gleich lange Radien; seine Länge ist doppelt so groß wie die eines Radius desselben Kreises. Ein Radius verbindet Mittelpunkt und Kreislinie. Eine beliebige Sehne ohne Mittelpunktdurchgang ist kein Durchmesser; eine Strecke zu einem inneren Punkt ist nicht der vollständige Radius. Verglichen werden Strecken desselben Kreises, nicht verschiedener Kreisgrößen.

FSP verwendet Radius und Durchmesser nur als passiven Wortschatz. Das Verstehen genannter Begriffe und der Beziehung darf durch passende Zuordnung erkennbar werden; selbstständiges Aussprechen, schriftliches Benennen, Definitionen und die Zeichen r/d/M werden hier nicht verlangt. Die GS-Fachwortzeile wird gesondert geprüft und nicht über diesen begrenzten Inhaltsanschluss als vollständig abgedeckt ausgegeben.

Vorausgesetzt sind eine bekannte Kreisvorstellung, ein erkennbarer Mittelpunkt, gerade Strecken und die anschauliche Beziehung ganz/halb beziehungsweise doppelt. Der FSP-Bezug bleibt im Kontext der Kreisgestaltung; die Teilkarte prüft die in der Bemerkung genannte Beziehung, nicht die Beherrschung des gesamten Zeichenverfahrens.

Fachspezifisch: geometrische Längenbeziehung innerhalb desselben Kreises ohne numerische Längenangaben. Keine Obergrenze für Radius oder Durchmesser und keine bestimmte Maßeinheit in diesen Zielzeilen belegt. Der Faktor zwei beschreibt das Verhältnis, keinen Zahlenraum. Keine arithmetischen Grenzen bis 20 oder 100, keine Zentimeter-, Dezimal- oder Umrechnungsanforderungen und keine Mess-/Zeichentoleranz erfinden. Konkrete Kreisgröße und Darstellung sind didaktisch festzulegen. Ein entarteter Kreis mit Radius null ist nicht der ausgewählte Formgegenstand.

Keine vollständige GS-Zieldeckung: aktiver Fachwort- und Symbolgebrauch, numerische Radius-/Durchmesserberechnungen, Maßeinheiten, maßhaltige Konstruktionen, Umfang oder Flächeninhalt, allgemeine Beweise und selbstständige vollständige Gestaltung sind nicht eingeschlossen. Das FSP-Zeichenverfahren bleibt als Quellenkontext sichtbar, wird durch diese Beziehungskarte aber nicht vollständig geprüft.

142Karten,110stufengleich/32stufenübergreifend;231Inventurzeilen,eine erste begrenzte Zeilenprüfung;25offeneAnschlussfragen. EineFormen-Zeile ungeprüft. Deutsch abgeschlossen.

GS1/2 Fachbegriffe186992 einzeln gegen beide FSP-Bänder prüfen: Grundformnamen und Merkmale auf37832/37836, besondere Formen35524/35525/35526, Radius/Durchmesser35529 ausdrücklich nur passiver Wortschatz. Aktiven Fachwortgebrauch, Zeichen M/r/d und bloßes Inhaltsverständnis getrennt entscheiden;MA142 ist kein vollständiger Fachwortanschluss. Danach restliche Zeichenverfahren186984 einschließlich Kreis/Zirkel gezielt prüfen und Formenblock-Rest bilanziert sichern. Anschließend Rechendreiecksrest187201 und gekoppelte Ketten;Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_163.json.


MA-163 veröffentlicht und live geprüft: App1.459, Commit b79939004f3ee5d278aa0c33b0e0a29a5c698f53. [GitHub Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/46598933345). Die ausgelieferte HTML-Datei stimmt bytegenau mit Root und Dist überein (SHA256 dc033f7d7781287d6aa40486a25ac42eb0bf31a900d4176abde98d5fd0292099). Sechs Daten-/Regelprüfungen sowie gezielte Formen-/Regressionskarten und Lernzielebenen455Karten/910Seiten lokal und live bestanden, einschließlich Mobil320/390, passivem FSP-Wortschatz und Erhalt eigener Lehrkraftentwürfe. Keine UI-Codeänderung, kein neuer vollständiger142Karten-Funktionslauf, keine neue PDF-Bildprüfung. Native Tastaturaktivierung; separate Zeiger-/Scroll-Prüflücke bleibt offen. Deutsch bleibt abgeschlossen. Nächster Prüfpunkt: Fachbegriffe186992, danach übrige Zeichenverfahren; Gesamtprüfung Mathematik weiterhin unvollständig.


## MA-164 · Fachbegriffe ebener Figuren

Fachwortausschnitt der GS-Liste: Dreieck, Viereck, Kreis sowie Seite und Ecke im konkreten Grundformvergleich. FSP nennt das Benennen der Figuren und Merkmale; Ecken und Seiten sind in der Bemerkung aufgeführt. Die fachlich passenden Wörter im Merkmalsvergleich sind didaktisch konkretisiert, keine zusätzliche allgemeine Vokabel-, Definitions- oder Rechtschreibprüfung.

Fachwortausschnitt der GS-Liste: Rechteck und Quadrat beim Benennen und Vergleichen ihrer Merkmale. FSP nennt diese Figuren im Gestaltungskontext und verlangt das Benennen ihrer Merkmale. Die passende Verwendung der beiden Formnamen wird dabei didaktisch konkretisiert; es gibt hier keine eigenständige FSP-Fachwortliste und keine zusätzliche Definitions- oder Rechtschreibprüfung.

Keine vollständige GS-Fachwortdeckung. Für Figur, Fläche, Vieleck und Mittelpunkt einschließlich M ist in den geprüften FSP-Zeilen kein hinreichend bestimmter eigenständiger aktiver Fachwortanschluss bestätigt. Eine Benennung im Lehrplantext oder ein Gestaltungsinhalt allein ist kein Nachweis eines aktiven Wortschatzziels. Radius und Durchmesser sind in FSP ausdrücklich nur passiver Wortschatz; aktives Benennen und die Zeichen r/d sind dadurch nicht gedeckt. Das verbietet keine didaktische Verwendung dieser Wörter, bestätigt sie aber nicht automatisch als vollständigen curricularen Anschluss.

GS-Lernzielebene Übertragen1803 unverändert;186992 ist untergeordnete Fachwort-Zielzeile, Verwenden keine zusätzliche Lernzielebene. FSP1/2 Kennen37821 gilt für37832/37836; FSP3/4 Gestalten35521 für35524/35525/35526/35529. Definitionen: Kennen im gelernten Kontext, Übertragen in vergleichbaren Kontexten, Gestalten selbstständig planen/durchführen/kontrollieren auf komplexer Wissensgrundlage. Benennen/Vergleichen bleiben Zielhandlungen. Passiver Wortschatz ist eine sprachliche Begrenzung, keine Lernzielebene.35456 ist eine nominale eigene Hauptzeile ohne eigenen Operator; kein Anwenden aus benachbartem35451 ausleihen.

142Karten unverändert;zweiBestandskarten präzisiert.231Inventurzeilen,eine erste Zeilenprüfung mit13Begriffsentscheidungen.7aktive Teilanschlüsse,6Begriffe ohne hinreichenden aktiven Direktanschluss;keine ganze Nichtanschlusszeile.25offeneAnschlussfragen;keine ungeprüfte Formen-Inventurzeile mehr,aber Verfahrens-/Hauptzielrest offen. Deutsch abgeschlossen.

GS1/2 restliche Zeichen-/Darstellungsverfahren186984 gezielt gegen beide FSP-Bänder prüfen, insbesondere Kreis/Zirkel mit35529 unterGestalten35521. Verfahrensziel von Radius-Durchmesser-Bemerkung und passivem Wortschatz trennen; MA138 belegt nur erkennbare Grundformzeichnung,MA142 nur Beziehung. Danach Formenblock1803 mit11Inventurzeilen und verbleibenden Grenzen zusammenführen; nicht jede Teildeckung als vollständiges Übertragen ausgeben. Anschließend Rechendreiecksrest187201 und gekoppelte Ketten. Fachwortzeile186992 inMA164 einmalig mit13Einzelbegriffen geprüft; keine neue Erstzählung. Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_164.json.


MA-164 veröffentlicht und live geprüft: App1.460, Commit d441b1c9f0241aebd3b32fe3be8a92c6e66198e2. [GitHub Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/46644603098). Ausgelieferte HTML-Datei bytegleich zu Root und Dist (5935623 Bytes; SHA256 77fe22c789d3714c70795520ea021b83a50e222c34f5a5ac6d346771bea565f9). Sechs Daten-/Regelprüfungen, gezielte Karten-/Mobilprüfungen und Lernzielebenen455Karten/910Seiten lokal und live bestanden. 13Begriffsentscheidungen als eine Erstprüfung;7begrenzte aktive Teilanschlüsse,6Begriffe ohne hinreichenden aktiven Direktanschluss. Keine ganze Nichtanschlusszeile.142Karten erhalten, nurMA137/139 präzisiert. Keine UI-Codeänderung, kein neuer vollständiger142Karten-Funktionslauf, keine neue PDF-Bildprüfung; separate Zeiger-/Scroll-Prüflücke bleibt offen. Deutsch bleibt abgeschlossen. Nächster Prüfpunkt: Zeichenverfahren186984, danach Hauptzielrest1803; Gesamtprüfung Mathematik weiterhin unvollständig.


## MA-165 · Kreiszeichnen als Verfahrensanschluss

Stufenübergreifender Anschluss GS1/2 → FSP3/4. FSP1/2 nennt Kreisgrundform und zeichnerisches Darstellen unter Kennen37821 sowie Freihandzeichnen und Umgang mit Lineal/Schablone unter Gestalten37981. Diese positiven stufengleichen Bezüge belegen noch kein ausdrücklich ausgewiesenes Zirkelverfahren. FSP3/4 nennt das Verfahren in35529 unmittelbar. Kein Ausschluss wegen unterschiedlicher Zahlenräume.

Amtliche Lernzielebenen: GS Übertragen aus1803; FSP Gestalten aus35521. Übertragen bedeutet bekannte Kenntnisse und Verfahren in vergleichbaren Kontexten verwenden. Gestalten umfasst selbstständiges Planen, Durchführen und Kontrollieren auf komplexer Wissensgrundlage sowie neue Folgerungen (Definitionstabellen beider Lehrpläne). Zeichnen und Darstellen sind Zielhandlungen, keine zusätzlichen Lernzielebenen. Das begrenzte Verfahrensziel belegt nicht das gesamte Hauptziel Übertragen oder Gestalten.

Ein einzelner Kreis als Bestandteil des FSP-Gestaltungskontexts wird entsprechend dem ausdrücklich genannten Zirkelverfahren dargestellt. Festbleibender Mittelpunkt und gleichbleibende Öffnung sowie eine geschlossene Kreislinie konkretisieren den Verfahrenserfolg didaktisch. Eine nur rund aussehende Freihandzeichnung belegt diesen Verfahrensausschnitt noch nicht. Die Kreislinie allein belegt auch keine vollständige selbstständige Fantasiegestaltung.

Vorausgesetzt sind eine bekannte Kreisvorstellung und individuell verfügbare motorische Voraussetzungen für das ausgewählte Verfahren. Die Lehrkraft legt Größe, Lage und Unterstützungsrahmen fest. Unterstützte Ausführung ist transparent zu dokumentieren; eine durch fremde Führung entstandene Kreislinie belegt nicht automatisch eigene Verfahrenskompetenz. Der Gestaltungskontext bleibt erhalten; ein vollständiges Ornament ist kein Erfolgskriterium dieser Teilkarte.

Fachspezifisch: qualitative Kreiszeichnung mit festbleibendem Mittelpunkt und gleichbleibendem Abstand zur Kreislinie. Keine Obergrenze für Radius, Durchmesser oder Zeichnungsgröße und keine Maßeinheit in diesen Zielzeilen belegt. Keine arithmetischen Grenzen bis20 oder100, keine numerischen Längen oder Mess-/Zeichentoleranzen ergänzen. Größe und Lage werden didaktisch festgelegt; ein entarteter Kreis mit Radius null ist nicht der ausgewählte Gegenstand.

Keine vollständige GS-Zieldeckung: weitere Figuren und Zeichenverfahren, maßhaltiges Zeichnen nach numerischen Vorgaben, Kreisornamente, Umfang/Flächeninhalt, geometrische Beweise und vollständige selbstständige Gestaltung sind nicht eingeschlossen. Die Radius-Durchmesser-Beziehung bleibt aufMA-142 gesondert. Im FSP bleiben Radius und Durchmesser passiver Wortschatz; aktives Benennen, Definitionen und Zeichen M/r/d sind keine Erfolgskriterien dieses Anschlusses.

Die Nennung des Zirkels gibt den amtlichen Verfahrensinhalt wieder. Sie ist keine automatisch befüllte Hilfsmittel- oder Aufgabenempfehlung. Aufgaben, weitere Lernhandlungen und Hilfsmittel bleiben Lehrkraftentscheidung. Eigene Freitexte sind nicht automatisch fachlich validiert.

143Karten,110stufengleich/33stufenübergreifend;231Inventurzeilen,keine neue Erstzählung;25Anschlussfragen. Deutsch abgeschlossen.

GS1/2 Zeichenrest186984: Lineal, Geometrieschablone und Geometriedreieck gegen FSP1/2 Gestalten37981/37983 und Kennen37821/37844 sowie FSP3/4 Gestalten35521/35527/35535 prüfen. MA143 klärt den begrenzten Zirkel-Verfahrensausschnitt, MA138 die Grundformzeichnung undMA142 die Radius-Durchmesser-Beziehung. Danach Formenblock1803 mit11Inventurzeilen bilanzieren; keine vollständige Hauptzieldeckung aus Teilkarten ableiten. Anschließend Rechendreiecksrest187201 und gekoppelte Ketten; Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_165.json.


MA-165 veröffentlicht und live geprüft: App1.461, Commit d9ba8845ff7ba8361cf287b188ed29184bfe58f6. [GitHub Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/46714388078). Ausgelieferte HTML-Datei bytegleich zu Root/Dist (5943796 Bytes; SHA256 30463903fc5f843eb23b1fe3a9882bdc178097729b3d2172eefd458d3d8bf825). Sechs Daten-/Regelprüfungen, gezielte Karten-/Mobilprüfungen und Lernzielebenen456Karten/912Seiten lokal/live bestanden.143Karten,110stufengleich/33stufenübergreifend;142Bestandskarten undDeutsch unverändert. Keine neue Erstzählung. Keine UI-Codeänderung, kein neuer vollständiger143Karten-Funktionslauf oder PDF-Bildnachweis; separate Zeiger-/Scroll-Prüflücke bleibt offen. Nächster Prüfpunkt: übrige Zeichenverfahren186984, danach Hauptzielbilanz1803. Mathematik weiterhin unvollständig; Deutsch abgeschlossen.


## MA-166 · Zeichenverfahren: Gerätenennung und Zielumfang · Audit

Die GS-Nennung Geometriedreieck steht in der Bemerkung zu Zeichnen186984. Sie ist keine eigenständige Zielzeile und begründet allein weder Winkelmessung in Grad noch eine vollständige Beherrschung sämtlicher Gerätefunktionen. Der Zeichenrest darf deshalb nicht in erfundene Einzelpflichten je Gerät zerlegt werden. Eine gemeinsame gerade Begrenzung kann fachlich über die Linealfunktion anschließen; eine abweichende Gerätebezeichnung allein ist kein Nichtanschluss.

Für eine zusätzliche allgemeine Geometriedreieck-Kompetenz einschließlich Skalenablesen, Winkelmessung oder selbstständiger Konstruktion bestimmter Winkel ist in den geprüften FSP1/2- und3/4-Zielblöcken kein hinreichend bestimmter Direktbeleg bestätigt. Rechte Winkel in35526 und Formdarstellung35527 bleiben positive Inhaltsanschlüsse aufMA139/140; sie belegen kein bestimmtes Geräteverfahren. Dies ist keine ganze Nichtanschlussentscheidung für186984 und kein Verbot didaktischer Geräteverwendung.

FSP1/2 nennt Lineal/Schablone in37983 unter Gestalten37981 ausdrücklich;37844 nennt Schablonieren im Bemerkungsteil unter Kennen37821. FSP3/4-35535 nennt Lineal/Schablone im Bemerkungsteil unter Gestalten35521 im Muster-/Fantasiebildkontext. Die stufengleichen Kandidaten sind für einen konkret begrenzten Zeichenausschnitt vorrangig zu prüfen. Aus dem bloßen Namen des Geräts folgt noch keine vollständige Figurendarstellung oder Gesamtgestaltung.

GS Übertragen1803 gilt für186984. FSP Kennen37821 gilt für37844; Gestalten37981 für37983; Gestalten35521 für35526/35527/35535. Kennen meint gelernte, Übertragen vergleichbare Kontexte; Gestalten selbstständiges Planen/Durchführen/Kontrollieren auf komplexer Wissensgrundlage. Zeichnen, Umgang, Darstellen und Erkennen bleiben Zielhandlungen. Kennen37980 gehört zum benachbarten Spielblock und darf nicht37983 zugeordnet werden.

Fachspezifischer qualitativer Zeichenbezug.186984/37983/35535 nennen keine numerische Obergrenze und keine Zeichentoleranz. Keine20/100-Grenze oder Winkelgrad-/Längenskala erfinden. Numerische Größen und Einheiten sind gesondert zu prüfen. Die reine Werkzeugnennung ist kein Zahlenraumbeleg.

143Karten undApp1.461 unverändert;231Inventurzeilen,25bekannteAnschlussfragen;keine neue Erstzählung oder ganze Nichtanschlussentscheidung.

GS1/2 Zeichnen186984: begrenztes Schablonieren einer bekannten ebenen Grundform gegen FSP1/2 Kennen37821→37832/37844 prüfen und gegenüber Gestalten37981→37983 sowie FSP3/4 Gestalten35521→35535 abgrenzen. BestehendeMA138 auf Wiederverwendung prüfen; ein gemeinsames Verfahren benötigt nicht allein wegen eines Geräteworts eine neue Karte. Danach gerade Figurenbegrenzung/Linealfunktion und Formenblockbilanz1803. MA166 hat zusätzliche Geometriedreieck-Skalen-/Winkelpflichten als unbelegt abgegrenzt, keinen ganzen Nichtanschluss und keinen Abschluss186984 erklärt. Anschließend Rechendreiecksrest187201/gekoppelteKetten; Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_166.json.


## MA-167 · Schablonieren bekannter Grundformen

Zusätzlich geprüfter Ausschnitt aufMA-138: Schablonieren einer einzelnen bekannten Grundform. GS186984 nennt die Geometrieschablone in der Bemerkung; FSP37844 nennt Schablonieren ausdrücklich als Bemerkungsbeispiel zur Darstellung ebener Figuren. Die Auswahl eines geschlossenen Dreieck-, Viereck- oder Kreisumrisses konkretisiert diese Belege didaktisch. Sie erweitert weder die Formauswahl noch die vollständige GS-Zieldeckung.

FSP1/2 Kennen37821→37832/37844 passt für die Darstellung einer bekannten Grundform im gelernten Kontext. Gestalten37981→37983 ist ein positiver stufengleicher Gegenkandidat im Fantasieformkontext, verlangt aber einen anderen Hauptzielzusammenhang; dessen Ebene wird dieser Karte nicht zusätzlich zugeordnet. FSP3/4 Gestalten35521→35535 belegt Schablone im Muster-/Fantasiebildkontext. Die engere stufengleiche Grundformdarstellung wird bevorzugt; ein einzelner Umriss belegt weder vollständige Fantasiegestaltung noch Musterentwicklung.

Der Schablonier-Ausschnitt setzt die bekannte Grundform und ein verfügbares Verständnis der zugehörigen Begrenzung voraus. Eine Formkopie allein belegt noch keine eigenständige Erkennung oder Benennung; dafür bleibt MA-137 gesondert. Der bisherige allgemeine Zeichenausschnitt bleibt erhalten. Die Lehrkraft entscheidet, ob der ergänzend geprüfte Verfahrensausschnitt Gegenstand der Planung ist. Die Quellenangabe ist keine automatisch befüllte Aufgaben- oder Hilfsmittelliste.

Für den ausdrücklich ausgewählten Schablonier-Ausschnitt gilt zusätzlich: Der geschlossene Umriss entspricht der festgelegten Grundform; beim Darstellen bleibt die gewählte Kontur erhalten. Eine durch Verschieben verzerrte Kontur oder ein bloß ausgemalter fertiger Umriss belegt diesen zeichnerischen Verfahrensausschnitt nicht. Größe und Lage sind keine numerischen Erfolgskriterien. Der vereinbarte Unterstützungsrahmen ist zu dokumentieren; fremd geführte Ausführung beweist keine eigenständige Verfahrenskompetenz.

Fachspezifischer qualitativer Umrissbezug. Die ausgewählte Kontur muss als dieselbe Grundform erkennbar bleiben. Keine numerische Obergrenze für Größe, Seitenlängen oder Genauigkeit in den Zielzeilen belegt; keine20/100-Grenze oder numerische Zeichentoleranz. Rechteck-/Quadratmerkmale, Maßübertragung und aktive Fachwortprüfung werden daraus nicht abgeleitet.

143Karten erhalten;nurMA138 präzisiert.231Inventurzeilen,25bekannteAnschlussfragen;keine neue Erstzählung.

GS1/2 Zeichenrest186984: gerade Figurenbegrenzung/Linealfunktion gegen FSP1/2 Gestalten37981→37983 und FSP3/4 Gestalten35521→35535 konkret prüfen; bestehenden Grundform-/Vieleckkartenumfang beachten. Schablonieren einer bekannten Grundform ist aufMA138 unterKennen37821 begrenzt geklärt, keine neue Karte oder Erstzählung. Danach Formenblock1803 mit11Inventurzeilen und verbleibenden Grenzen bilanzieren; keine vollständige Hauptzieldeckung aus Teilkarten ableiten. Anschließend Rechendreiecksrest187201/gekoppelteKetten; Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_167.json.


MA-167 vorbereitet am01.12., veröffentlicht und live geprüft am02.12.2026: App1.462, Commit 71887b76d23b4762d37789c2f2c2cddebcab9ff0. [GitHub Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/46833605884). Ausgelieferte HTML-Datei bytegleich zu Root/Dist (5948081 Bytes; SHA256 7cd0f5e1c87f2f1b66b862e614987d606dbe8ac18c87e1e33de54d61a3886cdc). Sechs Daten-/Regelprüfungen, gezielte Karten-/Mobilprüfungen und Lernzielebenen456Karten/912Seiten lokal/live bestanden.143Karten erhalten,nurMA138 präzisiert;319Quellen,Ebenen undDeutsch unverändert. Keine neue Erstzählung. Keine UI-Codeänderung, kein neuer vollständiger143Karten-Funktionslauf oder PDF-Bildnachweis; separate Zeiger-/Scroll-Prüflücke bleibt offen. Nächster Prüfpunkt: gerade Figurenbegrenzung/Linealfunktion186984, danach Hauptzielbilanz1803. Mathematik weiterhin unvollständig; Deutsch abgeschlossen.


## MA-168 · Gerade Seiten der Fantasieform

MA168 ergänzt aufMA141 einen alternativen Verfahrensausschnitt: gerade Seiten der vereinbarten eigenen polygonalen Fantasieform unter Nutzung der in37983 genannten Linealfunktion. Der bisherige freihändige Ausschnitt37982 bleibt erhalten. Die Lehrkraft legt ausdrücklich fest, welcher Verfahrensausschnitt geprüft wird; beide sind keine kumulative Pflicht. Die polygonale Formauswahl bleibt eine didaktische Konkretisierung des breiteren FSP-Gestaltungsziels.

Stufengleich GS/FSP1/2. GS186984 nennt Lineal in der Bemerkung unterÜbertragen1803. FSP37983 nennt den Umgang mit Lineal und Schablone als Unterziel unterGestalten37981. Umgang und Zeichnen sind keine Lernzielebenen; Kennen37980 gehört zum benachbarten Spielblock. FSP3/4-35535 nennt Lineal im Bemerkungsteil unterGestalten35521, jedoch im Muster-/Fantasiebildkontext. Die engere stufengleiche eigene Fantasieform wird bevorzugt. Kennen37821/37844 bleibt positiver Grundformbezug, belegt aber keine vollständige eigene Gestaltung.

Vorausgesetzt sind bekannte gerade und gekrümmte Begrenzungen, ein Verständnis von geschlossener Kontur sowie die individuell verfügbare Ausführung des ausgewählten Zeichenverfahrens. Die Form bleibt eine eigene Fantasieform innerhalb des vereinbarten Rahmens. Eine vollständig fremd geführte Zeichnung oder bloßes Kopieren belegt kein vollständiges Gestalten. Aufgaben und Hilfsmittelfelder werden nicht automatisch befüllt; die amtliche Verfahrensnennung ist keine zusätzliche Planungsempfehlung.

Beim ausdrücklich gewählten Lineal-Ausschnitt sind die geraden Seiten miteinander zu einer geschlossenen Kontur verbunden; benachbarte Seiten treffen sich an den zugehörigen Ecken, ohne unbeabsichtigte Lücken, Überstände oder Selbstüberschneidungen. Die Beurteilung bleibt qualitativ, ohne erfundene numerische Zeichentoleranz. Ein allein fertig vorliegender Umriss belegt den Umgang mit dem Verfahren nicht; eigener Ausführungsanteil und vereinbarte Unterstützung müssen erkennbar sein.

Fachspezifisch bleibt die qualitative polygonale Form.37983 nennt weder numerische Längen noch eine Obergrenze für Seitenzahl oder Zeichnungsgröße. Die Linealfunktion begründet keine Messpflicht, Skalenablesung, Zentimeter-/Millimeterangabe oder Übertragung arithmetischer Grenzen20/100. Rechteck-/Quadratsondermerkmale, Winkelgradkonstruktionen, allgemeiner Vieleckbegriff und vollständige GS-Zieldeckung bleiben ausgeschlossen.

143Karten erhalten;nurMA141 präzisiert.231Inventurzeilen,25bekannteAnschlussfragen;keine neue Erstzählung.

FormenblockGS1/2 Hauptziel1803 mit11Inventurzeilen bilanziert abschließen: positive TeilanschlüsseMA137–MA143, aktive/passive Fachwortgrenzen, freie Form-/Gestaltungsansprüche und Zeichenverfahren zusammenführen. MA168 ergänzt die begrenzte Linealfunktion aufMA141; Schablonieren aufMA138 und Zirkelverfahren aufMA143 sind getrennt geklärt. Keine vollständige Übertragen-/Gestalten-Deckung aus der Summe einzelner Teilerfolge ableiten; Restfragen ausdrücklich entscheiden. Danach Rechendreiecksrest187201/gekoppelteKetten fortsetzen; Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_168.json.


MA-168 veröffentlicht und live geprüft am02.12.2026: App1.463, Commit 31a492a4c80736e88fbf372ce57646ddb80bf1cf. [GitHub Pages erfolgreich](https://github.com/geafaellt/LernzielKompass/actions/runs/46834481442). Ausgelieferte HTML-Datei bytegleich zu Root/Dist (5953340 Bytes; SHA256 c8b005e464d0436e9510d8b663051377daa73f650c7d02f8b96bd35e2a2bb748). Sechs Daten-/Regelprüfungen, gezielte Karten-/Mobilprüfungen und Lernzielebenen456Karten/912Seiten lokal/live bestanden.143Karten erhalten,nurMA141 präzisiert;319Bestandsquellen,Ebenen undDeutsch unverändert;320Quellen insgesamt. Keine neue Erstzählung. Keine UI-Codeänderung, kein neuer vollständiger143Karten-Funktionslauf oder PDF-Bildnachweis; separate Zeiger-/Scroll-Prüflücke bleibt offen. Nächster Prüfpunkt: GesamtbilanzFormenblock1803 mit11Inventurzeilen. Mathematik weiterhin unvollständig; Deutsch abgeschlossen.


## MA-169 · Formenblockbilanz mit offenem Darstellungsrest · Audit

Sieben vorhandene Karten bestätigen gemeinsame Formenanschlüsse; die elf Zeilen sind bilanziert, aber der Block bleibt wegen eines positiven nicht integrierten Darstellungsrests offen.

GS1804 und FSP1/2-37844 enthalten Darstellen als Zielhandlung; ihre Bemerkungen belegen auch nichtzeichnerische Darstellungsformen. MA-138 verlangt dagegen in beiden Feinzielen ausdrücklich eine Zeichnung und schließt andere Darstellungsformen aus. Das ist eine positive, bisher nicht integrierte Anschlussmöglichkeit, kein begründeter Nichtanschluss. Eine gemeinsame bekannte Grundform mit erhaltenen Begrenzungsmerkmalen ist unabhängig von einer fest vorgeschriebenen Ausführungsweise zu prüfen. Die Bemerkungsbeispiele werden nicht zu einer kumulativen Methodenpflicht und nicht zu automatisch vorgeschlagenen Lernhandlungen oder Hilfsmitteln.

GS: Übertragen aus Hauptziel1803 gilt für die zehn untergeordneten Zeilen. FSP1/2: Kennen aus37821 gilt für37832/37836/37844; Gestalten aus37981 gilt für37982/37983. FSP3/4: Gestalten aus35521 gilt für35524/35525/35526/35527/35529/35535. Definitionen beider Lehrpläne, Beschreibung der Lernziele: Kennen betrifft den gelernten Kontext, Übertragen vergleichbare Kontexte; Gestalten/Problemlösen umfasst selbstständiges Planen, Durchführen, Kontrollieren und neue Deutungen/Folgerungen auf komplexer Wissensgrundlage. Erkennen, Benennen, Vergleichen, Darstellen und Zeichnen sind Zielhandlungen, keine zusätzlichen Lernzielebenen. Kennen37980 bleibt ausschließlich dem benachbarten Spielblock zugeordnet. Die Summe begrenzter Formenerfolge beweist keine vollständige Erfüllung eines Hauptziels.

Fachspezifische qualitative Formenbezüge; alle sieben geprüften Karten führen domain_specific und max_value:null. Keine arithmetischen Bandgrenzen20/100 auf Figuren übertragen. Seiten-/Eckenanzahlen sind Formmerkmale; das Verhältnis Durchmesser zu Radius ist kein maximaler Zahlenwert. Keine amtliche Obergrenze für Zeichnungsgröße, Seitenlängen, Seitenanzahl allgemeiner Vielecke oder Genauigkeit erfinden. Zahlenwerte, Einheiten, Winkelgrade und Skalenablesen sind gesonderte Inhalte. Qualitative Endergebnisse und bei ausgewähltem Verfahren dessen Ausführungsmerkmale bleiben maßgeblich.

Elf Inventurzeilen erneut geprüft, keine neue Erstzählung. Sieben KartenMA137–143 bestätigt (drei stufengleich, vier stufenübergreifend). Insgesamt143Karten,231Inventurzeilen,15ganze Nichtanschlüsse unverändert.26bekannte offene Fragen statt25: Der bereits allgemein vermerkte Darstellungsrest wird jetzt als eine konkrete Integrationsfrage geführt; keine neue Zielzeile und keine doppelte Frage je Form oder Methode. Alte Reststände sind im Prüfpaket erhalten und in review_progress.json durch elf aktuelle Zeilenbilanzen ersetzt.

App1.463 unverändert. Deutsch bleibt mitDE-UZ-052 abgeschlossen. Kein Abschluss des gesamten Mathematikabgleichs.

GS1/2 Darstellen1804: den positiven, noch nicht integrierten nichtzeichnerischen Grundformanschluss gegen FSP1/2 Kennen37821→37832/37844 konkretisieren. MA-138 einschließlich ihrer bisherigen Zeichen- und Schablonierkriterien auf erhaltende Wiederverwendung prüfen; keine neue Karte nur je Methode. FSP3/4 Gestalten35521→35527/35535 und FSP1/2 Gestalten37981→37984 als anders gerahmte Kandidaten gegenprüfen. Keine Aufgaben, Lernhandlungen oder Hilfsmittel vorschlagen; die konkrete Darstellungswahl bleibt Lehrkraftentscheidung. Danach Formenbilanz1803 mit dieser letzten Integrationsfrage aktualisieren und zu Rechendreiecksrest187201/gekoppelten Ketten zurückkehren. Deutsch abgeschlossen halten.

[Zeilenbilanz und Nachweise](curriculum/mathematik/review_batch_169.json).


## MA-170 · Grundformdarstellung und Formenblockbilanz

MA170 erweitert die bestehendeMA138 auf die Darstellung einer bekannten einzelnen Grundform, einschließlich nichtzeichnerischer Darstellung. Die Lehrkraft legt die Darstellungsweise fest; die Karte schlägt keine Aufgaben, Lernhandlungen oder Hilfsmittel vor. Die früher geprüften Zeichen- und Schablonierkriterien bleiben für den ausdrücklich gewählten zeichnerischen Ausschnitt erhalten. Ein nichtzeichnerisches Ergebnis belegt nicht das GS-Unterziel Zeichnen186984.

FSP1/2 Kennen37821→37832/37844 ist für die bekannte einzelne Grundform im gelernten Kontext der stufengleiche Anschluss. Die Bemerkungen zuGS1804 undFSP37844 bestätigen, dass Darstellen weiter als Zeichnen gefasst ist. FSP1/2 Gestalten37981→37984 undFSP3/4 Gestalten35521→35527/35535 sind positive Kandidaten im eigenen Gestaltungs-, besonderen Rechteck-/Quadrat- oder Musterkontext. Sie werden nicht als zusätzliche Lernzielebene auf diese Grundformkarte übertragen. Ein einzelnes Formergebnis belegt weder vollständige Fantasiegestaltung noch Musterentwicklung.

Amtliche Lernzielebenen: GS Übertragen aus1803, FSP Kennen aus37821. Übertragen bezeichnet bekannte Kenntnisse in vergleichbaren Kontexten; Kennen gelernte Kenntnisse und typische Anwendungsmuster (Definitionen beider Lehrpläne, Beschreibung der Lernziele, S.V/PDF5). Darstellen und Zeichnen sind Zielhandlungen und keine zusätzlichen Lernzielebenen. Zeichnen ist im FSP ein Bemerkungsbeispiel zu37844, keine eigenständige Hauptzielzeile.

Vorausgesetzt sind bekannte Dreieck-, Viereck- und Kreisvorstellungen sowie eine im FSP-Kontext vertraute Darstellungsweise. Die Lehrkraft legt die konkrete Grundform, Darstellungsweise und den zulässigen Unterstützungsrahmen fest. GS verwendet bekannte Begrenzungsmerkmale in einem vergleichbaren Figurenkontext; FSP stellt eine gelernte Grundform dar. Ein bloß vorliegendes fertiges Ergebnis belegt nicht den eigenen Darstellungsanteil. Die Formdarstellung allein belegt keine eigenständige Benennung oder Merkmalsbeschreibung; dafür bleibtMA137 gesondert.

Fachspezifisch: qualitative Formdarstellung. GS1804/186984 undFSP37844 nennen keine numerische Obergrenze. Drei beziehungsweise vier Seiten/Ecken sind Formmerkmale, keine Zahlenraumgrenze. Keine20/100-Grenze aus arithmetischen Zielen übertragen. Keine Längenwerte, Winkelgrade, Radiusmaße, Umfangs- oder Flächenrechnungen und keine erfundene numerische Zeichentoleranz. Größe und Lage ersetzen kein Formmerkmal. Die gewählte Darstellungsweise muss die festgelegte Grundform erkennbar erhalten; eine bloß angenäherte beliebige Rundform wird nicht automatisch Kreis genannt.

Keine vollständige GS-Zieldeckung: Der Anschluss umfasst nur eine als Dreieck, allgemeines Viereck oder Kreis erkennbare einzelne Grundform. Besondere Dreiecks- oder Viereckseigenschaften, weitere Vielecke, maßhaltige Konstruktionen, andere als die ausdrücklich geprüften Zeichenverfahren, Radius/Durchmesser, Muster und Ornamente sowie der flexible Wechsel sämtlicher Darstellungsweisen sind nicht eingeschlossen. Der Formerfolg belegt nicht das gesamte Hauptziel Übertragen1803. Nichtzeichnerisches Darstellen belegt kein Zeichnen186984; der ausgewählte Verfahrensausschnitt muss gesondert sichtbar sein.

143Karten erhalten; nurMA138 erweitert. Elf Formen-Zeilen mit dokumentierten Grenzen abgeglichen, keine neue Erstzählung. Die offene Darstellungsfrage ist geschlossen:25bekannte Anschlussfragen,231Inventurzeilen. Deutsch bleibt abgeschlossen; Mathematik insgesamt noch nicht.

GS3 strukturierte Aufgabenformate187201 fortsetzen: weitere Vorgabenverteilungen im bekannten additiven Rechendreieck und konkrete Veränderungsbeziehungen bündeln, bestehendeMA126/136 auf Wiederverwendung prüfen. Beide FSP-Bänder einschließlich Umkehrbezug35485 und Knobelzielen35571/35577/35578/35580 beziehungsweise38021/38022 prüfen; Zahlenräume und alle relevanten Zwischen-/Kontrollergebnisse abgrenzen. Anschließend gekoppelte Zahlenketten-Unbekannte. Formenblock1803 mit elf Zeilen ist mit begrenzten Anschlüssen und dokumentierten Grenzen abgeglichen; keine vollständige GS-Zieldeckung. Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_170.json.


Veröffentlichungsnachweis MA-170: App1.464 aufmain (5d9975ee1aaf20d2f24505a452ec1c54fa03683c). [Pages-Lauf 47101832392](https://github.com/geafaellt/LernzielKompass/actions/runs/47101832392) erfolgreich; tatsächliche Auslieferung bytegleich (SHA256 bb6812042e15adcc64efc9839d595cbb6a3e1809f6b0a94babf531c7d5e0407e). Sechs lokale Aktualisierungs-/Datenprüfungen, gezielte Browserprüfungen lokal/live und Lernzielebenen456Karten/912Seiten bestanden.143Karten erhalten, nurMA138 erweitert; Formenblock mit dokumentierten Grenzen abgeschlossen,25bekannte Anschlussfragen verbleiben. Keine UI-Codeänderung, kein neuer vollständiger143Karten-Funktionslauf und keine neue PDF-Bildprüfung; gesonderter Zeiger-/Scrollnachweis weiterhin offen. Fortsetzung187201; Deutsch abgeschlossen.


## MA-171 · Innere und äußere Rechendreiecksvorgaben

MA-171 erweitert MA-136 auf unterschiedlich verteilte innere und äußere Vorgaben in derselben bekannten additiven Rechendreiecksstruktur. Drei innere Werte gehören paarweise zu drei äußeren Summen. Eine passende vollständige Belegung muss sämtliche Vorgaben und alle drei Beziehungen gleichzeitig erfüllen. Der bisherige Fall mit drei äußeren Vorgaben bleibt enthalten. Keine neue Karte nur wegen anderer Vorgabenpositionen.

Beide FSP-Bänder geprüft. FSP3/4: Kennen35571 mit Strategie-Unterzielen35577/35578/35580 im gewählten Wahlbereich2 ist für eine gelernte Strategie der bevorzugte stufengleiche Bezug. Die konkrete additive Struktur und die Vorgabenverteilung bleiben didaktische Konkretisierungen; der FSP schreibt kein Rechendreiecksformat vor. FSP1/2: Einblick gewinnen38021 mit38022/38035/38037 ist ein positiver vorbereitender Strategieanschluss, keine gleichartige Kennen-Anforderung. Anwenden38017 mit grafischen Formen38019 ist ein eigener Zielblock; das fehlende Formatwort Rechendreieck schließt ihn nicht allein aus, aber eine bekannte Struktur mit unbekannten Werten belegt noch keinen Transfer in unbekannte Kontexte. Umkehrbezug37885 bis20 ist lokal positiv; der kleinere Zahlenraum ist kein alleiniger Ausschlussgrund. FSP3/4-35485 unterÜbertragen35470/35479 bis100 trägt den lokalen Umkehrbezug aufMA126, nicht automatisch das Finden einer gekoppelten Gesamtbelegung. Keine zusätzlichen Ebenen oder Grenzen aus Nachbarzeilen übernehmen.

Amtliche Lernzielebenen: GS Übertragen aus2064, bekannte Kenntnisse in vergleichbaren Kontexten verwenden; FSP Kennen aus35571, gelernte Kenntnisse und Zusammenhänge. Definitionen jeweils S.V/PDF5. Finden, Probieren, Zurückführen und Beschreiben sind Zielhandlungen. FSP1/2-Anwenden38017 und Einblick gewinnen38021 sind getrennte Hauptziele; ihre Ebenen werden nicht auf35571 übertragen. Unbekannte Zahlen in einer bekannten Struktur bedeuten nicht automatisch Anwenden in unbekanntem Kontext. GS bis 1 000 ausdrücklich aus2064. FSP bis 100 didaktisch aus übergreifendem35415 abgeleitet;35571/35577/35578/35580 nennen keine eigene Obergrenze. Die100 aus35479 ist keine Zielzeilengrenze des Knobel-Wahlbereichs. Keine vollständige GS-Zieldeckung: Werte oberhalb100 bis1000 und weiterführende Struktur-/Variationsanforderungen sind nicht abgedeckt. Der kleinere FSP-Zahlenraum allein ist kein Ausschlussgrund.

Die Paarzuordnung und die additive Regel sind bekannt. Die Lehrkraft legt die innere/äußere Vorgabenverteilung und den zulässigen Such- und Rechenbereich fest: mindestens ein Feld ist gegeben und mindestens eines fehlt. Diese Auswahl ist didaktisch, keine amtliche Vorgabenzahl. Mindestens eine vollständige Belegung mit nichtnegativen ganzen Zahlen innerhalb des jeweiligen Zahlenrahmens existiert; die Lehrkraft prüft dies vorab. Null ist zulässig. Die ausgewählte Strategie muss im FSP-Kontext bereits gelernt sein; GS verwendet Bekanntes im vergleichbaren Kontext. Nicht jede mögliche Vorgabenverteilung muss beherrscht werden.

FSP: alle gegebenen und ergänzten inneren und äußeren Werte sowie sämtliche Rechenteil-, Probe-, Zwischen-, End- und Kontrollwerte bleiben nichtnegative ganze Zahlen bis 100 einschließlich100; GS entsprechend bis1 000. Auch verworfene Kandidaten bleiben im Rahmen. Allein zulässige Vorgaben sichern weder eine passende Gesamtbelegung noch zulässige Zwischenschritte. Insbesondere darf die Summe zweier oder aller drei äußeren Werte den Rahmen nicht überschreiten, wenn sie als Zwischenschritt verwendet wird; späteres Subtrahieren oder Halbieren heilt keine Überschreitung. Eine solche Summenformel ist nicht vorgeschrieben. Auch neu entstehende äußere Summen müssen im Rahmen bleiben, selbst wenn alle inneren Werte einzeln zulässig sind. Ganze Anzahlen ohne Einheiten, Dezimalzahlen oder Umrechnungen. 100 ist didaktisch aus dem übergreifenden Bandziel35415 abgeleitet, keine eigene Obergrenze von35571/35577/35578/35580 und keine Übernahme aus der benachbarten35479. GS2064 nennt1000 ausdrücklich.

Keine vollständige GS-Zieldeckung: Der Anschluss umfasst die ausgewählte bekannte additive Struktur mit drei inneren und drei äußeren Feldern. Unbekannte Rechenregeln, mehr als drei innere Werte, allgemeine Veränderungsbeziehungen sowie die systematische Beherrschung sämtlicher Vorgabenverteilungen sind nicht eingeschlossen. Eine passende Belegung und die nachvollziehbare Beschreibung des eigenen Wegs genügen. Mehrere richtige Belegungen sind zulässig; keine Vorgabe einer einzigen Ziellösung ohne gesonderte Prüfung. Allgemeine Formel-, Vollständigkeits-, Eindeutigkeits- oder Unlösbarkeitsbegründungen werden nicht verlangt. Der GS-Zahlenraum oberhalb100 bis1000 ist nicht durch den FSP-Teilanschluss gedeckt.

143 Karten erhalten; nurMA136 erweitert.231Inventurzeilen,25bekannte Anschlussfragen;keine neue Erstzählung. Mathematik weiterhin unvollständig; Deutsch abgeschlossen.

GS3-187201: konkrete Veränderungen der bekannten additiven Rechendreiecksstruktur prüfen, insbesondere die Wirkung einer einzelnen inneren Wertänderung auf die beiden angrenzenden Paarsummen und die unveränderte dritte Summe. MA126/132/136 auf Wiederverwendung und die Grenzen gegenüber allgemeiner Variations- oder Beweisforderung prüfen; beide FSP-Bänder berücksichtigen. Danach weitere gekoppelte Ketten-Unbekannte. Formenblock1/2 mit dokumentierten Grenzen abgeglichen; Deutsch abgeschlossen halten.

Nachweise: curriculum/mathematik/review_batch_171.json.


MA-171 ergänzt einen Textumbruch für lange Quellen-/Zielangaben in Anschlussdetails und beiden Geltungsbereichsanzeigen. Die zuvor gefundene horizontale Überbreite bei320Pixeln ist in der gezielten Browserprüfung behoben; Planungslogik und Lehrkraftentwürfe bleiben unverändert.


Veröffentlichungsnachweis MA-171: App1.465 aufmain (aebacc28c0c883945ac128f16e3d3b5ad068158b). [Pages-Lauf 47137166153](https://github.com/geafaellt/LernzielKompass/actions/runs/47137166153) erfolgreich; tatsächliche Auslieferung bytegleich (5957294Bytes;SHA256 b016616801b354fd5b12c582521500b3a14f938f2063bd5576f492110604059a). Sieben lokale Aktualisierungs-/Datenprüfungen; vollständiger Mathematik-Browsertest143Karten lokal; gezielteKarten-/Mobilprüfung lokal/live; Lernzielebenen456Karten/912Seiten lokal/live bestanden.143Karten erhalten,nurMA136 fachlich erweitert;Zahlenraum-,Quellen- undLernzielebenengrenzen erhalten. Textumbruch inAnschlussdetails/Geltungsbereich für320/390Pixel korrigiert.25bekannteAnschlussfragen; nächsterPrüfpunkt konkreteVeränderungsbeziehungen imRechendreieck,danach gekoppelteKetten. Mathematikbrowserprüfungen mitnativerTastaturaktivierung; kein neuer durchgängigerZeiger-/Scrollnachweis; keine neuePDF-Bildprüfung. Gesamtmathematik nicht abgeschlossen. Deutsch abgeschlossen.


## MA-172 · Eine innere Änderung im Rechendreieck

MA-172 ergänzt auf bestehender MA-132 einen getrennten Fall C: In einer bekannten additiven Rechendreiecksstruktur wird genau ein bekannter innerer Wert um eins erhöht oder vermindert. Die beiden angrenzenden Paarsummen ändern sich gleichsinnig um eins, die dritte Paarsumme bleibt unverändert. Die bisherigen linearen Kettenfälle A und B bleiben erhalten; ihre Aussage über alle nachfolgenden Kettenwerte gilt nicht für alle Dreieckssummen.

FSP3/4-35485 unter35479/Übertragen35470 ist der stufengleiche Anschluss für bekannte Nachbarbeziehungen bis100. Das Rechendreiecksformat ist eine didaktische Verknüpfung zweier lokaler Nachbarbeziehungen, kein ausdrücklich genanntes FSP-Format. FSP1/2-37885 unterEinblick gewinnen37851 bis20 bleibt ein positiver stufenübergreifender vorbereitender Kandidat; die kleinere Grenze ist kein Ausschlussgrund. Die Ebene und Orientierungstiefe unterscheiden sich vonÜbertragen. FSP3/4-Kennen35571 mit35577/35578/35580 trägt die ausgewählte gelernte Knobelstrategie aufMA136, nicht automatisch eine allgemeine Variationsbegründung. Deshalb MA132 erhalten und erweitern; keine neue Karte und keine Übertragung der Kennen-Ebene oder der aus35415 abgeleiteten Grenze vonMA136.

Für Fall C sind alle drei inneren Ausgangswerte, die drei äußeren Ausgangssummen, die Paarzuordnung, Änderungsposition und Richtung bekannt. Genau ein innerer Wert ändert sich, die beiden anderen bleiben fest. Bekannte Nachbarbeziehungen werden im vergleichbaren Kontext verwendet; auf FSP-Seite ist der Lebensweltbezug aus35470 Voraussetzung. Eine nachvollziehbare Ableitung der beiden Änderungen und der unveränderten dritten Summe ist erforderlich; bloßes unabhängiges Neuberechnen genügt nicht. Die betroffenen äußeren Summen dürfen nicht zugleich als unveränderliche Vorgaben festgehalten werden. Ergänzen bei festen Vorgaben aufMA136 und Veränderungsvergleich aufMA132 bleiben unterschiedliche Ausschnitte.

Fall C – ein innerer Dreieckswert: Alle ursprünglichen und neuen inneren Werte und äußeren Paarsummen sowie verwendete Rechenteil-, Zwischen-, End- und Kontrollwerte bleiben nichtnegative ganze Zahlen bis 100, GS bis 1 000. Bei Erhöhung um eins sind beide betroffenen ursprünglichen Summen höchstens99, GS999. Bei Verminderung ist der veränderte ursprüngliche innere Wert mindestens1. Die unveränderte dritte Summe darf weiterhin100, GS1000, betragen. Keine pauschale99-Grenze für unveränderte Werte. Diese Zulässigkeitsbedingungen sind didaktische Folgerungen, keine neuen amtlichen Grenzen. Kein Überschreiten mit späterem Ausgleich; keine Einheiten, Dezimalzahlen oder Umrechnungen.

Der neue Fall C deckt ausschließlich den bekannten Nachbarbezug bei einer inneren Änderung um eins. Keine mehreren gleichzeitigen Änderungen, beliebigen Änderungsbeträge, unbekannten Regeln oder allgemeinen Formel-, Vollständigkeits-, Eindeutigkeits- und Beweisforderungen. Allgemeine Dreiecksvariation und andere gekoppelte Strukturen sind dadurch nicht pauschal abgedeckt. Keine vollständige GS-Zieldeckung: Der GS-Zahlenraum oberhalb100 bis1000 bleibt außerhalb des FSP-Teilanschlusses.

MA-172: Bekannte Änderung genau eines inneren Rechendreieckswerts um eins aufMA132 begrenzt integriert; zwei angrenzende Summen ändern sich, dritte bleibt gleich. Weitere konkrete Variationsfälle und gekoppelte Ketten-Unbekannte bleiben offen. Keine vollständige GS-Zieldeckung, keine erneute Erstzählung187201.

GS3-187201: übrige konkrete Rechendreiecksvariationen als zusammenhängenden Rest prüfen und gegenüber dem aufMA132 integrierten inneren ±1-Fall abgrenzen; keine allgemeine Beweisforderung erfinden. Danach weitere gekoppelte Ketten-Unbekannte. Beide FSP-Bänder, amtliche Lernzielebenen und jeweilige Zahlenraumgrundlagen getrennt prüfen. Formenblock1/2 mit dokumentierten Grenzen abgeglichen; Deutsch abgeschlossen halten.

Prüf- und Veröffentlichungsnachweise: curriculum/mathematik/review_batch_172.json.


Veröffentlichungsnachweis MA-172: App1.466 aufmain (6a16f07acac1be2828f0c7d5c213c52b4ab43221). [Pages-Lauf47620459982](https://github.com/geafaellt/LernzielKompass/actions/runs/47620459982) erfolgreich; tatsächliche Auslieferung bytegleich (5958745Bytes; SHA256 8fb9bb3c9d2b70418a7db30a8f3d31122a1478c9eb1a90559dceb47928064c2f). Acht lokale Aktualisierungs-/Datenprüfungen bestanden; gezielte Browserprüfung126/132/136 plus Regression007/018/084 lokal/live; Mobil132/136 bei320/390; Lernzielebenen456Karten/912Seiten lokal/live bestanden. Keine UI-Codeänderung, kein neuer vollständiger143-Karten-Funktionslauf, keine neue PDF-Bildprüfung. Native Tastaturaktivierung; kein neuer durchgängiger Zeiger-/Scrollnachweis. NurMA132 erweitert;143Karten,231Inventurzeilen,25bekannte Anschlussfragen erhalten. Keine neue Erstzählung; nächste Prüfung übrige konkrete Dreiecksvariationen, danach gekoppelte Ketten. Mathematik unvollständig; Deutsch abgeschlossen.


## MA-175 · Begrenzte Lösbarkeitsprüfung integriert

MA-175 integriert MA-144: begrenzte Lösbarkeitsprüfung einer bekannten additiven Rechendreiecksstruktur bei genau zwei bekannten inneren Werten und drei äußeren Summenvorgaben. GS3 Übertragen2064, FSP1/2 Einblick gewinnen38021 mit38035; ausdrücklich stufenübergreifend und nur bei gewähltem Wahlbereich4 Zahlenzauberei. Alle bisherigen Karten bleiben unverändert.

GS bis 1 000 ausdrücklich aus2064; FSP bis 20 didaktisch aus dem übergreifenden Bandziel37739 abgeleitet.38021/38035 nennen keine eigene Obergrenze. Keine vollständige GS-Zieldeckung: Bereich oberhalb20 bis1000 und allgemeine Lösbarkeitsbeweise bleiben außerhalb dieses Teilanschlusses.

GS3-187201: äußere±2-Veränderung als Vergleich zweier gültiger Belegungen sowie übrige bekannte innere Veränderungen zusammenhängend prüfen; von MA132 undMA144 abgrenzen. Danach gekoppelte Ketten-Unbekannte. Beide FSP-Bänder und alle Zwischenwerte beachten. MA144 klärt nur die Lösbarkeitsprüfung mit zwei bekannten inneren Werten und drei äußeren Summenvorgaben. Deutsch abgeschlossen halten.

144Karten,25bekannte Anschlussfragen,keine neue Erstzählung. Nachweise: review_batch_175.json.


## MA-177 · Kompensierter Änderungsfall integriert

Fall D – bekannte Kompensation im Rechendreieck: Die beiden inneren Werte einer ausgewählten äußeren Paarsumme ändern sich jeweils um eins gleichsinnig; der dritte innere Wert ändert sich um eins gegensinnig. Diese drei Änderungen sind vorab bekannt. Daraus wird die Änderung genau einer äußeren Summe um zwei abgeleitet; die beiden anderen äußeren Summen bleiben im Endzustand unverändert. Kein Erschließen einer unbekannten Kompensation allein aus einer äußeren Vorgabe.

Fall D: Alle ursprünglichen, veränderten und tatsächlich verwendeten zwischenzeitlichen inneren Werte und äußeren Paarsummen sowie Rechenteil-, Zwischen-, End- und Kontrollwerte bleiben nichtnegative ganze Zahlen bis 100. Bei Erhöhung der ausgewählten äußeren Summe um zwei ist deren Ausgangswert höchstens98; der gegenüberliegende zu vermindernde innere Wert ist mindestens1. Bei Verminderung dieser Summe um zwei sind beide beteiligten zu vermindernden inneren Werte mindestens1. Die beiden anderen äußeren Summen bleiben nur im Endzustand unverändert: Gültige Anfangs- und Endzustände allein sichern keine zulässigen Zwischenwerte. Kein vorübergehendes Überschreiten mit späterem Ausgleich. Die Lehrkraft prüft den konkreten Zugang einschließlich aller verwendeten Zwischenwerte. Die Bedingungen sind didaktische Folgerungen aus dem belegten Zahlenraum, keine neuen amtlichen Grenzen. Ganze Anzahlen, keine Einheiten oder Dezimalwerte. GS entsprechend1000, obere Bedingung998. BeideÜbertragen; alle bisherigenKarten undFälle erhalten.144Karten,25offeneAnschlussfragen; keine neueErstzählung. App1.468. Nachweise in review_batch_177.json.

GS3-187201: übrige bekannte innere Dreiecksveränderungen als zusammenhängenden Rest bündeln, von MA132-Fällen C/D abgrenzen; danach gekoppelte Ketten-Unbekannte. Keine neue Karte nur für neue gültige Zahlen, keine allgemeine Beweisforderung. Beide FSP-Bänder und sämtliche Zwischenwerte prüfen. Deutsch abgeschlossen halten.


## MA-179 · Bekannte innere Veränderungen integriert

Fall E – bekannte innere Veränderungen gebündelt: Eine konkret festgelegte endliche Kombination vorab bekannter innerer Zu- und Abnahmen wird auf die drei Paarsummen einer bekannten additiven Rechendreiecksstruktur bezogen. Ausgangsbelegung, Paarzuordnung, Positionen, Richtungen und Beträge sind bekannt. Die Auswirkungen werden aus vertrauten additiven Beziehungen nachvollziehbar abgeleitet; unabhängiges Neuberechnen allein genügt nicht. Fälle C und D bleiben gesonderte Spezialfälle. Die Einschränkungen auf einzelne Einerschritte in A bis D gelten für diese Fälle, nicht als Betragsbeschränkung von E.

Fall E: Sämtliche ursprünglichen, veränderten und verwendeten zwischenzeitlichen inneren Werte und äußeren Paarsummen, Änderungsbeträge sowie Rechenteil-, Zwischen-, End- und Kontrollwerte bleiben nichtnegative ganze Zahlen bis 100. Gültige Anfangs- und Endzustände allein sichern nicht jeden konkreten Zugang: Alle tatsächlich verwendeten Zwischenwerte sind zu prüfen. Keine vorübergehende Überschreitung mit späterem Ausgleich; auch Hilfsrechnungen und Summen von Änderungsbeträgen dürfen den Rahmen nicht überschreiten. Keine negative Differenznotation verlangen. Ganze Anzahlen, keine Einheiten oder Dezimalwerte. Keine allgemeine Beweispflicht. GS entsprechend1000. Fall E ist eine didaktische Verknüpfung bekannter Additions-/Subtraktionsbeziehungen und Teilschritte aus35479/35485 unterÜbertragen35470. Vergleichbarer FSP-Lebensweltkontext bleibt Voraussetzung. Unbekannte Änderungen aus äußeren Vorgaben, unbekannte Paarregeln und allgemeine Formel-, Vollständigkeits- oder Eindeutigkeitsbeweise sind nicht eingeschlossen. Kein Anspruch für beliebig große oder unbegrenzt lange Kombinationen; konkreten überschaubaren Ausschnitt didaktisch festlegen, keine amtliche Höchstzahl erfinden. Aufgaben, Lernhandlungen und Hilfsmittel bestimmt ausschließlich die Lehrkraft. Eigene Entwürfe bleiben erhalten; Freitext wird nicht automatisch fachlich validiert.

144Karten,25offeneAnschlussfragen; keine neueErstzählung. App1.469. Nachweise in review_batch_179.json.

GS3-187201: gekoppelte Ketten-Unbekannte fortsetzen. Bekannte innere Dreiecksänderungen sind begrenzt als MA132-FallE gebündelt; keine weiteren Karten nur für Beträge oder Positionen. Unbekannte Kompensation/Strukturregeln und allgemeine Beweise bleiben gesonderter Rest, keine pauschale Deckung. Beide FSP-Bänder, Lernzielebenen und sämtliche Zwischenwerte prüfen. Deutsch abgeschlossen halten.


## MA-180 · Gekoppelte Ketten mit freien Unbekannten

MA180 erweitert bestehendeMA131 auf eine konkret festgelegte endliche lineare Additions-/Subtraktionskette mit mindestens zwei Übergängen. Startwert, Endwert, alle Operationszeichen und ihre Reihenfolge sind bekannt; sämtliche Operanden und inneren Zwischenwerte fehlen. Eine passende gemeinsame Belegung genügt. Die bisherige Zweischrittkette bleibt eingeschlossen; keine neue Karte nur wegen anderer Länge.

Mindestens eine zulässige Belegung muss vorhanden sein; die Lehrkraft prüft dies vorab. Null bleibt zulässig, Positivität wird nicht vorausgesetzt. Für FSP ist eine ausgewählte Strategie im gelernten Kontext verfügbar, GS verwendet bekannte Strategie im vergleichbaren Kontext. Die konkrete überschaubare Länge ist didaktisch festgelegt, ohne erfundene amtliche Höchstzahl und ohne Leistungsforderung für beliebig lange Ketten. Eine Zufallsbelegung ohne erkennbaren Strategiebezug genügt nicht. Bei mehreren Lösungen gilt keine einzelne Musterlösung als einzig richtig.

Dieser Ausschnitt umfasst nur bekannte Zeichen und vorgegebene Endpunkte bei sonst freien Operanden/Zwischenwerten. Keine zusätzlichen Gleichheitsbindungen zwischen fehlenden Operanden, vorgegebenen inneren Werten, unbekannten Zeichen, Verzweigungen oder wechselnden Regeln. Solche Zusatzbedingungen müssen gesondert geprüft werden. Keine vollständige Aufzählung, Eindeutigkeitsbegründung, Unlösbarkeitsbeweis oder allgemeine Rekonstruktionsformel. Aufgaben, Lernhandlungen und Hilfsmittel legt ausschließlich die Lehrkraft fest; eigene Entwürfe bleiben erhalten und Freitext wird nicht automatisch fachlich validiert.

GSÜbertragen bis1000 ausdrücklich; FSPKennen bis100 didaktisch aus35415, nur gewählterWahlbereich2.144Karten,25offeneFragen; keine neueErstzählung. App1.470; Nachweise in review_batch_180.json.

GS3-187201: zusätzliche Bindungen gekoppelter Ketten prüfen, insbesondere derselbe fehlende Operand an mehreren Stellen, bekannte innere Werte und unbekannte Zeichen; von MA131 mit freien Operanden/inneren Werten abgrenzen. Dreiecksrest nur noch unbekannte Änderungen/Strukturregeln und allgemeine Beweise, bekannte Änderungen aufMA132 integriert. Danach übrigen Rest187201 zusammenführen. Deutsch abgeschlossen halten.


## MA-182 · Gleicher Operand integriert

Fall B: Genau zwei Übergänge mit bekannten Plus-/Minuszeichen und bekannten Start- und Endwerten; derselbe fehlende Operand gilt an beiden Stellen, der innere Zwischenwert fehlt. Die Gleichheitsbindung muss bei beiden Übergängen gleichzeitig erfüllt sein. Eine passende Belegung genügt. Die Lehrkraft sichert mindestens eine zulässige Belegung vorab; die freie Belegbarkeit aus Fall A genügt dafür nicht.

GS Übertragen bis1000 ausdrücklich; FSP Kennen bis100 didaktisch aus35415, nur gewählter Wahlbereich2. Alle Zwischen-, Probe- und Kontrollwerte bleiben begrenzt. Keine Aufgaben, Lernhandlungen oder Hilfsmittel automatisch befüllen. 144 Karten,25 Fragen; App1.471.

GS3-187201: bekannte innere Werte in Ketten und längere/mehrere Gleichheitsbindungen sowie unbekannte Zeichen getrennt prüfen. MA131 enthält freie endliche Ketten (A) und genau zwei Übergänge mit demselben fehlenden Operanden (B). Keine allgemeine Gleichungssystem- oder Beweispflicht ableiten. Danach übrigen Rest187201 zusammenführen. Deutsch bleibt abgeschlossen.


## MA-184 · Bekannte innere Werte integriert

Fall C: Eine konkret festgelegte endliche Kette mit bekannten Zeichen, Start- und Endwert sowie mindestens einem vorgegebenen inneren Wert. Alle Operanden fehlen und sind voneinander unabhängig; weitere innere Werte können fehlen. Die vorgegebenen Werte bleiben unverändert. Eine gemeinsame gültige Ergänzung genügt. Die Lehrkraft sichert mindestens eine zulässige Gesamtbelegung vorab. Keine Kombination mit Gleichheitsbindungen zwischen Operanden; getrennte Abschnittslösbarkeit reicht bei solchen Bindungen nicht.

GS Übertragen bis1000 ausdrücklich; FSP Kennen bis100 didaktisch aus35415, nur gewählter Wahlbereich2. Alle Zwischen-, Probe- und Kontrollwerte bleiben begrenzt. Keine Aufgaben, Lernhandlungen oder Hilfsmittel automatisch befüllen. 144 Karten,25 Fragen; App1.472.

GS3-187201: längere/mehrere Gleichheitsbindungen und unbekannte Zeichen prüfen; Abhängigkeiten über feste Zwischenwerte hinweg ausdrücklich beachten. MA131 enthält freie endliche Ketten (A), genau zwei Übergänge mit demselben fehlenden Operanden (B) und bekannte innere Werte bei sonst unabhängigen Operanden (C), keine automatische Kombination. Danach übrigen Rest187201 zusammenführen. Deutsch bleibt abgeschlossen.


## MA-186 · Gemeinsamer Operand integriert

Fall B: Eine konkret festgelegte endliche Kette mit mindestens zwei Übergängen und bekannten Zeichen, Start- und Endwert. An jedem Übergang gilt derselbe fehlende Operand. Innere Werte können fehlen oder vorgegeben sein. Ein gemeinsamer Operandenwert muss sämtliche Beziehungen und festen Wertvorgaben gleichzeitig erfüllen, auch über vorgegebene innere Werte hinweg. Die bisherige Zweischrittkette ist eingeschlossen; keine neue Karte nur wegen anderer Länge.

Eine passende gemeinsame Belegung genügt. Die Lehrkraft sichert mindestens eine zulässige Gesamtbelegung vorab; freie oder getrennte Abschnittsbelegbarkeit genügt für Fall B nicht. Null bleibt zulässig, Positivität wird nicht vorausgesetzt. Für FSP ist eine ausgewählte Strategie im gelernten Kontext verfügbar, GS verwendet bekannte Strategie im vergleichbaren Kontext. Die konkrete überschaubare Länge ist didaktisch festgelegt, ohne erfundene amtliche Höchstzahl und ohne Leistungsforderung für beliebig lange Ketten. Eine Zufallsbelegung ohne erkennbaren Strategiebezug genügt nicht. Bei mehreren Lösungen gilt keine einzelne Musterlösung als einzig richtig.

Nicht eingeschlossen sind weitere zusätzliche Gleichheitsbindungen mit mehreren verschiedenen gebundenen Operanden, teilweise bekannte Operanden, unbekannte Zeichen, Verzweigungen oder wechselnde Regeln. Keine vollständige Aufzählung, Eindeutigkeitsbegründung, Unlösbarkeitsbeweis, allgemeine Rekonstruktionsformel oder algebraisches Gleichungssystem. Interne Prüfmodelle mit Koeffizienten sind keine Lernendenanforderung. Aufgaben, Lernhandlungen und Hilfsmittel legt ausschließlich die Lehrkraft fest; eigene Entwürfe bleiben erhalten und Freitext wird nicht automatisch fachlich validiert.

GS Übertragen bis1000 ausdrücklich; FSP Kennen bis100 didaktisch aus35415, nur gewählter Wahlbereich2. Alle Zwischenwerte begrenzt.144 Karten,25 Fragen;App1.473.

GS3-187201: mehrere verschiedene gebundene Operanden und unbekannte Zeichen prüfen; mögliche Abhängigkeiten über feste Zwischenwerte hinweg ausdrücklich beachten. MA131/Fall B enthält jetzt einen gemeinsamen Operanden an sämtlichen Übergängen einer festgelegten endlichen Kette, auch mit festen inneren Werten. Danach übrigen Rest187201 zusammenführen. Deutsch bleibt abgeschlossen.


## MA-188 · Operandengruppen integriert

MA-188 integriert den in MA187 geprüften didaktischen Fall D auf bestehender MA131: ausdrücklich vorgegebene Gruppen fehlender Operanden, bekannte Zeichen und Endpunkte, innere Werte fehlend oder gegeben. Gleiche Gruppe bedeutet global gleicher Wert; verschiedene Gruppen dürfen denselben Wert haben. Alle Vorgaben und Zwischenwertgrenzen gelten gleichzeitig. Kontextvoraussetzung und vorab gesicherte Gesamtbelegung bleiben erforderlich; keine allgemeine Algebra-Kompetenz. Keine neue Karte, Erstzählung oder geschlossene Anschlussfrage.

GS Übertragen bis 1 000 ausdrücklich; FSP Kennen bis 100 didaktisch aus35415, nur gewählter Wahlbereich2. 144 Karten,25 Fragen; App1.474. Prüf- und Veröffentlichungsnachweise in review_batch_188.json.

GS3-187201: unbekannte Zeichen und teilweise bekannte Operanden abschließend fachlich abgrenzen; vorhandene lokale Anschlüsse und MA131/Fälle A–D berücksichtigen. Danach übrigen Rest187201 zusammenführen, ohne neue Karten allein wegen Varianten oder Längen. Deutsch bleibt abgeschlossen.


## MA-190 · Teilvorgaben und Zeichenwahl integriert

MA-190 integriert die in MA189 geprüften Fälle E/F auf bestehender MA131: teilweise gegebene Operanden bei bekannten Zeichen mit optional bekannter Gruppenzuordnung; getrennt davon Auswahl einer passenden vorgegebenen Zeichenfolge bei vollständig bekannten Operanden. Alle Vorgaben und Zwischenwerte einschließlich verworfener Varianten begrenzt; keine automatische Kombination. Keine neue Karte, Erstzählung oder geschlossene Frage.

144 Karten,25 Fragen; App1.475. GS Übertragen bis 1 000 ausdrücklich; FSP Kennen bis 100 didaktisch aus35415, nur gewählter Wahlbereich2. Nachweise in review_batch_190.json.

GS3-187201 konsolidieren: belegte lokale Anschlüsse und MA131/Fälle A–F sowie Mauer-/Dreiecksausschnitte bilanzieren. Übrige unbekannte Strukturregeln, freie Zeichenrekonstruktion, gleichzeitig fehlende Operanden/Zeichen und allgemeine Beweisforderungen begründet abschließend abgrenzen. Historisch doppelte Frageneinträge ohne Doppelzählung zusammenführen; danach nächsten offenen GS-Prüfblock bestimmen. Deutsch abgeschlossen halten.


## MA-193 · Gemischte Kette und Abschluss der Anschlussfrage

MA-193 integriert Fall G auf MA131: vorgegebene endliche Zeichenvarianten und fehlende Operanden als gemeinsam passende Gesamtbelegung, mit unveränderten Vorgaben und bekannten Gruppen. Die konsolidierte Anschlussfrage187201 ist damit im dokumentierten Umfang abgeschlossen. Grenzen ausMA191 bleiben: keine freie beliebige Strukturentdeckung, allgemeine Algebra oder Vollständigkeits-/Eindeutigkeitsbeweise; keine vollständige GS-Zieldeckung.144 Karten,23 offene Registerfragen; eine fachliche Frage geschlossen, keine neue Karte oder Erstzählung.

GS3 schriftliche Addition2068 und sämtliche zugehörigen Unterziele vollständig inventarisieren und einzeln prüfen, einschließlich bereits zugeordneter2069/MA005. Gegen beide FSP-Bänder prüfen; Algorithmus, Bündelung, Summandenzahl, Zahlenraum und Lernzielebene getrennt. GS4/MA007 als Bestandsbezug erhalten. Keine erneute Variantenzerlegung187201 ohne neue konkrete Quellenfrage. Deutsch bleibt abgeschlossen.

App1.476; Quellen, Grenzen und Nachweise in review_batch_193.json.


## MA-196 · Schriftliche Addition integriert

MA005 enthält den begrenzten Zweieranschluss, drei Summanden als didaktische Differenzierung sowie konkrete Bündelveranschaulichung und Beschreibung. Voraussetzungen, übergreifender Sprachbeleg und amtliche Lernzielebene Kennen bleiben getrennt. GS1000 gewählt, FSP100 aus35415 abgeleitet; keine erfundene ausdrückliche Verfahrensgrenze.144 Karten,236 Inventurzeilen (2076 als offener Fortsetzungspunkt ergänzt),23 offene Registerfragen. App1.477.

GS3 schriftliche Subtraktion2076 und sämtliche Unterziele vollständig inventarisieren und gegen beide FSP-Bänder prüfen. Verfahrenswahl, Entbündelung, Beschreibung und Zahlenraum getrennt behandeln; MA005/MA007 erhalten. Deutsch bleibt abgeschlossen.


## MA-198 · Schriftliches Abziehverfahren integriert

MA145 verbindet GS2076/2077/187203/187206 mit FSP35498/35500/35502. Beide Kennen; Entbündelung als Bemerkungsbeleg, konkrete Beschreibung didaktisch aus35415. GS1000 gewählt/FSP100 abgeleitet, einschließlich Zwischenwerte und Nullstellen.145 Karten,111 stufengleich,34 stufenübergreifend,239 Inventurzeilen,24 Registerfragen. App1.478.

Schriftliche Subtraktion2076 abschließend bilanzieren: Ergänzungsverfahren35501 als gesonderten positiven Kandidaten prüfen, Verfahren und Nullfall nicht mit Entbündelung im Abziehverfahren gleichsetzen. MA145 erhält den integrierten Abziehausschnitt. Danach GS3-Hauptziel187205 Multiplikation/Division vollständig inventarisieren. Deutsch bleibt abgeschlossen.


## MA-200 · Ergänzungsverfahren integriert

MA146 ergänzt GS2076/2077/187206 mit FSP35498/35500/35501, beide Kennen. Entbündelung187203 bleibt ausschließlich aufMA145. Konkrete Variante gelernt; Nullfälle und alle tatsächlichen Zwischenwerte begrenzt. GS1000 gewählt/FSP100 abgeleitet.146 Karten,112 stufengleich,34 stufenübergreifend,240 Inventurzeilen,23 Registerfragen. App1.479.

GS3-Hauptziel187205 Multiplikation/Division vollständig inventarisieren und beide FSP-Bänder prüfen. Zugehörige Unterziele, Rechenstrategien, Zahlenräume und Lernzielebenen getrennt bewerten. Schriftliche Subtraktion2076 ist mit MA145/MA146 im dokumentierten Umfang bilanziert; keine vollständige GS-Zieldeckung. Deutsch bleibt abgeschlossen.


## MA-201 · Multiplikation und Division inventarisiert

MA201 inventarisiert den gesamten GS3-Block187205 mit17 Zeilen (16 neu). Positive begrenzte Inhaltsbelege für Aufgabenfamilien, Nachbaraufgaben, Regeln2/5/10 und Divisionskontrolle; Integration offen. Übrige Kandidaten bleiben ausdrücklich ungeklärt, kein pauschaler Nichtanschluss.146 Karten,256 Inventurzeilen,24 Registerfragen; App1.479 unverändert.

MA201 fortsetzen: zuerst GS187209 Aufgabenfamilien als stufengleichen begrenzten Anschluss an FSP35439/35441/35442/35443 integrieren; GS Übertragen aus187205, FSP Kennen aus35439. Positive Faktoren, exakte Division, GS1000 ausdrücklich/FSP100 didaktisch aus35415, alle Werte einschließlich Umkehrkontrolle begrenzen. MA049 als GS1/2-Bestandsanschluss unverändert erhalten. Danach187210 Nachbaraufgaben,187214 Regeln2/5/10 und187217 Divisionskontrolle integrieren; übrige Zeilen des vollständig inventarisierten Blocks gesondert prüfen. Deutsch bleibt abgeschlossen.


## MA-202 · Aufgabenfamilien Klasse 3 integriert

MA147 verbindet GS187209 unterÜbertragen187205 mit FSP35441/35442/35443 unterKennen35439. Positive Faktoren, bekannte Ausgangsmultiplikation, exakte Division; Faktor1 und gleiche Faktoren zulässig. GS1000 ausdrücklich/FSP100 didaktisch.147 Karten,113 stufengleich,34 stufenübergreifend,256 Inventurzeilen,24 Registerfragen. App1.480.

GS187210 Nachbaraufgaben als stufengleichen begrenzten Anschluss an FSP35439/35442 prüfen und integrieren. Beide Produkte, veränderter Faktor und Ausgleichsbetrag begrenzen; GS Übertragen1000 ausdrücklich/FSP Kennen100 didaktisch aus35415. Danach187214 Regeln2/5/10 und187217 Divisionskontrolle; übrige Zeilen des GS3-Blocks187205 bleiben gesondert offen. Aufgabenfamilien187209 sind aufMA147 im dokumentierten Umfang integriert, keine erneute Variantenzerlegung ohne neue konkrete Quellenfrage. Deutsch bleibt abgeschlossen.


## MA-203 · Multiplikative Nachbaraufgaben Klasse 3

MA148 verbindet GS187210 unterÜbertragen187205 mit FSP-Bemerkung35442 unterKennen35439. Erhöhung eines Faktors um1 belegt, Verringerung als didaktische Umkehrung. Alle Faktoren, Produkte und Zwischenwerte begrenzt; Nullfälle berücksichtigt. GS1000 ausdrücklich/FSP100 didaktisch.148 Karten,114 stufengleich,34 stufenübergreifend,256 Inventurzeilen,24 Registerfragen. App1.481.

GS187214 Teilbarkeitsregeln2/3/5/9/10/100 einzeln prüfen: stufengleichen ausdrücklichen Teilanschluss2/5/10 an FSP35439/35444 integrieren, übrige Regeln gesondert bilanzieren. Zusammenhang mit187213 Teilbarkeit,187215 Quersumme und187221 Fachbegriffen getrennt halten. Danach187217 Divisionskontrolle. Aufgabenfamilien187209 und Nachbaraufgaben187210 sind aufMA147/MA148 im dokumentierten Umfang integriert; keine erneute Variantenzerlegung ohne neue konkrete Quellenfrage. Deutsch bleibt abgeschlossen.


## MA-204 · Teilbarkeitsregeln Klasse 3

MA149 verbindet Regeln2/5/10 ausGS187214 unterÜbertragen187205 mitFSP35444 unterKennen35439. Einerziffernkriterien didaktisch, Nullfall berücksichtigt. GS1000 ausdrücklich/FSP100 didaktisch. Regeln3/9/100 ohne hinreichenden direkten Beleg inFSP1/2 und3/4; keine ganze Zeile negativ.149 Karten,115 stufengleich,34 stufenübergreifend,256 Inventurzeilen,24 Registerfragen. App1.482.

GS187217 Kontrolle durch Umkehroperation als stufengleichen Teilanschluss an FSP35439/35447 konkret prüfen und integrieren. FSP-Ziel bezieht sich auf Divisionsaufgaben; Kontrolle der Multiplikation und Restdivision nicht pauschal mitdecken. GS Übertragen1000 ausdrücklich/FSP Kennen100 didaktisch aus35415, alle Kontrollwerte begrenzen. Danach übrige offene Zeilen des Blocks187205, insbesondere187213/203453 Restverständnis,187215 Quersummenherleitung und187221 Fachbegriffe getrennt prüfen.187214 ist für2/5/10 aufMA149 integriert, für3/9/100 ohne hinreichenden direkten FSP1/2- oder3/4-Regelbeleg bilanziert. Deutsch bleibt abgeschlossen.


## MA-205 · Divisionskontrolle Klasse 3

MA150 verbindetGS187217 unterÜbertragen187205 mitFSP35447 unterKennen35439. Exakte Division, positiver Divisor, Nullfälle und falsche Vermutungen mit begrenzten Kontrollprodukten. GS1000 ausdrücklich/FSP100 didaktisch.150 Karten,116 stufengleich,34 stufenübergreifend,256 Inventurzeilen,24 Registerfragen. App1.483.

GS187213 Teilbarkeit und203453 Division mit Rest gemeinsam gegen beide FSP-Bänder prüfen. Gerecht verteilen35435/35438, Umkehrbeziehung35441, Regeln35444 und Kontrolle35447 in ihren eigenen Ebenen und Grenzen unterscheiden; exakte Division nicht automatisch als Restdivisionsbeleg ausgeben. Danach187215 Quersummenherleitung und187221 Fachbegriffe sowie restliche offene Zeilen des Blocks187205. Divisionskontrolle187217 ist aufMA150 nur für ohne Rest lösbare Divisionen bilanziert; Multiplikationskontrolle bleibt gesondert offen. Deutsch bleibt abgeschlossen.


## MA-206 · Teilbarkeit und Restdivision abgegrenzt

Teilbarkeit187213 besitzt einen belegten Teilanschluss über Regeln2/5/10; Integration inMA149 noch offen. Für formale Division mit Rest203453 und die Restklärung in der Bemerkung187213 kein hinreichender direkter Beleg inFSP1/2 oder3/4. Der ausdrückliche Beleg38335 liegt inFSP5/6, LB2, und wird nicht vorgezogen. Keine neue Karte, App1.483 unverändert;150 Karten,256 Inventurzeilen,24 offene Registerfragen.

GS187213: den belegten Ausschnitt Teilbarkeit durch2/5/10 in MA149 integrieren; keine Restklärung oder allgemeine Division mit Rest mitdecken. GS Übertragen aus187205, FSP Kennen aus35439; GS1000 ausdrücklich/FSP100 didaktisch aus35415. Danach187215 Quersummenherleitung und187221 Fachbegriffe sowie übrige offene Zeilen des Blocks187205 prüfen.203453 ist in MA206 ohne hinreichenden direkten Anschluss in FSP1/2 und3/4 bilanziert; späterer Beleg38335 gehört zu5/6. Deutsch bleibt abgeschlossen.


## MA-207 · Teilbarkeit aufMA149 ergänzt

MA149 ergänzt den Quellenanschluss187213 ausschließlich für Teilbarkeit durch2/5/10. Restklärung bleibt getrennt und nicht gedeckt. GS1000 ausdrücklich/FSP100 didaktisch; amtliche Ebenen Übertragen/Kennen.150 Karten,338 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.484.

GS187215 Quersummenherleitung zur Teilbarkeit9 und187221 Fachbegriffe getrennt gegen beide FSP-Bänder prüfen. Keine Regel3/9 oder aktive Fachwortforderung aus35444 erfinden. Danach übrige offene Zeilen des GS3-Blocks187205.187213 ist aufMA149 nur für Teilbarkeitsentscheidung2/5/10 integriert; Restklärung und203453 bleiben ohne hinreichenden direkten Anschluss bilanziert (MA206). Deutsch bleibt abgeschlossen.


## MA-208 · Quersummenherleitung und Fachbegriffe

MA208 bilanziert187215 Quersummenherleitung zur Teilbarkeit9 und187221 aktive Fachwortforderung nach Prüfung beider FSP-Bänder ohne hinreichenden direkten Anschluss. Regeln2/5/10 sowie allgemeines Sprach- und Strategielernen werden nicht zur Quersummenherleitung oder aktiven Verwendung aller GS-Fachwörter erweitert.150 Karten,338 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.484 unverändert.

GS187208 Multiplikation mit Vielfachen von10 und187212 Zerlegen des Faktors bzw. Dividenden gemeinsam gegen beide FSP-Bänder prüfen; Kernaufgaben, fortgesetzte Addition und allgemeine Lösungsstrategien von einem belegten Stellenwert-/Zerlegungsverfahren trennen. Danach187211 gleichsinniges/gegensinniges Verändern,187216 Bruchteile und restliche offene Zeilen des Blocks187205 einschließlich Multiplikationskontrolle.187215/187221 sind inMA208 ohne hinreichenden direkten Anschluss für Quersummenherleitung bzw. aktive GS-Fachwortforderung bilanziert. Deutsch bleibt abgeschlossen.


## MA-209 · Vielfache10 und multiplikatives Zerlegen

MA209 prüft187208 und187212 gegen beide FSP-Bänder. Positiv: Faktor10 als enger Teil von Vielfachen10 und additive Faktorzerlegung über bekannte Kernprodukte als didaktischer Strategieausschnitt. Nicht belegt sind daraus eine allgemeine Zehneranalogie oder ein Dividendzerlegungsverfahren. Integration der positiven Ausschnitte ist vorbereitet, noch offen.150 Karten,338 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.484 unverändert.

Zuerst GS187212 Faktorzerlegung als stufengleichen begrenzten Anschluss an FSP35439/35442 integrieren: Summe zweier bekannter Kernprodukte der2/5/10 bei gleichem zweitem Faktor, alle Faktoren1..10 und beide Teilprodukte sowie Summe bis100; als didaktische Konkretisierung kennzeichnen. GS Übertragen aus187205, FSP Kennen aus35439. MA047 als GS1/2-Bestandskarte unverändert erhalten. Danach GS187208 für den ausdrücklich belegten Sonderfall Faktor10 aus35442/35443 integrieren; keine allgemeine Zehneranalogie erfinden. Dividendzerlegung bleibt mangels konkretem Verfahrensbeleg ungedeckt. Anschließend187211,187216 und übrige Blockaspekte prüfen. Deutsch bleibt abgeschlossen.


## MA-210 · Additive Faktorzerlegung Klasse3

MA151 integriert additive Faktorzerlegung mit zwei bekannten Kernprodukten als didaktischen Teilanschluss. GS Übertragen/FSP Kennen; GS1000 ausdrücklich, gemeinsamer Ausschnitt100 gewählt; FSP100 didaktisch.151 Karten,117 stufengleich,34 stufenübergreifend,339 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.485.

GS187208 für den ausdrücklich belegten Sonderfall Faktor10 ausFSP35442/35443 integrieren; keine allgemeine Zehneranalogie erfinden. GS Übertragen aus187205/FSP Kennen aus35439, GS1000 ausdrücklich/FSP100 didaktisch. Danach187211 gleichsinniges/gegensinniges Verändern,187216 Bruchteile und übrige offene Blockaspekte einschließlich Multiplikationskontrolle.187212 ist aufMA151 ausschließlich für additive Zerlegung in bekannte Kernprodukte integriert; Dividendzerlegung bleibt gemäßMA209 ohne hinreichenden konkreten Anschluss. Deutsch bleibt abgeschlossen.


## MA-211 · Faktor10 als Teilanschluss

MA152 integriert ausschließlich Faktor10 mit weiterem Faktor1..10 als begrenzten stufengleichen Anschluss. GS Übertragen/FSP Kennen, GS1000 ausdrücklich und gemeinsamer Ausschnitt100 gewählt, FSP100 didaktisch.152 Karten,118 stufengleich,34 stufenübergreifend,340 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.486.

GS187211 gleichsinniges/gegensinniges Verändern zusammen mit187219 strukturierten Aufgabenformaten gegen beide FSP-Bänder prüfen; konstantes Produkt und konstanter Quotient getrennt behandeln. Allgemeine Lösungsstrategien oder additive Veränderungsbelege nicht pauschal übertragen. Danach187216 Bruchteile,187218/187220 Muster sowie Multiplikationskontrolle187217.187208 ist aufMA152 nur für Faktor10 begrenzt integriert, keine allgemeine Zehneranalogie. Deutsch bleibt abgeschlossen.


## MA-212 · Produkt- und Quotientenkonstanz

MA212 trennt Produkt- und Quotientenkonstanz: kein hinreichender konkreter FSP1/2- oder3/4-Beleg für die inGS187211 beschriebenen Transformationen. Der entsprechende Bemerkungsaspekt von187219 ist ebenfalls nicht gedeckt; die ganze Formatzeile bleibt wegen anderer Kandidaten wieVierergruppen offen.152 Karten,340 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.486 unverändert.

GS187216 Bruchteile gegen beide FSP-Bänder prüfen; Hälfte, Viertel und drei Viertel sowie Mengen-/Flächenbezug getrennt bilanzieren. Danach187218/187219/187220 Muster und strukturierte Aufgabenformate zusammen prüfen: FSP35442 Vierergruppen als eigenen positiven Formatkandidaten berücksichtigen, nicht mit unbelegtem gegensinnigem Verändern gleichsetzen.187211 ist inMA212 ohne hinreichenden direkten Transformationsbeleg bilanziert;187219 bleibt für andere belegte Formatstrukturen offen. Multiplikationskontrolle187217 weiterhin gesondert offen. Deutsch bleibt abgeschlossen.


## MA-213 · Bruchteile nach Anzahl und Fläche getrennt

MA213 differenziert187216: halbe Anzahlen über35435/35437 und geometrische Hälften über35432/35434 sind positive, unterschiedlich begründete Teilanschlüsse; Integration offen. Viertel/drei Viertel nicht aus Uhrsprache oder späteren FSP5/6-Bruchzielen übernehmen.152 Karten,340 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.486 unverändert.

GS187216 zunächst für die Hälfte einer geraden positiven Anzahl stufengleich anFSP35435/35437 integrieren: GS Übertragen aus187205 bis1000 ausdrücklich/FSP Einblick gewinnen,100 didaktisch aus35415. Ganze Anzahl, beide gleichen Teilanzahlen und alle Zwischen-/Kontrollwerte begrenzen; keine Bruchnotation, Viertel oder drei Viertel automatisch übernehmen. MA116 bleibt Beherrschen187182 und darf nicht mit dieser GS-Ebene vermischt werden. Flächige Hälfte über35432/35434 danach gesondert integrieren, ohne Zahlenraum100 auf Flächen zu übertragen und ohne MA098 zu überschreiben. Anschließend187218/187219/187220 und Multiplikationskontrolle187217. Deutsch bleibt abgeschlossen.


## MA-214 · Hälfte einer Anzahl

MA153 integriert die Hälfte einer geraden positiven Anzahl. GS Übertragen/FSP Einblick gewinnen; GS1000 ausdrücklich, gemeinsamer Ausschnitt100 gewählt, FSP100 didaktisch.153 Karten,119 stufengleich,34 stufenübergreifend,341 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.487. MA116 bleibt unverändert.

GS187216 flächige Hälfte über FSP35432/35434 gesondert integrieren: GS Übertragen187205/FSP Kennen35432; vertrautes Rechteck mit echter Spiegelachse parallel zu einem Seitenpaar und zwei deckungsgleichen Teilrechtecken. Fachspezifischer nichtnumerischer Geltungsbereich, keine Zahlenraumgrenze100 auf Flächen übertragen. MA098 mit GS-Einblick-Zielen unverändert bewahren. Anzahlhälfte aufMA153 begrenzt integriert; Viertel/drei Viertel bleiben gemäßMA213 ohne hinreichenden konkreten Beleg. Danach187218/187219/187220 Muster/Formatstrukturen und Multiplikationskontrolle187217. Deutsch bleibt abgeschlossen.


## MA-215 · Hälfte einer Rechteckfläche

MA154 integriert die Hälfte einer vertrauten Rechteckfläche als qualitativen Spiegelhalbierungsfall. GS Übertragen/FSP Kennen, fachspezifischer Geltungsbereich ohne erfundene Zahlenobergrenze.154 Karten,120 stufengleich,34 stufenübergreifend,341 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.488. MA098 undMA153 unverändert.

GS187218/187219/187220 Muster und strukturierte Aufgabenformate gemeinsam gegen beide FSP-Bänder prüfen. FSP35442 Vierergruppen als eigenen positiven Formatkandidaten berücksichtigen; nicht mit unbelegter Produktkonstanz oder allgemeiner Musterfortsetzung gleichsetzen. Danach Multiplikationskontrolle187217.187216 ist aufMA153 für Anzahlhälften undMA154 für spiegelbildliche Rechteckhälften begrenzt integriert; Viertel/drei Viertel gemäßMA213 ohne hinreichenden konkreten Beleg, keine vollständige Bruchteildeckung. Deutsch bleibt abgeschlossen.


## MA-216 · Muster und Formate getrennt

MA216 trennt Musterziel187218, Formatzeile187219 und Entdeckerpäckchen187220. Vierergruppe und lokaler Nachbarbezug sind begrenzte positive Kandidaten aufMA147/148; Beschreiben, längere Fortsetzung und freie Regelentdeckung bleiben gesondert offen.154 Karten,341 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.488 unverändert.

Zuerst GS187219 strukturierte Aufgabenformate als begrenzten Vierergruppen-Anschluss auf bestehenderMA147 integrieren.187218 bleibt übergeordnetes Musterziel als Kontext, nicht pauschal vollständig zugeordnet. GS Übertragen187205/FSP Kennen35439, GS1000 ausdrücklich/FSP100 didaktisch aus35415; bestehende positive Faktoren und sämtliche Zwischen-/Kontrollgrenzen erhalten. Danach GS187220 für den bekannten lokalen Nachbarbezug aufMA148 prüfen und integrieren, ohne Entdeckerpäckchen als Aufgabe vorzuschlagen. Eigenständiges Beschreiben, längere Fortsetzungen, Regelentdeckung und Wahlbereichsvoraussetzungen187218 bleiben gesondert offen; anschließend Multiplikationskontrolle187217. Deutsch bleibt abgeschlossen.


## MA-217 · Vierergruppen als Strukturanschluss

MA217 ergänzt aufMA147 den begrenzten GS-Formatanschluss187219 für bekannte Vierergruppen;187218 bleibt Kontext. Keine neue Karte, Feinziele und Grenzen unverändert.154 Karten,120 stufengleich,34 stufenübergreifend,343 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.489.

GS187220 für den bekannten lokalen Nachbarbezug auf bestehenderMA148 fachlich integrieren; keine neue Karte allein für Entdeckerpäckchen und keine Aufgaben/Lernhandlungen automatisch vorschlagen. Eigenständiges Beschreiben, längere Fortsetzungen, Regelentdeckung und Wahlbereichsvoraussetzungen187218 bleiben gesondert offen; danach Multiplikationskontrolle187217.187219 ist aufMA147 ausschließlich für eine bekannte endliche Vierergruppe integriert,187218 nur Kontext; Produktkonstanz gemäßMA212 nicht gedeckt. Deutsch bleibt abgeschlossen.


## MA-218 · Lokaler Nachbarzusammenhang

MA218 ergänzt aufMA148 den begrenzten GS-Anschluss187220 für den bekannten lokalen Nachbarzusammenhang;187218 bleibt Kontext. Keine neue Karte, Feinziele und Grenzen unverändert.154 Karten,120 stufengleich,34 stufenübergreifend,344 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.490.

GS187218 eigene Anforderungen getrennt prüfen: Beschreiben eines bekannten multiplikativen Zusammenhangs, längere endliche Fortsetzung und Regelentdeckung. FSP35415 Sprachziel,35442 Kernfolgen/Nachbarbezug sowie35571/35578/35580 Knobel-Wahlbereich mit eigenen Voraussetzungen unterscheiden; beide Bänder prüfen. Keine ganze Musterdeckung ausMA147/148 ableiten. Danach Multiplikationskontrolle187217.187220 ist aufMA148 nur für den bekannten lokalen Nachbarzusammenhang integriert. Deutsch bleibt abgeschlossen.


## MA-219 · Sprache und Musterfortsetzung

MA219 prüft187218 getrennt: sprachlicher Nachbarbezug über übergreifendes35415 und konkretes35442 positiv; bekannte Kernfolgen weiterer begrenzter Kandidat. Wahlbereich35580 und freie Regelentdeckung nicht pauschal übernehmen.154 Karten,344 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.490 unverändert.

GS187218 zunächst für das umgangssprachliche Beschreiben des bekannten lokalen Nachbarzusammenhangs aufMA148 integrieren. FSP-Lernzielebene bleibt Kennen aus35439; Sprachdimension ausdrücklich als didaktische Konkretisierung des übergreifenden35415 kennzeichnen, keine erfundene Ebene Beschreiben und kein stiller Wahlbereich35580. Unveränderten Faktor, Veränderung um1 und entsprechende Produktänderung zusammenhängend erfassen, keine Fachwort-/Schreibpflicht. Zahlen- und NullfallgrenzenMA148 erhalten. Danach begrenzte Fortsetzung bekannter Kernfolgen2/5/10 gesondert integrieren; freie Regelentdeckung bleibt getrennt. Anschließend Multiplikationskontrolle187217. Deutsch bleibt abgeschlossen.


## MA-220 · Nachbarzusammenhang beschreiben

MA220 ergänzt aufMA148 das Beschreiben des bekannten Nachbarzusammenhangs. GS Übertragen/FSP Kennen; FSP-Sprachdimension ausdrücklich didaktisch aus übergreifendem35415. Zahlen- und Nullfallgrenzen erhalten.154 Karten,344 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.491.

GS187218 für begrenzte Vorwärtsfortsetzung bekannter Kernfolgen2/5/10 integrieren: FSP35442/35443 unterKennen35439; bekannter Start und bekannte Regel, didaktisch festgelegte endliche Länge, Multiplikatoren1..10 als gewählter Ausschnitt, alle Faktoren/Produkte/Zwischenwerte bis100. Keine erfundene amtliche Folgenlänge. Freie Regelentdeckung und begrenzte Regelauswahl danach getrennt prüfen; anschließend Multiplikationskontrolle187217. MA148 deckt187218 nur für das Beschreiben des bekannten lokalen Nachbarzusammenhangs, keine gesamte Musterzeile. Deutsch bleibt abgeschlossen.


## MA-221 · Bekannte Kernfolgen vorwärts

MA221 integriert aufMA155 bekannte Kernfolgen2/5/10 vorwärts als begrenzten didaktischen Anschluss. GS Übertragen/FSP Kennen; GS1000 ausdrücklich/FSP100 didaktisch.155 Karten,121 stufengleich,34 stufenübergreifend,344 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.492.

GS187218 begrenzte Regelauswahl aus einer vorgegebenen endlichen Menge bekannter Regeln gesondert gegen beide FSP-Bänder und Wahlbereichsvoraussetzungen prüfen. Eine passende Regel, alle passenden Regeln und Eindeutigkeitsbeweis unterscheiden; freie eindeutige Rekonstruktion bleibt unbelegt. Danach Multiplikationskontrolle187217. MA155 deckt nur bekannte endliche Kernfolgen2/5/10 vorwärts mit Multiplikatoren1..10, MA148 nur bekannten lokalen Nachbarzusammenhang einschließlich Beschreibung. Keine ganze Musterdeckung. Deutsch bleibt abgeschlossen.


## MA-222 · Begrenzte Multiplikationsregelauswahl

MA222 grenzt bekannte Multiplikationsregelauswahl als didaktischen Kandidaten im FSP3/4-Wahlbereich2 ab; keine freie eindeutige Regelrekonstruktion.155 Karten,344 Quellenanker,256 Inventurzeilen,24 Registerfragen; App1.492 unverändert.

GS187218 für eine passende Regel aus vorgegebenen bekannten festen Multiplikationsregeln integrieren: FSP3/4 Wahlbereich2 unterKennen35571 mit35577/35578/35580; Recheninhalt35439/35443. Alle Ausgangsglieder außer dem letzten und alle angebotenen Faktoren ganzzahlig1..10; sämtliche Kandidatenprodukte und Zwischen-/Kontrollwerte bis100. Mindestens eine angebotene Regel passt zum gesamten endlichen Ausschnitt. Keine Forderung nach allen Regeln oder Eindeutigkeitsbeweis; keine freie Regelentdeckung. Eigene Karte mit expliziter Wahlbereichsvoraussetzung, MA133 undMA155 unverändert. Danach Multiplikationskontrolle187217. Deutsch bleibt abgeschlossen.


## MA-223 · Blockabschluss und vollständiger Einzelzeilenzähler

MA223 schließt den Multiplikationsblock187205 mit17 Zielzeilen ab.157 Karten,23 Registerfragen. Vollbestand489 GS-Zielzeilen; 429 ausstehende Zeilenentscheidungen, davon 233 ohne Einzelzeilenaudit, 23 konkrete Registerentscheidungen und 173 zu klärende Abschlussstatus im Altbestand. Kein Vollabdeckungsanspruch. App1.493.

Zuerst offene Einzelentscheidung page912_1837 (sprachliches Verwenden von das Doppelte/die Hälfte) abschließen; vorhandene Karten und übergreifende Sprachziele beider FSP-Bänder prüfen und Entscheidung samt Integration im selben Paket sichern. Danach weitere Registerfragen in GS-Reihenfolge. Maßgeblicher vollständiger Zeilenzähler: individual_review_inventory.json. Alte Restumfänge erst fachlich als echte offene Entscheidung oder dokumentierte Grenze einordnen; keine Wiederöffnung allein wegen fehlender vollständiger GS-Deckung. Deutsch abgeschlossen.


## MA-224 · Doppelte und halbe Anzahlen: Sprache und Inhalt

MA224 schließt die Fachwortfrage1837 und den alten Reststatus1847 ab;187045 erneut bestätigt ohne Doppelzählung. MA011 bleibt mathematischer Anschluss mit präzisierten Bereichsgrenzen, kein zusätzlicher aktiver Fachwortauftrag.157 Karten,22 Registerfragen;427 ausstehende Zeilenentscheidungen (233 ohne Einzelzeilenaudit,22 konkrete Anschlussentscheidungen,172 Abschlussstatus zu klären). App1.494.

Offene Einzelentscheidung page912_1849 Nutzen von Analogien der Stellenwerte abschließen. FSP1/2-37871/37885 und FSP3/4-35468/35485 prüfen; MA024/025 und RechenübertragungMA030 nicht mit vollständigem Strukturauftrag gleichsetzen. Quellenentscheidung und nötige Kartenintegration im selben Paket. Danach weitere Registerfragen in GS-Reihenfolge; individual_review_inventory.json fortführen. Deutsch abgeschlossen.


## MA-225 · Begrenzte Stellenwertanalogie

MA225 schließt1849 als begrenzten Stellenwertanalogie-Anschluss aufMA025 ab: wiederkehrende Zehn-zu-eins-Beziehung, GS1/2 zuFSP3/4, beide Beherrschen und bis100.157 Karten,345 Quellenanker,21 Registerfragen;426 ausstehende Zeilenentscheidungen (233 ohne Einzelzeilenaudit,21 konkrete Anschlussentscheidungen,172 Alt-Abschlussstatus). App1.495.

Offene Sprachentscheidungen page912_187049 (Zahlbezeichnungen und Vergleichsformulierungen) und page912_187053 (Hunderter, Stellenwert, Stellenwerttafel) als zusammenhängendes Paket gegen beide FSP-Bänder abschließen. Inhaltsbelege, aktive Benennung und übergreifende Sprachziele trennen; MA024 und weitere Bestandskarten einbeziehen. Kein Nichtanschluss allein wegen abweichenden Wortlauts. Einzelzeilenzähler fortführen; Deutsch bleibt abgeschlossen.


## MA-226 · Stellenwertbegriffe

MA226 schließt die Sprachzeile187053 mit dem bestehenden Einer-/Zehner-AnschlussMA024 und dokumentierter Grenze für Hunderter/Stellenwert/Stellenwerttafel ab. Keine zusätzliche amtliche Fachwortpflicht aus einem Darstellungsmittel abgeleitet.157 Karten und App1.495 unverändert.20 Registerfragen;425 ausstehende Zeilenentscheidungen (233 ohne Einzelzeilenaudit,20 konkrete Fragen,172 Alt-Abschlussstatus).187049 bleibt konkret offen, keine bloße Inventarisierung als Prüfung gezählt.

Sprachentscheidung page912_187049 abschließen: Zahlwort/Ziffer/Zahl, Vorgänger/Nachfolger/Nachbarzehner und Zahlenvergleichsformulierungen einzeln prüfen. Für größer/kleiner/gleich nicht nur nach identischem Wortlaut suchen, sondern symbolischen Vergleich37956 und Sprachbegleitung37739 sowie35463/35415 auf einen didaktisch begrenzten sprachlichen Teilanschluss prüfen. Bestehende Zwischen- und ParitätsanschlüsseMA014/023 erhalten. Nötige Kartenintegration im selben Paket; anschließend Verdoppelstrategie187057. Deutsch bleibt abgeschlossen.


## MA-227 · Zahlenvergleichssprache und Nachbarzehner

MA227 schließt Sprachzeile187049 ab: Vergleichssprache aufMA021 und Bezeichnung Nachbarzehner aufMA022 didaktisch ergänzt; bestehende Zwischen-/Paritätsbezüge erhalten. Keine gesamte Fachwortliste als gedeckt ausgegeben.157 Karten,345 Quellenanker,19 Registerfragen;424 ausstehende Zeilenentscheidungen (233 ohne Einzelzeilenaudit,19 konkrete Fragen,172 Alt-Abschlussstatus). App1.496.

Verdoppeln als additive Strategie page912_187057 unter Kennen1857 abschließen. FSP1/2 Rechenwege37885 und FSP3/4 Verdoppeln35437 unter Einblick gewinnen35435 sowie gleiche Summanden35440/Strategien35442/35485 prüfen. MengenverdopplungMA011 nicht als vollständigen Strategieanschluss oder falsche GS-Lernzielebene übernehmen. Belegte didaktische Verbindung einschließlich Zahlen-/Zwischenergebnisgrenzen integrieren; keine offene Frage allein wegen Teildeckung. Deutsch bleibt abgeschlossen.


## MA-228 · Bekannte Verdopplung als Nachbarstrategie

MA228 schließt187057 mit bekanntem Verdopplungsergebnis als Start einer Plus-eins-Nachbarableitung aufMA031 ab. Stufengleicher didaktischer Sonderfall, GS100/FSP20 ausdrücklich; keine gesamte Verdoppelstrategie.157 Karten,346 Quellenanker,18 Registerfragen;423 ausstehende Zeilenentscheidungen (233 ohne Einzelzeilenaudit,18 konkrete Fragen,172 Alt-Abschlussstatus). App1.497.

Sprachzeile page912_187073 abschließen: die14 offenen Additions-/Subtraktionsbegriffe einzeln gegen beide FSP-Bänder prüfen; bestehender Summe-Anschluss bleibt erhalten. Explizite Bemerkungsbegriffe, sprachliches Beschreiben von Operationen und eigenständige Fachwortpflicht unterscheiden. Belegte didaktische Teilanschlüsse samt Kartenintegration im selben Paket; anschließend Aufteilen/Rest187075. Deutsch bleibt abgeschlossen.


## MA-229 · Operationsbegriffe und Sprachgrenzen

MA229 schließt187073 mit neun begrenzten neuen Sprachaspekten und fünf begründeten Wortgrenzen ab; Summe-Anschluss bleibt.158 Karten, 348 Quellenanker,17 Registerfragen;422 ausstehende Zeilenentscheidungen (233 ohne Einzelzeilenaudit,17 konkrete Fragen,172 Alt-Abschlussstatus). Eine Zeilenentscheidung abgeschlossen, nicht14 Zeilen gezählt. App1.498.

Aufteilen und Rest in GS187075 abschließen: bekannte Gruppengröße/gesuchte Gruppenanzahl gegenüber Verteilen trennen; beide FSP-Bänder einschließlich35435/35438/35440/35441 prüfen. MA044/045 bewahren, belegte Teilanschlüsse samt Grenzen integrieren, Restdeutung nicht aus restfreier Division ableiten. Danach weitere Registerfragen in GS-Reihenfolge. Deutsch bleibt abgeschlossen.


## MA-230 · Restfreies Aufteilen

MA230 schließt187075 ab: restfreies Aufteilen mit bekannter Gruppengröße aufMA045 didaktisch ergänzt, Verteilen klar getrennt; nichtverschwindende Reste nicht als gedeckt ausgegeben.158 Karten und348 Quellenanker unverändert.16 Registerfragen;421 ausstehende Zeilenentscheidungen (233 ohne Einzelzeilenaudit,16 konkrete Fragen,172 Alt-Abschlussstatus). Eine Zeilenentscheidung abgeschlossen. App1.499.

Halbieren als multiplikative Strategie GS187082 abschließen. GS-Kennen1881 mit Strategie1884 und FSP3/4-35437 unterEinblick gewinnen35435 von35440/35442 unterKennen35439 unterscheiden; beide FSP-Bänder prüfen. Bekannte Produktbeziehung, mögliche gerade Faktoren und sämtliche Zwischen-/Endergebnisse explizit abgrenzen. Bestehende MengenhalbierungMA044 nicht als ganzen Strategieanschluss ausgeben; belegte Konkretisierung im selben Paket integrieren. Danach Sprachzeile187086. Deutsch bleibt abgeschlossen.


## MA-231 · Halbieren eines bekannten Zehnerprodukts

MA231 schließt187082 ab: Halbieren vom bekannten Zehnerprodukt zum Fünferprodukt aufMA047, zweiter Faktor unverändert1..10. Didaktischer Teilanschluss, keine gesamte Halbierungsstrategie.158 Karten und348 Quellenanker unverändert.15 Registerfragen;420 ausstehende Zeilenentscheidungen (233 ohne Einzelzeilenaudit,15 konkrete Fragen,172 Alt-Abschlussstatus). Eine Zeilenentscheidung abgeschlossen. App1.500.

Sprachzeile187086 abschließen:23 multiplikative/divisive Begriffe einzeln gegen beide FSP-Bänder prüfen. Explizite Bemerkungsbegriffe, übergreifendes Fachwortverständnis35415 und Versprachlichen35441 von eigenständiger aktiver Wortpflicht trennen. Begrenzte Sprachanschlüsse einschließlich bestehenderMA158 sowie MA044–051 prüfen und erforderliche Integration im selben Paket abschließen. Deutsch bleibt abgeschlossen.


## MA-232 · Multiplikative und divisive Fachbegriffe

MA232 schließt Sprachzeile187086 mit23 Einzelbegriffen ab:15 begrenzte Sprachbezüge auf fünf bestehenden Karten, acht zusätzliche Wortanschlüsse nicht bestätigt.158 Karten,349 Quellenanker. Registerfragen15→14; ausstehende Zeilenentscheidungen420→419 (233 ohne Einzelzeilenaudit,14 konkrete Fragen,172 Alt-Abschlussstatus).70 von489 Zeilen abschließend entschieden.23 Begriffe zählen als eine GS-Zeilenentscheidung. App1.501.

GS1/2-1917 Geldbeträge in der Stellenwerttafel abschließen: Geldhandlungen und Einheiten beider FSP-Bänder mit dekadischer Stellenstruktur und100-Cent-Beziehung getrennt prüfen. Bestehende Karten einbeziehen; eine belegte didaktische Verbindung einschließlich notwendiger Integration im selben Paket abschließen. Deutsch bleibt abgeschlossen.


## MA-233 · Geldbeträge in der Stellenwerttafel

MA233 schließt1917 ab: Geld-Stellenwertdarstellung auf bestehenderMA056 als didaktischer stufenübergreifender Teilanschluss ergänzt.10:1 zwischen Stellen und100:1 zwischen Euro/Cent getrennt; keine erfundene Betragsobergrenze.158 Karten,350 Quellenanker. Registerfragen14→13; ausstehende Zeilenentscheidungen419→418 (233 ohne Einzelzeilenaudit,13 konkrete Fragen,172 Alt-Abschlussstatus).71 von489 Zeilen abschließend entschieden. App1.502.

GS1/2-187116 Längen mit zwei Einheiten abschließen: gemischte Meter-Zentimeter-Angaben gegen beide FSP-Bänder prüfen;35514/35515 und Schreibweisen35518 sowie bestehendeMA062/MA064 einbeziehen. Einheitenbeziehung, mögliche Zahlenrahmen und normalisierte Schreibweise getrennt behandeln; erforderliche Integration und Tests im selben Paket. Deutsch bleibt abgeschlossen.


## MA-234 · Gemischte Meter-Zentimeter-Messangaben

MA234 schließt187116 ab: gemischte Meter-Zentimeter-Messangabe als didaktischer stufenübergreifender Teilanschluss aufMA064 ergänzt; kein Umrechnen aus Kommametern oder Gesamtzentimetern.158 Karten,351 Quellenanker. Registerfragen13→12; ausstehende Zeilenentscheidungen418→417 (233 ohne Einzelzeilenaudit,12 konkrete Fragen,172 Alt-Abschlussstatus).72 von489 Zeilen abschließend entschieden. App1.503.

GS1/2-187120 Einheitenwahl und benachbartes Umrechnen abschließen: vorbereitenden Vergleich/Größeninvarianz aus1m=100cm35515 von benachbarten Einheiten mm/cm/dm/m und allgemeinem Umrechnungsverfahren trennen. Beide FSP-Bänder und bestehendeMA062/MA064 prüfen; belegten Teilanschluss integrieren, übrige Unterschiede abschließend begrenzen. Deutsch bleibt abgeschlossen.


## MA-235 · Einheitenvergleich und gleiche Länge

MA235 schließt187120 ab:MA159 für1m=100cm und größere Einheit/gleiche Länge ergänzt, ausschließlich vorbereitender Bemerkungsanschluss. Keine selbstständige Einheitenwahl oder benachbarte Umrechnung behauptet.159 Karten,123 stufengleich/36 stufenübergreifend,352 Quellenanker. Registerfragen12→11; ausstehende Zeilenentscheidungen417→416 (233 ohne Einzelzeilenaudit,11 konkrete Fragen,172 Alt-Abschlussstatus).73 von489 Zeilen abschließend entschieden. App1.504.

GS1/2-187127 Zeitspannen Tag/Woche und Monat/Jahr abschließen: Kalenderorientierung von Dauereinheiten und Umrechnungen trennen; beide FSP-Bänder und vorhandene Zeitkarten prüfen. Qualitativen Vorbereitungsanschluss nur mit konkreten Quellen integrieren; übrige Unterschiede abschließend begrenzen. Deutsch bleibt abgeschlossen.


## MA-236 · Dauereinheiten und Kalenderbezüge getrennt

MA236 schließt187127 ab: Tag/Woche und Monat/Jahr als Dauereinheiten getrennt geprüft; allgemeine Dauer- und Kalenderbezüge bleiben erhalten, kein hinreichend spezifischer zusätzlicher direkter Anschluss. Keine neue Karte oder App-Änderung.159 Karten,352 Quellenanker,App1.504 unverändert. Registerfragen11→10; ausstehende Zeilenentscheidungen416→415 (233 ohne Einzelzeilenaudit,10 konkrete Fragen,172 Alt-Abschlussstatus).74 von489 Zeilen abschließend entschieden.

GS1/2-187138 Zeitspannenberechnung innerhalb derselben Stunde abschließen: Minutenbezug35547/35549 und Beschränkung volle Stunden35552 getrennt prüfen; vorhandeneMA075/MA077/MA078 nicht automatisch als Minutenberechnung ausgeben. Beide FSP-Bänder prüfen und belegten Ausschnitt samt Integration/Tests oder begründete Grenze im selben Paket abschließen. Deutsch bleibt abgeschlossen.


## MA-237 · Minutenrechnung und Vorleistungen getrennt

MA237 schließt187138 ab: Minutenberechnung innerhalb derselben Stunde nach Prüfung beider FSP-Bänder ohne hinreichend spezifischen direkten Beleg entschieden; Dauer-, Ablese-, Mess- und Stundenanschlüsse bleiben erhalten.159 Karten und352 Quellenanker,App1.504 unverändert. Registerfragen10→9; ausstehende Zeilenentscheidungen415→414 (233 ohne Einzelzeilenaudit,9 konkrete Fragen,172 Alt-Abschlussstatus).75 von489 Zeilen abschließend entschieden.

GS1/2-1962 Säulen- und Balkendiagramme abschließen: FSP1/2 Umweltdaten darstellen37959 gegen quantitative Längenkodierung, gemeinsame Grundlinie und Kategorienzuordnung prüfen; einen didaktisch begrenzten Einerschritt-Ausschnitt nicht allein wegen fehlender wörtlicher Diagrammnennung verwerfen. Beide FSP-Bänder prüfen; bei Beleg Kartenintegration und Tests im selben Paket, sonst begründete Grenze. Danach Fachbegriffe1963. Deutsch bleibt abgeschlossen.


## MA-238 · Anzahldaten in einem geklärten Diagrammrahmen

MA238 schließt1962 ab:MA160 stellt Anzahldaten im geklärten Säulen-/Balkendiagrammrahmen dar; Diagrammform didaktisch konkretisiert, FSP1/2 bis20 aus Bandziel abgeleitet.160 Karten,124 stufengleich/36 stufenübergreifend,353 Quellenanker. Registerfragen9→8; ausstehende Zeilenentscheidungen414→413 (233 ohne Einzelzeilenaudit,8 konkrete Fragen,172 Alt-Abschlussstatus).76 von489 Zeilen abschließend entschieden. App1.505.

GS1/2-1963 neun Tabellen-/Diagrammbegriffe einzeln abschließen. Tabelle zuMA080 und Säulen-/Balkendiagramm zuMA160 in ihrer tatsächlichen Belegart prüfen; Inhaltsanschluss nicht automatisch als amtliche Fachwortpflicht ausgeben. Spalte, Zeile, Zelle, Kopfspalte, Kopfzeile und Achse gesondert prüfen; Spiegelachse ist keine Diagrammachse. Beide FSP-Bänder, Sprachziele und notwendige Kartenintegration im selben Paket. Deutsch bleibt abgeschlossen.


## MA-239 · Tabellen- und Diagrammwörter einzeln geprüft

MA239 schließt1963 nach neun Wortprüfungen ab: unterstützte Bezeichnung Tabelle aufMA080 didaktisch ergänzt; acht weitere aktive Fachwortanschlüsse nicht bestätigt.160 Karten,354 Quellenanker. Registerfragen8→7; ausstehende Zeilenentscheidungen413→412 (233 ohne Einzelzeilenaudit,7 konkrete Fragen,172 Alt-Abschlussstatus).77 von489 Zeilen abschließend entschieden; neun Begriffe zählen als eine Zeilenentscheidung. App1.506.

GS1/2-187144 Kombinationen gegen beide FSP-Bänder abschließen: Muster/Reihung und geometrisches Probieren von systematischem Finden und Darstellen von Kombinationen trennen. Endliche vorgegebene Auswahlmöglichkeiten, zulässige Kombinationen und Vollständigkeitsanspruch getrennt prüfen; belegten Teilanschluss im selben Paket integrieren. Danach187145 Lösungswegbeschreibung und187146 Fachwort Kombination. Deutsch bleibt abgeschlossen.


## MA-240 · Geometrische Kombinationen und Suchweg

MA240 schließt drei kombinatorische Unterzeilen187144/187145/187146 ab:MA161 für zwei zulässige geometrische Anordnungen und unterstützte Suchwegbeschreibung im FSP-Wahlbereich1/2 ergänzt; Fachwort Kombination ohne hinreichend belegten direkten Anschluss entschieden.161 Karten,125 stufengleich/36 stufenübergreifend,358 Quellenanker. Registerfragen7→4; ausstehende Zeilenentscheidungen412→409 (233 ohne Einzelzeilenaudit,4 konkrete Fragen,172 Alt-Abschlussstatus).80 von489 Zeilen abschließend entschieden; Hauptziel187143 nicht zusätzlich gezählt. App1.507.

GS1/2-187148 einfache Zufallsexperimente gegen beide FSP-Bänder abschließen: zufälliger Vorgang und mögliche Ergebnisse von reinem Spiel/Probieren sowie kombinatorischem Anordnen trennen. Voraussetzungen und Grenzen belegter Anschlüsse im selben Paket integrieren. Danach187161,187168 und187197; anschließend172 Alt-Abschlussstatus und233 fehlende Einzelzeilenaudits systematisch prüfen. Deutsch bleibt abgeschlossen.


## MA-241 · Zufallsabhängige Spielhandlung als Erfahrungsanschluss

MA241 schließt die Anschlussfrage187148 und den alten Hauptzielstatus187147 ab. MA162 ergänzt den qualitativen zufallsabhängigen Einzelvorgang im vertrauten Spielkontext als begrenzten stufengleichen Erfahrungsanschluss; Ereignisschlüsse und Fachwörter bleiben gesondert unbelegt.162 Karten,126 stufengleich/36 stufenübergreifend,360 Quellenanker. Registerfragen4→3; ausstehende Einzelzeilenentscheidungen409→407 (233 ohne Einzelzeilenaudit,3 konkrete Fragen,171 Alt-Abschlussstatus).82 von489 Zeilen abschließend entschieden. Davon neu eine Unterzielentscheidung und eine Hauptziel-Abschlussklärung;187149/187150 nur erneut geprüft, nicht nochmals gezählt. App1.508.

GS3-187161 einander schneidende Geraden/Strecken abschließen:MA094 für gemeinsamen Endpunkt benachbarter Rechteckseiten prüfen und von inneren Schnittpunkten, beliebigen Winkeln und zusätzlichen FSP-Zeichenanforderungen trennen. Beide FSP-Bänder prüfen; belegten Teilanschluss im selben Paket integrieren. Danach187168 und187197, anschließend171 Alt-Abschlussstatus und233 fehlende Einzelzeilenaudits. Deutsch bleibt abgeschlossen.


## MA-242 · Begrenzter Schnittpunktbezug am Rechteck

MA242 schließt187161 ab:MA094 für den gemeinsamen Endpunkt benachbarter Rechteckseiten begrenzt zugeordnet. Keine inneren Schnitte oder beliebigen Winkel; FSP-Erkennen wird nicht zu Zeichnen umgedeutet.162 Karten unverändert,126 stufengleich/36 stufenübergreifend,361 Quellenanker. Registerfragen3→2; ausstehende Einzelzeilenentscheidungen407→406 (233 ohne Einzelzeilenaudit,2 konkrete Fragen,171 Alt-Abschlussstatus).83 von489 Zeilen abschließend entschieden. Keine neue Erstprüfung, keine neue Karte und keine zusätzliche Hauptzielzählung. App1.509.

GS3-187168 Schätzen von Flächeninhalten und Umfängen abschließen: Größenbezug, qualitative Vorstufe und belegte Mess-/Zahlenräume getrennt gegen beide FSP-Bänder prüfen. Vorhandene Flächen-/Umfangskarten prüfen; belegten Teilanschluss im selben Paket integrieren. Danach187197 Notationen/Rechenwege, anschließend171 Alt-Abschlussstatus und233 fehlende Einzelzeilenaudits. Deutsch bleibt abgeschlossen.


## MA-243 · Gesamte Randlänge schätzen

MA243 schließt187168 ab:MA163 für die geschätzte gesamte Dreiecksrandlänge ergänzt, mit Referenzbezug und vorab festgelegtem Genauigkeitsrahmen. Flächeninhaltsschätzung und Teilflächenanzahlschätzung ohne hinreichend belegten zusätzlichen Anschluss entschieden.163 Karten,127 stufengleich/36 stufenübergreifend,362 Quellenanker. Registerfragen2→1; ausstehende Einzelzeilenentscheidungen406→405 (233 ohne Einzelzeilenaudit,1 konkrete Frage,171 Alt-Abschlussstatus).84 von489 Zeilen abschließend entschieden. App1.510.

GS3-187197 Beschreiben, Vergleichen und Bewerten verschiedener Rechenwege und Notationsformen abschließen: vorhandene Karten und beide FSP-Bänder auf die verbleibenden Notations-/Bewertungsaspekte prüfen. Didaktische Darstellungsauswahl von amtlichem Ziel unterscheiden; belegte Teilanschlüsse im selben Paket integrieren. Danach171 Alt-Abschlussstatus und233 fehlende Einzelzeilenaudits systematisch prüfen. Deutsch bleibt abgeschlossen.


## MA-244 · Registerfragen entschieden, Einzelzeilenprüfung läuft weiter

MA244 schließt die letzte Registerfrage187197 mit belegter Teildeckung aufMA120/121/122 und dokumentierten Grenzen des eigenständigen Notations-/Effizienzvergleichs ab. Keine neue Karte, keine App-Änderung:163 Mathematikkarten,362 Quellenanker,App1.510. Registerfragen1→0; tatsächlich ausstehende Einzelzeilenentscheidungen405→404:233 ohne Einzelzeilenaudit und171 mit noch zu klärendem Alt-Abschlussstatus.85 von489 Zeilen abschließend entschieden. Null Registerfragen bedeutet ausdrücklich nicht Abschluss des Gesamtabgleichs.

GS1/2 Hauptziel1833 und Unterzeile1834 als erstes zusammenhängendes Paket der171 alten Abschlussstatus fachlich prüfen. Vorhandene Karten und alte Restangaben zu Zahlbedeutungen gegen beide FSP-Bänder abgleichen; Teildeckung, abgeschlossene Grenzen und wirklich ungeklärte Entscheidungen trennen. Danach weitere Zeilen des Zahlblocks, anschließend fehlende Einzelzeilenaudits; insgesamt404 ausstehende Entscheidungen. Keine neue Registerfrage allein wegen fehlender vollständiger Deckung. Deutsch bleibt abgeschlossen.


## MA-245 · Zahlbedeutung und Zahlenschreibweise getrennt

MA245 klärt zwei alte Abschlussstatus: Hauptziel1833 als Rahmenentscheidung ohne Mitabschluss seiner Kinderzeilen und1834 mit begrenzter Bedeutungsdeutung aufMA013. KarteMA013 präzisiert Zahlfunktion, Schreibweisen und fehlende allgemeine FSP-Obergrenze; GS bis100 ausdrücklich.163 Karten,362 Quellenanker unverändert. Ausstehende Entscheidungen404→402:233 ohne Einzelzeilenaudit,169 alte Abschlussstatus,0 Registerfragen.87 von489 Zeilen abschließend entschieden. App1.511; Deutsch bleibt abgeschlossen.

GS1/2-187038 und187039 Lesen/Sprechen/Schreiben von Zahlen und Zahlwörtern als zusammenhängendes Alt-Abschlusspaket prüfen: bestehendeMA012, Zahlwortgrenzen ausMA112 und beide FSP-Bänder getrennt betrachten. Keine bloße Zeichenleseleistung als Bedeutungsdeutung1834 zählen. Danach1835/187041 Zahlaspekte. Noch402 Einzelzeilenentscheidungen:233 fehlende Audits,169 Alt-Abschlussstatus; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-246 · Ziffernschreibweise und alphabetische Zahlwörter

MA246 schließt187038/187039 nach erneuter fachlicher Prüfung beider FSP-Bänder ab: bestehendeMA012 für Ziffernschreibweise und gesprochenen Zahlwert bestätigt; alphabetische Zahlwortformen bleiben dokumentierte Grenze, keine offene Frage.163 Karten,362 Quellenanker undApp1.511 unverändert. Ausstehende Entscheidungen402→400:233 ohne Einzelzeilenaudit,167 Alt-Abschlussstatus,0 Registerfragen.89 von489 Zeilen abschließend entschieden; zwei Statusklärungen, keine neuen Erstprüfungen. Deutsch bleibt abgeschlossen.

GS1/2-1835 grundlegende Zahlaspekte und187041 Ordinalzahl fachlich abschließen: vorhandeneMA010/MA014 und beide FSP-Bänder prüfen; Kardinalität, Rangposition, Zahlwortreihe und andere Ordnungszahlkontexte trennen. Keine gemeinsame Hauptzieldeckung aus einzelnen Karten ableiten,187040 nicht ungeprüft mitzählen. Noch400 Entscheidungen:233 fehlende Einzelzeilenaudits und167 Alt-Abschlussstatus; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-247 · Anzahl und ordinale Zahlposition getrennt

MA247 klärt1835 als übergeordnete Zahlaspektentscheidung und187041 mit begrenzter Deckung aufMA014. Anzahl, Zahlposition, Rang und Zahlengerade getrennt;187040 nicht erneut gezählt.163 Karten,362 Quellenanker undApp1.511 unverändert. Ausstehende Entscheidungen400→398:233 fehlende Audits,165 Alt-Abschlussstatus,0 Registerfragen.91 von489 Zeilen abschließend entschieden; zwei Statusklärungen, keine neuen Erstprüfungen. Deutsch bleibt abgeschlossen.

GS1/2-1836 Erfassen/Darstellen/Zerlegen von Mengen und187046 Teil-Ganzes-Beziehung als zusammenhängendes Alt-Abschlusspaket prüfen. BestehendeMA008/MA009/MA010/MA015 und weitere bereits entschiedene Unterzeilen berücksichtigen; feste Teilung, mehrere Zerlegungen und systematische Vollständigkeit getrennt gegen beide FSP-Bänder beurteilen. Keine bereits entschiedenen Zeilen nochmals zählen. Noch398 Entscheidungen:233 fehlende Einzelzeilenaudits und165 Alt-Abschlussstatus; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-248 · Mehrere Teil-Ganzes-Zerlegungen

MA248 schließt1836 als Mengenkontext und187046 Teil-Ganzes mit dokumentierter Teildeckung. MA015 um zwei verschiedene Zerlegungen derselben Gesamtanzahl präzisiert;37885 belegt Varianten und ausdrücklich bis20, GS bis100. Keine Vollständigkeitsforderung erfunden.163 Karten,362 Quellenanker unverändert. Ausstehende Entscheidungen398→396:233 fehlende Audits,163 Alt-Abschlussstatus,0 Registerfragen.93 von489 Zeilen abschließend entschieden; zwei Statusklärungen, keine neuen Erstprüfungen. App1.512; Deutsch bleibt abgeschlossen.

GS1/2-1842 Zahlbeziehungen/Orientierung und1843 Strukturen in Zahldarstellungen als zusammenhängendes Alt-Abschlusspaket prüfen. Vorhandene Karten und bereits entschiedene Unterzeilen auseinanderhalten; keine pauschale Blockdeckung oder erneute Zählung. Beide FSP-Bänder, insbesondere1/2-Zählhandlungen und3/4-Zahlenaufbau, prüfen. Noch396 Einzelzeilenentscheidungen:233 fehlende Einzelzeilenaudits,163 Alt-Abschlussstatus,0 konkrete offene Anschlussentscheidungen; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-249 · Zahlbeziehungen und Darstellungsstrukturen

MA249 schließt1842/1843 als Hauptziel-/Strukturkontext nach fachlicher Gegenprüfung beider FSP-Bänder. Zahlordnung, Zählschritte, Nachbarzehner, Teilbarkeit und Stellenwertstruktur getrennt; keine pauschale Darstellungs- oder Blockdeckung. Kinderzeilen nicht mitgeschlossen.163 Karten,362 Quellenanker undApp1.512 unverändert. Ausstehende Entscheidungen396→394:233 fehlende Audits,161 Alt-Abschlussstatus,0 Registerfragen.95 von489 Zeilen abschließend entschieden; zwei Statusklärungen, keine neuen Erstprüfungen. Deutsch bleibt abgeschlossen.

GS1/2-1846 Vorgänger/Nachfolger/Nachbarzehner als Alt-Abschlusspaket prüfen: bestehendeMA014/MA022, genaue Zehnerzahlen, Darstellungsgrenzen und beide FSP-Bänder.1844/1845 sowie Sprachentscheidung187049 nicht erneut zählen. Danach1848 gerade/ungerade und1850 Zahlenzerlegung. Noch394 Entscheidungen:233 fehlende Einzelzeilenaudits,161 Alt-Abschlussstatus,0 konkrete offene Anschlussentscheidungen; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-250 · Nachbarzahlen und Nachbarzehner

MA250 schließt1846 Vorgänger/Nachfolger/Nachbarzehner nach Prüfung beider FSP-Bänder mitMA014/MA022 ab. Volle Zehner als didaktische Grenze der gewählten Nachbarzehnerkarte geklärt, kein pauschaler Nichtanschluss. Eine Zeile trotz zweier Karten nur einmal gezählt.163 Karten,362 Quellenanker undApp1.512 unverändert. Ausstehende Entscheidungen394→393:233 fehlende Audits,160 Alt-Abschlussstatus,0 Registerfragen.96 von489 Zeilen abschließend entschieden; eine Statusklärung, keine neue Erstprüfung. Deutsch bleibt abgeschlossen.

GS1/2-1848 gerade/ungerade als Alt-Abschlusspaket prüfen: bestehendeMA023, Teilbarkeit durch2 gegenüber Paarbildung/Schrittzählen, beide FSP-Bänder, Null und Zahlenraumgrenzen. Bereits entschiedene Sprachzeile187049 nicht erneut zählen. Danach1850 Zahlenzerlegung. Noch393 Entscheidungen:233 fehlende Einzelzeilenaudits,160 Alt-Abschlussstatus,0 konkrete offene Anschlussentscheidungen; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-251 · Gerade und ungerade Zahlen

MA251 schließt1848 gerade/ungerade nach Prüfung beider FSP-Bänder aufMA023 ab. Mengenvergleich/Paarbildung von Teilbarkeit getrennt;0 ist im gewählten nichtnegativen Bereich eingeschlossen und gerade. GSBeherrschen/FSPKennen und ausdrücklicher/abgeleiteter Zahlenrahmen bleiben getrennt.163 Karten,362 Quellenanker undApp1.512 unverändert. Ausstehende Entscheidungen393→392:233 fehlende Audits,159 Alt-Abschlussstatus,0 Registerfragen.97 von489 Zeilen abschließend entschieden; eine Statusklärung, keine neue Erstprüfung. Deutsch bleibt abgeschlossen.

GS1/2-1850 Zerlegen von Zahlen als Alt-Abschlusspaket prüfen: bestehendeMA024 Zehner-Einer-Zerlegung, weitere additive Zerlegungen gegen37859/37885 und35468/35485 in beiden FSP-Bändern. MengenkarteMA015 und deren EntscheidungMA248 berücksichtigen, nicht ungeprüft als numerische Zerlegung umetikettieren. Danach187047 Darstellungswechsel. Noch392 Entscheidungen:233 fehlende Einzelzeilenaudits,159 Alt-Abschlussstatus,0 konkrete offene Anschlussentscheidungen; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-252 · Zahlenzerlegung und Rechenwegbezug

MA252 schließt1850 Zahlenzerlegung aufMA024 mit dokumentierter Teildeckung ab. Zehner-Einer-Zerlegung, Mengenpartition und additive Operandenzerlegung getrennt; weitere Rechenwegzerlegungen positiv berücksichtigt, nicht pauschal verneint oder doppelt gezählt.163 Karten,362 Quellenanker undApp1.512 unverändert. Ausstehende Entscheidungen392→391:233 fehlende Audits,158 Alt-Abschlussstatus,0 Registerfragen.98 von489 Zeilen abschließend entschieden; eine Statusklärung, keine neue Erstprüfung. Deutsch bleibt abgeschlossen.

GS1/2-187047 flexibles Wechseln zwischen Handlung/Bild/Sprache/Symbol/Sachsituation als Alt-Abschlusspaket prüfen: bestehendeMA010 und direkte Umkehrrichtungsbelege beider FSP-Bänder, insbesondere37941 und35463. Kontext1851 und Begründungszeile187048 sind bereits entschieden, nicht erneut zählen. Noch391 Entscheidungen:233 fehlende Einzelzeilenaudits,158 Alt-Abschlussstatus,0 konkrete offene Anschlussentscheidungen; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-253 · Bild und Zahl in beiden Richtungen

MA253 schließt187047 Darstellungswechsel ab:MA010 bleibt stufengleicher gerichteter Anschluss; neueMA164 ergänzt Bild ↔ Zahl fürGS1/2/FSP3/4, beide ausdrücklich bis100 und Beherrschen. Umkehrrichtung ausBemerkung35463, keine vollständige Wechselvielfalt behauptet.164 Karten,127 stufengleich/37 stufenübergreifend,362 Quellenanker. Ausstehende Entscheidungen391→390:233 fehlende Audits,157 Alt-Abschlussstatus,0 Registerfragen.99 von489 Zeilen abschließend entschieden; eine Statusklärung, keine neue Erstprüfung. App1.513; Deutsch bleibt abgeschlossen.

GS1/2-1852/1853 Positionssystem und Zahldarstellung als zusammenhängendes Alt-Abschlusspaket prüfen: Hauptziel-/Kontextdeckung von den eigenständigen Unterzeilen187050/1854/187051/187052 trennen. BestehendeMA024/025/026 und beide FSP-Bänder auf Stellenwert-, Bündelungs- und Darstellungsbelege prüfen. Kinder nicht ohne eigene Prüfung mitschließen. Noch390 Einzelzeilenentscheidungen:233 fehlende Audits,157 Alt-Abschlussstatus,0 konkrete offene Anschlussentscheidungen; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-254 · Positionssystem und Zahldarstellung

MA254 schließt1852/1853 als Hauptziel-/Darstellungskontext fachlich ab: stufengleiche Zehner-Einer-Struktur von stufenübergreifender dekadischer Bündelung und Hunderterdarstellung getrennt. Keine vollständige Blockdeckung und kein Mitschließen der Kinder.164 Karten,362 Quellenanker undApp1.513 unverändert. Ausstehende Entscheidungen390→388:233 fehlende Audits,155 Alt-Abschlussstatus,0 Registerfragen.101 von489 Zeilen abschließend entschieden; zwei Statusklärungen, keine neuen Erstprüfungen. Deutsch bleibt abgeschlossen.

GS1/2-187050 Bündelungsprinzip fachlich abschließen:MA025 und beide FSP-Bänder auf Bündeln/Entbündeln, Zehn-zu-eins-Gleichwertigkeit und Notationsbezug prüfen. Verfahrensentbündelung35502 nicht ungeprüft als allgemeines Zahlbildungsziel übernehmen. Danach1854 Stellenwertprinzip.1852/1853 sind als Rahmen entschieden, Kinder bleiben gesondert. Noch388 Entscheidungen:233 fehlende Einzelzeilenaudits,155 Alt-Abschlussstatus,0 konkrete offene Anschlussentscheidungen; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-255 · Bündelungsprinzip und Umkehrbezug

MA255 schließt187050 Bündelungsprinzip aufMA025 mit dokumentierter Teildeckung ab. Dekadische Gleichwertigkeit von praktischen Austauschfolgen, Ergebnisnotation und Verfahrensentbündelung getrennt; positive Belege beider FSP-Bänder berücksichtigt.164 Karten,362 Quellenanker undApp1.513 unverändert. Ausstehende Entscheidungen388→387:233 fehlende Audits,154 Alt-Abschlussstatus,0 Registerfragen.102 von489 Zeilen abschließend entschieden; eine Statusklärung, keine neue Erstprüfung. Deutsch bleibt abgeschlossen.

GS1/2-1854 Stellenwertprinzip fachlich abschließen:MA024 und beide FSP-Bänder auf Ziffernposition/-wert, Hunderter und konkrete Stellenwertveränderungen prüfen. Bereits entschiedene Analogie1849 und Bündelungszeile187050 nicht erneut zählen; Darstellung187052 gesondert halten. Noch387 Entscheidungen:233 fehlende Einzelzeilenaudits,154 Alt-Abschlussstatus,0 konkrete offene Anschlussentscheidungen; Registerfragen0. Deutsch bleibt abgeschlossen.


## MA-256 · Stellenwertzuordnung

MA256 schließt1854 mitMA024 und neuerMA165 ab: Ziffer/Stelle/Stellenanteil einschließlich100, GS1/2/FSP3/4 beideBeherrschen.165 Karten,362 Quellenanker. Ausstehende Entscheidungen387→386:233 fehlende Audits,153 Alt-Abschlussprüfungen,0 Registerfragen.103/489 entschieden. App1.514; Deutsch abgeschlossen.

GS1/2-187051 Hunderterfeldstrukturen aufMA026 gegen beide FSP-Bänder abschließen; anschließend187052 Darstellungswechsel.1854 nicht erneut zählen.386 Entscheidungen:233 fehlende Audits,153 Alt-Abschlussprüfungen,0 Registerfragen. Deutsch bleibt abgeschlossen.


## MA-257 · Hunderterfeldstrukturen

MA257 schließt187051 Hunderterfeldstrukturen aufMA026 ab. Zehnerstruktur als begrenzter Anschluss bestätigt; veralteten Offen-Hinweis auf der Karte berichtigt.165 Karten,362 Quellenanker. Entscheidungen386→385:233 fehlende Audits,152 Alt-Abschlussprüfungen,0 Registerfragen.104/489 entschieden. App1.515; Deutsch abgeschlossen.

GS1/2-187052 Darstellungswechsel im Positionssystem abschließen:MA024/165 und beide FSP-Bänder auf Stellenwertdarstellung, Hin-/Rückrichtung und Sachsituationsbezug prüfen.1854/187051 nicht erneut zählen.385 ausstehende Entscheidungen:233 fehlende Audits,152 Alt-Abschlussprüfungen,0 Registerfragen. Deutsch bleibt abgeschlossen.


## MA-258 · Darstellungswechsel im Positionssystem

MA258 schließt187052 Darstellungswechsel aufMA024 mit dokumentierter Teildeckung ab. Beide FSP-Bänder sowie Sprach-/Notations- und Situationsgrenzen geprüft.165 Karten,362 Quellenanker undApp1.515 unverändert. Entscheidungen385→384:233 fehlende Audits,151 Alt-Abschlussprüfungen,0 Registerfragen.105 von489 Zeilen abschließend entschieden; keine neue Erstprüfung. Deutsch bleibt abgeschlossen.

GS1/2-1857/1858 Operationsverständnis als Hauptziel-/Kontextpaket prüfen: vorhandeneMA027/028 und beide FSP-Bänder, Vereinigen/Hinzufügen sowie Wegnehmen/Ergänzen/Differenz unterscheiden. Kinder nicht ungeprüft mitschließen.384 ausstehende Entscheidungen:233 fehlende Audits,151 Alt-Abschlussprüfungen,0 Registerfragen. Deutsch bleibt abgeschlossen.


## MA-259 · Grundvorstellungen zu Addition und Subtraktion

MA-259 schließt die Rahmenzeilen 1857 und 1858 mit Teildeckung ab. 107 von 489 GS-Zeilen sind entschieden. Der Rest sinkt von 384 auf 382. Keine neue Erstprüfung. 165 Mathematikkarten, 362 Quellenanker und App 1.515 bleiben unverändert.

GS 1/2 ab 187054 und 187055 einzeln abschließen. Für MA-027 Vereinigen und dynamisches Hinzufügen, für MA-028 Wegnehmen, Rest, Ergänzen und Vergleichsdifferenz anhand beider FSP-Bänder getrennt prüfen. 382 ausstehende Entscheidungen, davon 233 Erstprüfungen und 149 Abschlussprüfungen. Keine offene Registerfrage. Deutsch bleibt abgeschlossen.

## MA-260 · Hinzufügen, Wegnehmen und Rest

MA-260 schließt 187054 und 187055 ab. 109 von 489 GS-Zeilen sind entschieden. Die ausstehenden Entscheidungen sinken von 382 auf 380 (233 Erstprüfungen, 147 Abschlussprüfungen, 0 Registerfragen). MA-166 ergänzt Hinzufügen nur im FSP-Wahlbereich 1 „Im Märchenland“. App 1.516 enthält 166 Mathematikkarten und 364 Quellenanker.

GS 1/2 ab 187056 und 1861 auf MA-029 prüfen. Darstellungsvernetzung und Lösungsansätze getrennt nach Richtung, Darstellungsform und Zahlenraum mit beiden FSP-Bändern abgleichen.

## MA-261 · Darstellungen und Lösungsansätze

MA-261 schließt 187056 und 1861 mit Teildeckung ab. 111 von 489 GS-Zeilen sind entschieden. Es verbleiben 378 statt 380 Entscheidungen (233 Erstprüfungen, 145 Abschlussprüfungen, 0 Registerfragen). MA-167 verbindet Tabellenangaben mit einem Additionsterm, MA-168 die Beschreibung eines fehlenden Teils mit einer Platzhaltergleichung. App 1.517 enthält 168 Mathematikkarten und 364 Quellenanker.

GS 1/2 ab 1862 und 1863 prüfen. Strategieüberblick und Rückführung auf bekannte Aufgaben getrennt mit beiden FSP-Bändern abgleichen. Bereits entschiedene Unterzeilen wie 187057 nicht erneut zählen.

## MA-262 · Rechenstrategien und bekannte Grundaufgaben

MA-262 schließt 1862 als Rahmen und 1863 mit Teildeckung ab. 113 von 489 GS-Zeilen sind entschieden. Es verbleiben 376 statt 378 Entscheidungen (233 Erstprüfungen, 143 Abschlussprüfungen, 0 Registerfragen). MA-030 bleibt stufengleich bis 20. MA-169 und MA-170 ergänzen zwei stufenübergreifende Subtraktionsfälle mit FSP 3/4 bis 100. App 1.518 enthält 170 Mathematikkarten und 364 Quellenanker.

GS 1/2 ab 187058 schrittweises Rechnen auf MA-032 prüfen. Addition und Subtraktion, Zerlegung, Reihenfolge und Grenzen der Zwischenergebnisse in beiden FSP-Bändern unterscheiden. Danach 187059 und 187060. 187057 bleibt abgeschlossen.

## MA-263 · Teilschritte, Tausch- und Umkehraufgaben

MA-263 schließt 187058, 187059 und 187060 mit Teildeckung ab. 116 von 489 GS-Zeilen sind entschieden. Es verbleiben 373 statt 376 Entscheidungen (233 Erstprüfungen, 140 Abschlussprüfungen, 0 Registerfragen). MA-171 und MA-173 ergänzen Subtraktion über die Zehn und Umkehrung bis 20. MA-172 vergleicht Teilabzüge mit FSP 3/4 bis 100. App 1.519 enthält 173 Mathematikkarten und 364 Quellenanker.

GS 1/2 ab 187061 auf MA-031 prüfen. Nachbaraufgaben in beiden Richtungen, Subtraktion und weitere Hilfsaufgaben getrennt mit beiden FSP-Bändern abgleichen. 187057 bleibt abgeschlossen. Danach 187062 und 187063.

## MA-264 · Nachbaraufgaben, Aufgabenfamilien und Ergänzen

MA-264 schließt 187061 bis 187064 ab. 120 von 489 GS-Zeilen sind entschieden. Es verbleiben 369 statt 373 Entscheidungen (233 Erstprüfungen, 136 Abschlussprüfungen, 0 Registerfragen). MA-174 ergänzt die Nachbaraddition bis 20 und MA-175 stufenübergreifend die Nachbarsubtraktion bis 100. Für den Operanden-Ausgleich fehlt ein direkter Beleg. App 1.520 enthält 175 Mathematikkarten und 364 Quellenanker.

GS 1/2 ab 1864 und 187068 prüfen. Probieren, Begründen und Bewerten unterschiedlicher Lösungswege auf MA-037 vom Kontrollzweck auf MA-038 trennen. Beide FSP-Bänder berücksichtigen. Danach 187069.

## MA-265 · Lösungswege und Kontrolle

MA-265 schließt 1864 und 187068 mit Teildeckung ab. 122 von 489 GS-Zeilen sind entschieden. Es verbleiben 367 statt 369 Entscheidungen (233 Erstprüfungen, 134 Abschlussprüfungen, 0 Registerfragen). MA-176 bis MA-180 trennen Erproben, Begründen, Bewerten im Wahlbereich, Umkehrkontrolle und Erfahrungsvergleich. App 1.521 enthält 180 Mathematikkarten und 364 Quellenanker.

GS 1/2 ab 187069 und 187070 prüfen. Arithmetische Muster und Zahlenfolgen getrennt nach Erkennen, Beschreiben und Fortsetzen mit beiden FSP-Bändern abgleichen. Danach 187071 und 187072.

## MA-266 · Arithmetische Muster und Zahlenfolgen

MA-266 schließt 187069 als Kontext und 187070 mit Teildeckung ab. MA-039 bleibt stufengleich bis 20 (didaktisch abgeleitet), MA-181 ergänzt den Zehnerübergang im Alltag bis 100 in FSP 3/4. 181 Karten, davon 136 stufengleich und 45 stufenübergreifend. 124 von 489 Zeilen entschieden. Ausstehend 367 → 365, davon 233 Erstprüfungen und 132 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187071 (strukturierte Aufgabenformate, MA-040, Wahlbereich 4) und 187072 (operative Aufgabenserien, MA-031) gegen beide Bänder prüfen.

## MA-267 · Strukturierte Formate und operative Serien

MA-267 schließt 187071 und 187072 mit Teildeckung ab. MA-040 erfordert den gewählten Wahlbereich und Transfer. MA-031, MA-174 und MA-175 tragen lokale Nachbarbeziehungen. Unverändert 181 Karten. 126 von 489 Zeilen entschieden. Ausstehend 365 → 363, davon 233 Erstprüfungen und 130 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1867, 55442 und 55444 zu additiven Grundaufgaben und Vernetzung gegen beide Bänder prüfen. 187073 ist bereits entschieden.

## MA-268 · Additive Grundaufgaben und Vernetzung

MA-268 schließt 1867 als Kontext sowie 55442 und 55444 mit Teildeckung ab. MA-042 und MA-043 erneut geprüft, MA-182 bis MA-185 ergänzen Einspluseins und Vernetzung. 185 Karten, davon 138 stufengleich und 47 stufenübergreifend. 129 von 489 Zeilen entschieden. Ausstehend 363 → 360, davon 233 Erstprüfungen und 127 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1881 und 1882 zu Multiplikation und Division, anschließend 187076 und 187077 gegen beide Bänder prüfen. 187075 ist bereits entschieden.

## MA-269 · Darstellungen von Multiplikation und Division

MA-269 schließt 1881 und 1882 als Kontext sowie 187076 und 187077 mit Teildeckung ab. MA-046 erneut geprüft, MA-186 bis MA-189 ergänzen die Darstellungsbezüge. 189 Karten, davon 138 stufengleich und 51 stufenübergreifend. 133 von 489 Zeilen entschieden. Ausstehend 360 → 356, davon 233 Erstprüfungen und 123 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1884 zu Strategien bei Multiplikation und Division bis 100, insbesondere Kernaufgaben 1885 und Quadratzahlen 1887 gegen beide Bänder prüfen.

## MA-270 · Strategien für Multiplikation und Division

MA-270 schließt acht Zeilen unter 1881 ab. MA-047 bis MA-049 erneut geprüft, MA-190 bis MA-192 ergänzen Nachbarprodukte und Umkehrbeziehungen. 187083 ohne hinreichenden Anschluss. 192 Karten, davon 138 stufengleich und 54 stufenübergreifend. 141 von 489 Zeilen entschieden. Ausstehend 356 → 348, davon 233 Erstprüfungen und 115 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187084 zu Probieren, Begründen und Bewerten unterschiedlicher Lösungswege mit MA-050 gegen beide Bänder prüfen. 187086 ist bereits entschieden.

## MA-271 · Lösungswege und Kernaufgaben

MA-271 schließt 187084 und 187087 bis 187089 ab. MA-050 und MA-051 erneut geprüft, MA-193 bis MA-196 ergänzt. 196 Karten, davon 138 stufengleich und 58 stufenübergreifend. 145 von 489 Zeilen entschieden. Ausstehend 348 → 344, davon 233 Erstprüfungen und 111 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1911 zu Texten und Spielen mit 187090 und 187091 gegen beide Bänder prüfen. 187086 bleibt entschieden.

## MA-272 · Fragen und mathematische Modelle

MA-272 schließt 1911 als Kontext und 187090 sowie 187091 mit Teildeckung ab. MA-052 und MA-053 erneut geprüft, MA-197 bis MA-202 ergänzt. 202 Karten, davon 141 stufengleich und 61 stufenübergreifend. 148 von 489 Zeilen entschieden. Ausstehend 344 → 341, davon 233 Erstprüfungen und 108 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187092 und 187093 zu eigenen Sachaufgaben und Spielstrategien mit MA-054 und MA-055 gegen beide Bänder prüfen.

## MA-273 · Eigene Sachaufgaben und Spielstrategien

MA-273 schließt 187092 und 187093 mit Teildeckung ab. MA-054 und MA-055 erneut geprüft, MA-203 bis MA-207 ergänzt. 207 Karten, davon 141 stufengleich und 66 stufenübergreifend. 150 von 489 Zeilen entschieden. Ausstehend 341 → 339, davon 233 Erstprüfungen und 106 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1912 zu Geld mit 1913 und 1915 gegen beide FSP-Bänder prüfen.

## MA-274 · Geldwerte erfassen und ordnen

MA-274 schließt 1912 als Kontext sowie 1913, 1915, 1916 und 1918 mit Teildeckung ab. MA-003 und MA-056 bestätigt, MA-208 und MA-209 ergänzt. 209 Karten, davon 142 stufengleich und 67 stufenübergreifend. 155 von 489 Zeilen entschieden. Ausstehend 339 → 334, davon 233 Erstprüfungen und 101 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1921 Preisvorstellungen, anschließend 187110 bis 187113 gegen beide FSP-Bänder prüfen.

## MA-275 · Preisvorstellungen, Geldwechsel und Sachrechnen

MA-275 schließt 1921 und 187110 bis 187113 mit Teildeckung ab. MA-003 und MA-057 bis MA-061 bestätigt, MA-210 bis MA-213 ergänzt. 213 Karten, davon 143 stufengleich und 70 stufenübergreifend. 160 von 489 Zeilen entschieden. Ausstehend 334 → 329, davon 233 Erstprüfungen und 96 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1922 und 1923 zu Längen mit 187114 und 187115 gegen beide FSP-Bänder prüfen.

## MA-276 · Längen vergleichen und darstellen

MA-276 schließt 1922 als Kontext sowie 1923, 187114, 187115 und 187117 mit Teildeckung ab. MA-004, MA-062 und MA-064 bestätigt, MA-214 bis MA-217 ergänzt. 217 Karten, davon 144 stufengleich und 73 stufenübergreifend. 165 von 489 Zeilen entschieden. Ausstehend 329 → 324, davon 233 Erstprüfungen und 91 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1924 Messen, 187118 Stützpunkte und 187119 Schätzen gegen beide FSP-Bänder prüfen.

## MA-277 · Messen, Stützpunkte und Schätzen

MA-277 schließt 1924, 187118 und 187119 mit Teildeckung ab. MA-063 bis MA-066 geprüft, MA-218 bis MA-220 ergänzt. 220 Karten, davon 145 stufengleich und 75 stufenübergreifend. 168 von 489 Zeilen entschieden. Ausstehend 324 → 321, davon 233 Erstprüfungen und 88 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187121 Längensachaufgaben und 187122 Fachbegriffe gegen beide FSP-Bänder prüfen. 187120 ist in MA-235 entschieden.

## MA-278 · Längensachaufgaben und Fachbegriffe

MA-278 schließt 187121 und 187122 mit Teildeckung ab. MA-004 und MA-067 geprüft, MA-221 bis MA-228 ergänzt. 228 Karten, davon 149 stufengleich und 79 stufenübergreifend. 170 von 489 Zeilen entschieden. Ausstehend 321 → 319, davon 233 Erstprüfungen und 86 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187123 Zeit, Uhren und Kalender (187124) gegen beide FSP-Bänder prüfen.

## MA-279 · Uhren, Kalender und Zeitspannen

MA-279 schließt 187123 als Kontext und 187124 bis 187126 mit Teildeckung ab. MA-068 bis MA-070 geprüft, MA-229 bis MA-233 ergänzt. 233 Karten, davon 151 stufengleich und 82 stufenübergreifend. 174 von 489 Zeilen entschieden. Ausstehend 319 → 315, davon 233 Erstprüfungen und 82 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187128 Zeitpunkte mit 187130 Uhrzeiten und 187131 Kalenderdatum gegen beide FSP-Bänder prüfen.

## MA-280 · Zeitpunkte und Kalenderdatum

MA-280 schließt 187128, 187130 und 187131 mit Teildeckung ab. MA-071 bis MA-073 geprüft, MA-234 und MA-235 ergänzt. 235 Karten, davon 152 stufengleich und 83 stufenübergreifend. 177 von 489 Zeilen entschieden. Ausstehend 315 → 312, davon 233 Erstprüfungen und 79 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187132 Messen, 187133 Stützpunkte und 187134 Schätzen von Zeitspannen gegen beide FSP-Bänder prüfen.

## MA-281 · Zeitspannen messen und schätzen

MA-281 schließt 187132 bis 187134 mit Teildeckung ab. MA-074 bis MA-076 geprüft, MA-236 bis MA-238 ergänzt. 238 Karten, davon 153 stufengleich und 85 stufenübergreifend. 180 von 489 Zeilen entschieden. Ausstehend 312 → 309, davon 233 Erstprüfungen und 76 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187135 Einheitenwahl und Umrechnen, 187136 und 187137 Zeitspannenrechnung gegen beide FSP-Bänder prüfen. 187138 ist in MA-237 entschieden.

## MA-282 · Zeiteinheiten und Zeitspannenrechnung

MA-282 schließt 187135 bis 187137 mit Teildeckung ab. MA-077 und MA-078 geprüft, MA-239 und MA-240 ergänzt. 240 Karten, davon 153 stufengleich und 87 stufenübergreifend. 183 von 489 Zeilen entschieden. Ausstehend 309 → 306, davon 233 Erstprüfungen und 73 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187139 Fachbegriffe zur Zeit mit beiden FSP-Bändern und allen zugeordneten Karten abgleichen.

## MA-283 · Fachbegriffe zur Zeit

MA-283 schließt 187139 mit Teildeckung ab. MA-070 und MA-077 bestätigt, MA-231 erweitert, MA-241 bis MA-243 ergänzt. 243 Karten, davon 155 stufengleich und 88 stufenübergreifend. 184 von 489 Zeilen entschieden. Ausstehend 306 → 305, davon 233 Erstprüfungen und 72 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 1959, 1960 und 1961 zum Sammeln und Darstellen von Daten mit beiden FSP-Bändern abgleichen.

## MA-284 · Daten sammeln und darstellen

MA-284 schließt 1959 bis 1961 ab. MA-079 und MA-080 bestätigt, MA-244 bis MA-246 ergänzt. 246 Karten, davon 157 stufengleich und 89 stufenübergreifend. 187 von 489 Zeilen entschieden. Ausstehend 305 → 302, davon 233 Erstprüfungen und 69 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187140 bis 187142 zum Lesen von Tabellen und Schaubildern mit beiden FSP-Bändern abgleichen.

## MA-285 · Tabellen und Schaubilder lesen

MA-285 schließt 187140 bis 187142 ab. MA-081 und MA-082 geprüft, MA-247 bis MA-250 ergänzt. 250 Karten, davon 159 stufengleich und 91 stufenübergreifend. 190 von 489 Zeilen entschieden. Ausstehend 302 → 299, davon 233 Erstprüfungen und 66 Abschlussprüfungen. Keine offenen Registerfragen.

GS 1/2 ab 187143 Hauptziel zur Kombinatorik mit den Entscheidungen zu 187144 bis 187146 und beiden FSP-Bändern abgleichen.

## MA-288 · Flächen und Umfänge

MA-288 schließt 187166, 187167 und 187169 ab. 187168 war in MA-243 entschieden. MA-251 und MA-252 ergänzt. 252 Karten, davon 161 stufengleich und 91 stufenübergreifend. 215 von 489 Zeilen entschieden. Ausstehend 277 → 274, davon 233 Erstprüfungen und 41 Abschlussprüfungen. Keine offenen Registerfragen.

GS 3 ab 2030 geometrische Körper und Unterziele 187170 ff. mit beiden FSP-Bändern prüfen. Noch offene Rahmenentscheidungen 2022 und 2023 separat berücksichtigen.

## MA-289 · Körper und Körpernetze

MA-289 schließt 2030, 187170 bis 187176 und 2032 bis 2035 ab. MA-253 und MA-254 ergänzt. 254 Karten, davon 163 stufengleich und 91 stufenübergreifend. 227 von 489 Zeilen entschieden. Ausstehend 274 → 262, davon 233 Erstprüfungen und 29 Abschlussprüfungen. Keine offenen Registerfragen.

GS 3 ab 187177 bis 187180 zu Ornamenten und Symmetrien prüfen. Rahmenentscheidungen 2022 und 2023 separat berücksichtigen.


## MA-290 · Zeichnen, Ornamente und Symmetrien

MA-290 schließt 2022, 2023 und 187177 bis 187180 ab. 254 Mathematikkarten unverändert. 233 von 489 Zeilen entschieden. Ausstehend 262 → 256, davon 233 Erstprüfungen und 23 Abschlussprüfungen.

GS 3 Zahl und Operation ab 2038 und 2044, anschließend 187182 ff. mit beiden FSP-Bändern prüfen.

## MA-292 · Stellenwert und Zahlendarstellungen

MA-292 schließt 2055 und 187192 bis 187196 ab. MA-118 und MA-119 präzisiert. 254 Karten unverändert. 251 von 489 Zeilen entschieden. Ausstehend 244 → 238, davon 233 Erstprüfungen und 5 Abschlussprüfungen. Keine offenen Registerfragen.

GS 3 ab 2064 mit 2065 und 187198 zur Addition und Subtraktion prüfen. Bereits entschiedene Unterzeilen nicht erneut zählen.
