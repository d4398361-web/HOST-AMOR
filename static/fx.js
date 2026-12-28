(()=>{
const w=document.createElement('div');w.id='wait';w.setAttribute('role','status');
w.innerHTML='<div class="o"><img class="ring" src="/static/ouro-ring.png" alt=""><div class="orbit"><img class="man" src="/static/ouro-man.png" alt=""></div></div><p>انتظر...</p>';
let n=0,timer;
const show=()=>{clearTimeout(timer);timer=setTimeout(()=>{document.body.appendChild(w);w.classList.add('on')},900)};
const hide=()=>{clearTimeout(timer);w.classList.remove('on')};
const real=window.fetch.bind(window);
window.fetch=async(url,o)=>{
  if(!/deploy|unzip|\/run\//.test(String(url))||!o||o.method!=='POST')return real(url,o);
  n++;show();
  try{return await real(url,o)}finally{if(--n===0)hide()}
};
addEventListener('submit',e=>{if(!e.defaultPrevented)show()});
addEventListener('pageshow',hide);
})();
