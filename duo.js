/* Ledger · duo.js — iconos estilo Duolingo + simulador fluido.
   Se carga DESPUÉS del script principal: <script src="duo.js"></script> */
(()=>{
const D=(s,c,k)=>`<g fill="${k}" transform="translate(0 3.5)">${s}</g><g fill="${c}">${s}</g>`;
Object.assign(PI,{
 chart:
  D('<rect x="9.4" y="6" width="2.6" height="34" rx="1.3"/><rect x="5" y="14" width="11.4" height="18" rx="4"/>','#58cc02','#3f9a00')+
  D('<rect x="22.7" y="4" width="2.6" height="34" rx="1.3"/><rect x="18.3" y="17" width="11.4" height="17" rx="4"/>','#ff4b4b','#c23b3b')+
  D('<rect x="36" y="6" width="2.6" height="32" rx="1.3"/><rect x="31.6" y="9" width="11.4" height="20" rx="4"/>','#58cc02','#3f9a00')+
  '<path d="M8 18v6M35 12v6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".5"/>',
 news:
  D('<rect x="8" y="5" width="32" height="35" rx="8"/>','#ce82ff','#9d5fd1')+
  '<rect x="13" y="11" width="14" height="6" rx="3" fill="#fff"/><rect x="13" y="21" width="22" height="3.6" rx="1.8" fill="#f3d9ff"/><rect x="13" y="28" width="22" height="3.6" rx="1.8" fill="#f3d9ff"/>',
 radar:
  D('<circle cx="22" cy="24" r="18"/>','#ff4b4b','#c23b3b')+
  '<circle cx="22" cy="24" r="12.5" fill="#fff"/><circle cx="22" cy="24" r="7.5" fill="#ff4b4b"/><circle cx="22" cy="24" r="3" fill="#fff"/><path d="M27 19 41 5M34 4h8v8" fill="none" stroke="#ffc800" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>',
 sim:
  D('<rect x="5" y="5" width="38" height="35" rx="11"/>','#1cb0f6','#1388c0')+
  '<path d="M12 29l8-9 6 6 10-12M30 14h7v7" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 book:
  D('<path d="'+STAR+'" stroke-linejoin="round"/>','#ffc800','#d9a000')+
  '<path d="M24 9l3.6 8 8.4 1.2" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>',
 star:D('<path d="'+STAR+'"/>','#ffc800','#d9a000'),
 flame:
  D('<path d="M24 3c2 8-6 12-9 19-3 6 0 17 9 20 9-3 12-14 8-22-1 3-3 5-5 5 1-7-1-14-3-22z"/>','#ff9600','#cc7700')+
  '<path d="M24 22c1 5-4 7-4 13a4.5 4.5 0 0 0 9 0c0-4-3-6-5-13z" fill="#ffc800"/>',
 bot:
  D('<circle cx="24" cy="22" r="19"/>','#ce82ff','#9d5fd1')+
  '<circle cx="14.5" cy="22" r="3.2" fill="#fff"/><circle cx="24" cy="22" r="3.2" fill="#fff"/><circle cx="33.5" cy="22" r="3.2" fill="#fff"/>'
});

/* barra de abajo plana, como Duolingo */
const st=document.createElement('style');
st.textContent=`#dock{left:0;right:0;bottom:0;transform:none;max-width:none;border-radius:0;border-width:2px 0 0;background:var(--bg);justify-content:space-around;padding:8px 6px calc(8px + env(safe-area-inset-bottom,0px))}
#dock button{border-width:2px;border-radius:14px;padding:6px 10px}
#dock button.on{border-color:#4f7fa3;background:#1b2e45}`;
document.head.appendChild(st);

/* simulador: sin lag */
simTimer=function(){if(!SIM)return;clearInterval(SIM.t);SIM.t=setInterval(()=>{for(let i=0;i<SPD;i++)simTick()},200)};
A.spd=function(d){SPD=+d.v;beep(600);simTimer();document.querySelectorAll('[data-a="spd"]').forEach(x=>x.classList.toggle('on',+x.dataset.v===SPD))};
let CC=null;
simDraw=function(){
 const m=SIM,e=$('#tcv');if(!m||!e||tab!=='sim')return;
 let c=e.querySelector('canvas');
 if(!c){e.innerHTML='<canvas style="width:100%;height:260px;display:block"></canvas><small class="mu">'+(m.real?b('Velas reales a la izquierda; las nuevas son de práctica.','Real candles on the left; the new ones are practice.'):b('Velas de práctica (aún no hay históricas reales).','Practice candles (no real history yet).'))+'</small>';c=e.querySelector('canvas')}
 if(!CC){const s=getComputedStyle(document.documentElement);CC={up:s.getPropertyValue('--up').trim(),dn:s.getPropertyValue('--dn').trim(),ac:s.getPropertyValue('--ac').trim(),mu:s.getPropertyValue('--mu').trim()}}
 const ch=(m.p/m.p0-1)*100,o=S.sim.pos[m.tk];
 $('#sp').innerHTML=`<span class="${m.dir>=0?'up':'dn'}">${m.dir>=0?'▲':'▼'} ${m.p>=100?m.p.toFixed(2):m.p.toPrecision(4)}</span> <small class="${ch>=0?'up':'dn'}">${ch>=0?'+':'−'}${Math.abs(ch).toFixed(2)}%</small>`;
 const dpr=window.devicePixelRatio||1,w=c.clientWidth,h=260;
 if(c.width!==Math.round(w*dpr)){c.width=Math.round(w*dpr);c.height=h*dpr}
 const g=c.getContext('2d');g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);
 const d=m.d,n=Math.min(70,d.c.length),a=d.c.length-n,O=d.o.slice(a),H=d.h.slice(a),L=d.l.slice(a),C=d.c.slice(a),
  mx=Math.max(...H),mn=Math.min(...L),pad=42,cw=(w-pad)/n,y=v=>8+(h-16)*(1-(v-mn)/(mx-mn||1));
 g.font='11px Nunito,sans-serif';g.fillStyle=CC.mu;
 [mx,(mx+mn)/2,mn].forEach(v=>g.fillText(v>=100?v.toFixed(0):v.toFixed(2),2,y(v)+4));
 for(let i=0;i<n;i++){const x=pad+i*cw+cw/2,col=C[i]>=O[i]?CC.up:CC.dn;g.fillStyle=col;
  g.fillRect(x-.5,y(H[i]),1,Math.max(1,y(L[i])-y(H[i])));
  g.fillRect(x-cw*.35,y(Math.max(O[i],C[i])),cw*.7,Math.max(1,Math.abs(y(O[i])-y(C[i]))))}
 g.strokeStyle=CC.ac;g.lineWidth=1.5;g.beginPath();let f=0;
 for(let i=19;i<n;i++){let s=0;for(let k=i-19;k<=i;k++)s+=C[k];const x=pad+i*cw+cw/2,yy=y(s/20);f?g.lineTo(x,yy):(g.moveTo(x,yy),f=1)}g.stroke();
 g.setLineDash([4,4]);g.strokeStyle=m.dir>=0?CC.up:CC.dn;g.beginPath();g.moveTo(pad,y(m.p));g.lineTo(w,y(m.p));g.stroke();g.setLineDash([]);
 const pl=$('#pl');if(pl)pl.textContent=o?b('Tienes ','You hold ')+o.q.toFixed(3)+b(' acciones · ganancia ',' shares · gain ')+(o.q*m.p-o.c>=0?'+':'−')+'$'+Math.abs(o.q*m.p-o.c).toFixed(2):''};

/* icono de inicio / marcador (incluido aqui) */
document.querySelectorAll('link[rel="apple-touch-icon"],link[rel~="icon"]').forEach(x=>x.remove());
[['apple-touch-icon',''],['icon','image/png']].forEach(([r,t])=>{const l=document.createElement('link');l.rel=r;if(t)l.type=t;l.href='data:image/png;base64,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';document.head.appendChild(l)});

/* solo mostrar activos con precio real (hasta 2000 acciones populares) */
const _lq=loadQ;
loadQ=async function(){await _lq();['ix','st','etf','cr'].forEach(k=>{if(Q[k])Q[k]=Q[k].filter(x=>x.p!=null)})};
A.more=function(){MN+=500;beep(600);render()};

render();
})();
