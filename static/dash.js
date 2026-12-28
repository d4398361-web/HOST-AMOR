addEventListener('DOMContentLoaded',()=>{
  if(!document.body.classList.contains('adm'))return;
  const box=document.querySelector('body>.container');if(!box)return;
  const items=[['s-top','fa-chart-pie','الرئيسية',box.firstElementChild],
    ['s-ad','fa-bullhorn','الإعلان',document.getElementById('adPreview')?.closest('[class*="rounded-2xl"]')],
    ['s-new','fa-plus','سيرفر جديد',document.getElementById('createForm')?.parentElement],
    ['s-users','fa-users','المستخدمين',box.querySelector('table')?.closest('[class*="rounded-2xl"]')]];
  const nav=document.createElement('nav');nav.className='side';
  for(const [id,ic,label,el] of items){if(!el)continue;el.id=el.id||id;
    const a=document.createElement('a');a.href='#'+el.id;a.innerHTML=`<i class="fas ${ic}"></i><span>${label}</span>`;
    a.onclick=()=>{nav.querySelectorAll('a').forEach(x=>x.classList.toggle('on',x===a))};nav.appendChild(a);}
  nav.firstElementChild?.classList.add('on');document.body.appendChild(nav);
  box.querySelectorAll('table').forEach(t=>{const h=[...t.querySelectorAll('thead th')].map(x=>x.textContent.trim());
    t.querySelectorAll('tbody tr').forEach(r=>[...r.children].forEach((d,i)=>d.dataset.label=h[i]||''));});
});
