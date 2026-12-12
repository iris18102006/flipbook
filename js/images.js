// Pictures are separate objects on each frame, so you can edit them any time.
// Add one from a file (button, drag and drop, paste) or an image link, then use the
// "Edit pictures" tool (P) to select, move, resize, rotate, send behind the drawing,
// merge into the drawing, or delete. They are saved with the animation and are undoable.
(()=>{
  const stage=$('stage');
  const fileBtn=headerButton('M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01','Add image');
  const linkBtn=headerButton('M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1','Image link');
  const pick=document.createElement('input');pick.type='file';pick.accept='image/*';pick.multiple=true;pick.hidden=true;document.body.append(pick);

  let selId=null,drag=null,uid=Date.now();
  const bar=document.createElement('div');bar.id='floatbar';bar.hidden=true;
  bar.innerHTML='<span>Drag to move, corners resize, dot rotates</span><button id="fside"></button><button id="fmerge">Merge into drawing</button><button id="fdel">Delete</button><button id="fdone">Done</button>';
  stage.append(bar);

  const cur=()=>tool==='pic'?frames[i].pics.find(p=>p.id===selId):null;
  const order=()=>{const a=frames[i].pics;return[...a.filter(p=>!p.front),...a.filter(p=>p.front)]};
  function sync(){const p=cur();bar.hidden=!p;if(p)$('fside').textContent=p.front?'Send behind drawing':'Bring in front'}
  window.toolChanged=()=>{if(tool!=='pic'){selId=null;drag=null;c.style.cursor=''}sync();if(typeof show==='function')show()};

  window.drawSel=g=>{
    sync();const p=cur();if(!p)return;
    const s=1/view.z,hs=7*s,ry=-p.h/2-30*s;
    g.save();g.translate(p.cx,p.cy);g.rotate(p.rot);
    g.lineWidth=2*s;g.strokeStyle='#ff5c8a';g.fillStyle='#fff';g.setLineDash([8*s,6*s]);
    g.strokeRect(-p.w/2,-p.h/2,p.w,p.h);g.setLineDash([]);
    [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>{g.beginPath();g.rect(a*p.w/2-hs,b*p.h/2-hs,hs*2,hs*2);g.fill();g.stroke()});
    g.beginPath();g.moveTo(0,-p.h/2);g.lineTo(0,ry);g.stroke();
    g.beginPath();g.arc(0,ry,hs,0,7);g.fill();g.stroke();
    g.restore();
  };

  const pf=e=>{const r=c.getBoundingClientRect();return[((e.clientX-r.left)*800/r.width-view.x)/view.z,((e.clientY-r.top)*500/r.height-view.y)/view.z]};
  const rot=(a,b,t)=>[a*Math.cos(t)-b*Math.sin(t),a*Math.sin(t)+b*Math.cos(t)];
  const local=(p,pt)=>rot(pt[0]-p.cx,pt[1]-p.cy,-p.rot);
  const inside=(p,pt)=>{const[lx,ly]=local(p,pt);return Math.abs(lx)<=p.w/2&&Math.abs(ly)<=p.h/2};
  function hitSel(p,pt){
    const s=1/view.z,hs=12*s,[lx,ly]=local(p,pt);
    if(Math.hypot(lx,ly+p.h/2+30*s)<hs*1.4)return'rot';
    if(Math.abs(Math.abs(lx)-p.w/2)<hs&&Math.abs(Math.abs(ly)-p.h/2)<hs)return{corner:[Math.sign(lx),Math.sign(ly)]};
    return inside(p,pt)?'move':null;
  }

  // Runs before the drawing tools see the event, only while the Edit pictures tool is on.
  stage.addEventListener('pointerdown',e=>{
    if(tool!=='pic'||e.button!==0||e.target.closest('#floatbar'))return;
    e.stopPropagation();e.preventDefault();stop();
    const pt=pf(e);let p=cur(),h=p&&hitSel(p,pt);
    if(!h){
      p=order().reverse().find(q=>inside(q,pt));
      if(!p){selId=null;sync();show();return}
      selId=p.id;h='move';
    }
    drag={id:e.pointerId,h,p0:pt,f:{...p},pid:p.id,pushed:false};
    if(h.corner){const[sx,sy]=h.corner,a=rot(-sx*p.w/2,-sy*p.h/2,p.rot);drag.anchor=[p.cx+a[0],p.cy+a[1]]}
    stage.setPointerCapture(e.pointerId);sync();show();
  },true);
  stage.addEventListener('pointermove',e=>{
    if(tool!=='pic')return;
    const pt=pf(e);
    if(drag&&e.pointerId===drag.id){
      const p=frames[i].pics.find(q=>q.id===drag.pid);if(!p)return;
      if(!drag.pushed){remember();drag.pushed=true}
      const d=drag,f=d.f;
      if(d.h==='move'){p.cx=f.cx+pt[0]-d.p0[0];p.cy=f.cy+pt[1]-d.p0[1]}
      else if(d.h==='rot'){p.rot=f.rot+Math.atan2(pt[1]-f.cy,pt[0]-f.cx)-Math.atan2(d.p0[1]-f.cy,d.p0[0]-f.cx)}
      else{
        const[sx,sy]=d.h.corner,[ax,ay]=d.anchor;
        const k=Math.max(8/Math.min(f.w,f.h),Math.hypot(pt[0]-ax,pt[1]-ay)/Math.hypot(d.p0[0]-ax,d.p0[1]-ay));
        p.w=f.w*k;p.h=f.h*k;const o=rot(sx*p.w/2,sy*p.h/2,p.rot);p.cx=ax+o[0];p.cy=ay+o[1];
      }
      show();return;
    }
    if(e.buttons&6)return;
    const p=cur(),h=p&&hitSel(p,pt);
    c.style.cursor=h==='rot'?'grab':h&&h.corner?'nwse-resize':h||order().some(q=>inside(q,pt))?'move':'default';
  });
  const up=e=>{if(drag&&e.pointerId===drag.id){const was=drag.pushed;drag=null;if(was)changed()}};
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);

  function del(){const p=cur();if(!p)return;remember();frames[i].pics=frames[i].pics.filter(q=>q.id!==p.id);selId=null;changed()}
  $('fdel').onclick=del;
  $('fdone').onclick=()=>{selId=null;sync();show()};
  $('fside').onclick=()=>{const p=cur();if(!p)return;remember();p.front=!p.front;changed();sync()};
  $('fmerge').onclick=()=>{
    const p=cur();if(!p)return;remember();
    const t=document.createElement('canvas');t.width=800;t.height=500;const g=t.getContext('2d');
    if(!p.front)drawPic(g,p);g.drawImage(frames[i],0,0);if(p.front)drawPic(g,p);
    const cg=ctx();cg.clearRect(0,0,800,500);cg.drawImage(t,0,0);
    frames[i].pics=frames[i].pics.filter(q=>q.id!==p.id);selId=null;changed();
  };
  addEventListener('keydown',e=>{
    if(!cur()||(e.target.tagName==='INPUT'&&e.target.type!=='range'))return;
    if(e.key==='Delete'||e.key==='Backspace'){e.stopImmediatePropagation();e.preventDefault();del()}
    else if(e.key==='Escape'||e.key==='Enter'){e.stopImmediatePropagation();e.preventDefault();selId=null;sync();show()}
  },true);

  // Adding pictures
  function add(img,src){
    stop();
    const z=view.z,k=Math.min(800/img.width,500/img.height,1)/Math.max(1,z);
    const p={id:++uid,src,img,cx:(400-view.x)/z,cy:(250-view.y)/z,w:img.width*k,h:img.height*k,rot:0,front:true};
    remember();frames[i].pics.push(p);selId=p.id;setTool('pic');changed();
  }
  const load=(src,cors)=>new Promise((ok,no)=>{const m=new Image;if(cors)m.crossOrigin='anonymous';m.onload=()=>ok(m);m.onerror=no;m.src=src});
  const readUrl=f=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
  async function fromFiles(list){
    const got=[];
    for(const f of [...list].filter(f=>f.type.startsWith('image/'))){
      try{const src=await readUrl(f);got.push([await load(src),src])}catch(e){}
    }
    got.forEach(([m,src],n)=>{if(n>0)insert();add(m,src)});
  }
  fileBtn.onclick=()=>pick.click();
  pick.onchange=()=>{fromFiles(pick.files);pick.value=''};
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
    try{
      const m=await load(u,true),cv=document.createElement('canvas');
      cv.width=m.naturalWidth;cv.height=m.naturalHeight;cv.getContext('2d').drawImage(m,0,0);
      const src=cv.toDataURL('image/png');inp.value='';dlg.close();add(m,src);
    }catch(e){msg.textContent='Could not load that image. Check the link, or the site may not allow other pages to use its pictures. Try saving it and using Add image.'}
  }
  dlg.querySelector('#linkgo').onclick=go;
  inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}e.stopPropagation()};
})();
