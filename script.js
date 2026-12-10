const T=(a)=>a.map(x=>`<span class="tag">${x}</span>`).join("");
const skills=[
["Programmation",["Python","C","C#","Java"]],
["Data & IA",["SQL","Prompt Engineering","Agents IA"]],
["Web & Backend",["HTML5","CSS3","PHP","JavaScript"]],
["Outils",["XAMPP","Power BI","Canva","Miro","VSCode","IntelliJ","Oracle"]],
["Qualités",["Esprit d'équipe","Esprit d'analyse"]]];
skillsGrid.innerHTML=skills.map(s=>`<div class="card"><h3>${s[0]}</h3>${T(s[1])}</div>`).join("");
const projs=[
["ClickSafe TN", "Assistant IA de cybersécurité : chatbot web qui aide à repérer les signes d'arnaques dans les SMS, e-mails et offres commerciales en ligne.", ["HTML/CSS/JS", "API Gemini", "Cybersécurité"], "Nov 2026"],
["BH SmartCredit", "Plateforme web d'aide à la décision pour les conseillers bancaires : analyse des données clients et agent IA pour faciliter l'évaluation des demandes de crédit.", ["IA", "Web", "Banque"], "Août 2026"],
["Projet algorithmique – Gestion des tâches d'un atelier", "Optimisation et ordonnancement des flux de travail. Implémentation de structures de données dynamiques pour la gestion intelligente des priorités.", ["Structures de données", "Ordonnancement"], "Avril 2026"],
["Design d'Interfaces (IHM) – Club Info Lab", "Conception, maquettage et prototypage de l'interface utilisateur (UI/UX) de l'application du club Info Lab. Optimisation des parcours utilisateurs et de l'ergonomie visuelle.", ["UI/UX", "Maquettage", "Prototypage"], "Déc 2025"]];
projGrid.innerHTML=projs.map(p=>`<div class="card"><span class="date">${p[3]}</span><h3>${p[0]}</h3><p>${p[1]}</p>${T(p[2])}</div>`).join("");
const certs=[
["Hedera Certified Foundation (HCF)","The Hashgraph Association","Nov 2026","hedera.jpg"],
["Intermediate Java","DataCamp","Nov 2026","datacamp-java-intermediate.jpg"],
["Introduction to Java","DataCamp","Nov 2026","datacamp-java-intro.jpg"],
["Introduction to SQL","DataCamp","Nov 2026","datacamp-sql.jpg"],
["English Certificate","EF SET","Oct 2026","efset.jpg"],
["Working with BigQuery","Coursera","Sep 2026","coursera-bigquery.jpg"],
["Prompt Engineering","Simplilearn","Mai 2026","simplilearn-prompt.jpg"],
["Google Ads for Beginners","Coursera","Mai 2026","coursera-google-ads.jpg"]];
certGrid.innerHTML=certs.map(c=>`<div class="card cert"><div class="slot empty"><img src="certifs/${c[3]}" alt="${c[0]}" onload="this.parentNode.classList.remove('empty')" onerror="if(!this.dataset.t){this.dataset.t=1;this.src='${c[3]}'}else this.parentNode.classList.add('empty')"><span class="ph2">🖼️ Ajouter l'image<br><b>certifs/${c[3]}</b></span></div><span class="yr">${c[2]}</span><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join("");
const lb=document.getElementById("lb");
function zoom(src){lb.querySelector("img").src=src;lb.classList.add("on")}
lb.onclick=()=>lb.classList.remove("on");
document.addEventListener("click",e=>{const s=e.target.closest(".slot");if(s&&!s.classList.contains("empty"))zoom(s.querySelector("img").src)});
pic.onclick=()=>zoom(pic.src);
const root=document.documentElement,tb=document.getElementById("theme");
tb.onclick=()=>{const l=root.dataset.theme==="light";root.dataset.theme=l?"dark":"light";tb.textContent=l?"🌙":"☀️"};

/* Réseau de particules interactif (fond) */
(()=>{const cv=document.getElementById("net"),x=cv.getContext("2d");let W,H,P=[],m={x:-999,y:-999};
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;const n=Math.min(110,Math.floor(W*H/14000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*1.8+1}))};
addEventListener("resize",rs);addEventListener("mousemove",e=>{m.x=e.clientX;m.y=e.clientY});addEventListener("mouseleave",()=>{m.x=m.y=-999});rs();
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
(function f(){x.clearRect(0,0,W,H);const lt=root.dataset.theme==="light",col=lt?"10,60,200":"60,130,255";
for(const p of P){if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=`rgba(${col},.9)`;x.shadowColor="#1a5cff";x.shadowBlur=10;x.fill();x.shadowBlur=0}
for(let i=0;i<P.length;i++){for(let k=i+1;k<P.length;k++){const d=Math.hypot(P[i].x-P[k].x,P[i].y-P[k].y);if(d<140){x.strokeStyle=`rgba(${col},${(1-d/140)*.4})`;x.lineWidth=1;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[k].x,P[k].y);x.stroke()}}
const dm=Math.hypot(P[i].x-m.x,P[i].y-m.y);if(dm<180){x.strokeStyle=`rgba(${col},${(1-dm/180)*.8})`;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(m.x,m.y);x.stroke();if(!still){P[i].x+=(m.x-P[i].x)*.004;P[i].y+=(m.y-P[i].y)*.004}}}
requestAnimationFrame(f)})()})();
/* Effet machine à écrire */
(()=>{const w=window.TW=["Étudiante en Business Computing","E-Business · Data & IA","Web · SQL · Python","Solutions IA sur mesure"],el=document.getElementById("typed");let i=0,j=0,del=false;
(function t(){const s=w[i];j+=del?-1:1;el.textContent=s.slice(0,j);let d=del?35:80;if(!del&&j===s.length){del=true;d=1600}else if(del&&j===0){del=false;i=(i+1)%w.length;d=300}setTimeout(t,d)})()})();
/* Apparition au défilement */
(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);setTimeout(()=>e.target.classList.remove("rv","in"),900)}}),{threshold:.12});
document.querySelectorAll("section h2,.card,.tl .it,.contact>*").forEach((el,k)=>{el.classList.add("rv");el.style.transitionDelay=(k%4)*80+"ms";io.observe(el)})})();

/* Formulaire de contact (Formspree) */
(()=>{const f=document.getElementById("cf"),m=document.getElementById("fmsg");
f.addEventListener("submit",async e=>{e.preventDefault();const show=t=>{m.textContent=t;m.style.display="block"};
try{const r=await fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});
if(r.ok){f.reset();show(tr("Merci ! Votre message a bien été envoyé."))}else show(tr("Erreur : l'envoi a échoué, réessayez ou écrivez-moi par e-mail."))}
catch(_){show(tr("Erreur réseau : réessayez plus tard."))}})})();
