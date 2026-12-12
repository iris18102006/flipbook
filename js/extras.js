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

