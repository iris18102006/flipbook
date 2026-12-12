// Import pictures: from files (button, drag and drop, paste) or from an image link.
// The picture is fitted onto the current frame as one undo step. Several files become several frames.
(()=>{
  const icon='M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01';
  const fileBtn=headerButton(icon,'Add image'),linkBtn=headerButton('M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1','Image link');
  const pick=document.createElement('input');pick.type='file';pick.accept='image/*';pick.multiple=true;pick.hidden=true;document.body.append(pick);

  function place(img){
    stop();remember();
    const k=Math.min(800/img.width,500/img.height,1),w=img.width*k,h=img.height*k;
    ctx().drawImage(img,(800-w)/2,(500-h)/2,w,h);changed();
  }
  const load=(src,cors)=>new Promise((ok,no)=>{
    const m=new Image;if(cors)m.crossOrigin='anonymous';
    m.onload=()=>ok(m);m.onerror=no;m.src=src;
  });
  async function fromFiles(list){
    const files=[...list].filter(f=>f.type.startsWith('image/'));
    for(let n=0;n<files.length;n++){
      const u=URL.createObjectURL(files[n]);
      try{const m=await load(u);if(n>0)insert();place(m)}catch(e){}
      URL.revokeObjectURL(u);
    }
  }
  fileBtn.onclick=()=>pick.click();
  pick.onchange=()=>{fromFiles(pick.files);pick.value=''};
  const stage=$('stage');
  stage.addEventListener('dragover',e=>{if([...e.dataTransfer.types].includes('Files'))e.preventDefault()});
  stage.addEventListener('drop',e=>{if(e.dataTransfer.files.length){e.preventDefault();fromFiles(e.dataTransfer.files)}});
  addEventListener('paste',e=>{
    if(e.target.tagName==='INPUT')return;
    const f=[...(e.clipboardData?e.clipboardData.files:[])];
    if(f.length){e.preventDefault();fromFiles(f)}
  });

  const dlg=document.createElement('dialog');dlg.id='linkdlg';
  dlg.innerHTML='<form method="dialog"><b>Image link</b><input type="url" id="linkin" placeholder="https://example.com/picture.png" aria-label="Image link"><p id="linkmsg" role="status"></p><div class="row"><button type="button" id="linkgo">Add to frame</button><button value="x">Cancel</button></div></form>';
  document.body.append(dlg);
  const inp=dlg.querySelector('#linkin'),msg=dlg.querySelector('#linkmsg');
  linkBtn.onclick=()=>{msg.textContent='';dlg.showModal();inp.focus()};
  async function go(){
    const u=inp.value.trim();if(!u)return;
    msg.textContent='Loading…';
    try{place(await load(u,true));inp.value='';dlg.close()}
    catch(e){msg.textContent='Could not load that image. Check the link, or the site may not allow other pages to use its pictures. Try saving it and using Add image.'}
  }
  dlg.querySelector('#linkgo').onclick=go;
  inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}e.stopPropagation()};
})();
