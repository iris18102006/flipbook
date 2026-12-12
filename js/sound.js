const W=48,auds=new Map();let clips=[],sel=null;
function aud(k){let a=auds.get(k);if(!a){a=new Audio(k.url);auds.set(k,a)}a.volume=k.vol;return a}
