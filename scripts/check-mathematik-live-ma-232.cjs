const {chromium} = require(process.env.LZK_PLAYWRIGHT || 'playwright');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const {resolve} = require('node:path');
const {readFileSync} = require('node:fs');
const moduleData = require(resolve('curriculum/mathematik/mathematik_module.json'));
const changed=['MA-044','MA-045','MA-047','MA-048','MA-049'];
for(const id of changed){const c=moduleData.connections.find(c=>c.id===id);assert.ok(c.gs_target_ids.includes('page912_187086'));assert.equal(c.gs_operator,'Kennen');assert.equal(c.fsp_operator,['MA-044','MA-045'].includes(id)?'Einblick gewinnen':'Kennen');assert.match(c.fine_goals[1].goal,/versteht/);assert.match(c.fsp_scope.planning_rule,/GS-Sprachzeile187086/);}
const half=moduleData.connections.find(c=>c.id==='MA-047');assert.ok(half.fsp_target_ids.includes('page139_35440'));assert.match(half.fsp_scope.planning_rule,/auch bei ungeradem b/);assert.match(half.fine_goals[1].goal,/Halbieren eines bekannten Zehnerprodukts/);
(async () => {
 const browser = await chromium.launch({headless:true,timeout:30000});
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
    for (const card of cards.filter(c=>changed.includes(c.id))) {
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
      if(['MA-139','MA-140'].includes(card.id)){assert.equal(card.gs_operator,'Übertragen');assert.equal(card.fsp_operator,'Gestalten');assert.deepEqual(card.stage_alignment.fsp_curriculum_bands,['3/4']);assert.equal(card.stage_alignment.relation,'cross-band');assert.equal(card.fsp_scope.status,'domain_specific');assert.equal(card.fsp_scope.max_value,null);assert.match(card.fine_goals[1].criterion,/besonderes Rechteck/);assert.match(card.fsp_scope.planning_rule,/keine künstlich disjunkten/);assert.match(card.app_review_message,/keine|Keine/);}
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
  await page.selectOption('#grade','1');
  await page.selectOption('#area','MA-page912_1751');
  for(const id of changed) {
   await page.selectOption('#topic',id);
   await clickVisible('#next');
   for(const width of [320,390]) {
    await page.setViewportSize({width,height:844});
    assert.match(await page.locator('#operatorComparisonGS').innerText(),/Kennen/);
    assert.ok((await page.locator('#operatorComparisonFSP').innerText()).includes(['MA-044','MA-045'].includes(id)?'Einblick gewinnen':'Kennen'));
    assert.ok((await page.locator('#fspScopeDetails').innerText()).includes('Bis 100'));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    await clickVisible('#next');
    assert.ok((await page.locator('#fspScopeGoals').innerText()).includes('Bis 100'));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    await clickVisible('#prev');
   }
   await clickVisible('#prev');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS: targeted MA-044/045/047/048/049 mathematics cards: shared-object display/adoption/output and preserved teacher learning-object text; visible scope in cards/goals/output, source links, goal adoption, empty task/aid fields, unchanged teacher drafts, subject isolation and mobile layout; MA-084 operatorless content and changed cards mobile320/390.');
 } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
