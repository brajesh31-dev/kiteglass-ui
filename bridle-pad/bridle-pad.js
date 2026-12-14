const tag='kiteglass-bridle-pad';
const anchors=Object.freeze({
  neutral:{x:323,y:158,label:'Neutral'},
  lift:{x:323,y:79,label:'Lift'},
  steady:{x:323,y:234,label:'Steady'},
  port:{x:200,y:157,label:'Port'},
  starboard:{x:446,y:157,label:'Starboard'}
});
const bound=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
const span=(t,a,b)=>{const q=bound((t-a)/(b-a));return q*q*(3-2*q);};
const equal=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y)<.1;

export class KiteglassBridlePad extends HTMLElement{
 #surface;#svg;#tail;#paper;#mesh;#peg;#halo;#guides;#select;#label;#motion;
 #value='neutral';#px=323;#py=158;#trail={x:323,y:158};#drag=null;#frame=0;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  const buttons=Object.entries(anchors).map(([name,{x,y,label}])=>'<g data-seat="'+name+'" transform="translate('+x+' '+y+')"><circle class="socket" r="17"/><circle class="inner" r="6"/><path d="M-26 0h6m40 0h6M0-26v6m0 40v6"/><text y="34" text-anchor="middle">'+label+'</text></g>').join('');
  const tissue=Array.from({length:47},(_,i)=>{const x=88+i*317%445,y=53+(i*i*9+i*71)%223;return '<path d="M'+x+' '+y+'l'+(7+i%8)+' '+(i%5-2)+'"/>';}).join('');
  const stitches=Array.from({length:14},(_,i)=>'<path d="M'+(322-i*13)+' '+(41+i*9)+'l5 6M'+(324+i*13)+' '+(41+i*9)+'l-5 6" />').join('');
  root.innerHTML=`<style>
    :host{display:block;color:#fff0d3;font:15px/1.5 system-ui,sans-serif}
    section{position:relative;border:1px solid #94765b;border-radius:21px;padding:clamp(13px,4vw,27px);background:linear-gradient(144deg,#715743,#3e3a39 52%,#36313a);box-shadow:inset 0 0 0 4px #cfb28c24,inset 0 0 0 5px #ccaa8468,0 18px 48px #2a263487}
    header{display:flex;justify-content:space-between;align-items:baseline;gap:.3rem .7rem;flex-wrap:wrap;color:#f2d2a5;font:750 .74rem/1.6 ui-monospace,monospace;letter-spacing:.12em}output{color:#fff0bd;letter-spacing:.025em;font-size:.85rem}
    .surface{touch-action:none;cursor:grab;overflow:hidden;position:relative;margin:13px 0;border-radius:13px;border:1px solid #c18f5f;user-select:none;background:#a98561}.surface[data-held]{cursor:grabbing}svg{display:block;width:100%;height:auto}
    .seats{fill:none;stroke:#6f583e;stroke-width:1.05}.socket{fill:#bc936c44}.inner{fill:#bf9c77;stroke:#c9aa7d}.seats text{fill:#554337;stroke:none;font:700 10px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.65px}
    [data-seat][data-ready] .socket{fill:#ffedb888;stroke:#fbe7a4;stroke-width:2;stroke-dasharray:3 3}
    [data-seat][data-locked] .inner{fill:#b04d3e;stroke:#fbd596;stroke-width:1.5}
    label{display:block;font-weight:700}select{min-height:44px;max-width:100%;background:#62534b;color:#fff0ca;font:inherit;padding:0 11px;border:1px solid #c0a477;border-radius:8px;margin-top:5px}
    select:focus-visible{outline:2px solid white;outline-offset:4px}p{color:#e9d7bc;font-size:.88rem;margin:.7rem 0 0}
  </style><section><header><span>KG / 01 · BRIDLE PLACEMENT</span><output aria-live="polite">Neutral · pegged</output></header>
  <div class="surface" aria-hidden="true"><svg viewBox="0 0 646 307" focusable="false"><defs>
    <linearGradient id="bench" x2=".88" y2="1"><stop stop-color="#e2c398"/><stop offset=".53" stop-color="#c3a37b"/><stop offset="1" stop-color="#ac866b"/></linearGradient>
    <linearGradient id="paper" x2=".71" y2="1"><stop stop-color="#fff1c4" stop-opacity=".88"/><stop offset=".46" stop-color="#e7bc8c" stop-opacity=".65"/><stop offset="1" stop-color="#bd6d59" stop-opacity=".53"/></linearGradient>
    <linearGradient id="amber" x2=".75" y2="1"><stop stop-color="#f7d69f" stop-opacity=".82"/><stop offset=".52" stop-color="#dc946a" stop-opacity=".53"/><stop offset="1" stop-color="#a66057" stop-opacity=".56"/></linearGradient>
    <linearGradient id="bamboo" x2=".61" y2="1"><stop stop-color="#faf0bc"/><stop offset=".26" stop-color="#c6a264"/><stop offset=".69" stop-color="#967953"/><stop offset="1" stop-color="#68473d"/></linearGradient>
    <linearGradient id="silk" x2=".9" y2="1"><stop stop-color="#fff4d1" stop-opacity="0"/><stop offset=".37" stop-color="#fff4d1" stop-opacity=".58"/><stop offset=".65" stop-color="#fff4d1" stop-opacity=".19"/><stop offset="1" stop-color="#fff4d1" stop-opacity="0"/></linearGradient>
    <radialGradient id="spot"><stop stop-color="#fff2b5" stop-opacity=".94"/><stop offset=".42" stop-color="#f6ce7e" stop-opacity=".48"/><stop offset="1" stop-color="#fdb663" stop-opacity="0"/></radialGradient>
    <pattern id="etch" width="21" height="19" patternUnits="userSpaceOnUse"><path d="M0 0h21v19m-18-8h7" fill="none" stroke="#725647" stroke-width=".6" opacity=".23"/></pattern>
    <filter id="cast" x="-23%" y="-27%" width="155%" height="165%"><feDropShadow dx="8" dy="10" stdDeviation="9" flood-color="#573826" flood-opacity=".48"/></filter>
    <clipPath id="skin"><path d="M323 29 574 202 414 193 323 266 229 193 72 202Z"/></clipPath>
  </defs>
   <rect width="646" height="307" fill="url(#bench)"/><rect x="11" y="10" width="624" height="287" rx="15" fill="url(#etch)" stroke="#755c4a" stroke-opacity=".6"/>
   <path d="M31 54V29h33m551 25V29h-33M31 254v24h33m551-24v24h-33" fill="none" stroke="#8e6349" stroke-width="1.2"/>
   <g fill="none" stroke="#a67256" stroke-width=".9" opacity=".54"><path d="M74 91C182 57 214 103 324 74S494 74 570 63M65 232c100 17 182-35 257-4s178 33 257-4"/><path d="M25 136c85 15 122-22 179-33m236 9c74 17 110 31 174 13M26 158c63 10 96-11 141-30m306 1c54 21 87 17 139 12"/></g>
   <g class="paper" filter="url(#cast)">
    <path d="M323 29 574 202 414 193 323 266 229 193 72 202Z" fill="url(#paper)" stroke="#82553e" stroke-width="2"/>
    <path d="M323 29 323 266 229 193 72 202Z" fill="url(#amber)"/><path d="M323 29 574 202 407 191 323 162Z" fill="#f1ca96" opacity=".34"/>
    <g clip-path="url(#skin)">
      <g fill="none" stroke="#8f6450" stroke-width=".75" opacity=".51">${tissue}</g>
      <path d="m71 206 161-147 126-33-216 209zm412-93 117 67-238 28 82-48z" fill="url(#silk)"/>
    </g>
    <path d="M323 31v232M76 199 322 150l250 49M228 191l96-38 90 39" fill="none" stroke="#725443" stroke-width="5.1" opacity=".78"/>
    <path d="M323 31v232M76 199 322 150l250 49M228 191l96-38 90 39" fill="none" stroke="url(#bamboo)" stroke-width="3.2"/>
    <g fill="none" stroke="#774c3a" stroke-width="1.05" opacity=".75">${stitches}</g>
   </g>
   <g class="seats">${buttons}</g>
   <path class="tail-shadow" fill="none" stroke="#7a544959" stroke-width="5.5"/>
   <path class="tail" fill="none" stroke="#784536" stroke-width="3.5"/>
   <path class="mesh" fill="none" stroke="#f3c385" stroke-width=".95"/>
   <g class="halo" opacity="0"><circle r="40" fill="url(#spot)"/><circle r="24" fill="none" stroke="#fef0ab" stroke-width="1.65" stroke-opacity=".78"/></g>
   <g class="peg">
    <path d="m0-15 14 10-5 16H-9l-5-16Z" fill="#a65141" stroke="#673b34" stroke-width="1.6"/><path d="m0-12 10 8-4 10H-6l-4-10Z" fill="url(#amber)"/><circle r="3.8" fill="#fff0b3" stroke="#81543b"/>
   </g>
  </svg></div><label for="anchor">Bridle anchor</label><select id="anchor" aria-describedby="usage">${Object.entries(anchors).map(([n,v])=>'<option value="'+n+'">'+v.label+'</option>').join('')}</select>
  <p id="usage">Drag toward one of five sockets. A socket lights when it can accept the peg; outside that range the peg returns. The selection menu offers the same five positions.</p></section>`;
  this.#surface=root.querySelector('.surface');this.#svg=root.querySelector('svg');this.#tail=root.querySelector('.tail');this.#paper=root.querySelector('.paper');this.#mesh=root.querySelector('.mesh');
  this.#peg=root.querySelector('.peg');this.#halo=root.querySelector('.halo');this.#guides=[...root.querySelectorAll('[data-seat]')];this.#select=root.querySelector('select');this.#label=root.querySelector('output');
  this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
  this.#select.addEventListener('change',()=>this.#choose(this.#select.value,true));
  for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])this.#surface.addEventListener(type,e=>this.#gesture(e));
 }
 connectedCallback(){const initial=this.getAttribute('value');if(Object.hasOwn(anchors,initial))this.#value=initial;this.#sync();this.#rest();}
 disconnectedCallback(){cancelAnimationFrame(this.#frame);this.#frame=0;this.#drag=null;this.#surface.removeAttribute('data-held');}
 get value(){return this.#value;}
 set value(value){this.#choose(value,false);}
 #sync(){
  this.#select.value=this.#value;
  const label=anchors[this.#value].label+' · pegged';if(this.#label.value!==label)this.#label.value=label;
  for(const seat of this.#guides)seat.toggleAttribute('data-locked',seat.dataset.seat===this.#value);
 }
 #point(e){
  const matrix=this.#svg.getScreenCTM();if(!matrix)return null;
  const pos=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  const x=pos.x-323,y=pos.y-158,k=Math.max(1,Math.hypot(x/161,y/105));
  return {x:323+x/k,y:158+y/k};
 }
 #nearest(p){
  let winner=null,d=49;
  for(const [id,a] of Object.entries(anchors)){const delta=Math.hypot(p.x-a.x,p.y-a.y);if(delta<d){d=delta;winner=id;}}
  return winner;
 }
 #mark(id){for(const seat of this.#guides)seat.toggleAttribute('data-ready',seat.dataset.seat===id);}
 #gesture(e){
  if(e.type==='pointerdown'){
   if(!e.isPrimary||e.button!==0||this.#drag)return;
   const p=this.#point(e);if(!p||Math.hypot(p.x-this.#px,p.y-this.#py)>44)return;
   this.#halt();
   this.#drag={id:e.pointerId,last:p,dx:p.x-this.#px,dy:p.y-this.#py,time:e.timeStamp,force:0};
   this.#surface.dataset.held='';this.#surface.setPointerCapture(e.pointerId);return;
  }
  const drag=this.#drag;if(!drag||e.pointerId!==drag.id)return;
  const p=this.#point(e);
  if(e.type==='pointermove'){
   if(!p)return;
   const real={x:bound(p.x-drag.dx,140,510),y:bound(p.y-drag.dy,58,258)};
   const dt=e.timeStamp-drag.time;if(dt>0)drag.force=bound(Math.hypot(p.x-drag.last.x,p.y-drag.last.y)/dt,0,2);
   drag.last=p;drag.time=e.timeStamp;
   this.#mark(this.#nearest(real));
   if(!this.#motion.matches)this.#paint(real,{x:mix(this.#trail.x,real.x,.27),y:mix(this.#trail.y,real.y,.27)},drag.force,0);
   return;
  }
  this.#drag=null;this.#surface.removeAttribute('data-held');this.#mark(null);
  if(this.#surface.hasPointerCapture(e.pointerId))this.#surface.releasePointerCapture(e.pointerId);
  if(e.type==='pointerup'&&p){
   const hit=this.#nearest({x:p.x-drag.dx,y:p.y-drag.dy});
   if(hit){this.#choose(hit,true,true,drag.force);return;}
  }
  this.#animate(anchors[this.#value],false,0);
 }
 #halt(){cancelAnimationFrame(this.#frame);this.#frame=0;}
 #rest(){this.#halt();const target=anchors[this.#value];this.#paint(target,target,0,0);}
 #choose(value,user,direct=false,force=0){
  if(!Object.hasOwn(anchors,value))return;
  const changed=this.#value!==value;this.#value=value;this.#sync();
  if(user)this.#animate(anchors[value],!direct,force,changed);
  else this.#rest();
  if(user&&changed){
   const a=anchors[value];
   this.dispatchEvent(new CustomEvent('kiteglass-change',{detail:{anchor:value,x:Math.round(a.x/646*100),y:Math.round(a.y/307*100)},bubbles:true,composed:true}));
  }
 }
 #animate(target,anticipate,force,impact=false){
  this.#halt();const origin={x:this.#px,y:this.#py},tail={...this.#trail};
  if(!this.isConnected||this.#motion.matches||(equal(origin,target)&&!impact)){this.#rest();return;}
  const dx=target.x-origin.x,dy=target.y-origin.y,start=performance.now(),duration=anticipate?710:420;
  const render=now=>{
   const t=bound((now-start)/duration);
   if(t>=1||this.#motion.matches){this.#rest();return;}
   const take=anticipate?.063*(span(t,0,.10)-span(t,.1,.24)):0;
   const overshoot=(.07+bound(force,0,1.7)*.022)*(span(t,.66,.77)-span(t,.77,.96));
   const pos=span(t,anticipate?.14:0,.68)-take+overshoot;
   const q=span(t,.16,.88), flex=(span(t,.16,.5)-span(t,.65,1))*1.6;
   const glow=span(t,.64,.72)-span(t,.77,.91);
   this.#paint({x:origin.x+dx*pos,y:origin.y+dy*pos},{x:mix(tail.x,target.x,q),y:mix(tail.y,target.y,q)},flex,glow);
   this.#frame=requestAnimationFrame(render);
  };
  this.#frame=requestAnimationFrame(render);
 }
 #paint(point,trail,force,glow){
  this.#px=point.x;this.#py=point.y;this.#trail=trail;
  const {x,y}=point, dx=trail.x-323,dy=trail.y-158;
  const cord='M323 38Q'+(323+dx*.72+force*9)+' '+(72+dy*.17)+' '+x+' '+y+'Q'+(x+dx*.12-force*10)+' '+(235+dy*.29)+' 329 288';
  this.#tail.setAttribute('d',cord);this.#mesh.setAttribute('d',cord);this.#svg.querySelector('.tail-shadow').setAttribute('d',cord);
  this.#svg.querySelector('.tail-shadow').setAttribute('transform','translate(2 3)');
  this.#paper.setAttribute('transform','translate('+(dx*.068)+' '+(dy*.071)+') rotate('+(dx*.039)+' 323 153)');
  this.#peg.setAttribute('transform','translate('+x+' '+y+') rotate('+(-dx*.115)+')');
  this.#halo.setAttribute('transform','translate('+x+' '+y+')');
  this.#halo.setAttribute('opacity',String(glow));
 }
}
if(!customElements.get(tag))customElements.define(tag,KiteglassBridlePad);
