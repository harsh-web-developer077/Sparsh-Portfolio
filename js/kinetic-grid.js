
(() => {
 if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 const canvas=document.createElement("canvas");
 canvas.id="signal-grid";
 document.body.prepend(canvas);
 const ctx=canvas.getContext("2d",{alpha:true});
 if(!ctx)return;
 let w=0,h=0,dpr=1,frame=0,raf=0;
 const spacing=65;
 function resize(){
  dpr=Math.min(window.devicePixelRatio||1,1.5);
  w=window.innerWidth;h=window.innerHeight;
  canvas.width=w*dpr;canvas.height=h*dpr;
  canvas.style.width=w+"px";canvas.style.height=h+"px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
 }
 function draw(){
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle="rgba(198,255,61,.10)";
  ctx.lineWidth=1;
  for(let x=0;x<w;x+=spacing){
   ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();
  }
  for(let y=0;y<h;y+=spacing){
   ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();
  }
  const y=(frame*1.1)%(h+180)-90;
  const grad=ctx.createLinearGradient(0,y-35,0,y+35);
  grad.addColorStop(0,"rgba(198,255,61,0)");
  grad.addColorStop(.5,"rgba(198,255,61,.16)");
  grad.addColorStop(1,"rgba(198,255,61,0)");
  ctx.fillStyle=grad;ctx.fillRect(0,y-35,w,70);
  ctx.strokeStyle="rgba(198,255,61,.65)";
  ctx.shadowColor="#c6ff3d";ctx.shadowBlur=13;
  ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();
  ctx.shadowBlur=0;
  const pulse=(Math.sin(frame*.035)+1)/2;
  for(let x=spacing;x<w;x+=spacing*3){
   ctx.beginPath();
   ctx.arc(x,y+Math.sin(x*.02+frame*.02)*12,2+pulse*1.4,0,Math.PI*2);
   ctx.fillStyle="rgba(198,255,61,"+(.25+pulse*.55)+")";
   ctx.fill();
  }
  frame++;
  raf=requestAnimationFrame(draw);
 }
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden)cancelAnimationFrame(raf);
  else draw();
 });
 window.addEventListener("resize",resize,{passive:true});
 resize();draw();
})();
