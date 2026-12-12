$('undo').onclick=()=>swap('undo','redo');$('redo').onclick=()=>swap('redo','undo');
$('clear').onclick=()=>{stop();remember();ctx().clearRect(0,0,800,500);frames[i].pics=[];changed()};
$('onion').onclick=()=>{onion=!onion;$('onion').setAttribute('aria-pressed',onion);show()};
$('size').oninput=e=>$('sv').textContent=e.target.value;
$('col').oninput=e=>paint(e.target.value);
$('play').onclick=play;$('fps').oninput=e=>{$('fv').textContent=e.target.value+' fps';lane();if(timer){stop();play()}};
$('add').onclick=()=>insert();$('dup').onclick=()=>insert(frames[i]);
$('del').onclick=()=>{stop();if(frames.length>1){frames.splice(i,1);i=Math.max(0,i-1)}else frames=[make()];changed()};
$('load').onclick=()=>$('file').click();
function addClip(name,url,at){const k={name,url,at,vol:1,cut:0,len:1},a=new Audio(url);clips.push(k);sel=k;a.onloadedmetadata=()=>{if(isFinite(a.duration))k.len=a.duration;lane();keep()};lane();keep()}
$('file').onchange=e=>{const a=e.target.files[0];if(!a)return;const r=new FileReader;r.onload=()=>{stop();addClip(a.name,r.result,i)};r.readAsDataURL(a);e.target.value=''};
$('hear').onclick=()=>{stop();if(sel)ring(sel)};
$('mute').onclick=()=>{stop();clips=clips.filter(k=>k!==sel);auds.delete(sel);sel=null;lane();keep()};
$('vol').oninput=e=>{if(sel){sel.vol=+e.target.value;aud(sel);keep()}};
$('cut').oninput=e=>{if(sel){stop();sel.cut=+e.target.value;lane();keep()}};
onkeydown=e=>{const k=e.key.toLowerCase();if(e.target.tagName==='INPUT'&&e.target.type!=='range')return;
  if(e.ctrlKey||e.metaKey){if(k==='z'){e.preventDefault();e.shiftKey?swap('redo','undo'):swap('undo','redo')}return}
  const t=TOOLS.find(t=>t[2].toLowerCase()===k);if(t)setTool(t[0]);
  else if(k===' '){e.preventDefault();play()}
  else if(k==='arrowleft'||k==='arrowright'){e.preventDefault();stop();i=(i+(k==='arrowleft'?-1:1)+frames.length)%frames.length;refresh()}};
setTool('pen');paint('#222325');refresh();
const img=u=>new Promise((ok,no)=>{const m=new Image;m.onload=()=>ok(make(m));m.onerror=no;m.src=u});
(async()=>{try{const d=await db,s=await new Promise(ok=>{const r=d.transaction('s').objectStore('s').get('a');r.onsuccess=()=>ok(r.result)});
if(s&&s.length){frames=await Promise.all(s.map(async o=>{const f=await img(o.img);f.pics=await Promise.all((o.pics||[]).map(async p=>{const m=new Image;await new Promise(ok=>{m.onload=m.onerror=ok;m.src=p.src});return{...p,img:m}}));return f}));i=0;refresh()}
const c2=await new Promise(ok=>{const r=d.transaction('s').objectStore('s').get('c');r.onsuccess=()=>ok(r.result)});
if(c2){clips=c2;lane()}else if(s)s.forEach((o,n)=>o.snd&&addClip(o.snd.name,o.snd.url,n));}catch(e){}})();
