const W=48,auds=new Map();let clips=[],sel=null;
function aud(k){let a=auds.get(k);if(!a){a=new Audio(k.url);auds.set(k,a)}a.volume=k.vol;return a}
function ring(k){const a=aud(k);a.currentTime=k.cut;a.play().catch(()=>{})}
function hit(){clips.forEach(k=>{if(k.at===i)ring(k)})}
function quiet(){auds.forEach(a=>a.pause())}
function stop(){quiet();if(timer){clearInterval(timer);timer=null;$('play').textContent='Play';refresh()}}
function keep(){clearTimeout(keep.t);keep.t=setTimeout(async()=>{try{(await db).transaction('s','readwrite').objectStore('s').put(clips,'c')}catch(e){}},300)}
