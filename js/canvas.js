const snapP=()=>{const s=snap();s.pics=frames[i].pics.map(p=>({...p}));return s};
function drawPic(g,p){g.save();g.translate(p.cx,p.cy);g.rotate(p.rot);g.drawImage(p.img,-p.w/2,-p.h/2,p.w,p.h);g.restore()}
function drawFrame(g,f){f.pics.forEach(p=>{if(!p.front)drawPic(g,p)});g.drawImage(f,0,0);f.pics.forEach(p=>{if(p.front)drawPic(g,p)})}
let ghostC;
function ghost(f){if(!f.pics.length){x.drawImage(f,0,0);return}
  if(!ghostC){ghostC=document.createElement('canvas');ghostC.width=800;ghostC.height=500}
  const g=ghostC.getContext('2d');g.clearRect(0,0,800,500);drawFrame(g,f);x.drawImage(ghostC,0,0)}
function show(){
  x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.fillStyle='#d9d6cf';x.fillRect(0,0,800,500);
  x.setTransform(view.z,0,0,view.z,view.x,view.y);x.imageSmoothingEnabled=view.z<3;
  x.fillStyle='#fff';x.fillRect(0,0,800,500);
  if(onion&&!timer&&i>0){x.globalAlpha=.2;ghost(frames[i-1]);x.globalAlpha=1}
  drawFrame(x,frames[i]);
  if(typeof drawSel==='function')drawSel(x);
  if(view.z!==1||view.x||view.y){x.strokeStyle='#0006';x.lineWidth=1/view.z;x.strokeRect(0,0,800,500)}
  x.setTransform(1,0,0,1,0,0);
}
function refresh(){show();$('strip').replaceChildren(...frames.map((f,n)=>{const b=document.createElement('button'),t=document.createElement('canvas');t.width=160;t.height=100;const tg=t.getContext('2d');tg.scale(.2,.2);drawFrame(tg,f);b.setAttribute('aria-pressed',n===i);b.append(t,(n+1));b.onclick=()=>{stop();i=n;refresh()};return b}));lane()}
const db=new Promise((ok,no)=>{const r=indexedDB.open('flip',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=no});db.catch(()=>{});
function changed(){refresh();clearTimeout(saveT);saveT=setTimeout(async()=>{try{(await db).transaction('s','readwrite').objectStore('s').put(frames.map(f=>({img:f.toDataURL(),pics:f.pics.map(({img,...r})=>r)})),'a')}catch(e){}},500)}
function remember(){const f=frames[i];f.undo.push(snapP());if(f.undo.length>20)f.undo.shift();f.redo=[]}
function swap(from,to){stop();const f=frames[i],d=f[from].pop();if(d){f[to].push(snapP());ctx().putImageData(d,0,0);if(d.pics)f.pics=d.pics;changed()}}
function pos(e){const r=c.getBoundingClientRect(),mx=(e.clientX-r.left)*800/r.width,my=(e.clientY-r.top)*500/r.height;return[Math.floor((mx-view.x)/view.z),Math.floor((my-view.y)/view.z)]}
function draw(){
  const g=ctx(),a=pts[0],b=pts[pts.length-1];g.putImageData(base,0,0);g.save();
  g.strokeStyle=g.fillStyle=$('col').value;g.lineCap=g.lineJoin='round';
  g.lineWidth=+$('size').value*(tool==='era'||tool==='marker'?3:1);
  if(tool==='move'||tool==='turn'||tool==='scale'){const t=make(),dx=b[0]-a[0];t.getContext('2d').putImageData(base,0,0);g.clearRect(0,0,800,500);g.translate(400,250);
    if(tool==='move')g.translate(dx,b[1]-a[1]);else if(tool==='turn')g.rotate(dx/150);else{const k=Math.max(.1,1+dx/300);g.scale(k,k)}
    g.drawImage(t,-400,-250);g.restore();show();return}
  if(tool==='spray'){const r=+$('size').value*2+6;pts.forEach((p,j)=>{for(let k=0;k<12;k++){const q=r*((j*5+k*7)%13)/13,n=j*7+k*2.4;g.fillRect(p[0]+Math.cos(n)*q,p[1]+Math.sin(n)*q,2,2)}});g.restore();show();return}
  if(tool==='marker')g.globalAlpha=.45;
  if(tool==='era')g.globalCompositeOperation='destination-out';
  g.beginPath();
  if(tool==='rect')g.rect(a[0],a[1],b[0]-a[0],b[1]-a[1]);
  else if(tool==='oval')g.ellipse((a[0]+b[0])/2,(a[1]+b[1])/2,Math.abs(b[0]-a[0])/2,Math.abs(b[1]-a[1])/2,0,0,7);
  else{g.moveTo(...a);(tool==='line'?[b]:pts).forEach(p=>g.lineTo(...p))}
  if($('solid').checked&&(tool==='rect'||tool==='oval'))g.fill();else g.stroke();
  g.restore();show();
}
function flood([sx,sy]){
  const img=snap(),d=img.data,h=$('col').value,n=[1,3,5].map(k=>parseInt(h.substr(k,2),16)).concat(255);
  const s=(sy*800+sx)*4,o=[d[s],d[s+1],d[s+2],d[s+3]],seen=new Uint8Array(400000),q=[sy*800+sx];
  while(q.length){const p=q.pop();if(seen[p])continue;seen[p]=1;const k=p*4;
    if(o.some((v,j)=>Math.abs(d[k+j]-v)>60))continue;
    d.set(n,k);const px=p%800;
    if(px)q.push(p-1);if(px<799)q.push(p+1);if(p>=800)q.push(p-800);if(p<399200)q.push(p+800)}
  ctx().putImageData(img,0,0);
}
c.onpointerdown=e=>{
  if(e.button!==0)return;
  stop();const p=pos(e);
  if(p[0]<0||p[1]<0||p[0]>799||p[1]>499)return;
  if(tool==='pick'){const d=ctx().getImageData(p[0],p[1],1,1).data;paint(d[3]?'#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join(''):'#ffffff');return}
  remember();if(tool==='fill'){flood(p);changed();return}
  c.setPointerCapture(e.pointerId);base=snap();pts=[p,p];draw();
};
c.onpointermove=e=>{if(pts){pts.push(pos(e));draw()}};
c.onpointerup=c.onpointercancel=()=>{if(pts){pts=null;changed()}};
