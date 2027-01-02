// Rutinas, registro de series, récords, músculos e historial.
// Usa data, save, render, toast, queue y nextParty de index.html.
(()=>{
const $=id=>document.getElementById(id);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MUSCLES={hombros:'Hombros',pecho:'Pecho',espalda:'Espalda',biceps:'Bíceps',triceps:'Tríceps',abdomen:'Abdomen',lumbar:'Lumbar',antebrazo:'Antebrazo',gluteos:'Glúteos',cuadriceps:'Cuádriceps',isquios:'Isquios',aductores:'Aductores',gemelos:'Gemelos'};
const REST=90;

const LIB=window.EXERCISES;
// músculos de un ejercicio: los de la biblioteca o, si es propio, el primero como principal
const info=e=>LIB.find(x=>x.name===e.name)||{name:e.name,p:e.m.slice(0,1),s:e.m.slice(1),equip:'Personalizado',tip:'',timed:e.timed};
const pic=(name,cls)=>window.EXERCISE_IMAGES[name]?`<img class="${cls}" src="${window.EXERCISE_IMAGES[name]}" alt="">`:'';
const names=list=>list.map(m=>MUSCLES[m]||'').filter(Boolean).join(', ');

// series: [kg, reps o segundos, calentamiento]
const ex=(name,m,sets,timed)=>({name,m,timed:!!timed,sets:sets.map(([w,r,warm])=>({w,r,warm:!!warm}))});
const three=(w,r)=>[[w,r],[w,r],[w,r]];
const DEFAULTS=[
 {id:'isquios',name:'Isquios + glúteos',icon:'🍑',slots:['legA'],ex:[
  ex('Peso muerto rumano con mancuernas',['isquios','gluteos'],three(16,12)),
  ex('Hip thrust en máquina',['gluteos','isquios'],[[30.4,12,1],[60.4,12],[60.4,12]]),
  ex('Prensa a una pierna',['gluteos','cuadriceps'],three(0,8)),
  ex('Curl femoral sentado',['isquios'],three(33,12)),
  ex('Abducción de cadera',['gluteos'],[[61,12],[68,8],[68,8]]),
  ex('Aducción de cadera',['aductores'],three(0,12))]},
 {id:'cuadriceps',name:'Cuádriceps + glúteos',icon:'⚡',slots:['legB'],ex:[
  ex('Hip thrust en máquina',['gluteos','isquios'],[[30.4,12,1],[60.4,12],[60.4,12]]),
  ex('Prensa a una pierna',['gluteos','cuadriceps'],three(0,8)),
  ex('Prensa horizontal',['cuadriceps','gluteos'],[[25,12,1],[45,12],[45,12],[55,6]]),
  ex('Extensión de cuádriceps',['cuadriceps'],[[19,12,1],[33,12],[33,12],[40,6]]),
  ex('Patada de glúteo en máquina',['gluteos'],three(0,12)),
  ex('Abducción de cadera',['gluteos'],[[61,12],[68,8],[68,8]])]},
 {id:'superior',name:'Tren superior',icon:'💪',slots:['upperA','upperB'],ex:[
  ex('Press de hombros en Smith',['hombros','triceps'],three(0,8)),
  ex('Remo inclinado en Smith',['espalda','biceps'],three(0,12)),
  ex('Elevaciones laterales',['hombros'],three(4.1,8)),
  ex('Curl con mancuernas',['biceps'],three(2.7,8)),
  ex('Curl martillo',['biceps'],three(0,8)),
  ex('Extensión de tríceps en polea',['triceps'],three(0,8))]},
 {id:'abdominales',name:'Abdominales',icon:'🔥',slots:[],ex:[
  ex('Elevación de piernas tumbada',['abdomen'],three(0,10)),
  ex('Crunch bicicleta',['abdomen'],three(0,10)),
  ex('Toques de talón',['abdomen'],three(0,10)),
  ex('Plancha alta',['abdomen','hombros'],three(0,30),true),
  ex('Plancha lateral',['abdomen'],three(0,30),true)]}
];
// casilla de la semana que marca cada rutina
const SLOTS={isquios:['legA'],cuadriceps:['legB'],superior:['upperA'],abdominales:['upperB']};
const routines=()=>Array.isArray(data.routines)?data.routines:DEFAULTS;
const ownRoutines=()=>{if(!Array.isArray(data.routines))data.routines=JSON.parse(JSON.stringify(DEFAULTS));return data.routines};
const sessions=()=>Array.isArray(data.sessions)?data.sessions:(data.sessions=[]);

const fmt=n=>String(Math.round(n*10)/10).replace('.',',');
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return Number.isFinite(n)&&n>0?n:0};
const clock=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const day=iso=>new Date(iso).toLocaleDateString('es-ES',{weekday:'short',day:'numeric',month:'short'});
const oneRM=(w,r)=>w>0&&r>0&&r<=15?(r===1?w:w*(1+r/30)):0; // fórmula de Epley
const setText=(e,s)=>e.timed?`${s.r} s`:s.w?`${fmt(s.w)} kg × ${s.r}`:`${s.r} reps`;

function bests(list){
 const out=new Map();
 list.forEach(s=>s.ex.forEach(e=>{
  const b=out.get(e.name)||{w:0,rm:0,reps:0,sec:0,atW:0,timed:e.timed};
  e.sets.forEach(t=>{
   if(t.warm||!t.r)return;
   if(e.timed){b.sec=Math.max(b.sec,t.r);return}
   if(t.w>b.w){b.w=t.w;b.atW=t.r}else if(t.w===b.w)b.atW=Math.max(b.atW,t.r);
   b.rm=Math.max(b.rm,oneRM(t.w,t.r));
   if(!t.w)b.reps=Math.max(b.reps,t.r);
  });
  out.set(e.name,b);
 }));
 return out;
}
function newRecords(session,prior=sessions()){
 const old=bests(prior),now=bests([session]),list=[];
 now.forEach((b,name)=>{
  const a=old.get(name);if(!a)return; // la primera vez solo sirve de punto de partida
  let text='';
  if(b.timed){if(b.sec>a.sec)text=`${b.sec} segundos (antes ${a.sec})`}
  else if(b.w>a.w)text=`Subes de peso: ${fmt(b.w)} kg × ${b.atW}`;
  else if(b.w&&b.w===a.w&&b.atW>a.atW)text=`Más repeticiones: ${fmt(b.w)} kg × ${b.atW} (antes ${a.atW})`;
  else if(b.rm>a.rm+.05)text=`Máximo estimado: ${fmt(b.rm)} kg (antes ${fmt(a.rm)})`;
  else if(!a.w&&b.reps>a.reps)text=`${b.reps} repeticiones (antes ${a.reps})`;
  if(text)list.push({icon:'🏅',kind:'NUEVO RÉCORD',title:name.toUpperCase(),text});
 });
 return list;
}

// --- pantalla de entrenamiento ---
const startSets=e=>{const last=lastDate(e.name);return e.edited&&(!last||e.edited>last)?e.sets.map(s=>({w:s.w,r:s.r,warm:!!s.warm,done:false})):blankSets(e)};
const lastDate=name=>{for(let i=sessions().length-1;i>=0;i--){if(sessions()[i].ex.some(x=>x.name===name))return sessions()[i].date}return ''};
const lastOf=name=>{for(let i=sessions().length-1;i>=0;i--){const e=sessions()[i].ex.find(x=>x.name===name);if(e)return e}return null};
// el número de series lo marca la rutina; kilos y reps, lo último que hiciste
const blankSets=e=>{const last=lastOf(e.name),prev=last?last.sets:[];return Array.from({length:Math.max(e.sets.length,prev.length)},(_,k)=>{const s=prev[k]||e.sets[k];return {w:s.w,r:s.r,warm:!!s.warm,done:false}})};
function start(id){
 if(data.active){openWorkout();if(data.active.routine!==id)toast('Termina o descarta el entreno abierto');return}
 const r=routines().find(x=>x.id===id);if(!r)return;
 data.active={routine:r.id,name:r.name,start:Date.now(),ex:r.ex.map(e=>({name:e.name,m:e.m,timed:e.timed,sets:startSets(e)}))};
 save();openWorkout();
}
function openWorkout(){drawWorkout();$('workoutView').hidden=false;document.body.style.overflow='hidden';keepAwake();tick()}
function closeWorkout(){release();$('workoutView').hidden=true;document.body.style.overflow='';render()}
function drawWorkout(){
 const a=data.active;if(!a)return;
 $('woName').textContent=a.name;
 $('woList').innerHTML=a.ex.map((e,i)=>{
  const last=lastOf(e.name);let n=0;
  return `<section class="wo-ex"><div class="wo-title"><b data-info="${esc(e.name)}">${esc(e.name)} ⓘ</b><span class="tools"><button data-act="up" data-i="${i}" aria-label="Subir"${i?'':' disabled'}>↑</button><button data-act="down" data-i="${i}" aria-label="Bajar"${i<a.ex.length-1?'':' disabled'}>↓</button><button data-act="delex" data-i="${i}" aria-label="Quitar ejercicio">✕</button></span></div>
  ${pic(e.name,'exwork')}
  <small>${names(info(e).p)}${info(e).s.length?' · también '+names(info(e).s).toLowerCase():''}</small>
  <div class="wo-row wo-head"><span>Serie</span><span>Previo</span><span>${e.timed?'':'KG'}</span><span>${e.timed?'SEG':'REPS'}</span><span></span></div>
  ${e.sets.map((s,j)=>`<div class="wo-row${s.done?' done':''}">
   <span>${s.warm?'C':++n}</span><span class="prev">${last&&last.sets[j]?setText(last,last.sets[j]):'–'}</span>
   <span>${e.timed?`<button data-act="hold" data-i="${i}" data-j="${j}">▶</button>`:`<input inputmode="decimal" aria-label="Kilos" data-f="w" data-i="${i}" data-j="${j}" value="${s.w?fmt(s.w):0}">`}</span>
   <span><input inputmode="numeric" aria-label="${e.timed?'Segundos':'Repeticiones'}" data-f="r" data-i="${i}" data-j="${j}" value="${Number(s.r)||0}"></span>
   <span><button class="ok" data-act="done" data-i="${i}" data-j="${j}" aria-label="Serie hecha">✓</button></span></div>`).join('')}
  <div class="wo-actions"><button data-act="addset" data-i="${i}">+ Serie</button><button data-act="delset" data-i="${i}">− Serie</button></div></section>`;
 }).join('');
}
let rest=null,hold=null,audio=null,wake=null;
// el iPhone solo deja sonar si el audio se activa al tocar la pantalla
function unlockSound(){
 try{
  if(navigator.audioSession)navigator.audioSession.type='transient'; // no corta la música
  audio=audio||new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state!=='running')audio.resume();
 }catch(e){}
}
function beep(){
 if(!audio)return;
 [0,.28,.56].forEach((t,n)=>{
  const o=audio.createOscillator(),v=audio.createGain(),at=audio.currentTime+t;
  o.type='square';o.frequency.value=n===2?1320:880;
  v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(.5,at+.02);v.gain.exponentialRampToValueAtTime(.0001,at+(n===2?.45:.18));
  o.connect(v).connect(audio.destination);o.start(at);o.stop(at+.5);
 });
 window.beeps=(window.beeps||0)+1;
}
// pantalla encendida durante el entreno para que el aviso llegue
async function keepAwake(){try{if(navigator.wakeLock&&!$('workoutView').hidden)wake=await navigator.wakeLock.request('screen')}catch(e){}}
function release(){if(wake){wake.release().catch(()=>{});wake=null}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)keepAwake()});
function celebrateSet(e,s){
 const name=e.name;
 if(s.warm||!s.r||!bests(sessions()).has(name))return; // sin historial no hay récord que superar
 const mark=`${s.w}x${s.r}`;if(s.pr===mark)return;
 const earlier={ex:[{name,timed:e.timed,sets:e.sets.filter(x=>x!==s&&x.done)}]};
 const found=newRecords({ex:[{name,timed:e.timed,sets:[s]}]},[...sessions(),earlier]);
 if(!found.length)return;
 s.pr=mark;save();queue=found.map(r=>({...r,text:'¡Enhorabuena! '+r.text}));nextParty();beep();
}
function tick(){
 if(data.active&&!$('workoutView').hidden){
  $('woTime').textContent='⏱ '+clock((Date.now()-data.active.start)/1000);
  const bar=$('woRest');
  if(hold){
   const left=Math.ceil((hold.end-Date.now())/1000);
   if(left<=0){const i=hold.i,s=data.active.ex[i]?.sets[hold.j];hold=null;if(s){s.done=true;save();drawWorkout();beep();startRest();celebrateSet(data.active.ex[i],s)}}
   else{bar.hidden=false;$('woRestText').textContent=`💪 Aguanta: ${left} s`}
  }else if(rest){
   const left=Math.ceil((rest-Date.now())/1000);
   if(left<=0){rest=null;beep();toast('¡Siguiente serie! 🔥')}
   else{bar.hidden=false;$('woRestText').textContent=`😮‍💨 Descanso: ${clock(left)}`}
  }
  if(!rest&&!hold)bar.hidden=true;
 }
}
setInterval(tick,500);
function startRest(){rest=Date.now()+REST*1000;tick()}
function finish(){
 const a=data.active;if(!a)return;
 const done=a.ex.map(e=>({name:e.name,m:e.m,timed:e.timed,sets:e.sets.filter(s=>s.done&&s.r>0).map(({w,r,warm})=>({w,r,warm}))})).filter(e=>e.sets.length);
 if(!done.length){toast('Marca con ✓ al menos una serie');return}
 const session={date:new Date().toISOString(),routine:a.routine,name:a.name,dur:Math.round((Date.now()-a.start)/1000),ex:done};
 const cheered=new Set(a.ex.filter(e=>e.sets.some(s=>s.done&&s.pr)).map(e=>e.name.toUpperCase()));
 const records=newRecords(session).filter(r=>!cheered.has(r.title)),before=badgeState();
 sessions().push(session);records.push(...newBadges(before,badgeState()));data.active=null;rest=hold=null;save();closeWorkout();
 // marca la casilla de la semana que corresponda a esta rutina
 const slots=SLOTS[session.routine]||[],week=data.done[weekKey()]||{},slot=slots.find(s=>!week[s]);
 showTab('home');
 if(slot)document.querySelector(`#checks [data-id="${slot}"]`).click();else toast('Entreno guardado 💪');
 if(records.length){
  if($('party').hidden){queue=records;nextParty()}else queue.push(...records);
 }
}
// si cambia kg o reps de una serie ya marcada, también se comprueba el récord
$('workoutView').addEventListener('change',event=>{
 const el=event.target,a=data.active;if(!a||!el.dataset.f)return;
 const e=a.ex[el.dataset.i],s=e?.sets[el.dataset.j];if(s?.done)celebrateSet(e,s);
});
$('workoutView').addEventListener('input',event=>{
 const el=event.target,a=data.active;if(!a||!el.dataset.f)return;
 const s=a.ex[el.dataset.i].sets[el.dataset.j];
 s[el.dataset.f]=el.dataset.f==='r'?Math.round(num(el.value)):num(el.value);save();
});
$('workoutView').addEventListener('focusin',event=>{if(event.target.tagName==='INPUT')event.target.select()});
$('workoutView').addEventListener('click',event=>{
 const title=event.target.closest('[data-info]');if(title){openExercise(title.dataset.info);return}
 const b=event.target.closest('button[data-act]'),a=data.active;if(!b||!a)return;
 const act=b.dataset.act,i=Number(b.dataset.i),j=Number(b.dataset.j),e=a.ex[i];
 if(act==='up'||act==='down'){
  const k=act==='up'?i-1:i+1;[a.ex[i],a.ex[k]]=[a.ex[k],a.ex[i]];
  if(hold)hold.i=hold.i===i?k:hold.i===k?i:hold.i;
  save();drawWorkout();return;
 }
 unlockSound();
 if(act==='done'){const s=e.sets[j];s.done=!s.done;save();drawWorkout();if(s.done){startRest();celebrateSet(e,s)}return}
 if(act==='hold'){hold={i,j,end:Date.now()+(e.sets[j].r||30)*1000};rest=null;tick();return}
 if(act==='skip'){rest=hold=null;tick();return}
 if(act==='more'){if(rest)rest+=30000;else if(hold)hold.end+=10000;tick();return}
 if(act==='min'){closeWorkout();return}
 if(act==='finish'){finish();return}
 if(act==='discard'){discard();return}
 if(act==='addset'){const s=e.sets[e.sets.length-1]||{w:0,r:10};e.sets.push({w:s.w,r:s.r,warm:false,done:false})}
 if(act==='delset'){if(e.sets.length>1)e.sets.pop()}
 if(act==='delex'){
  if(!confirm(`¿Quitar "${e.name}" de esta rutina?`))return;
  a.ex.splice(i,1);const r=ownRoutines().find(x=>x.id===a.routine);if(r)r.ex=r.ex.filter(x=>x.name!==e.name);rest=hold=null;
 }
 if(act==='addex'){
  const name=$('newName').value.trim().slice(0,60),m=$('newMuscle').value;
  if(!name){toast('Escribe el nombre del ejercicio');return}
  const known=LIB.find(x=>plain(x.name)===plain(name));
  if(a.ex.some(x=>plain(x.name)===plain(name))){toast('Ya está en este entreno');return}
  const item=known?ex(known.name,[...known.p,...known.s],three(0,known.timed?30:10),known.timed):ex(name,[m],three(0,10));
  ownRoutines().find(x=>x.id===a.routine)?.ex.push(item);
  a.ex.push({name:item.name,m:item.m,timed:item.timed,sets:blankSets(item)});$('newName').value='';
 }
 save();drawWorkout();
});
$('libNames').innerHTML=LIB.map(x=>`<option value="${esc(x.name)}">`).join('');
$('edMuscle').innerHTML=Object.entries(MUSCLES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
$('newMuscle').innerHTML=Object.entries(MUSCLES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');

// datos para los logros
window.gymStats=()=>{
 const list=sessions(),all=list.flatMap((s,i)=>newRecords(s,list.slice(0,i)));
 return {minutes:list.reduce((n,s)=>n+s.dur,0)/60,weight:all.some(r=>r.text.startsWith('Subes de peso')),record:all.length>0,km:runs().reduce((n,r)=>n+r.km,0)};
};
const runs=()=>Array.isArray(data.runs)?data.runs:[];
function drawRuns(){
 const list=runs(),last=list[list.length-1];
 $('runTotal').textContent=list.length?`Total: ${fmt(list.reduce((n,r)=>n+r.km,0))} km · última: ${fmt(last.km)} km (${day(last.date)})`:'Aún no has apuntado kilómetros.';
 $('runUndo').hidden=!list.length;
}
$('runSave').addEventListener('click',()=>{
 const km=num($('runKm').value);if(!km||km>100){toast('Escribe los kilómetros');return}
 const before=badgeState();data.runs=[...runs(),{date:new Date().toISOString(),km}];
 const news=newBadges(before,badgeState());$('runKm').value='';viewed=null;save();render();
 if(!countRun(data.done[weekKey()]||{}))document.querySelector('#checks [data-id=runA]').click();else toast('Kilómetros guardados 👟');
 if(news.length){if($('party').hidden){queue=news;nextParty()}else queue.push(...news)}
});
$('runUndo').addEventListener('click',()=>{if(!confirm('¿Borrar los últimos kilómetros apuntados?'))return;data.runs=runs().slice(0,-1);save();render()});

// --- músculos de los últimos 7 días ---
// zonas de cada músculo sobre el dibujo cuerpo.webp (1536x1024)
const ZONES={hombros:'M431 304 Q432 296 420 299.5 Q408 303 401.5 312.5 Q395 322 394.5 337 Q394 352 403 346 Q412 340 421 326 Q430 312 431 304ZM565 304 Q564 296 576 299.5 Q588 303 594.5 312.5 Q601 322 601.5 337 Q602 352 593 346 Q584 340 575 326 Q566 312 565 304ZM993 307 Q990 300 977 304 Q964 308 958.5 320 Q953 332 953.5 346 Q954 360 964 354 Q974 348 985 331 Q996 314 993 307ZM1127 307 Q1130 300 1143 304 Q1156 308 1161.5 320 Q1167 332 1166.5 346 Q1166 360 1156 354 Q1146 348 1135 331 Q1124 314 1127 307Z',pecho:'M438 334 Q444 320 457 321 Q470 322 482.5 328 Q495 334 495 355 Q495 376 482.5 378.5 Q470 381 455 376.5 Q440 372 436 360 Q432 348 438 334ZM558 334 Q552 320 539 321 Q526 322 513.5 328 Q501 334 501 355 Q501 376 513.5 378.5 Q526 381 541 376.5 Q556 372 560 360 Q564 348 558 334Z',biceps:'M390 375 Q395 358 406.5 353 Q418 348 418.5 364 Q419 380 410.5 402 Q402 424 392.5 426 Q383 428 384 410 Q385 392 390 375ZM606 375 Q601 358 589.5 353 Q578 348 577.5 364 Q577 380 585.5 402 Q594 424 603.5 426 Q613 428 612 410 Q611 392 606 375Z',antebrazo:'M372 456 Q382 434 393 432 Q404 430 397 452.5 Q390 475 375.5 503.5 Q361 532 354.5 531 Q348 530 355 504 Q362 478 372 456ZM624 456 Q614 434 603 432 Q592 430 599 452.5 Q606 475 620.5 503.5 Q635 532 641.5 531 Q648 530 641 504 Q634 478 624 456ZM933 458 Q942 438 953 437 Q964 436 956 457 Q948 478 936 505.5 Q924 533 917 531.5 Q910 530 917 504 Q924 478 933 458ZM1187 458 Q1178 438 1167 437 Q1156 436 1164 457 Q1172 478 1184 505.5 Q1196 533 1203 531.5 Q1210 530 1203 504 Q1196 478 1187 458Z',abdomen:'M467.5 424 Q466 408 482 406 Q498 404 514.5 406 Q531 408 529.5 424 Q528 440 530.5 455 Q533 470 515.5 474.5 Q498 479 480.5 474.5 Q463 470 466 455 Q469 440 467.5 424Z',cuadriceps:'M411 594 Q414 553 438 555.5 Q462 558 465 584 Q468 610 460 645 Q452 680 443 697.5 Q434 715 424.5 706.5 Q415 698 411.5 666.5 Q408 635 411 594ZM585 594 Q582 553 558 555.5 Q534 558 531 584 Q528 610 536 645 Q544 680 553 697.5 Q562 715 571.5 706.5 Q581 698 584.5 666.5 Q588 635 585 594Z',aductores:'M467 579 Q466 558 477.5 559 Q489 560 486.5 585 Q484 610 477 632.5 Q470 655 469 627.5 Q468 600 467 579ZM529 579 Q530 558 518.5 559 Q507 560 509.5 585 Q512 610 519 632.5 Q526 655 527 627.5 Q528 600 529 579Z',gemelos:'M405 772.5 Q410 750 423 751 Q436 752 433 783.5 Q430 815 422 850 Q414 885 408 867.5 Q402 850 401 822.5 Q400 795 405 772.5ZM591 772.5 Q586 750 573 751 Q560 752 563 783.5 Q566 815 574 850 Q582 885 588 867.5 Q594 850 595 822.5 Q596 795 591 772.5ZM961.5 759 Q965 738 983.5 734 Q1002 730 1008 754 Q1014 778 1007 801.5 Q1000 825 987.5 823.5 Q975 822 966.5 801 Q958 780 961.5 759ZM1158.5 759 Q1155 738 1136.5 734 Q1118 730 1112 754 Q1106 778 1113 801.5 Q1120 825 1132.5 823.5 Q1145 822 1153.5 801 Q1162 780 1158.5 759Z',triceps:'M949.5 379.5 Q954 364 966 357 Q978 350 980.5 366 Q983 382 973.5 405 Q964 428 954 430 Q944 432 944.5 413.5 Q945 395 949.5 379.5ZM1170.5 379.5 Q1166 364 1154 357 Q1142 350 1139.5 366 Q1137 382 1146.5 405 Q1156 428 1166 430 Q1176 432 1175.5 413.5 Q1175 395 1170.5 379.5Z',espalda:'M998 317.5 Q1000 300 1020 296 Q1040 292 1050 295 Q1060 298 1070 295 Q1080 292 1100 296 Q1120 300 1122 317.5 Q1124 335 1121 360 Q1118 385 1105 395 Q1092 405 1076 411.5 Q1060 418 1044 411.5 Q1028 405 1015 395 Q1002 385 999 360 Q996 335 998 317.5Z',lumbar:'M1011 441.5 Q1012 416 1036 420 Q1060 424 1084 420 Q1108 416 1109 441.5 Q1110 467 1085 469.5 Q1060 472 1035 469.5 Q1010 467 1011 441.5Z',gluteos:'M978 513.5 Q980 482 1002.5 480.5 Q1025 479 1041.5 488.5 Q1058 498 1059 521.5 Q1060 545 1046 556 Q1032 567 1013.5 565 Q995 563 985.5 554 Q976 545 978 513.5ZM1142 513.5 Q1140 482 1117.5 480.5 Q1095 479 1078.5 488.5 Q1062 498 1061 521.5 Q1060 545 1074 556 Q1088 567 1106.5 565 Q1125 563 1134.5 554 Q1144 545 1142 513.5Z',isquios:'M974 609 Q976 568 1010.5 571.5 Q1045 575 1040.5 607.5 Q1036 640 1025 670 Q1014 700 1003 706 Q992 712 982 681 Q972 650 974 609ZM1146 609 Q1144 568 1109.5 571.5 Q1075 575 1079.5 607.5 Q1084 640 1095 670 Q1106 700 1117 706 Q1128 712 1138 681 Q1148 650 1146 609Z'};
function bodySvg(color,label){
 const zones=Object.entries(ZONES).map(([m,d])=>{const c=color(m);return c?`<path d="${d}" fill="${c}" style="mix-blend-mode:multiply"><title>${MUSCLES[m]}</title></path>`:''}).join('');
 return `<svg viewBox="240 0 1060 1060" role="img" aria-label="${label}"><image href="cuerpo.webp" width="1536" height="1024"/>${zones}<g font-size="34" font-weight="900" text-anchor="middle" fill="#77736d"><text x="498" y="1048">DELANTE</text><text x="1060" y="1048">DETRÁS</text></g></svg>`;
}
function muscleMap(){
 const since=Date.now()-7*864e5,count={};
 sessions().filter(s=>new Date(s.date)>=since).forEach(s=>s.ex.forEach(e=>{
  const n=e.sets.filter(t=>!t.warm).length,i=info(e);
  i.p.forEach(m=>count[m]=(count[m]||0)+n);i.s.forEach(m=>count[m]=(count[m]||0)+n/2);
 }));
 $('bodyMap').innerHTML=bodySvg(m=>!count[m]?'':count[m]<6?'#ff9ec6':'#f0438c','Músculos trabajados en los últimos 7 días');
 const list=Object.entries(count).sort((a,b)=>b[1]-a[1]);
 $('muscleList').innerHTML=list.length?list.map(([m,n])=>`<span>${MUSCLES[m]||''} · ${fmt(n)} series</span>`).join(''):'<span>Aún no hay entrenos registrados esta semana.</span>';
}

// --- biblioteca y ficha de ejercicio ---
const allExercises=()=>{
 const list=[...LIB],seen=new Set(list.map(x=>x.name));
 routines().forEach(r=>r.ex.forEach(e=>{if(!seen.has(e.name)){seen.add(e.name);list.push(info(e))}}));
 return list;
};
const plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function drawLibrary(){
 const q=plain($('libSearch').value.trim()),m=$('libMuscle').value;
 const list=allExercises().filter(x=>(!q||plain(x.name).includes(q))&&(!m||x.p.includes(m)||x.s.includes(m)))
  .sort((a,b)=>(m?b.p.includes(m)-a.p.includes(m):0)||a.name.localeCompare(b.name,'es'));
 $('libList').innerHTML=list.length?list.map(x=>`<button class="lib" data-ex="${esc(x.name)}">${pic(x.name,'exthumb')}<b>${esc(x.name)}</b><small><span>${names(x.p)}</span>${x.s.length?' · '+names(x.s):''}</small></button>`).join(''):'<p class="empty">No hay ningún ejercicio con esa búsqueda.</p>';
}
let shown=null,exTab='about',exMetric=0;
const TIERS=[['Bronce','🥉',0,'#f1c9a0'],['Plata','🥈',5,'#dfe3ea'],['Oro','🥇',12,'#ffe27a'],['Platino','💠',20,'#c4f0e6'],['Diamante','💎',35,'#bfe3ff'],['Leyenda','👑',50,'#e9c8ff']];
const sum=list=>list.reduce((t,v)=>t+v,0);
const when=iso=>new Date(iso).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'});
// una entrada por entreno guardado con este ejercicio, sin series de calentamiento en las cuentas
function exHistory(name){
 return sessions().flatMap(s=>s.ex.filter(e=>e.name===name).map(e=>{
  const sets=e.sets.filter(t=>!t.warm&&t.r),max=f=>Math.max(0,...sets.map(f));
  return {date:s.date,e,timed:e.timed,rm:max(t=>oneRM(t.w,t.r)),w:max(t=>t.w),reps:max(t=>t.r),
   total:sum(sets.map(t=>t.r)),setVol:max(t=>t.w*t.r),vol:sum(sets.map(t=>t.w*t.r))};
 }));
}
function metrics(h){
 if(h.some(x=>x.timed))return [['Aguante','s','reps'],['Tiempo total','s','total']];
 if(!h.some(x=>x.w))return [['Reps por serie','reps','reps'],['Reps por entreno','reps','total']];
 return [h.some(x=>x.rm)?['1RM','kg','rm']:['Peso máximo','kg','w'],['Volumen','kg','vol'],['Mejores reps','reps','reps']];
}
function chart(points,unit){
 const v=points.map(p=>p.v),lo=Math.min(...v),hi=Math.max(...v),pad=(hi-lo)*.2||hi*.1||1,min=lo-pad,max=hi+pad;
 const x=i=>points.length>1?46+i*(284/(points.length-1)):188,y=n=>14+(max-n)/(max-min)*130;
 const line=points.map((p,i)=>`${x(i)},${y(p.v)}`).join(' ');
 const grid=[max,(max+min)/2,min].map(n=>`<line x1="40" x2="336" y1="${y(n)}" y2="${y(n)}" stroke="#e3d3b8" stroke-dasharray="4 4"/><text x="36" y="${y(n)+3}" text-anchor="end">${fmt(n)}</text>`).join('');
 return `<svg class="chart" viewBox="0 0 345 168" role="img" aria-label="Evolución en ${unit}">${grid}${points.length>1?`<polygon points="46,144 ${line} 330,144" fill="#ff9cc2" opacity=".3"/><polyline points="${line}" fill="none" stroke="#f0438c" stroke-width="3"/>`:''}${points.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.v)}" r="4" fill="#f0438c"/>`).join('')}
  <text x="46" y="163">${day(points[0].date)}</text>${points.length>1?`<text x="330" y="163" text-anchor="end">${day(points[points.length-1].date)}</text>`:''}</svg>`;
}
const noData='<div class="wo-ex"><p class="empty">Aún no hay entrenos guardados con este ejercicio. Márcalo con ✓ y dale a «Terminar entreno».</p></div>';
const exTabs={
 about:x=>`${pic(x.name,'exbig')}<div class="bodycard">${bodySvg(m=>x.p.includes(m)?'#f0438c':x.s.includes(m)?'#ff9ec6':'',esc('Músculos de '+x.name))}
   <p class="mkey"><i class="pri"></i>Principal<i class="sec"></i>Secundario</p></div>
  <div class="wo-ex"><p><b>Músculo principal:</b> ${names(x.p)}</p><p><b>Secundarios:</b> ${names(x.s)||'Ninguno destacado'}</p><p><b>Material:</b> ${esc(x.equip)}</p>${x.tip?`<p>💡 ${esc(x.tip)}</p>`:''}</div>
  <div class="wo-ex"><div class="wo-add"><select id="exRoutine" aria-label="Rutina">${routines().map(r=>`<option value="${r.id}">${esc(r.name)}</option>`).join('')}</select><button id="exAdd">+ Añadir a la rutina</button></div></div>`,
 // rango propio: cuánto has mejorado desde tu primera marca
 rank:(x,h)=>{
  if(!h.length)return noData;
  const [,unit,key]=metrics(h)[0],done=h.filter(s=>s[key]>0);if(!done.length)return noData;
  const first=done[0][key],best=done.reduce((a,s)=>s[key]>a[key]?s:a),gain=(best[key]/first-1)*100;
  let i=0;while(TIERS[i+1]&&gain>=TIERS[i+1][2]-.01)i++;
  const [tier,icon,from,color]=TIERS[i],next=TIERS[i+1];
  return `<div class="rank" style="background:${color}"><span>${icon}</span><b>${tier.toUpperCase()}</b><small>${esc(x.name)}</small><strong>${fmt(best[key])} ${unit}</strong><small>Tu mejor marca · ${when(best.date)}</small></div>
   <div class="wo-ex"><p><b>${next?`Siguiente: ${next[1]} ${next[0]}`:'¡Rango máximo!'}</b></p>${next?`<div class="track"><div class="fill" style="width:${Math.round(Math.max(0,Math.min(1,(gain-from)/(next[2]-from)))*100)}%"></div></div><p class="empty">Llega a ${fmt(Math.ceil(first*(1+next[2]/100)*10)/10)} ${unit} para conseguirlo.</p>`:''}
   <p class="empty">Empezaste en ${fmt(first)} ${unit} y llevas un +${Math.round(gain)} %.</p></div>
   <div class="wo-ex">${TIERS.map(([n,ic,p],k)=>`<p class="tier${k>i?' off':''}"><span>${ic} ${n}</span><small>${p?`+${p} %`:'Primera marca'}</small></p>`).join('')}</div>`;
 },
 stats:(x,h)=>{
  if(!h.length)return noData;
  const list=metrics(h),[label,unit,key]=list[exMetric]||list[0],points=h.slice(-30).map(s=>({date:s.date,v:s[key]}));
  const last=points[points.length-1].v,diff=last-points[0].v,top=k=>Math.max(...h.map(s=>s[k]));
  const rows=h.some(s=>s.timed)?[['Mejor serie',`${top('reps')} s`],['Más tiempo en un entreno',`${top('total')} s`]]
   :[...(top('w')?[['Peso máximo',`${fmt(top('w'))} kg`]]:[]),...(top('rm')?[['1RM estimado',`${fmt(top('rm'))} kg`]]:[]),['Máx. reps por serie',`${top('reps')} reps`],['Máx. reps por entreno',`${top('total')} reps`],
     ...(top('w')?[['Volumen máx. de serie',`${fmt(top('setVol'))} kg`],['Volumen máx. por entreno',`${fmt(top('vol'))} kg`]]:[])];
  return `<div class="wo-ex"><p><b>${label} (${unit})</b></p><p class="big">${fmt(last)} ${unit}</p>${points.length>1?`<p class="${diff<0?'down':'up'}">${diff<0?'▼':'▲'} ${fmt(Math.abs(diff))} ${unit} desde ${day(points[0].date)}</p>`:''}${chart(points,unit)}
    <div class="segments">${list.map((m,k)=>`<button data-metric="${k}" class="${m[2]===key?'on':''}">${m[0]}</button>`).join('')}</div></div>
   <div class="wo-ex"><p><b>Récords personales</b></p>${rows.map(r=>`<p class="tier"><span>${r[0]}</span><b>${r[1]}</b></p>`).join('')}</div>`;
 },
 history:(x,h)=>h.length?[...h].reverse().map(s=>{
   let n=0;
   return `<div class="wo-ex"><p class="tier"><span><b>${when(s.date)}</b></span><small>${s.rm?'1RM':''}</small></p>${s.e.sets.map(t=>`<p class="tier"><span>${t.warm?'Calentamiento':'Serie '+(++n)}: ${setText(s.e,t)}</span><small>${!t.warm&&s.rm&&oneRM(t.w,t.r)?fmt(oneRM(t.w,t.r)):''}</small></p>`).join('')}</div>`;
  }).join(''):noData
};
function drawExercise(){
 const x=shown;
 $('exBody').innerHTML=`<div class="segments">${[['about','Acerca de'],['rank','Rango'],['stats','Estadísticas'],['history','Historial']].map(([id,n])=>`<button data-tabx="${id}" class="${id===exTab?'on':''}">${n}</button>`).join('')}</div>${exTabs[exTab](x,exHistory(x.name))}`;
 if(exTab==='about'&&data.active)$('exRoutine').value=data.active.routine;
}
function openExercise(name){
 const x=allExercises().find(e=>e.name===name);if(!x)return;shown=x;exTab='about';exMetric=0;
 $('exName').textContent=x.name;
 drawExercise();
 $('exView').hidden=false;$('exView').scrollTop=0;
}
$('exClose').addEventListener('click',()=>{$('exView').hidden=true});
$('exBody').addEventListener('click',event=>{
 const t=event.target.closest('[data-tabx],[data-metric]');
 if(t){if(t.dataset.tabx)exTab=t.dataset.tabx;else exMetric=+t.dataset.metric;drawExercise();return}
 if(event.target.id!=='exAdd'||!shown)return;
 const id=$('exRoutine').value,r=ownRoutines().find(v=>v.id===id);if(!r)return;
 if(r.ex.some(e=>e.name===shown.name)){toast('Ya está en esa rutina');return}
 const item=ex(shown.name,[...shown.p,...shown.s],three(0,shown.timed?30:10),shown.timed);
 r.ex.push(item);
 if(data.active&&data.active.routine===id){data.active.ex.push({name:item.name,m:item.m,timed:item.timed,sets:blankSets(item)});drawWorkout()}
 save();render();toast('Añadido a '+r.name+' 💪');
});
$('libList').addEventListener('click',event=>{const b=event.target.closest('[data-ex]');if(b)openExercise(b.dataset.ex)});
$('libSearch').addEventListener('input',drawLibrary);
$('libMuscle').addEventListener('change',drawLibrary);
$('libMuscle').innerHTML='<option value="">Todos los músculos</option>'+Object.entries(MUSCLES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');

function draw(){
 $('routineList').innerHTML=routines().map(r=>{
  const open=data.active&&data.active.routine===r.id;
  return `<div class="routine"><span>${r.icon}</span><div><b>${esc(r.name)}</b><small>${r.ex.length} ejercicios · ${r.ex.reduce((n,e)=>n+e.sets.length,0)} series</small></div><button class="edit" data-edit="${r.id}" aria-label="Editar ${esc(r.name)}">✏️</button><button data-start="${r.id}">${open?'SEGUIR':'INICIAR'} ▶</button>${open?'<button class="drop" data-drop>Descartar entreno sin guardar</button>':''}</div>`;
 }).join('');
 const list=sessions();
 $('history').innerHTML=list.length?list.map((s,i)=>({s,i})).reverse().slice(0,30).map(({s,i})=>`<details class="past"><summary><b>${esc(s.name)}</b><small>${day(s.date)} · ${Math.max(1,Math.round(s.dur/60))} min · ${s.ex.reduce((n,e)=>n+e.sets.length,0)} series</small></summary>
  ${s.ex.map(e=>`<p><b>${esc(e.name)}</b><br>${e.sets.map(t=>(t.warm?'C: ':'')+setText(e,t)).join('  ·  ')}</p>`).join('')}<button data-del="${i}">Borrar este entreno</button></details>`).join(''):'<p class="empty">Cuando termines tu primer entreno aparecerá aquí.</p>';
 const records=[...bests(list)];
 $('records').innerHTML=records.length?records.map(([name,b])=>`<div class="record"><b>${esc(name)}</b><span>${b.timed?`🏅 ${b.sec} s`:b.w?`🏅 ${fmt(b.w)} kg × ${b.atW}${b.rm?`<small>1RM estimado: ${fmt(b.rm)} kg</small>`:''}`:`🏅 ${b.reps} reps`}</span></div>`).join(''):'<p class="empty">Tus récords salen al registrar entrenos.</p>';
 muscleMap();drawRuns();drawLibrary();
}
$('routineList').addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b)return;
 if(b.dataset.start)start(b.dataset.start);
 else if(b.dataset.edit)openEditor(b.dataset.edit);
 else if('drop' in b.dataset)discard();
});
function discard(){
 if(!confirm('¿Descartar este entreno? No se guardará nada.'))return;
 data.active=null;rest=hold=null;save();closeWorkout();toast('Entreno descartado');
}
$('woDiscardTop').addEventListener('click',discard);

// --- editar rutina sin iniciarla (se trabaja sobre una copia hasta guardar) ---
let draft=null,dirty=false;
function openEditor(id){
 const r=routines().find(x=>x.id===id);if(!r)return;
 draft=JSON.parse(JSON.stringify(r));
 draft.ex.forEach(e=>{e.sets=startSets(e).map(({w,r,warm})=>({w,r,warm}))});
 dirty=false;drawEditor();$('editView').hidden=false;$('editView').scrollTop=0;document.body.style.overflow='hidden';
}
function closeEditor(){draft=null;$('editView').hidden=true;document.body.style.overflow='';render()}
function drawEditor(){
 $('edName').textContent=draft.name;
 $('edList').innerHTML=draft.ex.map((e,i)=>{let n=0;return `<section class="wo-ex"><div class="wo-title"><b>${esc(e.name)}</b><span class="tools">
   <button data-ed="up" data-i="${i}" aria-label="Subir"${i?'':' disabled'}>↑</button><button data-ed="down" data-i="${i}" aria-label="Bajar"${i<draft.ex.length-1?'':' disabled'}>↓</button><button data-ed="del" data-i="${i}" aria-label="Quitar ejercicio">✕</button></span></div>
  ${pic(e.name,'exwork')}
  <div class="wo-row ed wo-head"><span>Serie</span><span>${e.timed?'':'KG'}</span><span>${e.timed?'SEG':'REPS'}</span></div>
  ${e.sets.map((s,j)=>`<div class="wo-row ed">
   <span><button data-ed="warm" data-i="${i}" data-j="${j}" aria-label="Marcar como calentamiento">${s.warm?'C':++n}</button></span>
   <span>${e.timed?'':`<input inputmode="decimal" aria-label="Kilos" data-f="w" data-i="${i}" data-j="${j}" value="${s.w?fmt(s.w):0}">`}</span>
   <span><input inputmode="numeric" aria-label="${e.timed?'Segundos':'Repeticiones'}" data-f="r" data-i="${i}" data-j="${j}" value="${Number(s.r)||0}"></span></div>`).join('')}
  <div class="wo-actions"><button data-ed="addset" data-i="${i}">+ Serie</button><button data-ed="delset" data-i="${i}">− Serie</button></div></section>`}).join('')||'<p class="empty">Esta rutina no tiene ejercicios.</p>';
}
$('editView').addEventListener('input',event=>{
 const el=event.target;if(!draft||!el.dataset.f)return;
 draft.ex[el.dataset.i].sets[el.dataset.j][el.dataset.f]=el.dataset.f==='r'?Math.round(num(el.value)):num(el.value);
 draft.ex[el.dataset.i].changed=dirty=true;
});
$('editView').addEventListener('focusin',event=>{if(event.target.tagName==='INPUT'&&event.target.dataset.f)event.target.select()});
$('editView').addEventListener('click',event=>{
 const b=event.target.closest('button[data-ed]');if(!b||!draft)return;
 const act=b.dataset.ed,i=Number(b.dataset.i),j=Number(b.dataset.j),e=draft.ex[i];
 if(act==='cancel'){if(!dirty||confirm('¿Salir sin guardar los cambios?'))closeEditor();return}
 if(act==='save'){
  const now=new Date().toISOString();
  draft.ex.forEach(x=>{if(x.changed){x.edited=now;delete x.changed}});
  const list=ownRoutines();list[list.findIndex(r=>r.id===draft.id)]=draft;
  save();closeEditor();toast('Rutina guardada ✓');return;
 }
 if(act==='up'||act==='down'){const k=act==='up'?i-1:i+1;[draft.ex[i],draft.ex[k]]=[draft.ex[k],draft.ex[i]]}
 if(act==='del'){if(!confirm(`¿Quitar "${e.name}" de la rutina?`))return;draft.ex.splice(i,1)}
 if(act==='warm'){e.sets[j].warm=!e.sets[j].warm;e.changed=true}
 if(act==='addset'){const s=e.sets[e.sets.length-1]||{w:0,r:10};e.sets.push({w:s.w,r:s.r,warm:false});e.changed=true}
 if(act==='delset'&&e.sets.length>1){e.sets.pop();e.changed=true}
 if(act==='addex'){
  const name=$('edNew').value.trim().slice(0,60);if(!name){toast('Escribe el nombre del ejercicio');return}
  if(draft.ex.some(x=>plain(x.name)===plain(name))){toast('Ya está en la rutina');return}
  const known=allExercises().find(x=>plain(x.name)===plain(name));
  draft.ex.push(known?ex(known.name,[...known.p,...known.s],three(0,known.timed?30:10),known.timed):ex(name,[$('edMuscle').value],three(0,10)));
  $('edNew').value='';
 }
 dirty=true;drawEditor();
});
$('history').addEventListener('click',event=>{
 const b=event.target.closest('[data-del]');if(!b||!confirm('¿Borrar este entreno del historial?'))return;
 sessions().splice(Number(b.dataset.del),1);save();render();
});
$('segments').addEventListener('click',event=>{const b=event.target.closest('[data-seg]');if(b)showSegment(b.dataset.seg)});
window.showSegment=name=>{
 document.querySelectorAll('.seg').forEach(el=>el.classList.toggle('on',el.id==='seg-'+name));
 document.querySelectorAll('#segments button').forEach(b=>b.classList.toggle('on',b.dataset.seg===name));
};
const baseRender=render;
render=function(){baseRender();draw()};
render();
})();
