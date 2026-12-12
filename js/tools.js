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
['scale','Resize drawing (drag sideways)','S','M4 14v6h6M20 10V4h-6M4 20l16-16']];
[2,5,10,18,30,50].forEach(n=>{const b=document.createElement('button'),d=Math.min(26,n/2+4);b.setAttribute('aria-label','Size '+n);b.innerHTML='<i style="width:'+d+'px;height:'+d+'px"></i>';b.onclick=()=>{$('size').value=n;$('sv').textContent=n};$('dots').append(b)});
function setTool(t){tool=t;[...$('tools').children].forEach(b=>b.setAttribute('aria-pressed',b.id===t))}
