
const fs = require("fs");
const path = require("path");

const root = __dirname;
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const write = (p, s) => fs.writeFileSync(path.join(root, p), s, "utf8");

console.log("\nSPARSH PORTFOLIO — COMPANY REDESIGN\n");

const css = `
/* =====================================================
   SPARSH — DARK EDITORIAL COMPANY DESIGN
   ===================================================== */
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');

:root {
 --bg:#090a09;
 --panel:#111310;
 --panel2:#171a15;
 --line:rgba(225,255,190,.13);
 --text:#f4f5ed;
 --muted:#a2a79b;
 --blue:#c6ff3d;
 --cyan:#c6ff3d;
 --green:#c6ff3d;
 --radius:5px;
 --shadow:0 25px 80px rgba(0,0,0,.38);
 --lime:#c6ff3d;
}

*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{
 background:#090a09!important;
 color:#f4f5ed!important;
 font-family:'DM Sans',sans-serif;
 overflow-x:hidden;
}
body::before{
 content:"";
 position:fixed;
 inset:0;
 pointer-events:none;
 z-index:0;
 opacity:.15;
 background-image:
 linear-gradient(rgba(198,255,61,.12) 1px,transparent 1px),
 linear-gradient(90deg,rgba(198,255,61,.12) 1px,transparent 1px);
 background-size:65px 65px;
 mask-image:linear-gradient(to bottom,black,transparent 90%);
}
body>*{position:relative;z-index:1}
a{transition:color .25s ease}
.container{width:min(1240px,calc(100% - 48px))}
.topbar{
 background:rgba(9,10,9,.88)!important;
 border-bottom:1px solid var(--line)!important;
 backdrop-filter:blur(20px);
}
.nav{height:84px}
.brand{font-family:'Space Grotesk',sans-serif;letter-spacing:-1px}
.brand-mark{
 border-radius:4px!important;
 background:var(--lime)!important;
 color:#090a09!important;
 box-shadow:0 0 30px #c6ff3d33!important;
}
.brand small{color:#a6ad9b!important}
.navlinks a{color:#aeb1a7!important;border-radius:3px}
.navlinks a:hover,.navlinks a.active{
 background:#c6ff3d12!important;color:var(--lime)!important;
}
.btn{
 border-radius:3px!important;
 letter-spacing:.01em;
 font-weight:700;
}
.btn-primary{
 background:var(--lime)!important;
 color:#10120b!important;
 box-shadow:0 0 25px #c6ff3d20!important;
}
.btn-primary:hover{
 box-shadow:0 0 35px #c6ff3d50!important;
 transform:translateY(-3px);
}
.btn-ghost{
 border:1px solid #ffffff28!important;
 background:#ffffff06!important;
 color:#f4f5ed!important;
}
.eyebrow{
 border-radius:3px!important;
 border-color:#c6ff3d50!important;
 background:#c6ff3d0d!important;
 color:var(--lime)!important;
 letter-spacing:.15em;
}
.dot{background:var(--lime)!important;box-shadow:0 0 14px var(--lime)!important}
h1,h2,h3,h4{
 font-family:'Space Grotesk',sans-serif!important;
 letter-spacing:-.055em!important;
}
h1{font-size:clamp(48px,7.5vw,100px)!important;line-height:.99!important}
h2{font-size:clamp(34px,5vw,60px)!important;line-height:1.04!important}
h3{font-size:23px!important}
.gradient-text{
 background:linear-gradient(100deg,#f5f5ed 5%,#c6ff3d 85%)!important;
 -webkit-background-clip:text!important;
 background-clip:text!important;
 color:transparent!important;
}
.hero{padding:125px 0 100px!important}
.hero-grid{gap:70px!important}
.hero-copy p{
 color:#aeb1a7!important;
 font-size:18px!important;
 line-height:1.85!important;
 max-width:620px;
}
.hero-art{
 min-height:390px!important;
 border:1px solid var(--line);
 background:linear-gradient(145deg,#151912,#0d0f0b)!important;
 overflow:hidden;
}
.hero-art .orb{
 background:#c6ff3d!important;
 opacity:.15;
 filter:blur(65px);
}
.hero-art .orbit{border-color:#c6ff3d35!important}
.code-window{
 background:#0b0d09!important;
 border:1px solid #c6ff3d40!important;
 box-shadow:0 20px 70px #000!important;
}
.code-line{background:#c6ff3d!important;opacity:.7}
.float-tag{
 background:#c6ff3d!important;
 color:#10120b!important;
 border-radius:2px!important;
 font-weight:800;
}
.tag{
 border-radius:2px!important;
 background:#ffffff08!important;
 border-color:#ffffff20!important;
}
.section{padding-top:100px!important;padding-bottom:100px!important}
.section-head{margin-bottom:42px!important}
.section-head p{color:#aeb1a7!important;line-height:1.8}
.grid{gap:18px!important}
.card{
 background:linear-gradient(145deg,#151812,#10120e)!important;
 border:1px solid var(--line)!important;
 border-radius:4px!important;
 box-shadow:none!important;
 padding:30px!important;
 transition:transform .3s,border-color .3s,background .3s!important;
}
.card:hover{
 transform:translateY(-7px)!important;
 border-color:#c6ff3d80!important;
 background:#191d14!important;
}
.card p,.project-body p{color:#a8ada1!important;line-height:1.8}
.card-icon{
 color:var(--lime)!important;
 background:#c6ff3d12!important;
 border-radius:3px!important;
}
.project-visual{
 border-radius:2px!important;
 min-height:180px;
 position:relative;
 overflow:hidden;
}
.project-visual span{
 font-family:'Space Grotesk',sans-serif;
 font-size:60px!important;
 font-weight:700;
 letter-spacing:-5px;
}
.project-body{padding-top:22px!important}
.meta{color:var(--lime)!important;letter-spacing:.12em;text-transform:uppercase}
.offer,.cta-panel{
 background:#141811!important;
 border:1px solid #c6ff3d35!important;
 border-radius:4px!important;
 box-shadow:none!important;
}
.offer strong{color:var(--lime)!important}
.page-hero{padding:110px 0 65px!important}
.page-hero p{max-width:750px;line-height:1.85;color:#aeb1a7}
.form-wrap{
 background:#131610!important;
 border:1px solid var(--line)!important;
 border-radius:4px!important;
}
input,textarea,select{
 background:#090b08!important;
 color:#f4f5ed!important;
 border:1px solid #ffffff24!important;
 border-radius:3px!important;
}
input:focus,textarea:focus,select:focus{
 outline:1px solid var(--lime)!important;
 border-color:var(--lime)!important;
}
label{color:#d9ddcf!important}
.footer{
 background:#080907!important;
 border-top:1px solid var(--line)!important;
}
.footer p,.footer a{color:#a5aa9d!important}
.footer a:hover{color:var(--lime)!important}
.copyright{border-top-color:var(--line)!important}
.feature{border-color:var(--line)!important}
.check{color:var(--lime)!important}
.notice{border-radius:3px!important}
.small{color:#92988a!important}
#signal-grid{
 position:fixed;
 inset:0;
 width:100%;
 height:100%;
 z-index:0;
 pointer-events:none;
 opacity:.7;
}
main,header,footer{position:relative;z-index:1}
@media(max-width:850px){
 .hero{padding:85px 0 60px!important}
 .hero-grid{grid-template-columns:1fr!important;gap:40px!important}
 .hero-art{min-height:270px!important}
 .section{padding-top:70px!important;padding-bottom:70px!important}
 .nav{height:72px}
 .container{width:min(100% - 32px,1240px)}
}
@media(max-width:600px){
 h1{font-size:clamp(43px,13vw,65px)!important}
 h2{font-size:36px!important}
 .hero-copy p{font-size:16px!important}
 .card{padding:23px!important}
 .nav-actions .btn{display:none}
 .page-hero{padding:75px 0 45px!important}
}
@media(prefers-reduced-motion:reduce){
 *,*::before,*::after{
  animation-duration:.01ms!important;
  animation-iteration-count:1!important;
  scroll-behavior:auto!important;
  transition-duration:.01ms!important;
 }
 #signal-grid{display:none}
}
`;

