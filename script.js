
const c=document.getElementById('matrix');
const x=c.getContext('2d');
c.width=innerWidth;c.height=innerHeight;
const chars='01CYBER';
const fs=14, cols=c.width/fs, drops=Array(Math.floor(cols)).fill(1);
setInterval(()=>{
x.fillStyle='rgba(0,0,0,.05)';x.fillRect(0,0,c.width,c.height);
x.fillStyle='#00ff66';
for(let i=0;i<drops.length;i++){x.fillText(chars[Math.floor(Math.random()*chars.length)],i*fs,drops[i]*fs);drops[i]++;}
},40);
