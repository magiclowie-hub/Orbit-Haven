// Sector tiers control access; already discovered systems in old saves remain discovered.
function systemTier(i){return [0,0,0,1,1,0,1,2,2,1,0,1,1,2,2,2][i] ?? 2;}
function rangeLevel(g){return g.tech.drive2?2:g.tech.drive1?1:0;}
const systems = [
 {name:'Thuis', kind:'Jouw station', x:11,y:18},
 {name:'Lyra', kind:'Onbekend signaal', x:33,y:11},
 {name:'Vega', kind:'Asteroïdenveld', x:54,y:22},
 {name:'Orion', kind:'Onbekend signaal', x:77,y:9},
 {name:'Nexus', kind:'Ruïnes', x:89,y:38},
 {name:'Altair', kind:'Asteroïdenveld', x:11,y:43, encounter:2},
 {name:'Cygnus', kind:'Onbekend signaal', x:35,y:35, encounter:5},
 {name:'Draco', kind:'Onbekend signaal', x:65,y:43, encounter:3},
 {name:'Eos', kind:'Ruïnes', x:83,y:68, encounter:6},
 {name:'Kepler', kind:'Asteroïdenveld', x:12,y:70, encounter:7},
 {name:'Sirius', kind:'Onbekend signaal', x:36,y:60, encounter:1},
 {name:'Arcturus', kind:'Asteroïdenveld', x:58,y:67, encounter:2},
 {name:'Bellatrix', kind:'Onbekend signaal', x:18,y:91, encounter:5},
 {name:'Rigel', kind:'Ruïnes', x:40,y:84, encounter:6},
 {name:'Aquila', kind:'Onbekend signaal', x:66,y:91, encounter:3},
 {name:'Vesper', kind:'Ruïnes', x:87,y:91, encounter:4}
];
const discoveries = {
 1:{title:'Eerste contact', text:'Een vreedzame handelsgemeenschap begroet je schip. Wat doe je?', choices:[['Handel drijven','trade'],['Kennis uitwisselen','knowledge']]},
 2:{title:'Rijk asteroïdenveld', text:'Je bemanning vindt grondstoffen en bijzondere mineralen.', choices:[['Ontgin het veld','ore'],['Bestudeer mineralen','minerals']]},
 3:{title:'Vijandelijk schip!', text:'Ruimtepiraten eisen materialen. Je kunt betalen of vechten.', choices:[['Betaal 20 materialen','pay'],['Ga het gevecht aan','fight']]},
 4:{title:'Verlaten alienruïnes', text:'Oude machines zenden een zwak signaal uit.', choices:[['Onderzoek de ruïnes','ruins'],['Ontmantel de machines','salvage']]},
 5:{title:'Een schip in nood',text:'Een beschadigd schip vraagt hulp. Red je de bemanning of neem je hun lading?',choices:[['Red de bemanning','rescue'],['Neem de lading','cargo']]},
 6:{title:'De vreemde machine',text:'Een oeroude machine kan kennis opleveren, maar haar energie is instabiel.',choices:[['Activeer de machine','activate'],['Ontmantel de machine','salvage']]},
 8:{title:'Spooksignaal',text:'Een verlaten schip zendt een oud noodsignaal uit.',choices:[['Onderzoek de ruïnes','ruins'],['Ontmantel de machine','salvage']]},
 9:{title:'Slapende alien',text:'Een vreemdeling ontwaakt uit cryoslaap en vraagt om hulp.',choices:[['Red de bemanning','rescue'],['Vertrek zonder te helpen','leave']]},
 10:{title:'Verloren kunstmatige intelligentie',text:'Een oude AI biedt toegang tot kennis in ruil voor energie.',choices:[['Activeer de machine','activate'],['Ontmantel de machine','salvage']]},
 7:{title:'Een koopman zonder brandstof',text:'Een koopman vraagt 20 materialen in ruil voor kennis en vertrouwen.',choices:[['Help de koopman','aid'],['Vertrek zonder te helpen','leave']]}
};
function initGalaxy(){
 if(!state.galaxy || !Array.isArray(state.galaxy.discovered)) state.galaxy={discovered:[0],target:null,remaining:0,encounter:null,science:0,relation:0,ship:false,hull:100,tech:{}};
 const g=state.galaxy; if(!g.tech) g.tech={}; if(!Number.isFinite(g.patrol))g.patrol=0; state.tech=g.tech;
}
function changeMaterial(n){state.materials=Math.max(0,Math.min(999,state.materials+n));}
function act(message){log(message);save();render();}
function explore(i){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;if(g.remaining||g.encounter!==null||g.discovered.includes(i)||!systems[i])return;if(systemTier(i)>rangeLevel(g)){log(mt('Upgrade your survey drive to reach this system.','Verbeter de verkenningsmotor om dit systeem te bereiken.'));render();return;}g.target=i;g.remaining=12;act(`Verkenningsschip vertrokken naar ${systems[i].name}.`);}
function choice(action){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;if(g.encounter===null)return;
 if(action==='aid' && state.materials<20){log(mt('Not enough materials to help.','Niet genoeg materialen om te helpen.'));render();return;}
 if(action==='pay' && state.materials<20){log('Niet genoeg materialen om de piraten te betalen.');render();return;}
 if(action==='fight' && !g.ship){log('Bouw eerst een gevechtsschip om te kunnen vechten.');render();return;}
 if(action==='fight' && g.hull<35){log('Je schip is te beschadigd. Repareer het eerst.');render();return;}
 const results={rescue:()=>{state.happiness=Math.min(100,state.happiness+15);g.relation++;return mt('Crew rescued: +15 happiness and improved relations.','Bemanning gered: +15 tevredenheid en betere relaties.');},cargo:()=>{changeMaterial(35);state.happiness=Math.max(0,state.happiness-12);return mt('Cargo recovered: +35 materials, -12 happiness.','Lading verzameld: +35 materialen, -12 tevredenheid.');},activate:()=>{g.science+=50;state.energy=Math.max(0,state.energy-30);return mt('Machine studied: +50 research, -30 energy.','Machine onderzocht: +50 onderzoek, -30 energie.');},aid:()=>{changeMaterial(-20);g.science+=35;g.relation++;return mt('Trader helped: +35 research and improved relations.','Koopman geholpen: +35 onderzoek en betere relaties.');},leave:()=>mt('You leave the trader behind.','Je laat de koopman achter.'),trade:()=>{changeMaterial(25);g.relation+=1;return 'Handel geslaagd: +25 materialen en betere relaties.';},knowledge:()=>{g.science+=30;g.relation+=1;return 'Kennis uitgewisseld: +30 onderzoek en betere relaties.';},ore:()=>{changeMaterial(40);return 'Het asteroïdenveld levert 40 materialen op.';},minerals:()=>{g.science+=25;return 'De mineralen leveren 25 onderzoek op.';},pay:()=>{changeMaterial(-20);return 'De piraten vertrekken met 20 materialen.';},fight:()=>{const damage=Math.max(5,(g.tech.weapons?15:30)+Math.floor(Math.random()*21)-(g.tech.shields?12:0));g.hull=Math.max(0,g.hull-damage);if(g.hull===0){g.ship=false;changeMaterial(-15);return 'Je schip is vernietigd door piraten. Je verliest 15 materialen.';}changeMaterial(30);g.science+=10;return `Overwinning! +30 materialen en +10 onderzoek. Je schip liep ${damage} schade op.`;},ruins:()=>{g.science+=40;return 'De ruïnes leveren 40 onderzoek op.';},salvage:()=>{changeMaterial(35);return 'De machines leveren 35 materialen op.';}};
 if(!results[action])return;const message=results[action]();g.encounter=null;act(message);
}
function buyTech(id){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;const costs={reactor:35,weapons:45,mining:30,drive1:40,drive2:80,shields:55};if(!costs[id]||g.tech[id]||g.science<costs[id]||(id==='drive2'&&!g.tech.drive1))return;g.science-=costs[id];g.tech[id]=true;act(({reactor:'Verbeterde reactoren onderzocht.',weapons:'Laserwapens onderzocht.',mining:'Mijnlasers onderzocht.',drive1:'Verkenningsmotor I onderzocht.',drive2:'Verkenningsmotor II onderzocht.',shields:'Schilden onderzocht.'})[id]);}
function buildShip(){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;if(g.ship||state.materials<60)return;changeMaterial(-60);g.ship=true;g.hull=100;act('Gevechtsschip gebouwd.');}
function repairShip(){if(state.gameOver||state.mission?.won)return;initGalaxy();const g=state.galaxy;if(!g.ship||g.hull>=100||state.materials<15)return;changeMaterial(-15);g.hull=100;act('Gevechtsschip gerepareerd.');}
window.galaxyTick=()=>{initGalaxy();const g=state.galaxy;if(g.remaining>0){g.remaining--;if(g.remaining===0){g.discovered.push(g.target);g.encounter=systems[g.target].encounter || g.target;log(`${systems[g.target].name} bereikt: nieuwe ontmoeting!`);g.target=null;}}if(state.seconds%10===0)g.science=Math.min(999,g.science+1+(window.crewBonus?window.crewBonus('scientist'):0));if(g.patrol>0){g.patrol--;if(g.patrol===0){changeMaterial(15);g.science+=5;log('Patrouille teruggekeerd: +15 materialen en +5 onderzoek.');}}if(state.seconds%90===0 && g.encounter===null && !g.remaining){const pool=[1,2,3,4,5,6,7,8,9,10];g.encounter=pool[Math.floor(Math.random()*pool.length)];log('Een nieuw willekeurig signaal ontvangen!');}};
window.renderGalaxy=()=>{initGalaxy();const g=state.galaxy;
 const oldMap=document.querySelector('.star-map-scroll');const mapScroll=oldMap?oldMap.scrollLeft:0;
 $('galaxy').innerHTML=`<div class="star-map-scroll"><div class="star-map"><div class="nebula nebula-one"></div><div class="nebula nebula-two"></div><div class="map-orbit orbit-one"></div><div class="map-orbit orbit-two"></div>${systems.map((s,i)=>`<button class="star ${g.discovered.includes(i)?'discovered':''} ${g.target===i?'travelling':''}" style="left:${s.x}%;top:${s.y}%" data-system="${i}" aria-label="${s.name}, ${g.discovered.includes(i)?s.kind:'onverkend'}"><span>✦</span><strong>${i===0?mt('Home','Thuis'):s.name}</strong><small>${g.discovered.includes(i)?s.kind:systemTier(i)>rangeLevel(g)?mt('Drive '+systemTier(i),'Motor '+systemTier(i)):mt('Uncharted','Onverkend')}</small></button>`).join('')}</div></div><p class="map-status">${g.remaining?`✦ Verkenningsschip onderweg naar ${systems[g.target].name}: ${g.remaining} seconden`:g.encounter!==null?'✦ Los eerst de ontmoeting op.':'✦ Klik op een onverkend systeem om je schip uit te sturen.'}</p>`;
 const newMap=document.querySelector('.star-map-scroll');if(newMap)newMap.scrollLeft=mapScroll;
 document.querySelectorAll('[data-system]').forEach(b=>b.onclick=()=>explore(Number(b.dataset.system)));
 const encounter=g.encounter!==null?discoveries[g.encounter]:null;$('encounter').innerHTML=encounter?`<div class="encounter"><span class="eyebrow">NIEUWE ONTMOETING</span><h3>${encounter.title}</h3><p>${encounter.text}</p><div class="choices">${encounter.choices.map(([label,id])=>`<button data-choice="${id}">${label}</button>`).join('')}</div></div>`:'';document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>choice(b.dataset.choice));
 $('science-status').textContent=`${g.science} onderzoek · +1 per 10 seconden · Ontdek systemen voor meer onderzoek`;const techs=[['reactor','Verbeterde reactoren','Generators leveren +2 extra energie',35],['weapons','Laserwapens','Minder schade tijdens gevechten',45],['mining','Mijnlasers','Mijnexpedities leveren 15 extra materialen',30],['drive1',mt('Survey drive I','Verkenningsmotor I'),mt('Reach middle systems','Bereik middelste systemen'),40],['drive2',mt('Survey drive II','Verkenningsmotor II'),mt('Reach distant systems; requires drive I','Bereik verre systemen; vereist motor I'),80],['shields',mt('Deflector shields','Afweerschilden'),mt('Reduce combat damage by 12','Verminder gevechtsschade met 12'),55]];
 $('research').innerHTML=techs.map(([id,n,d,cost])=>`<button class="build-item" data-tech="${id}" ${g.tech[id]||g.science<cost||(id==='drive2'&&!g.tech.drive1)?'disabled':''}><span><strong>${n}</strong><small>${d}</small></span><span class="cost">${g.tech[id]?'Voltooid':g.science<cost?`${g.science}/${cost} onderzoek`:cost+' onderzoek'}</span></button>`).join('');document.querySelectorAll('[data-tech]').forEach(b=>b.onclick=()=>buyTech(b.dataset.tech));
 $('fleet').innerHTML=`<p class="fleet-info">${g.ship?`⚔ Gevechtsschip · romp ${g.hull}%`:'⚔ Geen gevechtsschip gebouwd'}<br>✦ Relatie met handelaren: ${g.relation}</p><button class="mine-button fleet-button" id="ship-action" ${g.ship?(g.hull===100||state.materials<15?'disabled':''):(state.materials<60?'disabled':'')}>${g.ship?'Repareer schip · 15 materialen':'Bouw gevechtsschip · 60 materialen'}</button><button class="ghost fleet-button" id="patrol" ${!g.ship||g.patrol||g.hull<35?'disabled':''}>${g.patrol?`Patrouille onderweg: ${g.patrol} seconden`:'Stuur schip op patrouille · +15 materialen'}</button><button class="ghost fleet-button" id="diplomacy" ${g.relation<1||state.materials<15?'disabled':''}>Handel met bondgenoten · 15 materialen voor 20 onderzoek</button>`;$('ship-action').onclick=g.ship?repairShip:buildShip;$('patrol').onclick=()=>{if(state.gameOver||state.mission?.won||!g.ship||g.patrol||g.hull<35)return;g.patrol=20;act('Gevechtsschip vertrokken op patrouille.');};$('diplomacy').onclick=()=>{if(state.gameOver||state.mission?.won||g.relation<1||state.materials<15)return;changeMaterial(-15);g.science+=20;g.relation++;act('Handel met bondgenoten voltooid: +20 onderzoek.');};
};
if(state.lastSaved && Date.now()>state.lastSaved){const elapsed=Math.min(28800,Math.floor((Date.now()-state.lastSaved)/1000));window.offlineSimulation=true;for(let i=0;i<elapsed&&!state.gameOver&&!state.mission?.won;i++)tick();window.offlineSimulation=false;if(elapsed>0){log(`Teruggekeerd na ${elapsed} seconden afwezigheid.`);save();}}
render();
