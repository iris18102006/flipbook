const W=48,auds=new Map();let clips=[],sel=null;
function aud(k){let a=auds.get(k);if(!a){a=new Audio(k.url);auds.set(k,a)}a.volume=k.vol;return a}
function ring(k){const a=aud(k);a.currentTime=k.cut;a.play().catch(()=>{})}
function hit(){clips.forEach(k=>{if(k.at===i)ring(k)})}
function quiet(){auds.forEach(a=>a.pause())}
function stop(){quiet();if(timer){clearInterval(timer);timer=null;$('play').textContent='Play';refresh()}}
function keep(){clearTimeout(keep.t);keep.t=setTimeout(async()=>{try{(await db).transaction('s','readwrite').objectStore('s').put(clips,'c')}catch(e){}},300)}
function side(){$('sn').textContent=sel?sel.name+', starts on frame '+(sel.at+1):'Click a sound on the track';if(sel){$('vol').value=sel.vol;$('cut').max=Math.max(0,sel.len-.1);$('cut').value=sel.cut}}
function lane(){
  const L=$('lane');L.style.width=frames.length*W+'px';L.style.height=Math.max(1,clips.length)*30+20+'px';
  L.replaceChildren(...frames.map((f,n)=>{const m=document.createElement('span');m.className='tick'+(n===i?' now':'');m.style.left=n*W+'px';m.textContent=n+1;return m}),
  ...clips.map((k,r)=>{k.at=Math.min(k.at,frames.length-1);const d=document.createElement('div');d.className='clip'+(k===sel?' on':'');d.textContent=k.name;
    d.style.cssText='left:'+k.at*W+'px;top:'+(20+r*30)+'px;width:'+Math.max(W,(k.len-k.cut)*$('fps').value*W)+'px';
    d.onpointerdown=e=>{stop();sel=k;const x0=e.clientX,a0=k.at;d.setPointerCapture(e.pointerId);d.classList.add('on');side();
      d.onpointermove=m=>{k.at=Math.max(0,Math.min(frames.length-1,a0+Math.round((m.clientX-x0)/W)));d.style.left=k.at*W+'px';side()};
      d.onpointerup=d.onpointercancel=()=>{d.onpointermove=null;lane();keep()}};
    return d}));
  side();
}
function play(){if(timer)return stop();i=0;timer=setInterval(()=>{i=(i+1)%frames.length;if(!i)quiet();show();mark();hit()},1000/$('fps').value);$('play').textContent='Stop';show();mark();hit()}
function mark(){document.querySelectorAll('.tick').forEach((t,n)=>t.classList.toggle('now',n===i))}
function insert(src){stop();const f=make(src);if(src&&src.pics)f.pics=src.pics.map(p=>({...p}));frames.splice(++i,0,f);changed()}
