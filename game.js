const SIZE = 7, KEY = 'orbit-haven-save-v1';
const modules = {
  generator: { name:'Generator', icon:'⚡', cost:30, description:'+4 energie per seconde' },
  oxygen: { name:'Zuurstof', icon:'◉', cost:35, description:'+3 zuurstof / sec · −2 energie / sec' },
  quarters: { name:'Verblijf', icon:'⌂', cost:25, description:'+2 slaapplaatsen · −1 energie / sec' },
  canteen: { name:'Kantine', icon:'☕', cost:30, description:'Verbetert tevredenheid · −1 energie / sec' }
};
const start = () => ({grid:Array.from({length:SIZE*SIZE},(_,i)=>i===24?'core':null), energy:70, oxygen:75, materials:100, happiness:70, crew:2, seconds:0, events:['Station opgestart. Welkom aan boord!']});
let state; try { const saved=JSON.parse(localStorage.getItem(KEY)); state=saved && Array.isArray(saved.grid) && saved.grid.length===49 ? saved : start(); } catch { state=start(); }
let selected='generator';
const $ = id => document.getElementById(id);
function counts(){return Object.fromEntries(Object.keys(modules).map(k=>[k,state.grid.filter(x=>x===k).length]));}
function rates(){const c=counts(), power=2+c.generator*4-c.oxygen*2-c.quarters-c.canteen; return {power, oxygen:(power<0?0:c.oxygen*3)-state.crew*.5, capacity:2+c.quarters*2};}
function log(message){state.events.unshift(message);state.events=state.events.slice(0,5);}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}}
function adjacent(i){const x=i%SIZE,y=Math.floor(i/SIZE);return [[x-1,y],[x+1,y],[x,y-1],[x,y+1]].some(([a,b])=>a>=0&&a<SIZE&&b>=0&&b<SIZE&&state.grid[b*SIZE+a]);}
function build(i){if(state.grid[i])return;if(!adjacent(i)){log('Bouw een module naast het bestaande station.');render();return;}const m=modules[selected];if(state.materials<m.cost){log('Niet genoeg materialen voor deze module.');render();return;}state.materials-=m.cost;state.grid[i]=selected;log(`${m.name} gebouwd.`);save();render();}
function render(){const c=counts(),r=rates();$('time').textContent=`${String(Math.floor(state.seconds/60)).padStart(2,'0')}:${String(state.seconds%60).padStart(2,'0')}`;
const info=[['⚡ Energie',`${Math.floor(state.energy)} / 100`,`${r.power>=0?'+':''}${r.power} per seconde`],['◉ Zuurstof',`${Math.floor(state.oxygen)} / 100`,`${r.oxygen>=0?'+':''}${r.oxygen} per seconde`],['☺ Tevredenheid',`${Math.round(state.happiness)}%`,state.oxygen<20||state.energy===0?'Bemanning maakt zich zorgen':'Bemanning aan boord'],['⬡ Materialen',Math.floor(state.materials),'+1 per 5 seconden']];$('stats').innerHTML=info.map(([a,b,d])=>`<div class="stat"><div class="stat-label">${a}</div><div class="stat-value">${b}</div><div class="stat-detail">${d}</div></div>`).join('');
$('grid').innerHTML='';state.grid.forEach((room,i)=>{const b=document.createElement('button');b.className='tile'+(room?' room':adjacent(i)?' available':'');b.setAttribute('aria-label',room?(room==='core'?'Commandokern':modules[room].name):`Leeg vak ${i+1}`);if(room){let m=room==='core'?{icon:'✦',name:'Kern'}:modules[room];b.innerHTML=`${m.icon}<span>${m.name}</span>`;}else{b.textContent=adjacent(i)?'+':'';b.onclick=()=>build(i);} $('grid').appendChild(b);});
$('build-menu').innerHTML=Object.entries(modules).map(([id,m])=>`<button class="build-item ${selected===id?'selected':''}" data-id="${id}"><span class="icon">${m.icon}</span><span><strong>${m.name}</strong><small>${m.description}</small></span><span class="cost">⬡ ${m.cost}</span></button>`).join('');document.querySelectorAll('.build-item').forEach(b=>b.onclick=()=>{selected=b.dataset.id;render();});$('room-count').textContent=`${state.grid.filter(Boolean).length} MODULES · ${state.crew}/${r.capacity} BEMANNING`;$('log').innerHTML=state.events.map(e=>`<div class="log-entry">✦ &nbsp;${e}</div>`).join('');}
$('reset').onclick=()=>{if(confirm('Een nieuw spel starten? Je huidige station wordt verwijderd.')){state=start();selected='generator';save();render();}};
setInterval(()=>{state.seconds++;const r=rates(),c=counts();state.energy=Math.max(0,Math.min(100,state.energy+r.power));state.oxygen=Math.max(0,Math.min(100,state.oxygen+r.oxygen));if(state.seconds%5===0)state.materials=Math.min(999,state.materials+1);const target=state.oxygen<20||state.energy===0?20:Math.min(100,65+c.canteen*15);state.happiness=Math.max(0,Math.min(100,state.happiness+Math.sign(target-state.happiness)*Math.min(.2,Math.abs(target-state.happiness))));save();render();},1000);render();
