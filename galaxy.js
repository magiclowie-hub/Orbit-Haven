// A small, deterministic sector: each discovery offers meaningful choices.
const systems = [
 {name:'Thuis', kind:'Jouw station', x:12,y:52},
 {name:'Lyra', kind:'Onbekend signaal', x:32,y:23},
 {name:'Vega', kind:'Asteroïdenveld', x:54,y:63},
 {name:'Orion', kind:'Onbekend signaal', x:73,y:24},
 {name:'Nexus', kind:'Ruïnes', x:88,y:70}
];
const discoveries = {
 1:{title:'Eerste contact', text:'Een vreedzame handelsgemeenschap begroet je schip. Wat doe je?', choices:[['Handel drijven','trade'],['Kennis uitwisselen','knowledge']]},
 2:{title:'Rijk asteroïdenveld', text:'Je bemanning vindt grondstoffen en bijzondere mineralen.', choices:[['Ontgin het veld','ore'],['Bestudeer mineralen','minerals']]},
 3:{title:'Vijandelijk schip!', text:'Ruimtepiraten eisen materialen. Je kunt betalen of vechten.', choices:[['Betaal 20 materialen','pay'],['Ga het gevecht aan','fight']]},
 4:{title:'Verlaten alienruïnes', text:'Oude machines zenden een zwak signaal uit.', choices:[['Onderzoek de ruïnes','ruins'],['Ontmantel de machines','salvage']]}
};
function initGalaxy(){
 if(!state.galaxy || !Array.isArray(state.galaxy.discovered)) state.galaxy={discovered:[0],target:null,remaining:0,encounter:null,science:0,relation:0,ship:false,hull:100,tech:{}};
 const g=state.galaxy; if(!g.tech) g.tech={}; state.tech=g.tech;
}
function changeMaterial(n){state.materials=Math.max(0,Math.min(999,state.materials+n));}
function act(message){log(message);save();render();}
function explore(i){initGalaxy();const g=state.galaxy;if(g.remaining||g.encounter!==null||g.discovered.includes(i))return;g.target=i;g.remaining=12;act(`Verkenningsschip vertrokken naar ${systems[i].name}.`);}
function choice(action){initGalaxy();const g=state.galaxy;if(g.encounter===null)return;
 if(action==='pay' && state.materials<20){log('Niet genoeg materialen om de piraten te betalen.');render();return;}
 if(action==='fight' && !g.ship){log('Bouw eerst een gevechtsschip om te kunnen vechten.');render();return;}
 if(action==='fight' && g.hull<35){log('Je schip is te beschadigd. Repareer het eerst.');render();return;}
 const results={trade:()=>{changeMaterial(25);g.relation+=1;return 'Handel geslaagd: +25 materialen en betere relaties.';},knowledge:()=>{g.science+=30;g.relation+=1;return 'Kennis uitgewisseld: +30 onderzoek en betere relaties.';},ore:()=>{changeMaterial(40);return 'Het asteroïdenveld levert 40 materialen op.';},minerals:()=>{g.science+=25;return 'De mineralen leveren 25 onderzoek op.';},pay:()=>{changeMaterial(-20);return 'De piraten vertrekken met 20 materialen.';},fight:()=>{g.hull=Math.max(0,g.hull-(g.tech.weapons?20:35));changeMaterial(30);g.science+=10;return 'Overwinning! +30 materialen en +10 onderzoek. Je schip heeft schade opgelopen.';},ruins:()=>{g.science+=40;return 'De ruïnes leveren 40 onderzoek op.';},salvage:()=>{changeMaterial(35);return 'De machines leveren 35 materialen op.';}};
 if(!results[action])return;const message=results[action]();g.encounter=null;act(message);
}
function buyTech(id){initGalaxy();const g=state.galaxy;const costs={reactor:35,weapons:45,mining:30};if(g.tech[id]||g.science<costs[id])return;g.science-=costs[id];g.tech[id]=true;act(({reactor:'Verbeterde reactoren onderzocht.',weapons:'Laserwapens onderzocht.',mining:'Mijnlasers onderzocht.'})[id]);}
function buildShip(){initGalaxy();const g=state.galaxy;if(g.ship||state.materials<60)return;changeMaterial(-60);g.ship=true;g.hull=100;act('Gevechtsschip gebouwd.');}
function repairShip(){initGalaxy();const g=state.galaxy;if(!g.ship||g.hull>=100||state.materials<15)return;changeMaterial(-15);g.hull=100;act('Gevechtsschip gerepareerd.');}
window.galaxyTick=()=>{initGalaxy();const g=state.galaxy;if(g.remaining>0){g.remaining--;if(g.remaining===0){g.discovered.push(g.target);g.encounter=g.target;log(`${systems[g.target].name} bereikt: nieuwe ontmoeting!`);g.target=null;}}if(state.seconds%10===0)g.science=Math.min(999,g.science+1);};
window.renderGalaxy=()=>{initGalaxy();const g=state.galaxy;
 $('galaxy').innerHTML=`<div class="star-map">${systems.map((s,i)=>`<button class="star ${g.discovered.includes(i)?'discovered':''} ${g.target===i?'travelling':''}" style="left:${s.x}%;top:${s.y}%" data-system="${i}" aria-label="${s.name}, ${g.discovered.includes(i)?s.kind:'onverkend'}"><span>✦</span><strong>${s.name}</strong><small>${g.discovered.includes(i)?s.kind:'Onverkend'}</small></button>`).join('')}</div><p class="map-status">${g.remaining?`✦ Verkenningsschip onderweg naar ${systems[g.target].name}: ${g.remaining} seconden`:g.encounter!==null?'✦ Los eerst de ontmoeting op.':'✦ Klik op een onverkend systeem om je schip uit te sturen.'}</p>`;
 document.querySelectorAll('[data-system]').forEach(b=>b.onclick=()=>explore(Number(b.dataset.system)));
 const encounter=g.encounter!==null?discoveries[g.encounter]:null;$('encounter').innerHTML=encounter?`<div class="encounter"><span class="eyebrow">NIEUWE ONTMOETING</span><h3>${encounter.title}</h3><p>${encounter.text}</p><div class="choices">${encounter.choices.map(([label,id])=>`<button data-choice="${id}">${label}</button>`).join('')}</div></div>`:'';document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>choice(b.dataset.choice));
 $('science-status').textContent=`${g.science} onderzoek · +1 per 10 seconden`;const techs=[['reactor','Verbeterde reactoren','Generators leveren +2 extra energie',35],['weapons','Laserwapens','Minder schade tijdens gevechten',45],['mining','Mijnlasers','Mijnexpedities leveren 15 extra materialen',30]];
 $('research').innerHTML=techs.map(([id,n,d,cost])=>`<button class="build-item" data-tech="${id}" ${g.tech[id]||g.science<cost?'disabled':''}><span><strong>${n}</strong><small>${d}</small></span><span class="cost">${g.tech[id]?'Voltooid':cost+' onderzoek'}</span></button>`).join('');document.querySelectorAll('[data-tech]').forEach(b=>b.onclick=()=>buyTech(b.dataset.tech));
 $('fleet').innerHTML=`<p class="fleet-info">${g.ship?`⚔ Gevechtsschip · romp ${g.hull}%`:'⚔ Geen gevechtsschip gebouwd'}<br>✦ Relatie met handelaren: ${g.relation}</p><button class="mine-button fleet-button" id="ship-action" ${g.ship?(g.hull===100||state.materials<15?'disabled':''):(state.materials<60?'disabled':'')}>${g.ship?'Repareer schip · 15 materialen':'Bouw gevechtsschip · 60 materialen'}</button>`;$('ship-action').onclick=g.ship?repairShip:buildShip;
};
render();
