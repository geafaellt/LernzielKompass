const {chromium} = require(process.env.LZK_PLAYWRIGHT || 'playwright');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {resolve} = require('node:path');
const {readFileSync} = require('node:fs');
const moduleData = require(resolve('curriculum/mathematik/mathematik_module.json'));
const boundCard=moduleData.connections.find(c=>c.id==='MA-131');
assert.match(boundCard.fsp_scope.planning_rule,/Fall B: Eine konkret festgelegte endliche Kette/);
for(const goal of boundCard.fine_goals){assert.match(goal.goal,/derselbe fehlende Operand/);assert.match(goal.criterion,/an sämtlichen Stellen gleich/);}
assert.match(boundCard.fsp_scope.planning_rule,/Fall C: Eine konkret festgelegte endliche Kette/);
for(const goal of boundCard.fine_goals){assert.match(goal.goal,/innerer Wert vorgegeben/);assert.match(goal.criterion,/In Fall C gelten keine zusätzlichen Gleichheitsbindungen/);}
assert.match(boundCard.fsp_scope.planning_rule,/Fall D: Eine konkret festgelegte überschaubare endliche Kette/);
for(const goal of boundCard.fine_goals){assert.match(goal.goal,/verschiedene Gruppen dürfen denselben Wert haben/);assert.match(goal.criterion,/gesamten Kette überein/);}
assert.match(boundCard.fsp_scope.planning_rule,/Fall E:/);assert.match(boundCard.fsp_scope.planning_rule,/Fall F:/);
for(const goal of boundCard.fine_goals){assert.match(goal.goal,/Fälle E und F werden nicht kombiniert/);assert.match(goal.criterion,/verworfene Zeichenvarianten/);}
assert.match(boundCard.fsp_scope.planning_rule,/Fall G:/);
for(const goal of boundCard.fine_goals){assert.match(goal.goal,/In Fall G/);assert.match(goal.criterion,/Zeichenfolge und Wertebelegung gemeinsam/);}
(async () => {
 const browser = await chromium.launch({headless:true});
 try {
  const page = await browser.newPage();
  // Optional keyboard mode exercises native activation when headless scrolling stalls.
  async function clickVisible(selector) {
   const target = page.locator(selector);
   await target.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
   if (process.env.LZK_BROWSER_INTERACTION === 'keyboard') {
    assert.equal(await target.isVisible(), true, selector + ' must be visible');
    assert.equal(await target.isEnabled(), true, selector + ' must be enabled');
    await target.focus();
    await target.press('Enter');
   } else {
    await target.click();
   }
  }
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const base = process.env.LZK_APP_URL || pathToFileURL(resolve('index.html')).href;
  await page.goto(base, {waitUntil:'domcontentloaded'});
  await page.locator('#runtimeStatus').waitFor({state:'hidden'});
  await clickVisible('.start-about summary');
  assert.match(await page.locator('#introPanel').innerText(), /Aufgabenoperatoren wie.*konkreten Aufgabe/);
  await clickVisible('#startPlanning');
  assert.equal(await page.title(),readFileSync(resolve('index.html'),'utf8').match(/<title>(.*?)<\/title>/)[1]);
  await page.selectOption('#subject','Mathematik');
  for (const grade of ['1','2','3','4']) {
   await page.selectOption('#grade',grade);
   const areas = moduleData.areas.filter(a=>a.grades.includes(grade));
   assert.equal(await page.locator('#area option').count(),areas.length+1);
   for (const area of areas) {
    await page.selectOption('#area',area.id);
    const cards=moduleData.connections.filter(c=>c.app_area===area.id);
    assert.equal(await page.locator('#topic option').count(), cards.length+1);
    if(!cards.length) assert.match(await page.locator('#coverage').innerText(),/Abgleich bleibt offen/);
    for (const card of cards.filter(c=>['MA-129','MA-130','MA-131'].includes(c.id))) {
     const previousObject=await page.inputValue('#learningObject');
     await page.selectOption('#topic',card.id);
     assert.equal(await page.inputValue('#learningObject'),previousObject,'Card selection must preserve teacher text');
     assert.notEqual(card.shared_object_suggestion,card.theme);
     assert.equal(await page.locator('#learningObjectSuggestion').innerText(),'Didaktischer Vorschlag (kein amtlicher Lehrplantext): '+card.shared_object_suggestion);
     if (card.fsp_scope) {
      await clickVisible('#next');
      await clickVisible('#insertLearningObject');
      assert.equal(await page.inputValue('#learningObject'),card.shared_object_suggestion);
      assert.equal(await page.locator('#operatorRelationNote').isVisible(),false);
      assert.equal(await page.locator('#reviewWarning').isVisible(),false);
      await clickVisible('#connectionNotes > summary');
      if(['MA-137','MA-139'].includes(card.id)){assert.ok(card.gs_target_ids.includes('page912_186992'));assert.ok(card.source_ids.includes('Q-MA-page912_186992'));assert.match(card.fine_goals[1].criterion,/Wörter/);assert.match(card.app_review_message,/Keine vollständige GS-Fachwortdeckung/);assert.match(card.fsp_scope.planning_rule,/nur passiver Wortschatz/);assert.match(card.fine_goals[1].status,/didaktisch konkretisiert/);}
      if(card.id==='MA-143'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Gestalten');assert.equal(card.fsp_scope.max_value,null);assert.equal(card.stage_alignment.relation,'cross-band');assert.ok(card.gs_target_ids.includes('page912_186984'));assert.match(card.fine_goals[1].criterion,/Mittelpunkt und Öffnung/);assert.match(card.app_review_message,/keine automatisch befüllte/);}
      if(card.id==='MA-142'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Gestalten');assert.deepEqual(card.stage_alignment.fsp_curriculum_bands,['3/4']);assert.equal(card.stage_alignment.relation,'cross-band');assert.equal(card.fsp_scope.status,'domain_specific');assert.equal(card.fsp_scope.max_value,null);assert.deepEqual(card.evidence_classification.fsp_remark_anchors,['page139_35529']);assert.match(card.fine_goals[1].status,/Passiver Wortschatz/);assert.match(card.fine_goals[1].criterion,/Selbstständiges Benennen.*nicht verlangt/);assert.match(card.fsp_scope.planning_rule,/nur als passiven Wortschatz/);assert.match(card.fsp_scope.detail,/keinen Zahlenraum/);}
      if(card.id==='MA-141'){assert.ok(card.fsp_target_ids.includes('page139_37983'));assert.match(card.fine_goals[1].goal,/Linealfunktion/);assert.match(card.fsp_scope.detail,/keine Messpflicht/);assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Gestalten');assert.deepEqual(card.stage_alignment.fsp_curriculum_bands,['1/2']);assert.equal(card.stage_alignment.relation,'same-band');assert.equal(card.fsp_scope.status,'domain_specific');assert.equal(card.fsp_scope.max_value,null);assert.match(card.fine_goals[1].status,/didaktisch/);assert.match(card.fine_goals[1].goal,/freihändig/);assert.match(card.app_review_message,/Keine vollständige GS-Zieldeckung/);assert.match(card.fsp_scope.detail,/keine erfundene numerische Zeichentoleranz/);}
      if(['MA-139','MA-140'].includes(card.id)){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Gestalten');assert.deepEqual(card.stage_alignment.fsp_curriculum_bands,['3/4']);assert.equal(card.stage_alignment.relation,'cross-band');assert.equal(card.fsp_scope.status,'domain_specific');assert.equal(card.fsp_scope.max_value,null);assert.match(card.fine_goals[1].criterion,/besonderes Rechteck/);assert.match(card.fsp_scope.planning_rule,/keine künstlich disjunkten/);assert.match(card.app_review_message,/keine|Keine/);}
      if(card.id==='MA-138'){assert.match(card.fine_goals[1].goal,/Für den ausdrücklich gewählten zeichnerischen Ausschnitt/);assert.match(card.fine_goals[1].criterion,/Bei nichtzeichnerischer Darstellung gelten keine Zeichen-/);assert.match(card.operator_relation,/Nichtzeichnerisches Darstellen belegt kein Zeichnen186984/);assert.equal(card.theme,'Dreieck, Viereck und Kreis formgerecht darstellen');assert.match(card.fine_goals[1].criterion,/Schablonier-Ausschnitt/);assert.match(card.fine_goals[1].criterion,/fremd geführte/);assert.match(card.fsp_scope.planning_rule,/kein|keine/);assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Kennen');assert.equal(card.fsp_scope.status,'domain_specific');assert.equal(card.fsp_scope.max_value,null);assert.deepEqual(card.stage_alignment.fsp_curriculum_bands,['1/2']);assert.match(card.operator_relation,/Bemerkungsbeispiel/);assert.match(card.fine_goals[1].goal,/zeichnerisch/);assert.match(card.fine_goals[1].criterion,/keine besonderen Rechteck/);assert.match(card.fsp_scope.detail,/keine erfundene numerische Zeichentoleranz/);assert.ok(card.gs_target_ids.includes('page912_186984'));}
      if(card.id==='MA-137'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Kennen');assert.equal(card.fsp_scope.status,'domain_specific');assert.equal(card.fsp_scope.max_value,null);assert.deepEqual(card.stage_alignment.fsp_curriculum_bands,['1/2']);assert.match(card.fine_goals[1].goal,/Dreieck, Viereck und Kreis/);assert.match(card.fsp_scope.detail,/kein Zahlenraum/);assert.match(card.fsp_scope.planning_rule,/Quadrat oder Rechteck bleibt mathematisch ein Viereck/);assert.ok(!card.fsp_elective_requirement);assert.ok(!card.fine_goals[1].range_max);}
      if(card.id==='MA-122'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Einblick gewinnen');assert.equal(card.fsp_scope.status,'derived');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35415');assert.ok(card.gs_target_ids.includes('page912_187201'));assert.match(card.fine_goals[1].goal,/vorgegebenem Plus und Minus/);assert.match(card.fine_goals[1].criterion,/positiver Operand/);assert.match(card.fsp_scope.planning_rule,/Bei Operand null/);assert.match(card.fine_goals[1].criterion,/verworfene Kandidatenrechnung/);assert.match(card.fsp_scope.planning_rule,/keine amtliche untere Zahlenraumgrenze/);}
      if(card.id==='MA-126'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Übertragen');assert.equal(card.fsp_scope.status,'explicit');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35479');assert.match(card.fine_goals[0].goal,/additiven oder subtraktiven/);assert.match(card.fine_goals[1].criterion,/Abzug der fehlende Summand/);assert.match(card.fine_goals[1].criterion,/Operanden null/);assert.match(card.fsp_scope.planning_rule,/kein unbekanntes Operationszeichen/);assert.match(card.fsp_scope.planning_rule,/Summe aus Folgewert und gefundenem Abzug bleibt bis 100/);}
      if(card.id==='MA-130'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Übertragen');assert.equal(card.fsp_scope.status,'explicit');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35479');assert.match(card.fine_goals[1].goal,/bekannten Startwert/);assert.match(card.fine_goals[1].goal,/didaktisch festgelegter Länge/);assert.match(card.fine_goals[1].criterion,/Alle Zwischenwerte/);assert.match(card.fsp_scope.planning_rule,/Zwischenwert außerhalb100/);assert.match(card.fsp_scope.detail,/keine eigene Obergrenze/);assert.doesNotMatch(card.fine_goals[1].goal,/zwei|rückwärts/);}
      if(card.id==='MA-129'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Übertragen');assert.equal(card.fsp_scope.status,'explicit');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35479');assert.match(card.fine_goals[1].goal,/bekannten endlichen linearen/);assert.match(card.fine_goals[1].goal,/didaktisch festgelegter Länge/);assert.match(card.fine_goals[1].criterion,/Alle rekonstruierten Zwischenwerte/);assert.match(card.fsp_scope.planning_rule,/Zwischenwert außerhalb100/);assert.match(card.fsp_scope.detail,/keine eigene Obergrenze/);assert.doesNotMatch(card.fine_goals[1].goal,/zwei/);}
      if(card.id==='MA-128'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Einblick gewinnen');assert.equal(card.fsp_scope.status,'derived');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35415');assert.match(card.fine_goals[1].criterion,/Zwischen-, End- und Kontrollwerte/);assert.match(card.fsp_scope.planning_rule,/genau zwei tatsächliche Rechenschritte/);assert.match(card.fsp_scope.planning_rule,/kein zwischenzeitliches Überschreiten/);}
      if(card.id==='MA-127'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Übertragen');assert.equal(card.fsp_scope.status,'explicit');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35479');assert.match(card.fine_goals[1].criterion,/Summe aus Differenz und Subtrahend bleibt bis 100|Summe aus Differenz und Subtrahend bis 100/);assert.match(card.fsp_scope.planning_rule,/keine|Keine/);assert.match(card.fine_goals[0].goal,/subtraktiven Zahlenkettenschritt/);}
      if(card.id==='MA-131'){assert.match(card.fine_goals[1].goal,/endlichen linearen/);assert.match(card.fsp_scope.planning_rule,/Null bleibt zulässig/);assert.match(card.fsp_scope.planning_rule,/unbekannte Bindungsstrukturen/);assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Kennen');assert.equal(card.fsp_scope.status,'derived');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35415');assert.equal(card.fsp_elective_requirement.area_id,'MA-page139_35421');assert.ok((await page.locator('#connectionNotes').innerText()).includes(card.fsp_elective_requirement.notice));assert.match(card.fine_goals[1].criterion,/Eine passende Belegung genügt/);assert.match(card.fsp_scope.planning_rule,/verworfene Versuche/);}
      if(card.id==='MA-133'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Kennen');assert.equal(card.fsp_scope.status,'derived');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35415');assert.ok(card.gs_target_ids.includes('page912_187200'));assert.ok(!card.gs_target_ids.includes('page912_187201'));assert.ok((await page.locator('#connectionNotes').innerText()).includes(card.fsp_elective_requirement.notice));assert.match(card.fine_goals[1].criterion,/allen gegebenen Übergängen/);assert.match(card.fine_goals[1].criterion,/Eine passende Regel genügt/);assert.match(card.fsp_scope.planning_rule,/verworfene Kandidatenrechnungen/);assert.match(card.fsp_scope.planning_rule,/jeden angebotenen Kandidaten an jedem gegebenen Übergang/);}
      if(card.id==='MA-136'){assert.match(card.fine_goals[1].criterion,/Alle fehlenden inneren und äußeren Felder/);assert.match(card.fine_goals[1].criterion,/Bei mehreren passenden Belegungen genügt eine/);assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Kennen');assert.equal(card.fsp_scope.status,'derived');assert.equal(card.fsp_scope.max_value,100);assert.match(card.fine_goals[1].goal,/Verteilung innerer und äußerer Vorgaben/);assert.match(card.fine_goals[1].criterion,/Alle drei Paarsummen/);assert.match(card.fsp_scope.planning_rule,/Summe zweier oder aller drei äußeren/);assert.match(card.fsp_scope.planning_rule,/verworfene Kandidaten/);assert.equal(card.fsp_elective_requirement.required,true);}
      if(card.id==='MA-135'){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Kennen');assert.equal(card.fsp_scope.status,'derived');assert.equal(card.fsp_scope.max_value,100);assert.match(card.fine_goals[1].goal,/dreireihigen Zahlenmauer/);assert.match(card.fine_goals[1].criterion,/Alle drei Summenbeziehungen/);assert.match(card.fsp_scope.planning_rule,/verworfene Kandidaten/);assert.match(card.fsp_scope.planning_rule,/untere Mittelwert/);assert.equal(card.fsp_elective_requirement.required,true);assert.match(card.fine_goals[1].goal,/beide, genau eines oder keines/);assert.match(card.fine_goals[1].criterion,/Musterlösung/);assert.match(card.fsp_scope.planning_rule,/Vorgabenverteilung/);}
      if(card.id==='MA-134'){assert.match(card.fine_goals[1].goal,/Alternativer periodischer Fall/);assert.match(card.fine_goals[1].criterion,/Mindestens drei neue Glieder/);assert.match(card.fsp_scope.planning_rule,/Zwischenmaxima nach Addition/);assert.match(card.fsp_scope.planning_rule,/Startphase Addition/);assert.match(card.fine_goals[1].criterion,/Zahlenwerte selbst müssen sich nicht wiederholen/);assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Kennen');assert.equal(card.fsp_scope.status,'derived');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35415');assert.ok(card.gs_target_ids.includes('page912_187200'));assert.deepEqual(card.fsp_target_ids,['page139_35571','page139_35578','page139_35580']);assert.ok((await page.locator('#connectionNotes').innerText()).includes(card.fsp_elective_requirement.notice));assert.match(card.fine_goals[1].criterion,/beiden unmittelbar vorherigen Glieder/);assert.match(card.fine_goals[1].criterion,/Mindestens zwei neue Glieder/);assert.match(card.fsp_scope.planning_rule,/Zwei zulässige Startwerte allein genügen nicht/);assert.match(card.fsp_scope.planning_rule,/Keine zusätzliche Berechnung eines außerhalb/);}
      if(card.id==='MA-144'){assert.equal(card.fsp_operator,'Einblick gewinnen');assert.equal(card.fsp_scope.status,'derived');assert.equal(card.fsp_scope.max_value,20);assert.equal(card.stage_alignment.relation,'cross-band');assert.match(card.fsp_scope.planning_rule,/37739/);assert.match(card.fine_goals[1].criterion,/Widerspruch/);assert.equal(card.fsp_elective_requirement.area_id,'MA-page139_37750');}
      if(card.id==='MA-132'){assert.match(card.fine_goals[1].goal,/Fall E/);assert.match(card.fine_goals[1].criterion,/Summen von Änderungsbeträgen/);assert.match(card.fsp_scope.planning_rule,/konkreten überschaubaren Ausschnitt/);assert.match(card.fine_goals[1].goal,/Fall D/);assert.match(card.fine_goals[1].criterion,/höchstens98/);assert.match(card.fine_goals[0].criterion,/höchstens998/);assert.match(card.fsp_scope.planning_rule,/Gültige Anfangs- und Endzustände allein/);assert.match(card.fine_goals[1].criterion,/dritte Summe bleibt gleich/);assert.match(card.fsp_scope.planning_rule,/beide betroffenen ursprünglichen Summen höchstens99/);assert.match(card.fine_goals[1].goal,/genau ein bekannter zweiter Operand/);assert.match(card.fine_goals[1].criterion,/Subtraktion gegensinnige Ergebnisänderung/);assert.match(card.fsp_scope.planning_rule,/vorherigen Werte bleiben unverändert/);assert.match(card.fsp_scope.planning_rule,/neuer Wert bleibt innerhalb0..100/);assert.match(card.fine_goals[1].goal,/bekannten endlichen linearen/);assert.match(card.fine_goals[1].goal,/didaktisch festgelegter Länge/);assert.match(card.fsp_scope.planning_rule,/Prüfung nur von Start- und Endwert genügt nicht/);assert.match(card.fsp_scope.detail,/keine eigene Obergrenze/);assert.match(card.fine_goals[1].criterion,/sämtliche ursprünglichen Kettenwerte/);assert.match(card.fine_goals[1].goal,/subtraktive Nachbarbeziehung schrittweise/);assert.match(card.fsp_scope.planning_rule,/ursprüngliche Differenz mindestens bei1/);assert.match(card.fine_goals[1].criterion,/positiver Minuend allein genügt nicht/);assert.match(card.fsp_scope.planning_rule,/zweite Operand und das Operationszeichen bleiben an allen nachfolgenden Übergängen unverändert/);assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Übertragen');assert.equal(card.fsp_scope.status,'explicit');assert.equal(card.fsp_scope.max_value,100);assert.equal(card.number_range_alignment.fsp_source_id,'page139_35479');assert.ok(card.fsp_target_ids.includes('page139_35485'));assert.match(card.fine_goals[1].goal,/erhöht oder vermindert/);assert.match(card.fsp_scope.planning_rule,/höchstens bei99/);assert.match(card.fsp_scope.planning_rule,/mindestens bei1/);assert.equal(card.gs_target_ids.includes('page912_187200'),false);}
      if(card.number_range_alignment)assert.ok((await page.locator('#connectionNotes').innerText()).includes(card.number_range_alignment.notice));
      await clickVisible('#connectionNotes > summary');
      assert.equal(await page.locator('#fspScopeDetails').isVisible(),true);
      assert.ok((await page.locator('#fspScopeDetails').innerText()).includes(card.fsp_scope.summary));
      assert.deepEqual(await page.locator('#fspScopeDetails a').evaluateAll(as=>as.map(a=>a.href)),card.fsp_scope.source_ids.map(id=>moduleData.sources.find(s=>s.id===id).url));
      await clickVisible('#next');
      if(card.fsp_operator===null){
       assert.equal(await page.locator('#operatorFSP').innerText(),'Keine eigene Lernzielebene ausgewiesen');
       assert.equal(await page.inputValue('#assessmentOperator'),'');
       assert.equal(await page.locator('#assessmentOperator option').filter({hasText:'im Zieltext ausgewiesen'}).count(),0);
      }
      assert.equal(await page.locator('#fspScopeGoals').isVisible(),true);
      assert.ok((await page.locator('#fspScopeGoals').innerText()).includes(card.fsp_scope.planning_rule));
      for (const [suffix,goal] of [['GS',card.fine_goals[0]],['FSP',card.fine_goals[1]]]) {
       await clickVisible('#apply'+suffix);
       assert.equal(await page.inputValue('#goal'+suffix),goal.goal);
       assert.equal(await page.inputValue('#proof'+suffix),goal.criterion);
       assert.equal(await page.inputValue('#task'+suffix),'');
       assert.equal(await page.inputValue('#aid'+suffix),'');
      }
      await clickVisible('#next');
      await clickVisible('#next');
      const objectRow=page.locator('#output tr').filter({hasText:'Gemeinsamer Lerngegenstand'});
      assert.equal(await objectRow.count(),1);
      assert.equal(await objectRow.locator('td').innerText(),card.shared_object_suggestion);
      const scopeRow=page.locator('#output tr').filter({hasText:'FSP-Zahlenraum / Geltungsbereich'});
      assert.equal(await scopeRow.count(),1);
      assert.ok((await scopeRow.innerText()).includes(card.fsp_scope.summary));
      if(card.fsp_operator===null)assert.ok((await page.locator('#output tr').filter({has:page.getByRole('rowheader',{name:'Lernzielebenen',exact:true})}).innerText()).includes('Keine eigene Lernzielebene ausgewiesen'));
      for(let i=0;i<4;i++)await clickVisible('#prev');
     }
     assert.match(await page.locator('#connectionDetail').innerText(), card.stage_alignment.relation==='cross-band' ? /Stufenübergreifend/ : /Stufenband passend/);
     for (const [suffix,op] of [['GS',card.gs_operator],['FSP',card.fsp_operator]]) {
      if(op===null){
       assert.equal(await page.locator('#operatorComparison'+suffix+' button').count(),0);
       assert.equal(await page.locator('#operatorComparison'+suffix).innerText(),'Keine eigene Lernzielebene ausgewiesen');
      }else assert.equal(await page.locator('#operatorComparison'+suffix+' button').innerText(),op);
     }
     assert.deepEqual(await page.locator('#sourceList a').evaluateAll(as=>as.map(a=>a.href)),
        card.source_ids.map(id=>moduleData.sources.find(s=>s.id===id).url));
    }
   }
  }
  const card = moduleData.connections.find(c=>c.id==='MA-007');
  await page.selectOption('#area',card.app_area);
  await page.selectOption('#topic',card.id);
  await page.locator('#applyGS').evaluate(el=>el.click());
  await page.locator('#applyFSP').evaluate(el=>el.click());
  for (const suffix of ['GS','FSP']) {
   assert.equal(await page.inputValue('#task'+suffix),'');
   assert.equal(await page.inputValue('#aid'+suffix),'');
   assert.notEqual(await page.inputValue('#goal'+suffix),'');
   assert.notEqual(await page.inputValue('#proof'+suffix),'');
  }
  await page.selectOption('#subject','Deutsch');
  await page.selectOption('#area',await page.locator('#area option').nth(1).getAttribute('value'));
  assert.ok(await page.locator('#topic option').count()>1);
  assert.equal(await page.locator('#fspScopeDetails').getAttribute('hidden'),'');
  assert.equal(await page.locator('#fspScopeGoals').getAttribute('hidden'),'');
  assert.equal(await page.inputValue('#goalGS'),'');
  await page.selectOption('#subject','Sachunterricht');
  await page.selectOption('#area',await page.locator('#area option').nth(1).getAttribute('value'));
  assert.ok(await page.locator('#topic option').count()>1);
  assert.equal(await page.locator('#fspScopeDetails').getAttribute('hidden'),'');
  assert.equal(await page.locator('#fspScopeGoals').getAttribute('hidden'),'');
  await page.selectOption('#subject','Mathematik');
  assert.equal(await page.inputValue('#grade'),'4');
  assert.equal(await page.inputValue('#topic'),card.id);
  assert.equal(await page.inputValue('#goalGS'),card.fine_goals[0].goal);
  await page.reload({waitUntil:'domcontentloaded'});
  await clickVisible('#startPlanning');
  assert.equal(await page.inputValue('#subject'),'Mathematik');
  assert.equal(await page.inputValue('#topic'),card.id);
  await clickVisible('#next');
  await clickVisible('#next');
  await clickVisible('#prev');
  await page.locator('#learningObject').fill('Mein eigener gemeinsamer Lerngegenstand');
  await clickVisible('#next');
  await page.locator('#goalFSP').fill('Eigener unveränderter Entwurf');
  await page.locator('#taskFSP').fill('Eigene Aufgabenentscheidung');
  await clickVisible('#prev');
  await clickVisible('#prev');
  await page.selectOption('#topic','MA-018');
  assert.equal(await page.inputValue('#learningObject'),'Mein eigener gemeinsamer Lerngegenstand');
  assert.equal(await page.inputValue('#goalFSP'),'Eigener unveränderter Entwurf');
  assert.equal(await page.inputValue('#taskFSP'),'Eigene Aufgabenentscheidung');
  await page.reload({waitUntil:'domcontentloaded'});
  await clickVisible('#startPlanning');
  assert.equal(await page.inputValue('#learningObject'),'Mein eigener gemeinsamer Lerngegenstand');
  assert.equal(await page.inputValue('#goalFSP'),'Eigener unveränderter Entwurf');
  assert.equal(await page.inputValue('#taskFSP'),'Eigene Aufgabenentscheidung');
  await clickVisible('#next');
  await page.setViewportSize({width:390,height:844});
  assert.equal(await page.locator('#fspScopeDetails').isVisible(),true);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
  if(process.env.LZK_SCOPE_SCREENSHOT)await page.locator('#fspScopeDetails').screenshot({path:process.env.LZK_SCOPE_SCREENSHOT});
  await clickVisible('#prev');
  await page.selectOption('#grade','3');
  await page.selectOption('#area','MA-page912_1998');
  await page.selectOption('#topic','MA-084');
  const cubeCard=moduleData.connections.find(c=>c.id==='MA-084');
  await clickVisible('#next');
  for(const width of [320,390]) {
   await page.setViewportSize({width,height:844});
   assert.equal(await page.locator('#operatorComparisonFSP button').count(),0);
   assert.equal(await page.locator('#operatorComparisonFSP').innerText(),'Keine eigene Lernzielebene ausgewiesen');
   assert.ok((await page.locator('#fspScopeDetails').innerText()).includes(cubeCard.fsp_scope.summary));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
   await clickVisible('#next');
   assert.ok((await page.locator('#fspScopeGoals').innerText()).includes(cubeCard.fsp_scope.planning_rule));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
   await clickVisible('#prev');
  }
  await clickVisible('#prev');
  await page.selectOption('#grade','3');
  await page.selectOption('#area','MA-page912_1999');
  for(const id of ['MA-131']) {
   await page.selectOption('#topic',id);
   await clickVisible('#next');
   for(const width of [320,390]) {
    await page.setViewportSize({width,height:844});
    assert.match(await page.locator('#operatorComparisonGS').innerText(),/Übertragen/);
    assert.match(await page.locator('#operatorComparisonFSP').innerText(),/Kennen/);
    assert.match(await page.locator('#fspScopeDetails').innerText(),/Bis 100/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    await clickVisible('#next');
    assert.match(await page.locator('#fspScopeGoals').innerText(),/Bis 100/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    await clickVisible('#prev');
   }
   await clickVisible('#prev');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: targeted MA-129/MA-130/MA-131 mathematics cards: shared-object display/adoption/output and preserved teacher learning-object text; visible scope in cards/goals/output, source links, goal adoption, empty task/aid fields, unchanged teacher drafts, subject isolation and mobile layout; MA-084 operatorless content and MA-084/MA-131 mobile320/390.');
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