write("css/company-redesign.css", css);

const animation = `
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
`;
write("js/kinetic-grid.js", animation);

const projectCards = `
<article class="card project-card">
<div class="project-visual" style="background:linear-gradient(135deg,#252b19,#647d28)"><span>PT</span></div>
<div class="project-body"><span class="meta">Productivity · Web tools</span><h3>ProTools</h3>
<p>A multi-utility web platform bringing practical browser-based tools into one organised experience.</p>
<div class="project-actions"><a class="btn btn-primary btn-small" href="https://protools150.onrender.com" target="_blank" rel="noopener noreferrer">Visit platform ↗</a></div></div></article>
<article class="card project-card">
<div class="project-visual" style="background:linear-gradient(135deg,#30251c,#9b6b37)"><span>JC</span></div>
<div class="project-body"><span class="meta">Business · E-commerce</span><h3>Jaju Cement Suppliers</h3>
<p>A business website for construction materials, product discovery, price enquiries and customer communication.</p>
<div class="project-actions"><a class="btn btn-primary btn-small" href="https://jsc-77.onrender.com" target="_blank" rel="noopener noreferrer">Visit website ↗</a></div></div></article>
<article class="card project-card">
<div class="project-visual" style="background:linear-gradient(135deg,#202c37,#476b7c)"><span>BP</span></div>
<div class="project-body"><span class="meta">Education · Learning</span><h3>Board Prep</h3>
<p>An educational platform designed to support structured board-exam preparation and learning.</p>
<div class="project-actions"><a class="btn btn-primary btn-small" href="https://boards-prep-1cm1.onrender.com" target="_blank" rel="noopener noreferrer">Visit platform ↗</a></div></div></article>
`;

