$('undo').onclick=()=>swap('undo','redo');$('redo').onclick=()=>swap('redo','undo');
$('clear').onclick=()=>{stop();remember();ctx().clearRect(0,0,800,500);changed()};
$('onion').onclick=()=>{onion=!onion;$('onion').setAttribute('aria-pressed',onion);show()};
$('size').oninput=e=>$('sv').textContent=e.target.value;
$('col').oninput=e=>paint(e.target.value);
