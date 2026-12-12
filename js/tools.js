const TOOLS=[
['pen','Pen','B','M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3'],
['marker','Marker','M','M9 15l-3-3 9-9 6 6-9 9zM6 12l-2 6 2 2 6-2M3 22h9'],
['era','Eraser','E','M8 20l-5-5L14 4l7 7-9 9zM8 10l7 7M8 20h13'],
['fill','Fill','F','M11 3l8 8-7 7-8-8zM4 10h15M20 15c3 4 0 6-1 4 0-1 1-3 1-4'],
['line','Line','L','M5 19L19 5'],
['rect','Rectangle','R','M4 6h16v12H4z'],
['oval','Ellipse','O','M3 12a9 7 0 1 0 18 0a9 7 0 1 0-18 0'],
['pick','Eyedropper','I','M4 20v-3L14 7l3 3L7 20zM13 5l6 6M15 7l3-4 3 3-4 3'],
['spray','Spray','A','M7 10h8v11H7zM9 10V6h4v4M17 4h.01M20 7h.01M20 3h.01'],
['move','Move drawing','V','M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3'],
['turn','Rotate drawing (drag sideways)','T','M20 12a8 8 0 1 1-3-6M17 2v4h-4'],
['scale','Resize drawing (drag sideways)','S','M4 14v6h6M20 10V4h-6M4 20l16-16'],
['pic','Edit pictures: select, move, resize, rotate','P','M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M16 9h.01']];
[2,5,10,18,30,50].forEach(n=>{const b=document.createElement('button'),d=Math.min(26,n/2+4);b.setAttribute('aria-label','Size '+n);b.innerHTML='<i style="width:'+d+'px;height:'+d+'px"></i>';b.onclick=()=>{$('size').value=n;$('sv').textContent=n};$('dots').append(b)});
function setTool(t){tool=t;[...$('tools').children].forEach(b=>b.setAttribute('aria-pressed',b.id===t));if(typeof toolChanged==='function')toolChanged()}
TOOLS.forEach(([id,name,key,d])=>{const b=document.createElement('button');b.id=id;b.dataset.tip=name+' ('+key+')';b.setAttribute('aria-label',name);b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>';b.onclick=()=>setTool(id);$('tools').append(b)});
const ART={pic:['#ff9fd0','M2 4h20v16H2zM2 17l6-6 4 4 4-4 6 6M16 9h2'],pen:['#ffd23f','M3 21l2-6L16 4l4 4L9 19zM5 15l4 4M14 6l4 4'],marker:['#7be04f','M7 13l8-10 6 5-8 10zM7 13l6 5-3 3H5l-1-2zM3 23h12'],era:['#ff8fb0','M3 15L13 5l8 8-7 7H8zM8 10l8 8M8 20h13'],fill:['#4fb6ff','M11 4l8 8-8 8-8-8zM3 12h16M11 4L8 2M20 15q4 6 0 6t0-6'],line:['#ffb14a','M3 18L18 3l3 3L6 21zM8 13l2 2M12 9l2 2'],rect:['#b58cff','M3 6l18-1-1 14-16 1z'],oval:['#5fe0c0','M3 12c0-10 19-9 18 0s-18 10-18 0z'],pick:['#c9b6ff','M3 21v-4L13 7l4 4L7 21zM12 4l8 8M15 6l3-4q4 0 4 4l-4 3'],spray:['#ff6b5c','M6 10h10v12H6zM8 10V6h6v4M9 14h4v4H9zM17 4h1M20 6h1M20 2h1'],move:['#6fd3ff','M12 1l4 5h-3v5h5V8l5 4-5 4v-3h-5v5h3l-4 5-4-5h3v-5H6v3l-5-4 5-4v3h5V6H8z'],turn:['#9be15d','M12 3a9 9 0 1 0 9 10h-4a5 5 0 1 1-5-6v3l7-5-7-5z'],scale:['#ffc94a','M14 3h7v7l-2.500-2.500-9 9L12 19H5v-7l2.500 2.500 9-9z']};
[...$('tools').children].forEach(b=>{const [f,d]=ART[b.id];b.style.setProperty('--f',f);b.querySelector('path').setAttribute('d',d)});
function paint(v){$('col').value=v;if(tool==='era'||tool==='pick')setTool('pen');[...$('sw').children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===v))}
['#222325','#ffffff','#8b8d91','#7a4a2b','#c8372d','#e8772e','#f2c230','#4a9b4f','#1f8a8a','#2563c9','#6b4bb5','#d9668f'].forEach(v=>{const b=document.createElement('button');b.dataset.c=v;b.style.background=v;b.setAttribute('aria-label','Color '+v);b.onclick=()=>paint(v);$('sw').append(b)});
