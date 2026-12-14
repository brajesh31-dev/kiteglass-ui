const tag='kiteglass-gust-limit';
const samples=[18,34,57,83];
export class KiteglassGustLimit extends HTMLElement{
 #value=53;#panel;#slider;#output;#cues;
 constructor(){
  super();
  const root=this.attachShadow({mode:'open'});
  const marks=samples.map((v,i)=>'<g data-gust="'+v+'" transform="translate('+(78+v*4.76)+' 0)"><path d="M0 '+(83-i*5)+'v39"/><circle cy="'+(84-i*5)+'" r="4.5"/><text y="141" text-anchor="middle">'+v+'</text></g>').join('');
  root.innerHTML=`<style>
   :host{display:block;color:#fff1d7;font:15px/1.5 system-ui,sans-serif}section{padding:clamp(13px,4vw,26px);border:1px solid #a58a69;border-radius:18px;background:linear-gradient(148deg,#635242,#3e3b43);box-shadow:inset 0 0 0 4px #d9bb8328,0 13px 27px #39253554}
   header{display:flex;justify-content:space-between;gap:.45rem;flex-wrap:wrap;color:#f1d6a8;font:750 .73rem/1.5 ui-monospace,monospace;letter-spacing:.09em}output{color:#fff0b5}svg{display:block;width:100%;margin:13px 0;border-radius:11px;border:1px solid #cfa88385;background:#b3997d}
   .cursor{transform:translateX(calc(var(--value,.53)*476px));transition:transform 430ms cubic-bezier(.15,.69,.24,1.12)}.wave{transform-origin:75px 34px;transform:scaleX(calc(.54 + var(--value,.53)*.51)) skewY(calc(-7deg*var(--value,.53)));transition:transform 640ms cubic-bezier(.18,.69,.27,1)}
   [data-gust]{stroke:#8d6758;fill:#eac496;transition:fill 330ms}[data-gust][data-alert]{fill:#bf5c4e;stroke:#795144}text{stroke:none;fill:#523d37;font:700 13px ui-monospace,monospace}
   label{display:block;font-weight:700}input{width:100%;height:44px;margin:0;accent-color:#eac686}input:focus-visible{outline:2px solid white;outline-offset:3px}small{color:#ead7b9}
   @media(prefers-reduced-motion:reduce){.cursor,.wave,[data-gust]{transition:none}}
   </style><section><header><span>KG / 02 · GUST LIMIT</span><output aria-live="polite"></output></header>
   <svg viewBox="0 0 628 170" aria-hidden="true"><defs><linearGradient id="sky" x2=".8" y2="1"><stop stop-color="#e3c497"/><stop offset="1" stop-color="#a48975"/></linearGradient><linearGradient id="flag"><stop stop-color="#a15746"/><stop offset=".7" stop-color="#cf8f65"/><stop offset="1" stop-color="#e8ba80"/></linearGradient><pattern id="grid" width="15" height="14" patternUnits="userSpaceOnUse"><path d="M0 0h15v14" fill="none" stroke="#7d6657" opacity=".28" stroke-width=".47"/></pattern></defs>
   <rect width="628" height="170" fill="url(#sky)"/><rect width="628" height="170" fill="url(#grid)"/>
   <path d="M38 111h553m-510-91v107" stroke="#8b6655" stroke-width="1.7"/><path class="wave" d="M82 34c29-17 71 10 105 3-24 11-43 10-52 27-24-9-38-4-53-2Z" fill="url(#flag)" stroke="#905b47"/><path d="M82 22v52m4-36v23" stroke="#755541" stroke-width="2.2"/>
   <g>${marks}</g><g class="cursor"><path d="M78 54v71" stroke="#f6e5b3" stroke-width="2" stroke-dasharray="3 2"/><path d="m71 48 7 6 7-6-7-5Z" fill="#fbe0aa" stroke="#895d4c"/></g></svg>
   <label for="threshold">Gust alert threshold</label><input id="threshold" type="range" min="0" max="100" value="53" aria-describedby="gust-info"><small id="gust-info">Compare four simulated gust readings against this example limit. It is not flight advice.</small></section>`;
  this.#panel=root.querySelector('section');this.#slider=root.querySelector('input');this.#output=root.querySelector('output');this.#cues=[...root.querySelectorAll('[data-gust]')];
  this.#slider.addEventListener('input',()=>{const old=this.value;this.value=this.#slider.value;if(old!==this.value)this.dispatchEvent(new CustomEvent('kiteglass-change',{detail:{limit:this.value,above:samples.filter(n=>n>this.value)},bubbles:true,composed:true}));});
 }
 connectedCallback(){this.value=this.getAttribute('value')??this.value;}
 get value(){return this.#value;}
 set value(raw){
  const n=Number(raw);if(!Number.isFinite(n))return;
  this.#value=Math.min(100,Math.max(0,Math.round(n)));
  this.#slider.value=String(this.#value);this.#slider.setAttribute('aria-valuetext',this.#value+' out of 100');
  this.#panel.style.setProperty('--value',String(this.#value/100));
  for(const cue of this.#cues)cue.toggleAttribute('data-alert',+cue.dataset.gust>this.#value);
  this.#output.value=samples.filter(n=>n>this.#value).length+' above '+this.#value;
 }
}
if(!customElements.get(tag))customElements.define(tag,KiteglassGustLimit);
