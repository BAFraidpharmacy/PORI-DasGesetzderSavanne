// Landschaft, Licht, Tierfiguren und Bewegungen im Papierstil. Spielregeln stehen in index.html.
const ART=(()=>{
const KEY=['elephant','zebra','lion','meerkat','rhino','cheetah','hippo','croc','hyena','buffalo','gnu','vulture'],SZ=[.4,.37,.38,.34,.38,.37,.38,.32,.37,.38,.37,.35],COL=['#0f6b78','#b83a22'];
const R=66;let K=.94,P=[],shown=0;
// Maße je Karte: die weite Savanne ist etwas flacher, damit fünf Reihen aufs Handy passen (sg Schild, nm Name, dy/ds Figuren, h Höhe)
const RING=[[0,0],[-.5,-1],[.5,-1],[1,0],[.5,1],[-.5,1],[-1,0]],GEO=[{K:.94,y:260,sg:-43,nm:37,dy:0,ds:1,h:450},{K:.94,y:260,sg:-43,nm:37,dy:0,ds:1,h:450},{K:.87,y:128,sg:-43,nm:31,dy:-7,ds:.92,h:548}],G={};
function geo(m=shown){const g=GEO[m];Object.assign(G,g);K=g.K;P=(m===2?MAPS[2].xy.map(([x,y])=>[x/2,y]):RING).map(([a,b])=>[195+a*R*Math.sqrt(3),g.y+b*R*1.5*K])}geo(0);
const hx=(r=R,x=0,y=0)=>[0,1,2,3,4,5].map(k=>{const w=(k*60-90)*Math.PI/180;return(x+r*Math.cos(w)).toFixed(1)+','+(y+r*Math.sin(w)*K).toFixed(1)}).join(' ');
const NS=(d)=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${d}</defs></svg>`;
document.body.insertAdjacentHTML('afterbegin',NS(KEY.map(k=>`<g id="f-${k}">${FIGS.edge(k)}${FIGS.draw(k)}</g><g id="s-${k}">${FIGS.shadow(k)}</g>`).join('')));
// ---- Pflanzen und Steine
const g=(x,y,s,d)=>`<g transform="translate(${x} ${y}) scale(${s})">${d}</g>`;
const tuft=(x,y,c,s)=>g(x,y,s,`<path d="M-7 0Q-8-8-12-11-5-9-4 0-4-10-2-16 1-9 1 0 4-9 9-12 6-6 6 0z" fill="${c}"/>`);
const acacia=(x,y,s)=>g(x,y,s,`<ellipse cx="6" cy="1" rx="26" ry="6" fill="#3b1d10" opacity=".22"/><path d="M-2 0Q2-22-2-34L-14-44l2-2 13 8 5-11 3 1-4 14 12-8 1 3-14 12Q3-16 6 0z" fill="#6b4426"/><path d="M-40-42q8-15 40-15 34 0 42 14-20-5-40-1-22-5-42 2z" fill="#5d7c34"/><path d="M-30-49q10-13 32-13 24 0 32 12-16-4-32-1-16-3-32 2z" fill="#7d9e45"/><path d="M-14-57q6-7 18-7 14 0 18 7-10-2-18 0-10-2-18 0z" fill="#9dba5b"/>`);
const rock=(x,y,s)=>g(x,y,s,'<ellipse cx="3" cy="1" rx="19" ry="5" fill="#3b1d10" opacity=".22"/><path d="M-17 0l4-14 10-7 12 4 7 17z" fill="#a4927c"/><path d="M-13-14l10-7 12 4-8 5-4 12-8 0z" fill="#c6b49c"/>');
const bush=(x,y,s)=>g(x,y,s,'<ellipse cx="2" cy="1" rx="22" ry="5" fill="#3b1d10" opacity=".22"/><path d="M-20 0c-6-8 0-17 8-16 3-9 17-10 20-1 10-2 15 9 10 17z" fill="#5f7a35"/><path d="M-15-4c-3-6 1-11 7-10 3-7 13-8 16 0-8-1-13 3-14 9-3-2-6-1-9 1z" fill="#86a34b"/>');
const reed=(x,y,s)=>g(x,y,s,'<g stroke-linecap="round"><path d="M0 0Q-2-14-6-24M3 0V-29M6 0Q9-12 13-20" stroke="#55702f" stroke-width="2.200" fill="none"/><path d="M-6-24l-1-7M3-29v-8M13-20l2-6" stroke="#8a5327" stroke-width="4.500"/></g>');
const river=d=>`<path d="${d}" fill="none" stroke="#f3e2b4" stroke-width="60" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#4aa6bd" stroke-width="47" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#6cc3d0" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9eef0" stroke-width="2" stroke-dasharray="18 22" stroke-linecap="round"/>`;
const pond=(x,y,a,b,c='#f3e2b4')=>`<ellipse cx="${x}" cy="${y}" rx="${a+7}" ry="${b+6}" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#4aa6bd"/><ellipse cx="${x}" cy="${y-3}" rx="${a-10}" ry="${b-9}" fill="#6cc3d0"/>`;
const hill=(c)=>`<path d="M-60 18Q-30-22 0 2T60 4V34L0 64-60 34z" fill="${c}"/>`;
// Je Landschaft: Grundfarbe, Boden, Wasser, Pflanzen
const KIND={
pond:['#e6cf95','',pond(0,8,47,34)+'<path d="M-24 0q7-4 14 0t14 0M4 22q7-4 14 0" fill="none" stroke="#c9eef0" stroke-width="2" stroke-linecap="round"/>',tuft(-44,-14,'#b98c2c',.7)+reed(44,-6,.7)],
rocks:['#cdc2a6','<path d="M-60 6L-34-14 0-6 28-20 60 0V34L0 64-60 34z" fill="#b8a98d"/><path d="M-60 24L-20 12 20 20 60 10V34L0 64-60 34z" fill="#a99a80"/>','',rock(-38,-14,.95)+rock(38,-16,.8)+rock(46,-4,.5)+tuft(-6,50,'#8d8a5a',.6)],
acacia:['#b9ca72','<path d="M-56 16q50-22 112 0v16L0 64-56 34z" fill="#a6b95e"/>','',acacia(34,-6,.72)+tuft(-42,20,'#7d9440',.7)+tuft(6,50,'#7d9440',.6)],
fluss:['#e6d39a','',river('M74-46Q22-30-4 4T70 62'),tuft(-42,-10,'#b98c2c',.8)+tuft(-34,42,'#b98c2c',.7)+rock(-46,14,.4)],
hill:['#dda45c',hill('#cd8f45'),'',rock(-40,-16,.55)+tuft(36,-22,'#a66a2a',.7)],
bush:['#a9b866','<path d="M-58 22q56-18 116 0v12L0 64-58 34z" fill="#9aab58"/>','',bush(-34,-14,.8)+bush(37,-22,.6)+tuft(4,52,'#7a8f3a',.6)],
grass:['#f1cf6c','<path d="M-56 18q54-16 114 2v13L0 64-56 34z" fill="#e5bd52"/>','',tuft(42,-16,'#b98c2c',.8)+tuft(-40,-20,'#b98c2c',.7)+tuft(6,50,'#b98c2c',.8)],
ford:['#e6cf95','',river('M-44-70Q-16-18 0 0T44 70'),tuft(44,-22,'#b98c2c',.6)+rock(-44,32,.4)],
spring:['#c9bfa2','',pond(-2,8,43,31),rock(-42,-16,.72)+rock(38,-22,.6)],
swamp:['#a8c078','',pond(0,8,48,35,'#dfe0a4'),reed(46,-4,.75)+reed(-48,26,.65)+'<g fill="#8cba62"><ellipse cx="6" cy="38" rx="8" ry="3.500"/><ellipse cx="-14" cy="35" rx="6" ry="2.600"/></g>']};
const palm=(x,y,s)=>g(x,y,s,'<ellipse cx="4" cy="1" rx="18" ry="4.500" fill="#3b1d10" opacity=".22"/><path d="M-3 0Q-1-24 7-42l4 2Q5-20 4 0z" fill="#8a5a30"/><g fill="#5d7c34"><path d="M9-42Q-6-58-22-44-8-48 9-42z"/><path d="M9-42Q26-58 40-42 24-48 9-42z"/><path d="M9-42Q-8-46-15-28-4-40 9-42z"/><path d="M9-42Q28-44 32-26 22-40 9-42z"/></g><path d="M9-42Q4-60 18-64 12-54 9-42z" fill="#7d9e45"/><circle cx="7" cy="-39" r="3" fill="#6b4426"/><circle cx="12" cy="-38" r="3" fill="#6b4426"/>');
const baobab=(x,y,s)=>g(x,y,s,'<ellipse cx="3" cy="1" rx="26" ry="6" fill="#3b1d10" opacity=".22"/><path d="M-15 0Q-9-22-13-38L-30-52l3-3 17 9-3-18 4-1 7 18 7-20 4 1-3 20 18-10 2 3L11-37Q9-20 17 0z" fill="#8f6a4c"/><path d="M-15 0Q-9-22-13-38l7 0Q-3-18-6 0z" fill="#a98362"/><g fill="#7d9e45"><ellipse cx="-29" cy="-55" rx="13" ry="7"/><ellipse cx="-10" cy="-68" rx="13" ry="7"/><ellipse cx="9" cy="-68" rx="13" ry="7"/><ellipse cx="28" cy="-55" rx="13" ry="7"/></g>');
Object.assign(KIND,{
dunes:['#eec277','<path d="M-60 6Q-34-22-4 0 24-20 60 2V34L0 64-60 34z" fill="#e2ae5e"/><path d="M-60 30Q-20 4 14 24 36 12 60 22V34L0 64-60 34z" fill="#d79f50"/>','',tuft(44,-18,'#a66a2a',.6)],
gorge:['#d69a63','<path d="M-60 10Q-20-8 0 4 24-12 60 4V34L0 64-60 34z" fill="#c78750"/><path d="M-26-60Q-4-30-20-8-30 14-4 28 10 40 2 62L16 60Q24 40 12 24-8 10 0-6 14-28-6-60z" fill="#8a4e31"/><path d="M-18-60Q4-30-12-8-20 12 4 26 14 40 8 60L16 60Q24 40 12 24-8 10 0-6 14-28-6-60z" fill="#6d3a26"/>','',rock(-42,-10,.6)+rock(42,-12,.55)],
palms:['#c4cc78','<path d="M-58 20q54-18 116 0v14L0 64-58 34z" fill="#b2bd66"/>','',palm(34,-2,.7)+palm(-44,2,.55)+tuft(4,46,'#7d9440',.6)],
baobab:['#e3bf6a','<path d="M-56 18q54-16 114 2v13L0 64-56 34z" fill="#d6ad54"/>','',baobab(-36,2,.62)+tuft(42,-14,'#a9812c',.7)],
bank:['#e6d39a','','',tuft(-44,-18,'#b98c2c',.6)+reed(44,-12,.6)],furt:['#e6d39a','','',tuft(44,-18,'#b98c2c',.6)+reed(-46,-10,.55)+rock(6,8,.42)+rock(-14,3,.34)+rock(24,2,.3)]});
const KINDS=[['pond','rocks','acacia','fluss','hill','bush','grass'],['ford','spring','acacia','grass','swamp','bush','hill'],['rocks','acacia','gorge','grass','hill','bank','furt','dunes','grass','palms','baobab','bush']];
let svg,T=.2,goal=.2,mapNo=-1,calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const tr=(a,d)=>`<g transform="translate(${P[a][0]} ${P[a][1]})">${d}</g>`;
function world(m){if(m===2)return weit();const k=KINDS[m].map(x=>KIND[x]),blob=(i,c,r)=>`<polygon points="${hx(r-11,...P[i])}" fill="${c}" stroke="${c}" stroke-width="20" stroke-linejoin="round"/>`;
 const A=P[1],B=P[0],D=P[4],rv=(`M${A[0]-6} ${A[1]+4}Q${A[0]+20} ${A[1]+44} ${B[0]-10} ${B[1]-14}T${D[0]-20} ${D[1]-16}`),el=(q,x,y,a,b,c)=>`<ellipse cx="${q[0]+x}" cy="${q[1]+y}" rx="${a}" ry="${b}" fill="${c}"/>`,ly=(c,w,e)=>`<path d="${rv}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`+el(A,-2,8-(e>6?3:0),50-e,37-e*.9,c)+el(D,0,8-(e>6?3:0),55-e,41-e*.9,c),riv=ly('#f3e2b4',60,0)+ly('#4aa6bd',47,7)+ly('#6cc3d0',30,17)+`<path d="${rv}" fill="none" stroke="#c9eef0" stroke-width="2" stroke-dasharray="18 22" stroke-linecap="round"/>`;
 return`<g filter="url(#lift2)">${P.map((_,i)=>blob(i,'#efd39a',R+15)).join('')}</g>${[1,2,6,3,5,4,0].map(i=>blob(i,k[i][0],R+9)).join('')}${P.map((q,i)=>`<polygon points="${hx(R+.5,...q)}" fill="${k[i][0]}"/>`).join('')}
 <clipPath id="brd">${P.map(q=>`<polygon points="${hx(R+9,...q)}"/>`).join('')}</clipPath><g clip-path="url(#brd)">${k.map((x,i)=>tr(i,`<clipPath id="g${i}"><polygon points="${hx(R+.5)}"/></clipPath><g clip-path="url(#g${i})">${x[1]}</g>`)).join('')}<g filter="url(#lift)">${m===1?riv:''}${k.map((x,i)=>m===1&&[0,1,4].includes(i)?'':tr(i,x[2])).join('')}</g>${m===1?tr(4,'<g fill="#8cba62"><ellipse cx="6" cy="40" rx="8" ry="3.500"/><ellipse cx="-14" cy="37" rx="6" ry="2.600"/></g>'):''}</g>
 <g fill="none" stroke="#fffbe9" stroke-opacity=".7" stroke-width="1.600" stroke-linejoin="round">${P.map(q=>`<polygon points="${hx(R,...q)}"/>`).join('')}</g>${k.map((x,i)=>tr(i,x[3])).join('')}`}
// Weite Savanne: der Fluss zieht quer durch die Mitte
function weit(){const k=KINDS[2].map(x=>KIND[x]),bl=(i,c,r)=>`<polygon points="${hx(r-11,...P[i])}" fill="${c}" stroke="${c}" stroke-width="20" stroke-linejoin="round"/>`,y=P[5][1]+4,d=`M52 ${y-8}Q95 ${y+16} ${P[5][0]+4} ${y}T${P[6][0]} ${y+2}T342 ${y-6}`,ro=(c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 return`<g filter="url(#lift2)">${P.map((_,i)=>bl(i,'#efd39a',R+15)).join('')}</g>${P.map((_,i)=>bl(i,k[i][0],R+9)).join('')}${P.map((q,i)=>`<polygon points="${hx(R+.5,...q)}" fill="${k[i][0]}"/>`).join('')}
 <clipPath id="brd">${P.map(q=>`<polygon points="${hx(R+9,...q)}"/>`).join('')}</clipPath><g clip-path="url(#brd)">${k.map((x,i)=>tr(i,`<clipPath id="g${i}"><polygon points="${hx(R+.5)}"/></clipPath><g clip-path="url(#g${i})">${x[1]}</g>`)).join('')}<clipPath id="rv">${[5,6].map(i=>`<polygon points="${hx(R+9,...P[i])}"/>`).join('')}</clipPath><g clip-path="url(#rv)">${ro('#f3e2b4',70)+ro('#4aa6bd',57)+ro('#6cc3d0',39)}<path d="${d}" fill="none" stroke="#c9eef0" stroke-width="2" stroke-dasharray="18 22" stroke-linecap="round"/></g></g>
 <g fill="none" stroke="#fffbe9" stroke-opacity=".7" stroke-width="1.600" stroke-linejoin="round">${P.map(q=>`<polygon points="${hx(R,...q)}"/>`).join('')}</g>${k.map((x,i)=>tr(i,x[3])).join('')}`}
function init(el){svg=el;const z='x="-700" y="-300" width="1800"';
 el.innerHTML=`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop id="sky1" offset=".55"/><stop id="sky2" offset="1"/></linearGradient>
 <filter id="lift" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2.500" stdDeviation="2" flood-color="#3b1d10" flood-opacity=".3"/></filter><filter id="lift2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#3b1d10" flood-opacity=".38"/></filter></defs>
 <rect ${z} height="430" fill="url(#sk)"/><g id="sn"><circle r="38" fill="#fff" opacity=".18"/><circle r="28" fill="#fff" opacity=".25"/><circle r="19" id="snc"/></g>
 <g transform="translate(0 -32)"><path id="hilla" d="M-700 128Q-300 70-60 112 30 84 120 108T300 96Q420 76 1100 120V300H-700z"/><path id="hillb" d="M-700 146Q-200 108 60 136T330 128Q600 110 1100 150V300H-700z"/>${acacia(52,144,.46)}${acacia(344,138,.4)}<g filter="url(#lift)"><path d="M-700 168Q-100 138 195 154T1100 160V900H-700z" fill="#d9a860"/></g></g>
 <path d="M-700 396Q-60 372 40 414T400 404 1100 396V900H-700z" fill="#cf9b52"/><g id="deco"></g>
 <g id="world"></g><g id="cells"></g><g id="an" pointer-events="none"></g><g id="fx" pointer-events="none"></g><rect id="light" ${z} height="1300" style="mix-blend-mode:multiply" pointer-events="none"/><g id="lab" pointer-events="none"></g>`;light()}
const q=i=>svg.querySelector(i);
const DECO=[rock(-30,280,1.2)+bush(20,424,1)+bush(378,410,1.100)+acacia(-70,420,1.300)+acacia(462,380,1.200)+rock(520,300,1.3)+bush(-150,330,1.2),acacia(28,330,.62)+bush(366,334,.8)+rock(30,522,.9)+bush(368,520,1)+acacia(-70,420,1.300)+acacia(462,380,1.200)+rock(520,300,1.3)+bush(-150,330,1.2)];
function map(m){shown=m;geo(m);if(m!==mapNo){mapNo=m;svg.setAttribute('viewBox','0 0 390 '+G.h);q('#deco').innerHTML=DECO[+(m===2)];q('#world').innerHTML=world(m)}}
// ---- Tageslicht
const mix=(a,b,k)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*k))})`},tri=(l,t)=>t<.5?mix(l[0],l[1],t*2):mix(l[1],l[2],t*2-1);
const shT=()=>`matrix(1 0 ${((T-.5)*-2.600).toFixed(2)} ${(-(.38+Math.abs(T-.5)*1.100)).toFixed(2)} 0 0)`;
function light(){const t=T;q('#sky1').setAttribute('stop-color',tri(['#9ecfe0','#6fc0dc','#5b3a78'],t));q('#sky2').setAttribute('stop-color',tri(['#ffe3c4','#eaf3d2','#ff9a4d'],t));
 q('#sn').setAttribute('transform',`translate(${48+t*300} ${92-Math.sin(Math.PI*(.1+t*.8))*40})`);q('#snc').setAttribute('fill',tri(['#fff0c0','#ffd84a','#ff7a35'],t));
 q('#hilla').setAttribute('fill',tri(['#c3b7b0','#b9b38c','#a8565a'],t));q('#hillb').setAttribute('fill',tri(['#c4a98a','#c2a060','#9a4f3e'],t));q('#light').setAttribute('fill',tri(['#e2e8f5','#ffffff','#ffc79e'],t));
 const s=shT();svg.querySelectorAll('.shd').forEach(e=>e.setAttribute('transform',s))}
let tw=0;function time(t){if(Math.abs(t-goal)<.001)return;goal=t;const a=T,n=++tw;if(calm()||document.hidden){T=t;return light()}const s=performance.now(),st=c=>{if(n!==tw)return;const k=Math.min(1,(c-s)/900);T=a+(t-a)*k;light();if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
// ---- Figuren
const fig=(t,p,s=1,dir=p?-1:1)=>{const z=SZ[t]*s,m=`scale(${dir*z} ${z.toFixed(3)})`,b=s<.75?.8:1;return`<g class="shd" opacity=".28" transform="${shT()}"><use href="#s-${KEY[t]}" transform="${m}"/></g><g transform="scale(${b})">${p?`<path d="M-14 0l4.500-5.500h19l4.500 5.500-4.500 5.500h-19z" fill="${COL[1]}" stroke="#fff6e3"/>`:`<ellipse rx="14" ry="5.500" fill="${COL[0]}" stroke="#fff6e3"/>`}</g><g class="bd"><use href="#f-${KEY[t]}" transform="${m}"/></g>`};
const SLOT=[[],[[-27,20]],[[-37,9],[-19,28]],[[-41,11],[-16,7],[-29,29]],[[-42,9],[-17,7],[-40,29],[-15,29]]],SC=[1,1,.92,.82,.7];
// Bis drei Tiere einzeln, sonst eine Figur je Art mit Zahl; eine reine Herde zeigt drei Figuren mit Zahl
function arrange(c,p){const ty=c.map((n,t)=>t).filter(t=>c[t]),sum=c.reduce((a,b)=>a+b,0);let l=[];
 if(sum<=3)ty.forEach(t=>{for(let i=0;i<c[t];i++)l.push({t})});else if(ty.length===1)l=[{t:ty[0]},{t:ty[0]},{t:ty[0],n:sum}];else l=ty.map(t=>({t,n:c[t]>1?c[t]:0}));
 return l.map((o,i)=>({...o,x:SLOT[l.length][i][0]*(p?-1:1),y:SLOT[l.length][i][1]*(G.K>.9?1:.9)+G.dy,s:SC[l.length]*G.ds}))}
const mk='<circle r="6" fill="#ffce3a" stroke="#2c1c10" stroke-width="1.300"/><path d="M0-3.200v3.600M0 2.400v.5" stroke="#2c1c10" stroke-width="1.900" stroke-linecap="round"/>';
function cell(c0,c1,ox,oy,hot,mark){return[c0,c1].flatMap((c,p)=>{const L=arrange(c,p);return L.map((o,i)=>{const end=!L.slice(i+1).some(z=>z.t===o.t);return{y:oy+o.y,h:`<g transform="translate(${(ox+o.x).toFixed(1)} ${(oy+o.y).toFixed(1)})"${end&&hot&&hot(p,o.t)?' class="pulse"':''}>${fig(o.t,p,o.s)}`+`</g>`,b:(o.n?`<g transform="translate(${(ox+o.x+(p?-10:10)).toFixed(1)} ${(oy+o.y-4).toFixed(1)})"><rect x="-10" y="-8" width="20" height="16" rx="8" fill="#fff6e3" stroke="${COL[p]}" stroke-width="1.500"/><text y="4.500" font-size="12.500">×${o.n}</text></g>`:'')+(end&&mark&&mark(p,o.t)?`<g transform="translate(${(ox+o.x+(o.t===7?20:13)*(p?1:-1)).toFixed(1)} ${(oy+o.y-(o.t===7?11:30*o.s)).toFixed(1)})">${mk}</g>`:'')}})})}
const animals=l=>{q('#an').innerHTML=l.sort((a,b)=>a.y-b.y).map(o=>o.h).join('')+l.map(o=>o.b).join('')};
const slot=(c,p,a,t)=>{const o=arrange(c,p).filter(o=>o.t===t).pop();return o?[P[a][0]+o.x,P[a][1]+o.y,o.s]:[...P[a],1]};
// ---- Bewegung. Tippen auf die Karte überspringt, "Bewegung reduzieren" lässt Figuren ruhig gleiten.
let skip=false;const run=(ms,f)=>new Promise(ok=>{const s=performance.now(),st=n=>{const k=skip||document.hidden?1:Math.min(1,(n-s)/ms);f(k);k<1?(document.hidden?setTimeout(()=>st(performance.now()),16):requestAnimationFrame(st)):ok()};document.hidden?st(s+ms):requestAnimationFrame(st)});
const ease=k=>k<.5?2*k*k:1-(2-2*k)**2/2;
async function move(t,p,A,B,o={}){const c=calm(),w=document.createElementNS('http://www.w3.org/2000/svg','g'),d=document.createElementNS('http://www.w3.org/2000/svg','g'),dir=B[0]>=A[0]?1:-1,pf=[],L=Math.hypot(B[0]-A[0],B[1]-A[1]),hops=Math.max(2,Math.round(L/42)),heavy=[0,4,6,9].includes(t),up=t===7?2:heavy?6:13;
 d.setAttribute('fill','#fff1cf');w.innerHTML=fig(t,p,B[2]||1,dir);q('#fx').append(d,w);const b=w.querySelector('.bd');
 await run(o.ms||Math.min(900,420+L*2.200),k=>{const e=c?ease(k):k,x=A[0]+(B[0]-A[0])*e,y=A[1]+(B[1]-A[1])*e;w.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  if(!c){const z=k*Math.PI*hops,h=Math.abs(Math.sin(z));b.setAttribute('transform',`translate(0 ${(-h*up).toFixed(1)}) rotate(${(Math.cos(z*2)*(heavy?3:7)*dir*-1).toFixed(1)})`);if(k<.95&&(!pf.length||k-pf[pf.length-1][2]>.09))pf.push([x-dir*10,y,k]);d.innerHTML=pf.map(([u,v,s])=>{const g=(k-s)*4.500;return g<1?`<circle cx="${(u-dir*g*6).toFixed(1)}" cy="${(v-g*7).toFixed(1)}" r="${(2.500+g*5).toFixed(1)}" opacity="${(.7*(1-g)).toFixed(2)}"/>`:''}).join('')}});
 return()=>{w.remove();d.remove()}}
// Brüllen (Löwe) oder Zuschnappen (Krokodil)
async function shout(a,snap){const[x,y]=P[a],e=document.createElementNS('http://www.w3.org/2000/svg','g');e.setAttribute('fill','none');e.setAttribute('stroke','#fff6e3');e.setAttribute('stroke-width','3.500');q('#fx').append(e);
 await run(snap?420:380,k=>{e.innerHTML=[0,1,2].map(i=>{const z=k*1.500-i*.24;return z<=0||z>=1?'':`<ellipse cx="${x}" cy="${y+12}" rx="${12+z*42}" ry="${8+z*34}" opacity="${(1-z).toFixed(2)}"${snap?' stroke="#c9eef0"':''}/>`}).join('')});e.remove()}
const FOOT='<g fill="#0f6b78">'+[[12,28,-14],[25,14,12]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cy="3" rx="5.500" ry="4.500"/><circle cx="-6.500" cy="-3" r="2.200"/><circle cx="-2.300" cy="-6" r="2.400"/><circle cx="2.300" cy="-6" r="2.400"/><circle cx="6.500" cy="-3" r="2.200"/></g>`).join('')+'</g>';
const pic=(t,p)=>t===98?`<svg viewBox="0 0 40 40" aria-hidden="true">${FOOT}</svg>`:t===99?`<svg viewBox="0 0 40 40" aria-hidden="true">${CARD}</svg>`:`<svg viewBox="${t===7?'-92 -84 184 112':'-76 -112 172 128'}" aria-hidden="true">${p===0?`<ellipse cy="1" rx="52" ry="13" fill="${COL[0]}"/>`:p===1?`<path d="M-52 1l12-13h80l12 13-12 13h-80z" fill="${COL[1]}"/>`:''}<use href="#f-${KEY[t]}"/></svg>`;
const CARD='<rect x="6" y="2" width="28" height="36" rx="6" fill="#c98f45"/><rect x="9" y="5" width="22" height="30" rx="4" fill="#fff3d9"/><path d="M15 15q0-6 5.500-6t5.500 5.500q0 4-5.500 6.500v3" fill="none" stroke="#2c1c10" stroke-width="3.600" stroke-linecap="round"/><circle cx="20.500" cy="30" r="2.300" fill="#2c1c10"/>';
// Einzelnes Feld für die Beispiele in den Level-Vorstellungen
const tile=(m,a,id)=>{const k=KIND[KINDS[m][a]];return`<clipPath id="${id}"><polygon points="${hx(R-1)}"/></clipPath><polygon points="${hx(R+4)}" fill="#efd39a"/><g clip-path="url(#${id})"><polygon points="${hx(R)}" fill="${k[0]}"/>${k[1]}${k[2]}</g>${k[3]}`};
return{get P(){return P},G,geo,hx,COL,init,map,time,cell,animals,slot,move,shout,pic,tile,CARD,KEY,SZ,lab:h=>q('#lab').innerHTML=h,cells:h=>q('#cells').innerHTML=h,clear:()=>q('#fx').innerHTML='',skip:v=>skip=v}
})();
