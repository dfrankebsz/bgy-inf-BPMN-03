import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {ALL_TASKS, CHAPTERS, WR_BRIDGES, TASKS, TEST, grade, expectedValue} from '../course-data.js';
const dirname=new URL('../',import.meta.url).pathname;
const cases=JSON.parse(await readFile(join(dirname,'tests','diagram-specs.json'),'utf8'));
const get=id=>ALL_TASKS.find(t=>t.id===id);
test('Alle 50 Aufgaben besitzen spezifische Hilfen; alle Kapitel stellen den WR-Transfer her',()=>{
 assert.equal(ALL_TASKS.length,50);
 assert.equal(new Set(ALL_TASKS.map(t=>t.id)).size,50);
 for(const t of ALL_TASKS)assert.ok(t.hint?.length>=45,t.id);
 for(const c of CHAPTERS){const w=WR_BRIDGES[c.id];assert.ok(w?.title&&w?.body&&w?.question,c.id);}
});
test('Fachliche Abweichung w10 ist korrigiert: Prüfung durch Design UND Lager mit synchronisiertem Join',()=>{
 const t=get('w10'),graph=cases['loesung-festival'];
 assert.match(t.prompt,/Design und Lager parallel/);
 assert.match(t.prompt,/Bestand/);
 assert.match(t.prompt,/Motiv/);
 const nodes=Object.fromEntries(graph.nodes.map(n=>[n.id,n]));
 assert.equal(graph.nodes.filter(n=>n.typ==='xor').length,2);
 assert.equal(graph.nodes.filter(n=>n.typ==='and').length,2);
 assert.equal(nodes.split.typ,'and');assert.equal(nodes.join.typ,'and');
 assert.match(nodes.stock.txt,/Bestand prüfen/);
 assert.equal(nodes.stock.pool,'CampusPrint');
 assert.equal(nodes.d.typ,'task');assert.equal(nodes.rev.typ,'task');
 const edge=(a,b)=>graph.edges.some(e=>e.s===a&&e.t===b);
 for(const pair of [['x','split'],['split','d'],['split','stock'],['d','dx'],['dx','file'],['dx','rev'],['rev','d'],['file','join'],['stock','join'],['join','approval']]) assert.ok(edge(...pair),pair.join(' → '));
 assert.match(t.solution,/AND-Join/);
});
test('Keine Nachrichten zwischen Lanes im selben Pool und keine Sequenzflüsse zwischen verschiedenen Pools',()=>{
 for(const [name,g] of Object.entries(cases)){
  const n=Object.fromEntries(g.nodes.map(x=>[x.id,x]));
  assert.equal(Object.keys(n).length,g.nodes.length,name);
  for(const e of g.edges){assert.ok(n[e.s]&&n[e.t],name);if(name==='aufgabe-verbindungen')continue; if(e.kind==='message')assert.notEqual(n[e.s].pool,n[e.t].pool,`${name} ${e.s}→${e.t}`);if(e.kind==='seq')assert.equal(n[e.s].pool,n[e.t].pool,`${name} ${e.s}→${e.t}`);}
 }
});
test('Pool-/Lane-Modellierung und die Anzahl nicht benötigter Symbolarten stimmen überein',()=>{
 const x=get('r3');assert.match(x.prompt,/Zwei/);assert.equal(x.choices.length-new Set(x.correct).size,2);
 const internal=get('m7');assert.match(internal.prompt,/Vertrieb/);assert.match(internal.prompt,/Lieferanten/);assert.match(internal.solution,/Sequenzfluss/);assert.match(internal.solution,/Nachrichtenfluss/);
});
test('Aufgaben lassen nicht nur die Musterlösung, sondern lehnen falsche Ergebnisse ab',()=>{
 for(const t of ALL_TASKS){if(t.type==='text')continue;assert.equal(grade(t,expectedValue(t)),true,t.id);if(t.type==='single')assert.equal(grade(t,(t.correct+1)%t.options.length),false,t.id);}
});
test('Freie Diagramme enthalten weiterhin bearbeitbare Muster und Eigenständigkeit statt Aufgabe vorwegzunehmen',async()=>{
 for(const t of [...TASKS,...TEST].filter(x=>x.drawio)){
  assert.ok(t.solutionDiagram?.endsWith('.svg'),t.id);
  const svg=join(dirname,t.solutionDiagram);
  const content=await readFile(svg,'utf8');assert.match(content,/<svg /,t.id);
  for(const ext of ['png','drawio'])await readFile(svg.replace('.svg','.'+ext));
  if(['w8','w9','w10','t10'].includes(t.id))assert.ok(!t.starter,`${t.id} must be own drawing`);
 }
});
test('Weboberfläche: Hilfen, verlustfreie Selbstcheck-Optionen und große Lösungsdateien',async()=>{
 const app=await readFile(join(dirname,'app.js'),'utf8');
 assert.match(app,/data-modelcheck/);
 assert.match(app,/modelChecks\.every\(Boolean\)/);
 assert.match(app,/task-hint/);
 assert.match(app,/WR_BRIDGES/);
 assert.match(app,/volle[rn] Größe öffnen/);
 assert.match(app,/PNG herunterladen/);
});
