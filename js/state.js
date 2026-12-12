const $=id=>document.getElementById(id),c=$('c'),x=c.getContext('2d',{willReadFrequently:true});
const make=src=>{const f=document.createElement('canvas');f.width=800;f.height=500;f.undo=[];f.redo=[];f.pics=[];const g=f.getContext('2d',{willReadFrequently:true});if(src)g.drawImage(src,0,0);return f};
const ctx=()=>frames[i].getContext('2d'),snap=()=>ctx().getImageData(0,0,800,500);
let frames=[make()],i=0,tool='pen',onion=true,timer=null,pts=null,base,saveT;
const view={z:1,x:0,y:0};