let projects = read("projects.html");
if (!projects.includes("https://protools150.onrender.com")) {
 const marker = "</article></div></div></section></main>";
 if (!projects.includes(marker)) {
  throw new Error("Projects grid marker not found. No project page changes made.");
 }
 projects = projects.replace(marker, "</article>" + projectCards + "</div></div></section></main>");
 write("projects.html", projects);
 console.log("Updated projects page with 3 additional live projects.");
}

const replacements = {
 "We turn ambitious ideas into ":"We engineer digital experiences that ",
 "digital products.":"move businesses forward.",
 "Sparsh Portfolio designs and develops modern websites, e-commerce experiences and custom web applications that help businesses move forward.":"We partner with ambitious businesses to plan, design and build reliable websites, digital platforms and custom web applications. From the first conversation to launch and beyond, our focus is on useful technology, thoughtful design and measurable business value.",
 "Engineering for the real world.":"Technology built around real business needs.",
 "From a focused business website to a connected web platform, we bring design, engineering and practical problem-solving together.":"We combine strategy, interface design and full-stack engineering to turn complex requirements into clear, dependable digital experiences.",
 "Let's build something ":"Let's create something ",
 "meaningful.":"built to matter."
};

for (const file of ["index.html","about.html","services.html"]) {
 let html=read(file);
 for (const [a,b] of Object.entries(replacements)) html=html.replace(a,b);
 if (file==="about.html") {
  html=html.replace(
   /<p>.*?<\/p>/,
   "<p>We are a digital development studio focused on building practical, well-crafted web experiences. Our work brings together interface design, frontend engineering and backend development to help organisations communicate better, serve customers and streamline digital workflows.</p>"
  );
 }
 write(file,html);
 console.log("Improved company messaging:",file);
}

const htmlFiles = [];
function walk(dir) {
 for (const item of fs.readdirSync(dir,{withFileTypes:true})) {
  const full=path.join(dir,item.name);
  if(item.isDirectory()) {
   if([".git","node_modules"].includes(item.name)) continue;
   walk(full);
  } else if(item.name.endsWith(".html")) htmlFiles.push(full);
 }
}
walk(root);

for(const file of htmlFiles){
 let html=fs.readFileSync(file,"utf8");
 if(!html.includes("company-redesign.css") && html.includes("</head>")){
  html=html.replace("</head>",'<link rel="stylesheet" href="/css/company-redesign.css"></head>');
 }
 if(!html.includes("kinetic-grid.js") && html.includes("</body>")){
  html=html.replace("</body>",'<script src="/js/kinetic-grid.js" defer></script></body>');
 }
 fs.writeFileSync(file,html,"utf8");
}

console.log("Added the new design system and animation to",htmlFiles.length,"HTML pages.");
console.log("\nDONE. Existing backend, API config and application scripts were preserved.");
console.log("Review the changes locally, then commit and push to GitHub.\n");
