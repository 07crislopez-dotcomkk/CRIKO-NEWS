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

render();
})();
