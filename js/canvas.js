function show(){x.clearRect(0,0,800,500);if(onion&&!timer&&i>0){x.globalAlpha=.2;x.drawImage(frames[i-1],0,0);x.globalAlpha=1}x.drawImage(frames[i],0,0)}
function refresh(){show();$('strip').replaceChildren(...frames.map((f,n)=>{const b=document.createElement('button'),t=document.createElement('canvas');t.width=160;t.height=100;t.getContext('2d').drawImage(f,0,0,160,100);b.setAttribute('aria-pressed',n===i);b.append(t,(n+1));b.onclick=()=>{stop();i=n;refresh()};return b}));lane()}
const db=new Promise((ok,no)=>{const r=indexedDB.open('flip',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=no});db.catch(()=>{});
function changed(){refresh();clearTimeout(saveT);saveT=setTimeout(async()=>{try{(await db).transaction('s','readwrite').objectStore('s').put(frames.map(f=>({img:f.toDataURL()})),'a')}catch(e){}},500)}
function remember(){const f=frames[i];f.undo.push(snap());if(f.undo.length>20)f.undo.shift();f.redo=[]}
function swap(from,to){stop();const f=frames[i],d=f[from].pop();if(d){f[to].push(snap());ctx().putImageData(d,0,0);changed()}}
function pos(e){const r=c.getBoundingClientRect();return[Math.floor((e.clientX-r.left)*800/r.width),Math.floor((e.clientY-r.top)*500/r.height)]}
function draw(){
  const g=ctx(),a=pts[0],b=pts[pts.length-1];g.putImageData(base,0,0);g.save();
  g.strokeStyle=g.fillStyle=$('col').value;g.lineCap=g.lineJoin='round';
  g.lineWidth=+$('size').value*(tool==='era'||tool==='marker'?3:1);
  if(tool==='move'||tool==='turn'||tool==='scale'){const t=make(),dx=b[0]-a[0];t.getContext('2d').putImageData(base,0,0);g.clearRect(0,0,800,500);g.translate(400,250);
