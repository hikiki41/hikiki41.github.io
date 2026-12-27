(() => {
const d=window.PORTFOLIO, preview=document.body.dataset.preview==="true";
const pages=["Home","About","Projects","Contact"];
const file={Home:"index.html",About:"about.html",Projects:"projects.html",Contact:"contact.html"};
const href=p=>preview?"#"+p.toLowerCase():file[p];
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const a=(url,txt,cls="")=>'<a class="'+cls+'" href="'+esc(url)+'">'+esc(txt)+'</a>';
const chip=t=>'<span class="chip">'+esc(t)+'</span>';
const pet=(type)=>'<canvas class="pixel" width="32" height="32" data-pet="'+type+'" role="img" aria-label="'+(type==="dog"?"Illustrative pixel Chihuahua":"Illustrative pixel Abyssinian cat")+'"></canvas>';
const icons={cloud:"☁",chart:"↗",spark:"✧",globe:"◎",paw:"♥",game:"✚"};
function render(page) {
  document.title=d.name+" · "+page;
  document.getElementById("nav").innerHTML='<a href="'+href("Home")+'" class="brand"><span>♡</span> '+esc(d.name)+'</a><nav class="navlinks" aria-label="Main navigation">'+pages.map(p=>'<a href="'+href(p)+'" class="'+(page===p?"active":"")+'" '+(page===p?'aria-current="page"':'')+'>'+p+'</a>').join("")+'</nav><a class="menu-email" href="mailto:'+esc(d.email)+'">Say hello ↗</a>';
  const main=document.getElementById("main");
  if(page==="Home") main.innerHTML='<section class="hero"><div><div class="eyebrow">Hello, world ♡</div><h1>Hi, I’m<br><em>'+esc(d.name)+'.</em></h1><a class="email" href="mailto:'+esc(d.email)+'">✉ '+esc(d.email)+'</a><p class="intro">'+esc(d.intro)+'</p>'+(d.homeParagraph?'<p class="bodycopy">'+esc(d.homeParagraph)+'</p>':'')+'<div class="actions">'+a(href("Projects"),"Explore my work ↗","btn")+a(href("About"),"Get to know me","btn secondary")+'</div></div><div class="art"><div class="art-head"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span class="winname">my little co-workers</span></div><div class="art-scene"><span class="sparkle a">✧</span><span class="sparkle b">✦</span><span class="sparkle c">♡</span><div class="pet-pair"><div class="pet-figure">'+pet("dog")+'<span class="pet-label">'+esc(d.pets[0].name)+' ♡</span><span class="pet-role">'+esc(d.pets[0].role)+'</span></div><div class="pet-figure">'+pet("cat")+'<span class="pet-label">'+esc(d.pets[1].name)+' ♡</span><span class="pet-role">'+esc(d.pets[1].role)+'</span></div></div></div><div class="art-foot"><span>Eight little paws, endless curiosity.</span><span class="heart">♡ ♡</span></div></div></section>';
  if(page==="About") main.innerHTML='<header class="pagehead"><div class="eyebrow">A little more about me</div><h1>About <span class="heart">me.</span></h1></header><div class="about-grid"><div class="photo-frame"><div class="photo">'+(d.photo?'<img src="'+esc(d.photo)+'" alt="Portrait of '+esc(d.name)+'">':'<div class="photo-placeholder"><span>♡</span><strong>My photo</strong><small>Photo to be added</small></div>')+'</div><p>with love, Siyi Li</p></div><div><section class="section"><h2>Hi, I’m Siyi Li!</h2><p>'+esc(d.aboutParagraph)+'</p></section><section class="section"><h2>Education</h2><div class="edu">'+d.education.map(e=>'<div class="school"><strong>'+esc(e.school)+'</strong><span>'+esc(e.program)+'</span><small>'+esc(e.note)+'</small></div>').join("")+'</div></section><section class="section"><h2>Career Interests</h2><div class="chips">'+d.interests.map(chip).join("")+'</div></section><section class="section"><h2>Beyond the screen</h2><div class="chips">'+d.hobbies.map(chip).join("")+'</div></section></div></div>';
  if(page==="Projects"){main.innerHTML='<header class="pagehead"><div class="eyebrow">A collection of my work</div><h1>My <span class="heart">projects.</span></h1><p>Selected academic work, internship experience, and personal projects.</p></header><div class="tools" aria-label="Filter projects"><button class="filter selected" data-filter="all">All</button><button class="filter" data-filter="coursework">Coursework</button><button class="filter" data-filter="experience">Experience</button><button class="filter" data-filter="personal">Personal projects</button></div><div class="project-grid" id="project-grid"></div>'; showProjects("all"); main.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{main.querySelectorAll(".filter").forEach(x=>{x.classList.toggle("selected",x===b);x.setAttribute("aria-pressed",x===b)});showProjects(b.dataset.filter)}))}
  if(page==="Contact") main.innerHTML='<section class="contactcard"><div><div class="eyebrow">Say hello</div><h1>Let’s <span class="heart">connect.</span></h1><p>I’d love to hear about new opportunities, interesting projects, and ideas at the intersection of data, AI, and technology.</p><a class="email" href="mailto:'+esc(d.email)+'">'+esc(d.email)+'</a><div class="contact-links">'+a("mailto:"+d.email,"Email me ↗","btn")+a(d.links.linkedin,"LinkedIn ↗","btn secondary")+a(d.links.github,"GitHub ↗","btn secondary")+'</div></div>'+pet("cat")+'</section>';
  document.getElementById("footer").innerHTML='<span>© '+new Date().getFullYear()+' '+esc(d.name)+'</span><span>Made with curiosity & a little pink <span class="heart">♡</span></span>';
  drawPets();
}
function showProjects(filter){
 const grid=document.getElementById("project-grid");
 grid.innerHTML=d.projects.filter(p=>filter==="all"||p.status===filter).map(p=>'<article class="project"><div class="project-art '+esc(p.color)+'"><span aria-hidden="true">'+esc(icons[p.icon]||"✧")+'</span></div><div class="project-info"><span class="project-type">'+esc(p.type)+'</span><h2>'+esc(p.title)+'</h2><p>'+esc(p.description)+'</p><div class="chips">'+p.tags.slice(0,7).map(chip).join("")+'</div><button class="project-more" data-id="'+esc(p.id)+'">View details ↗</button></div></article>').join("");
 grid.querySelectorAll(".project-more").forEach(b=>b.onclick=()=>{const p=d.projects.find(x=>x.id===b.dataset.id), dlg=document.getElementById("project-dialog");dlg.innerHTML='<button class="close" aria-label="Close project details">×</button><span class="project-type">'+esc(p.type)+'</span><h2>'+esc(p.title)+'</h2><p>'+esc(p.detail)+'</p>'+(p.contributions?.length?'<h3 class="detail-heading">My contributions</h3><ul class="contributions">'+p.contributions.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul>':'')+'<h3 class="detail-heading">Skills & tools</h3><div class="chips">'+p.tags.map(chip).join("")+'</div>'+(p.url?'<div class="actions">'+a(p.url,"View my project ↗","btn")+'</div>':'')+(p.referenceUrl?'<p class="reference">'+a(p.referenceUrl,p.reference+" ↗")+'</p>':'');dlg.querySelector("button").onclick=()=>dlg.close();dlg.showModal()})
}
// Original, illustrative pixel pets, drawn with crisp canvas shapes.
function drawPets(){
 document.querySelectorAll("canvas[data-pet]").forEach(c=>{
  const x=c.getContext("2d"), dog=c.dataset.pet==="dog";
  const outline="#65443e", base=dog?"#f8e6ce":"#b7774f", shade=dog?"#c89469":"#87503a", light=dog?"#fff7e6":"#d79b65", inner="#e9a3a4";
  function rect(col,a,b,w,h){x.fillStyle=col;x.fillRect(a,b,w,h)}
  function shape(col,points){x.fillStyle=col;x.beginPath();points.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fill()}
  rect("#d8a8bd",7,29,18,1);rect("#e4b6c7",5,28,22,1);
  // body and tail
  if(dog){rect(outline,22,21,5,2);rect(outline,26,17,2,6);rect(base,23,21,3,1);rect(light,26,18,1,3)}
  else {rect(outline,23,24,6,3);rect(outline,28,19,3,7);rect(outline,27,17,3,3);rect(shade,24,24,4,2);rect(shade,29,20,1,5)}
  rect(outline,9,18,15,11);rect(outline,7,21,19,6);rect(base,10,19,13,9);rect(base,8,22,17,4);rect(light,11,21,9,7);rect(outline,9,27,5,2);rect(outline,20,27,5,2);rect(base,10,27,3,1);rect(base,21,27,3,1);
  // ears with stepped pixel silhouettes
  const left=dog?[[4,2],[7,2],[7,4],[9,4],[9,6],[11,6],[11,10],[6,13],[3,10],[3,4],[4,4]]:[[6,2],[8,2],[8,4],[10,4],[10,6],[12,6],[12,12],[5,12],[5,5],[6,5]];
  const right=dog?[[25,2],[28,2],[28,4],[29,4],[29,10],[26,13],[21,10],[21,6],[23,6],[23,4],[25,4]]:[[24,2],[26,2],[26,5],[27,5],[27,12],[20,12],[20,6],[22,6],[22,4],[24,4]];
  shape(outline,left);shape(outline,right);
  if(dog){rect(shade,4,4,3,6);rect(inner,5,5,2,4);rect(shade,25,4,3,6);rect(inner,25,5,2,4)}else{rect(base,6,5,4,6);rect(inner,7,6,2,4);rect(base,22,5,4,6);rect(inner,23,6,2,4)}
  // square round-edged head
  rect(outline,10,7,12,1);rect(outline,7,8,18,2);rect(outline,5,10,22,9);rect(outline,7,19,18,2);rect(outline,10,21,12,1);
  rect(base,10,8,12,1);rect(base,8,9,16,2);rect(base,6,11,20,7);rect(base,8,18,16,2);rect(base,10,20,12,1);
  if(dog){rect(shade,7,10,6,6);rect(shade,8,9,5,2);rect(shade,19,10,6,6);rect(shade,20,9,4,2);rect(light,14,9,4,8);rect(light,11,16,10,4)}
  else{rect(shade,14,9,1,4);rect(shade,17,9,1,4);rect(light,8,14,6,4);rect(light,18,14,6,4);rect(light,12,17,8,3)}
  rect(outline,10,13,3,3);rect(outline,19,13,3,3);rect("#fff9f4",10,13,1,1);rect("#fff9f4",19,13,1,1);rect(dog?"#2f2326":"#75473f",15,17,2,1);rect(outline,16,18,1,1);rect(outline,14,19,4,1);rect("#eaa3a3",8,16,2,1);rect("#eaa3a3",22,16,2,1);
  // pink collar / bow
  rect("#c65c88",12,21,8,1);rect("#c65c88",13,22,2,2);rect("#c65c88",17,22,2,2);rect("#f8a9c8",15,22,2,1);
 })
}
function route(){const page=preview?pages.find(p=>"#"+p.toLowerCase()===location.hash)||"Home":document.body.dataset.page||"Home";render(page);if(preview)window.scrollTo(0,0)}
if(preview)addEventListener("hashchange",route);route();
})();
