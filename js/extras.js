// click sounds
let muted=false,ui=null,lastBtn=null;
try{muted=localStorage.getItem('flipMute')==='1'}catch(e){}
function blip(freq,vol,len){
  if(muted||!ui||ui.state!=='running')return;
  const o=ui.createOscillator(),g=ui.createGain(),t=ui.currentTime;
  o.type='triangle';o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(freq/2,t+len);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);
  o.connect(g).connect(ui.destination);o.start(t);o.stop(t+len);
}
addEventListener('pointerdown',e=>{ui=ui||new AudioContext();ui.resume().then(()=>{if(e.target.closest('button'))blip(620,.18,.09)})},true);
addEventListener('pointerover',e=>{const b=e.target.closest('button');if(b&&b!==lastBtn)blip(1300,.05,.04);lastBtn=b});
function headerButton(d,label){
  const b=document.createElement('button');
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg><span></span>';
  b.lastChild.textContent=label;document.querySelector('header').append(b);return b;
}
const muteBtn=headerButton('M4 9h4l5-4v14l-5-4H4zM17 8q4 4 0 8',muted?'Clicks off':'Clicks on');
muteBtn.onclick=()=>{muted=!muted;muteBtn.lastChild.textContent=muted?'Clicks off':'Clicks on';try{localStorage.setItem('flipMute',muted?'1':'0')}catch(e){}};

// video export
const dlReady=window.claude&&window.claude.use?window.claude.use('downloads'):Promise.resolve(null);
const vidBtn=headerButton('M12 3v12M7 10l5 5 5-5M4 21h16','Download video');
async function saveFile(name,blob){
  const d=await dlReady;
  if(d)return d.save({filename:name,data:blob});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
async function exportVideo(){
  stop();
  const out=document.createElement('canvas');out.width=800;out.height=500;
  const g=out.getContext('2d'),fps=+$('fps').value,loop=frames.length/fps;
  const loops=Math.max(1,Math.ceil(3/loop)),ac=new AudioContext(),dest=ac.createMediaStreamDestination();
  await ac.resume();
  const sounds=await Promise.all(clips.map(async k=>{try{
    const bytes=Uint8Array.from(atob(k.url.split(',')[1]),c=>c.charCodeAt(0));
    return{k,buf:await ac.decodeAudioData(bytes.buffer)}}catch(e){return null}}));
  const draw=n=>{g.fillStyle='#fff';g.fillRect(0,0,800,500);g.drawImage(frames[n],0,0)};
  draw(0);
  const stream=out.captureStream(30);
  if(clips.length)stream.addTrack(dest.stream.getAudioTracks()[0]);
  const type=['video/mp4','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  const rec=new MediaRecorder(stream,{mimeType:type}),data=[];
  rec.ondataavailable=e=>data.push(e.data);
  const done=new Promise(ok=>rec.onstop=ok);
  rec.start();const t0=ac.currentTime+.05;
  for(let n=0;n<loops;n++)sounds.forEach(s=>{if(!s)return;
    const src=ac.createBufferSource(),gain=ac.createGain();src.buffer=s.buf;gain.gain.value=s.k.vol;
    src.connect(gain).connect(dest);src.start(t0+n*loop+s.k.at/fps,s.k.cut);src.stop(t0+(n+1)*loop)});
  await new Promise(ok=>{const timer=setInterval(()=>{const t=ac.currentTime-t0;
    if(t>=loops*loop){clearInterval(timer);ok();return}
    draw(Math.floor(Math.max(0,t)*fps)%frames.length)},15)});
  rec.stop();await done;ac.close();
  await saveFile('flipbook.'+(type.includes('mp4')?'mp4':'webm'),new Blob(data,{type}));
}
vidBtn.onclick=async()=>{
  vidBtn.disabled=true;vidBtn.lastChild.textContent='Recording…';
  try{await exportVideo();vidBtn.lastChild.textContent='Download video'}
  catch(e){vidBtn.lastChild.textContent='Export failed, try again'}
  vidBtn.disabled=false;
};
