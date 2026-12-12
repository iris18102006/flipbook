// Zoom and pan the paper inside the canvas: mouse wheel zooms at the cursor,
// right (or middle) drag moves the paper. Left click still draws. Press 0 to reset.
(()=>{
  const stage=$('stage');let pan=null;
  const MIN=.25,MAX=16;
  const cv=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*500/r.height]};
  stage.addEventListener('wheel',e=>{
    e.preventDefault();
    const dy=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1);
    const nz=Math.min(MAX,Math.max(MIN,view.z*Math.exp(-dy*.0015))),k=nz/view.z;
    if(k===1)return;
    const[mx,my]=cv(e);
    view.x=mx-(mx-view.x)*k;view.y=my-(my-view.y)*k;view.z=nz;show();
  },{passive:false});
  stage.addEventListener('contextmenu',e=>e.preventDefault());
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==2&&e.button!==1)return;
    e.preventDefault();pan={id:e.pointerId,x:e.clientX,y:e.clientY};
    stage.setPointerCapture(e.pointerId);stage.style.cursor=c.style.cursor='grabbing';
  });
  stage.addEventListener('pointermove',e=>{
    if(!pan||e.pointerId!==pan.id)return;
    const r=c.getBoundingClientRect();
    view.x+=(e.clientX-pan.x)*800/r.width;view.y+=(e.clientY-pan.y)*500/r.height;
    pan.x=e.clientX;pan.y=e.clientY;show();
  });
  const end=e=>{if(!pan||e.pointerId!==pan.id)return;pan=null;stage.style.cursor=c.style.cursor=''};
  stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);
  addEventListener('keydown',e=>{
    if(e.key==='0'&&!e.ctrlKey&&!e.metaKey&&!(e.target.tagName==='INPUT'&&e.target.type!=='range')){view.z=1;view.x=view.y=0;show()}
  });
})();
