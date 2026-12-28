addEventListener('DOMContentLoaded',()=>{
  const tab=document.getElementById('files-tab');if(!tab)return;
  const card=document.createElement('div');card.className='ai-card';
  card.innerHTML='<div><b>الذكاء الاصطناعي</b><p>يفحص ملفاتك ويحدد الملف الأساسي ويشغّله.</p></div><button class="gbtn" type="button">افحص المشروع</button><button class="gbtn" type="button">ارفع فولدر</button><input type="file" webkitdirectory multiple hidden><div class="ai-out" aria-live="polite"></div>';
  tab.prepend(card);
  const [scanBtn,folderBtn]=card.querySelectorAll('button'),picker=card.querySelector('input'),out=card.querySelector('.ai-out');
  const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
  const post=async(url,body)=>(await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body||{})})).json();
  async function run(file){
    try{const d=await post('/api/ai/run/'+currentServerId,{file});
      showToast(d.ok?'اشتغل: '+file:(d.msg||d.error||'فشل التشغيل'),d.ok?'success':'error',5000);showTab('console');
    }catch(e){showToast('فشل الاتصال','error')}
  }
  scanBtn.onclick=async()=>{
    out.replaceChildren(el('p','بفحص الملفات...'));
    try{const d=await post('/api/ai/detect/'+currentServerId);
      if(d.error){out.replaceChildren(el('p',d.error));return}
      const go=el('button','شغّل '+d.file,'gbtn');go.type='button';go.onclick=()=>run(d.file);
      const kids=[el('p',`الملف الأساسي: ${d.file} (${d.lang})`),el('p',d.reason+(d.by_ai?'':' (فحص تلقائي)')),go];
      for(const f of d.others){const b=el('button',f,'gbtn alt');b.type='button';b.onclick=()=>run(f);kids.push(b)}
      out.replaceChildren(...kids);
    }catch(e){out.replaceChildren(el('p','فشل الفحص، جرّب تاني.'))}
  };
  folderBtn.onclick=()=>picker.click();
  picker.onchange=async()=>{
    const files=[...picker.files],dir=currentFolder;let i=0;
    try{while(i<files.length){
      const fd=new FormData();let n=0,size=0;
      while(i+n<files.length&&n<100&&(n===0||size+files[i+n].size<MAX_FILE_SIZE)){const f=files[i+n];size+=f.size;fd.append('file',f,f.webkitRelativePath);n++}
      if(dir)fd.append('folder',dir);
      const r=await fetch('/api/upload/'+currentServerId,{method:'POST',body:fd});if(!r.ok)throw 0;i+=n;
    }showToast(`اترفع ${i} ملف`,'success')}catch(e){showToast(`وقف بعد ${i} ملف`,'error')}
    picker.value='';loadFileList(dir);
  };
});
