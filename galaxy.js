// A small, deterministic sector: each discovery offers meaningful choices.
const systems = [
 {name:'Thuis', kind:'Jouw station', x:10,y:50},
 {name:'Lyra', kind:'Onbekend signaal', x:25,y:20},
 {name:'Vega', kind:'Asteroïdenveld', x:40,y:70},
 {name:'Orion', kind:'Onbekend signaal', x:62,y:22},
 {name:'Nexus', kind:'Ruïnes', x:82,y:74},
 {name:'Altair', kind:'Asteroïdenveld', x:24,y:78, encounter:2},
 {name:'Cygnus', kind:'Onbekend signaal', x:43,y:38, encounter:1},
 {name:'Draco', kind:'Onbekend signaal', x:69,y:60, encounter:3},
 {name:'Eos', kind:'Ruïnes', x:87,y:30, encounter:4},
 {name:'Kepler', kind:'Asteroïdenveld', x:52,y:92, encounter:2}
];
const discoveries = {
 1:{title:'Eerste contact', text:'Een vreedzame handelsgemeenschap begroet je schip. Wat doe je?', choices:[['Handel drijven','trade'],['Kennis uitwisselen','knowledge']]},
 2:{title:'Rijk asteroïdenveld', text:'Je bemanning vindt grondstoffen en bijzondere mineralen.', choices:[['Ontgin het veld','ore'],['Bestudeer mineralen','minerals']]},
 3:{title:'Vijandelijk schip!', text:'Ruimtepiraten eisen materialen. Je kunt betalen of vechten.', choices:[['Betaal 20 materialen','pay'],['Ga het gevecht aan','fight']]},
 4:{title:'Verlaten alienruïnes', text:'Oude machines zenden een zwak signaal uit.', choices:[['Onderzoek de ruïnes','ruins'],['Ontmantel de machines','salvage']]}
};
function initGalaxy(){
 if(!state.galaxy || !Array.isArray(state.galaxy.discovered)) state.galaxy={discovered:[0],target:null,remaining:0,encounter:null,science:0,relation:0,ship:false,hull:100,tech:{}};
 const g=state.galaxy; if(!g.tech) g.tech={}; if(!Number.isFinite(g.patrol))g.patrol=0; state.tech=g.tech;
}
function changeMaterial(n){state.materials=Math.max(0,Math.min(999,state.materials+n));}
function act(message){log(message);save();render();}
function explore(i){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;if(g.remaining||g.encounter!==null||g.discovered.includes(i))return;g.target=i;g.remaining=12;act(`Verkenningsschip vertrokken naar ${systems[i].name}.`);}
function choice(action){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;if(g.encounter===null)return;
 if(action==='pay' && state.materials<20){log('Niet genoeg materialen om de piraten te betalen.');render();return;}
 if(action==='fight' && !g.ship){log('Bouw eerst een gevechtsschip om te kunnen vechten.');render();return;}
 if(action==='fight' && g.hull<35){log('Je schip is te beschadigd. Repareer het eerst.');render();return;}
 const results={trade:()=>{changeMaterial(25);g.relation+=1;return 'Handel geslaagd: +25 materialen en betere relaties.';},knowledge:()=>{g.science+=30;g.relation+=1;return 'Kennis uitgewisseld: +30 onderzoek en betere relaties.';},ore:()=>{changeMaterial(40);return 'Het asteroïdenveld levert 40 materialen op.';},minerals:()=>{g.science+=25;return 'De mineralen leveren 25 onderzoek op.';},pay:()=>{changeMaterial(-20);return 'De piraten vertrekken met 20 materialen.';},fight:()=>{const damage=(g.tech.weapons?15:30)+Math.floor(Math.random()*21);g.hull=Math.max(0,g.hull-damage);if(g.hull===0){g.ship=false;changeMaterial(-15);return 'Je schip is vernietigd door piraten. Je verliest 15 materialen.';}changeMaterial(30);g.science+=10;return `Overwinning! +30 materialen en +10 onderzoek. Je schip liep ${damage} schade op.`;},ruins:()=>{g.science+=40;return 'De ruïnes leveren 40 onderzoek op.';},salvage:()=>{changeMaterial(35);return 'De machines leveren 35 materialen op.';}};
 if(!results[action])return;const message=results[action]();g.encounter=null;act(message);
}
function buyTech(id){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;const costs={reactor:35,weapons:45,mining:30};if(g.tech[id]||g.science<costs[id])return;g.science-=costs[id];g.tech[id]=true;act(({reactor:'Verbeterde reactoren onderzocht.',weapons:'Laserwapens onderzocht.',mining:'Mijnlasers onderzocht.'})[id]);}
function buildShip(){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;if(g.ship||state.materials<60)return;changeMaterial(-60);g.ship=true;g.hull=100;act('Gevechtsschip gebouwd.');}
function repairShip(){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;if(!g.ship||g.hull>=100||state.materials<15)return;changeMaterial(-15);g.hull=100;act('Gevechtsschip gerepareerd.');}
window.galaxyTick=()=>{initGalaxy();const g=state.galaxy;if(g.remaining>0){g.remaining--;if(g.remaining===0){g.discovered.push(g.target);g.encounter=systems[g.target].encounter || g.target;log(`${systems[g.target].name} bereikt: nieuwe ontmoeting!`);g.target=null;}}if(state.seconds%10===0)g.science=Math.min(999,g.science+1);if(g.patrol>0){g.patrol--;if(g.patrol===0){changeMaterial(15);g.science+=5;log('Patrouille teruggekeerd: +15 materialen en +5 onderzoek.');}}if(state.seconds%90===0 && g.encounter===null && !g.remaining){const pool=[1,2,3,4];g.encounter=pool[Math.floor(Math.random()*pool.length)];log('Een nieuw willekeurig signaal ontvangen!');}};
window.renderGalaxy=()=>{initGalaxy();const g=state.galaxy;
 $('galaxy').innerHTML=`<div class="star-map"><div class="nebula nebula-one"></div><div class="nebula nebula-two"></div><div class="map-orbit orbit-one"></div><div class="map-orbit orbit-two"></div>${systems.map((s,i)=>`<button class="star ${g.discovered.includes(i)?'discovered':''} ${g.target===i?'travelling':''}" style="left:${s.x}%;top:${s.y}%" data-system="${i}" aria-label="${s.name}, ${g.discovered.includes(i)?s.kind:'onverkend'}"><span>✦</span><strong>${s.name}</strong><small>${g.discovered.includes(i)?s.kind:'Onverkend'}</small></button>`).join('')}</div><p class="map-status">${g.remaining?`✦ Verkenningsschip onderweg naar ${systems[g.target].name}: ${g.remaining} seconden`:g.encounter!==null?'✦ Los eerst de ontmoeting op.':'✦ Klik op een onverkend systeem om je schip uit te sturen.'}</p>`;
 document.querySelectorAll('[data-system]').forEach(b=>b.onclick=()=>explore(Number(b.dataset.system)));
 const encounter=g.encounter!==null?discoveries[g.encounter]:null;$('encounter').innerHTML=encounter?`<div class="encounter"><span class="eyebrow">NIEUWE ONTMOETING</span><h3>${encounter.title}</h3><p>${encounter.text}</p><div class="choices">${encounter.choices.map(([label,id])=>`<button data-choice="${id}">${label}</button>`).join('')}</div></div>`:'';document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>choice(b.dataset.choice));
 $('science-status').textContent=`${g.science} onderzoek · +1 per 10 seconden · Ontdek systemen voor meer onderzoek`;const techs=[['reactor','Verbeterde reactoren','Generators leveren +2 extra energie',35],['weapons','Laserwapens','Minder schade tijdens gevechten',45],['mining','Mijnlasers','Mijnexpedities leveren 15 extra materialen',30]];
 $('research').innerHTML=techs.map(([id,n,d,cost])=>`<button class="build-item" data-tech="${id}" ${g.tech[id]||g.science<cost?'disabled':''}><span><strong>${n}</strong><small>${d}</small></span><span class="cost">${g.tech[id]?'Voltooid':g.science<cost?`${g.science}/${cost} onderzoek`:cost+' onderzoek'}</span></button>`).join('');document.querySelectorAll('[data-tech]').forEach(b=>b.onclick=()=>buyTech(b.dataset.tech));
 $('fleet').innerHTML=`<p class="fleet-info">${g.ship?`⚔ Gevechtsschip · romp ${g.hull}%`:'⚔ Geen gevechtsschip gebouwd'}<br>✦ Relatie met handelaren: ${g.relation}</p><button class="mine-button fleet-button" id="ship-action" ${g.ship?(g.hull===100||state.materials<15?'disabled':''):(state.materials<60?'disabled':'')}>${g.ship?'Repareer schip · 15 materialen':'Bouw gevechtsschip · 60 materialen'}</button><button class="ghost fleet-button" id="patrol" ${!g.ship||g.patrol||g.hull<35?'disabled':''}>${g.patrol?`Patrouille onderweg: ${g.patrol} seconden`:'Stuur schip op patrouille · +15 materialen'}</button><button class="ghost fleet-button" id="diplomacy" ${g.relation<1||state.materials<15?'disabled':''}>Handel met bondgenoten · 15 materialen voor 20 onderzoek</button>`;$('ship-action').onclick=g.ship?repairShip:buildShip;$('patrol').onclick=()=>{if(state.gameOver||state.mission?.won||!g.ship||g.patrol||g.hull<35)return;g.patrol=20;act('Gevechtsschip vertrokken op patrouille.');};$('diplomacy').onclick=()=>{if(state.gameOver||state.mission?.won||g.relation<1||state.materials<15)return;changeMaterial(-15);g.science+=20;g.relation++;act('Handel met bondgenoten voltooid: +20 onderzoek.');};
};
if(state.lastSaved && Date.now()>state.lastSaved){const elapsed=Math.min(28800,Math.floor((Date.now()-state.lastSaved)/1000));window.offlineSimulation=true;for(let i=0;i<elapsed&&!state.gameOver&&!state.mission?.won;i++)tick();window.offlineSimulation=false;if(elapsed>0){log(`Teruggekeerd na ${elapsed} seconden afwezigheid.`);save();}}
render();
