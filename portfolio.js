const d = portfolio;
const page = document.body.dataset.page;
const pages = {index:"Home",projects:"Projects",experience:"Experience",profile:"Profile"};
const href = key => key + ".html";
function projectURL(value){
 try {
  const url = new URL(value);
  if(url.protocol === "https:" && !url.username && !url.password) return url.href;
 } catch { /* Blank or invalid fields stay disabled. */ }
 return "";
}
const hint = '<p class="link-hint">Add missing URLs in <code>content.js</code> to enable these buttons.</p>';
function links(project){
 const row = document.createElement("div");
 row.className = "project-links";
 for(const [label,value] of [["GitHub",project.githubUrl],["Live Demo",project.liveDemoUrl]]){
  const url = projectURL(value);
  const control = document.createElement(url ? "a" : "button");
  control.textContent = label;
  control.setAttribute("aria-label",label+" for "+project.name);
  if(url){
   control.href = url;
   control.target = "_blank";
   control.rel = "noopener noreferrer";
  }else{
   control.disabled = true;
   control.title = "Unavailable until a URL is added in content.js";
  }
  row.append(control);
 }
 return row.outerHTML;
}
function missing(project){
 return !projectURL(project.githubUrl) || !projectURL(project.liveDemoUrl);
}
const tags = items => items.map(text=>`<span>${text}</span>`).join("");
const paths = [
 "M3 7h18v14H3z M8 7V3h8v4 M3 12q9 5 18 0 M12 13v3",
 "M4 4h16v13H9l-5 4z M8 9h8 M8 13h5",
 "M4 3h16v18H4z M8 8h8 M8 12h8 M8 16h4"
];
const icon = path=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`;
const cards = `<div id="cards">${d.projects.map((project,i)=>`
<div class="card"><button class="details" aria-haspopup="dialog">
  <span class="symbol">${icon(paths[i%3])}</span>
  <strong>${project.name}</strong>
  <span class="summary">${project.summary}</span>
  <span class="tags">${tags(project.stack.split(" · "))}</span>
  <span class="action">View details →</span>
</button>${links(project)}</div>`).join("")}</div>
${d.projects.some(missing) ? hint : ""}
<dialog aria-labelledby="title">
<form method="dialog"><button aria-label="Close">×</button></form>
<small id="type"></small><h2 id="title"></h2><p id="detail"></p>
<div id="visit"></div></dialog>`;
const title = (label,name)=>`<small>${label}</small><h1>${name}</h1>`;
const screens = {
 index:`<section class="hero"><div>
  <small>${d.role}</small>
  <h1>${d.name.replace(" ","<br>")}<em>.</em></h1>
  <p>${d.intro}</p>
  <div class="actions"><a class="primary" href="${href('projects')}">View projects →</a>
  <a class="secondary" href="${href('experience')}">Experience</a></div>
 </div>
 <figure>
 <canvas width="960" height="960" tabindex="0" aria-label="3D trefoil. Drag or use arrow keys to rotate."></canvas>
 <figcaption>Drag to rotate <button id="pause">Pause</button></figcaption>
 </figure></section>
 <section><h2>Selected projects</h2>${cards}</section>`,
 projects:`${title("Software development","Projects")}${cards}
 <h2>Implementation notes</h2>
 ${d.projects.map(p=>`<article><h3>${p.name}</h3><div><p>${p.detail}</p>${links(p)}</div></article>`).join("")}`,
 experience:`${title("Internships & leadership","Experience")}
 <div class="timeline">
 ${d.experience.map(([company,role,dates,summary,skills],i)=>`<article class="job">
 <div class="period"><small>${dates}</small></div>
 <div class="job-body">
 <span class="symbol">${icon([
 "M6 2h12v20H6z M10 18h4 M9 5h6",
 "M3 3v18h18 M6 15l5-6 4 3 6-8",
 "M3 3h18v7H3z M3 14h18v7H3z M6 6h2 M6 17h2"
 ][i%3])}</span>
 <h2>${company}</h2><b>${role}</b>
 <p>${summary}</p><div class="tags">${tags(skills.split(" · "))}</div>
 </div></article>`).join("")}</div>`,
 profile:`<section class="about"><div>${title(d.location,"Profile")}<p>${d.bio}</p></div><img src="ravi.jpeg" alt="Ravishankar Singh"></section>
 <h2>Technical skills</h2>
 ${Object.entries(d.skills).map(([group,items])=>`<article><b>${group}</b><div class="tags">${tags(items)}</div></article>`).join("")}
 <h2>Education</h2><p>${d.education}</p>
 <h2>Achievements</h2><ul class="awards">${d.achievements.map(a=>`<li>${a}</li>`).join("")}</ul>`
};
document.body.innerHTML=`
<a class="skip" href="#main">Skip to content</a><header>
 <a class="brand" href="${href('index')}"><span id="portrait"><img src="ravi.jpeg" alt=""></span>${d.name}</a>
 <nav>${Object.entries(pages).map(([key,label])=>`<a href="${href(key)}" ${page===key?'aria-current="page"':''}>${label}</a>`).join("")}</nav>
 <a class="contact" href="mailto:${d.email}">Email me →</a>
</header>
<main id="main" tabindex="-1">${screens[page]}</main>
<footer><a href="mailto:${d.email}">${d.email}</a>
 <div>${Object.entries(d.profiles).map(([name,url])=>`<a href="${url}">${name}</a>`).join("")}</div>
</footer>`;
const dialog=document.querySelector("dialog");
if(dialog){
 const get=id=>document.getElementById(id);
 document.querySelectorAll(".details").forEach((card,i)=>{
  card.onclick=()=>{
   const project=d.projects[i];
   for(const field of ["type","detail"]) get(field).textContent=project[field];
   get("title").textContent=project.name;
   get("visit").innerHTML=links(project)+(missing(project)?hint:"");
   dialog.showModal();
   window.dispatchEvent(new Event("projectopen"));
  };
 });
 dialog.onclick=e=>{
   const r=dialog.getBoundingClientRect();
   if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
 };
}
