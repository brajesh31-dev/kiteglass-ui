const tag='kiteglass-line-reel';
export class KiteglassLineReel extends HTMLElement{
 #value=20;#frame;#output;#plus;#minus;#coils;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  const strands=Array.from({length:10},(_,i)=>'<path data-turn="'+(i+1)+'" style="--lag:'+i*16+'ms" d="M'+(179+i*25)+' 67q-27 51 5 99m-1-99q-23 48 6 99"/>').join('');
  root.innerHTML=`<style>
   :host{display:block;color:#fff5de;font:15px/1.5 system-ui,sans-serif}section{padding:clamp(13px,4vw,26px);border:1px solid #9f8067;border-radius:17px;background:linear-gradient(140deg,#614b43,#3a3844);box-shadow:inset 0 0 0 4px #c7aa8924,0 12px 31px #33272b85}
   header{display:flex;justify-content:space-between;gap:.45rem;flex-wrap:wrap;color:#f0d3ad;font:750 .73rem/1.5 ui-monospace,monospace;letter-spacing:.09em}output{color:#fce9b4}svg{display:block;width:100%;margin:13px 0;border:1px solid #c2a58485;border-radius:11px;background:#ad8a70}
   .whorl{transform-origin:147px 116px;transform:rotate(calc(var(--turns,4)*20deg));transition:transform 445ms cubic-bezier(.19,.67,.21,1.2)}
   .coils path{stroke:#f8d998;stroke-width:1.45;stroke-dasharray:100;stroke-dashoffset:100;opacity:.31;transition:stroke-dashoffset 410ms var(--lag),opacity 320ms}.coils path[data-wound]{stroke-dashoffset:0;opacity:.95}.guide{transform:translateX(calc(var(--turns,4)*23px));transition:transform 550ms cubic-bezier(.17,.61,.25,1.14)}
   .actions{display:flex;gap:.55rem;flex-wrap:wrap}button{font:650 .97rem system-ui,sans-serif;min-height:44px;padding:0 .71em;background:#65554e;border:1px solid #c5aa87;border-radius:7px;color:#fff0d0;cursor:pointer}button[aria-disabled=true]{opacity:.63;cursor:default}button:focus-visible{outline:2px solid white;outline-offset:3px}
   @media(prefers-reduced-motion:reduce){.whorl,.coils path,.guide{transition:none}}
   </style><section><header><span>KG / 03 · LINE REEL</span><output aria-live="polite"></output></header>
   <svg viewBox="0 0 628 226" aria-hidden="true"><defs><linearGradient id="wood" x2=".7" y2="1"><stop stop-color="#d7b087"/><stop offset=".41" stop-color="#9b715a"/><stop offset="1" stop-color="#7f5e54"/></linearGradient><linearGradient id="drum" x2=".25" y2="1"><stop stop-color="#876c57"/><stop offset=".32" stop-color="#b78c65"/><stop offset=".59" stop-color="#5d4841"/><stop offset="1" stop-color="#483b3c"/></linearGradient><linearGradient id="flange" x2=".6" y2="1"><stop stop-color="#ecd19b"/><stop offset=".5" stop-color="#aa845e"/><stop offset="1" stop-color="#786052"/></linearGradient><pattern id="grain" width="14" height="13" patternUnits="userSpaceOnUse"><path d="M2 2h10m-12 4h12m-10 4h10" stroke="#d6b385" opacity=".32" stroke-width=".63"/></pattern></defs>
   <rect width="628" height="226" fill="url(#wood)"/><rect width="628" height="226" fill="url(#grain)"/>
   <rect x="27" y="24" width="574" height="177" rx="22" fill="#917562" stroke="#d6ad80"/><ellipse cx="316" cy="166" rx="228" ry="26" fill="#47374163"/>
   <path d="M123 67h337v99H123z" fill="url(#drum)" stroke="#79543e"/><path d="M135 76h314m-314 80h314" stroke="#d6b285" opacity=".64"/>
   <ellipse cx="147" cy="116" rx="34" ry="64" fill="url(#flange)" stroke="#efd39b" stroke-width="1.4"/><ellipse cx="459" cy="116" rx="28" ry="63" fill="url(#flange)" stroke="#e0b28a" stroke-width="1.5"/><ellipse cx="459" cy="116" rx="16" ry="43" fill="#967858" opacity=".7"/>
   <g class="whorl"><path d="M147 66v100m-19-70 38 41m1-41-40 45" stroke="#634b44" stroke-width="1.7"/><circle cx="147" cy="116" r="14" fill="#8f6950" stroke="#e4c298"/><circle cx="147" cy="116" r="5" fill="#f3d19c"/></g>
   <g class="coils" fill="none">${strands}</g>
   <g class="guide"><path d="M166 49h21l-6 21Z" fill="#e0a86e" stroke="#704d3d"/><path d="M176 68v83" stroke="#f1d49d" opacity=".55"/></g>
   </svg><div class="actions"><button type="button" data-less>Release 5 m</button><button type="button" data-more>Wind 5 m</button></div></section>`;
  this.#frame=root.querySelector('section');this.#output=root.querySelector('output');this.#minus=root.querySelector('[data-less]');this.#plus=root.querySelector('[data-more]');this.#coils=[...root.querySelectorAll('[data-turn]')];
  this.#plus.addEventListener('click',()=>this.#wind(5));this.#minus.addEventListener('click',()=>this.#wind(-5));
 }
 connectedCallback(){this.value=this.getAttribute('value')??this.value;}
 get value(){return this.#value;}
 set value(raw){
  const n=Number(raw);if(!Number.isFinite(n))return;
  this.#value=Math.min(50,Math.max(0,Math.round(n/5)*5));
  this.#frame.style.setProperty('--turns',String(this.#value/5));
  for(const coil of this.#coils)coil.toggleAttribute('data-wound',+coil.dataset.turn<=this.#value/5);
  this.#output.value=this.#value+' m wound';
  this.#plus.setAttribute('aria-disabled',String(this.#value===50));this.#minus.setAttribute('aria-disabled',String(this.#value===0));
 }
 #wind(delta){const before=this.value;this.value+=delta;if(before!==this.value)this.dispatchEvent(new CustomEvent('kiteglass-change',{detail:{meters:this.value},bubbles:true,composed:true}));}
}
if(!customElements.get(tag))customElements.define(tag,KiteglassLineReel);
