import '../../bridle-pad/bridle-pad.js';
import '../../gust-limit/gust-limit.js';
import '../../line-reel/line-reel.js';

const pad=document.querySelector('kiteglass-bridle-pad');
const gust=document.querySelector('kiteglass-gust-limit');
const reel=document.querySelector('kiteglass-line-reel');
const card=document.querySelector('#settings');
const initial=[pad.value,gust.value,reel.value];
const labels={neutral:'Neutral',lift:'Lift',steady:'Steady',port:'Port',starboard:'Starboard'};
function render(){
  const state=`Socket ${labels[pad.value]} · Demo threshold ${gust.value} · Reel display ${reel.value} m`;
  if(card.value!==state)card.value=state;
}
for(const tool of [pad,gust,reel])tool.addEventListener('kiteglass-change',render);
document.querySelector('#restore').addEventListener('click',()=>{
  [pad.value,gust.value,reel.value]=initial;
  render();
});
document.querySelector('#print').addEventListener('click',()=>window.print());
render();
