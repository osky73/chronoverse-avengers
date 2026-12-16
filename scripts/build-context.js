// Rigenera api/_context.js a partire dai dati in index.html. Esegui: node scripts/build-context.js
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const a=html.indexOf('var SAGHE='),b=html.indexOf('var HEROES=');
const sb={};vm.createContext(sb);
vm.runInContext(html.slice(a,b)+';this.SAGHE=SAGHE;this.PL=PL;this.EV=EV;this.HB=HB;this.CT=CT;this.FL=FL;',sb);
const {SAGHE,PL,EV,HB,CT,FL}=sb;
let o='SAGHE:\n'+SAGHE.map((s,i)=>`${i}. ${s.n}: ${s.d}`).join('\n');
o+='\n\nLUOGHI (id: nome, tipo, stati nel tempo):\n'+Object.keys(PL).map(k=>{const p=PL[k];return `${k}: ${p.n}, ${p.t==='e'?'Terra':'universo'}`+(p.st?', stati '+p.st.map(x=>`${x[0]}=${x[1]}`).join(' '):'')}).join('\n');
o+='\n\nEVENTI (ordine cronologico):\n'+EV.map(e=>`- ${e.y} | ${e.t} | ${e.f} | saga: ${SAGHE[e.s].n} | luogo: ${PL[e.p].n} | personaggi: ${e.h.join(', ')||'nuovi protagonisti'}\n  ${e.d} ${e.x||''}${CT[e.t]?'\n  Continuità: '+CT[e.t]:''}`).join('\n');
o+='\n\nPERSONAGGI:\n'+Object.keys(HB).map(h=>`- ${h}: ${HB[h][0]} ${HB[h][1]}`).join('\n');
o+='\n\nCOLLEGAMENTI TRA I FILM (cause e conseguenze):\n'+FL.map(l=>`- ${l[0]} ↔ ${l[1]}: ${l[2]}`).join('\n')+'\n'+fs.readFileSync(__dirname+'/collegamenti.txt','utf8').trim();
fs.writeFileSync(__dirname+'/../api/_context.js','module.exports='+JSON.stringify(o)+';\n');
console.log('context chars:',o.length);
