# Informationen für Lehrkräfte: FSP-Inhalte und GS-Gegenbezüge

App 1.322 ergänzt einen separaten Informationsbereich mit Fachfilter, zehn Fällen, direkt verlinkten amtlichen Lehrplanauszügen und aufklappbaren GS-Gegenbezügen. Er verändert keine Anschlusskarten, Feinziele, Kriterien, Entwürfe oder Fortsetzungspunkte. Aufgaben und Hilfsmittel werden nicht ergänzt. Der Bereich wird nicht in den Planungsoutput übernommen und beim Drucken ausgeblendet.

`review_001.json` enthält die geprüften Quellenzeilen. `teacher_info.json` übernimmt diese unverändert und ergänzt Titel und fachliche Einordnungen aus `offene_inhalte_2026-11-07.md`. `fsp_source_inventory.json` dokumentiert das gesichtete FSP-Korpus, keine abgeschlossene Einzelprüfung. Zwei konkrete Spezifizierungen, sechs Teil- oder wahlabhängige Bezüge und zwei Abgrenzungsfälle dürfen nicht als zehn vollständige Inhaltslücken gezählt werden. Andere Grundschulfächer sind nicht vollständig geprüft.

`assets/fsp-info.js` rendert ausschließlich Informationen und greift nicht auf den Planungszustand oder gespeicherte Lehrkraftentwürfe zu. Quellen werden in einem neuen Tab geöffnet. Zielwortlaut und übergeordnetes Hauptziel sind getrennt; die Bemerkungsfälle zeigen ausdrücklich die Bemerkung. Die Ausgangsdateien werden direkt in das HTML eingebettet, sodass die Übersicht auch lokal ohne zusätzliche Netzabrufe funktioniert. Die amtlichen Quellenlinks benötigen eine Internetverbindung.

Reproduktion und Prüfung:

1. `python3 scripts/update-fsp-info.py` (wird auch durch `scripts/prepare-pages.py` aufgerufen).
2. `python3 scripts/update-mathematik.py`, `python3 scripts/check-deutsch.py`, `python3 scripts/prepare-pages.py`, `python3 scripts/check-mathematik.py`, `python3 scripts/test-mathematik-scope.py`, `python3 scripts/check-fsp-info.py`.
3. `node scripts/check-mathematik-browser.cjs` und `node scripts/check-fsp-info-browser.cjs`; `LZK_APP_URL` setzt bei Bedarf die öffentlich ausgelieferte App.

Veröffentlichungsnachweise stehen in `release_001.json`.

## Einzelprüfung FSP → Grundschule

Die [Prüfliste](pruefliste.csv) übernimmt jede eindeutige ID aus dem [Quellenbestand](fsp_source_inventory.json) einmal. Zum Start am 21.12.2026 sind alle 616 Einzelentscheidungen offen. Die zehn [Fallanalysen](review_001.json) liefern Vorbefunde zu 18 Zeilen. Eine Fallanalyse kann mehrere Zeilen betreffen.

| FSP-Lehrplan | 1/2 | 3/4 | Gesamt |
| --- | ---: | ---: | ---: |
| Deutsch-Heimatkunde/Sachunterricht | 214 | 237 | 451 |
| Mathematik | 85 | 80 | 165 |
| Gesamt | 299 | 317 | 616 |

### Erstes Prüfpaket

Mit [Sprachwahrnehmungsleistungen](https://www.schulportal.sachsen.de/lplandb/lehrplan/146#page146_39179) beginnen. Zuerst das Hauptziel 39179 einordnen. Danach 39185, 39187, 39190 und 39194 einzeln prüfen. Für jeden Aspekt festhalten, welche Wahrnehmungsleistung der GS-Lehrplan tatsächlich verlangt. Ein allgemeiner Bezug zum Lesen oder Schreiben genügt dafür nicht. Weitere Unterziele bleiben bis zur eigenen Prüfung offen.

### Vorgehen je Zeile

1. FSP-Quelle öffnen und Zieltext, Stufenband, übergeordnetes Ziel, Pflicht- oder Wahlbereich und Bemerkung unterscheiden. „Ebene“ gibt die Gliederungstiefe an. Die Lernzielebene separat am Beleg prüfen.
2. Zunächst im entsprechenden GS-Jahrgangsbereich suchen, dann die übrigen Jahrgänge 1/2, 3 und 4 einbeziehen. Deutsch, Sachunterricht und Mathematik bei fachübergreifenden Bezügen gemeinsam prüfen. Alle geprüften GS-Zeilen mit ID und Quelle dokumentieren.
3. Bestehende Karten und Vorbefunde abgleichen. Lernzielebenen beider Seiten, gemeinsamen Gegenstand, Bedingungen und verbleibende Unterschiede eintragen. Aufgabenoperatoren und didaktische Konkretisierungen gesondert kennzeichnen.
4. Als Entscheidung „belegter Anschluss“, „Teilanschluss“, „kein direkter Beleg im Prüfumfang“ oder „Klärung nötig“ eintragen. Bei fehlendem Beleg die geprüften Alternativen begründen. Eine fehlende Karte allein erlaubt keine Aussage über den Lehrplan.
5. Status erst mit Begründung, Nachweis und Datum auf „entschieden“ setzen. Bei Klärungsbedarf die konkrete Frage eintragen und die Zeile offen lassen. Hauptziele und Unterziele einzeln zählen. Änderungen an Karten separat fachlich und technisch prüfen.

### Praxistest vor der Erweiterung auf die Oberschule

Je einen Fall aus Deutsch, Sachunterricht und Mathematik mit einer Lehrkraft durchspielen. Auswahl, Quellen, gemeinsame Sache, beide Feinziele und Erfolgskriterien mit der Planvorschau und dem kopierten AIS-Chat-Text vergleichen. Prüfen, ob Grenzen und Stufenbänder erhalten bleiben. PDF öffnen und Lesbarkeit kontrollieren. Je Test Datum, App-Version, Karten-ID, erwartetes und tatsächliches Ergebnis sowie offene Korrekturen festhalten. Keine Schülerdaten verwenden.
