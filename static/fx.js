(()=>{
const w=document.createElement('div');w.id='wait';w.setAttribute('role','status');
w.innerHTML='<div class="o"><img class="ring" src="/static/ouro-ring.png" alt=""><div class="orbit"><img class="man" src="/static/ouro-man.png" alt=""></div></div><p>انتظر...</p>';
let n=0;
const show=()=>{document.body.appendChild(w);w.classList.add('on')};
const hide=()=>w.classList.remove('on');
const real=window.fetch.bind(window);
window.fetch=async(url,o)=>{
  if(!o||!o.method||o.method.toUpperCase()==='GET'||String(url).includes('/api/assistant'))return real(url,o);
  n++;show();const t=Date.now();
  try{return await real(url,o)}
  finally{setTimeout(()=>{if(--n===0)hide()},Math.max(0,1200-(Date.now()-t)))}
};
addEventListener('submit',e=>{
  const f=e.target;
  if(e.defaultPrevented||f.dataset.go)return;
  e.preventDefault();show();
  const s=e.submitter;
  setTimeout(()=>{f.dataset.go='1';f.requestSubmit(s);delete f.dataset.go},1500);
});
addEventListener('pageshow',hide);
})();
