const $=id=>document.getElementById(id),c=$('c'),x=c.getContext('2d',{willReadFrequently:true});
const make=src=>{const f=document.createElement('canvas');f.width=800;f.height=500;f.undo=[];f.redo=[];const g=f.getContext('2d',{willReadFrequently:true});if(src)g.drawImage(src,0,0);return f};
