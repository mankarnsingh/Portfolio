const projects={
network:{type:"Projet · Réseaux",title:"Infrastructure réseau",intro:"Configuration d'un environnement réseau segmenté avec des services essentiels et des règles de filtrage.",sections:[["Travaux réalisés",["Adressage IP et mise en place de VLAN.","Configuration des services DNS, DHCP et SSH.","Filtrage du trafic avec ACL et iptables."]],["Compétences mobilisées",["Comprendre les échanges entre équipements et diagnostiquer la connectivité.","Appliquer les principes de segmentation et de contrôle d'accès."]]],tags:["VLAN","IPv4","DNS","DHCP","SSH","ACL","iptables"],note:""},
scan:{type:"Projet · Cybersécurité",title:"Analyse de vulnérabilités",intro:"Mise en place d'un laboratoire virtualisé pour détecter et analyser les vulnérabilités de systèmes.",sections:[["Environnement",["Machines virtuelles Kali Linux, Windows et Metasploitable.","Utilisation de Nessus pour la détection et l'analyse."]],["Démarche",["Identifier les vulnérabilités détectées et analyser leur niveau de risque.","Comprendre les résultats et les interpréter dans le contexte du laboratoire."]]],tags:["Nessus","Kali Linux","Windows","Metasploitable","Virtualisation"],note:""},
zones:{type:"Projet · Architecture",title:"Architecture sécurisée multi-zones",intro:"Conception d'une infrastructure sécurisée en séparant les zones d'usage et les services exposés.",sections:[["Travaux réalisés",["Segmentation entre LAN et DMZ.","Définition des besoins de sécurité.","Élaboration d'un rapport de conception."]],["Compétences mobilisées",["Réfléchir au cloisonnement des ressources et aux flux autorisés.","Formaliser des choix d'architecture de sécurité."]]],tags:["LAN","DMZ","Segmentation","Architecture"],note:""},
fpga:{type:"Projet · Électronique numérique",title:"Jeu de dés électronique sur FPGA",intro:"Conception en binôme d'un jeu de dés électronique sur une carte Basys 3.",sections:[["Travaux réalisés",["Conception d'une machine à états de Moore et de compteurs.","Pilotage des LED et de l'affichage à sept segments.","Simulation et validation du fonctionnement sur la carte."]],["Environnement",["Programmation matérielle en VHDL et conception RTL.","Utilisation de Vivado et QuestaSim."]]],tags:["VHDL","FPGA","Basys 3","Vivado","QuestaSim","FSM"],note:""},
stage:{type:"Expérience professionnelle · 2026",title:"Stage cybersécurité web — SEA Agency",intro:"Deux mois au sein d'Experts SEA (SEA Agency), centrés sur la sécurisation d'applications web et leur déploiement.",sections:[["Sécurité applicative",["Sécurisation des formulaires via API serveur : validation, honeypot, rate limiting et filtrage de contenus suspects.","Protection des clés API, échappement HTML et configuration des en-têtes HTTP de sécurité."]],["Développement et déploiement",["Déploiement et suivi de 12 projets Vercel, gestion DNS (LWS), HTTPS et redirections e-mail.","Développement React/TypeScript, tests en production, optimisation des performances et de l'affichage responsive."]]],tags:["React","TypeScript","Vercel","DNS","HTTPS","Validation serveur"],note:""},
skills:{type:"Compétences techniques",title:"Mes compétences",intro:"Les outils et technologies utilisés au cours de mes projets et de mon expérience professionnelle.",sections:[["Systèmes et réseaux",["Linux, VLAN, adressage IP, DNS, DHCP, SSH, Active Directory."]],["Cybersécurité",["ACL, iptables, Nessus, validation serveur, protections anti-spam."]],["Diagnostic et virtualisation",["Wireshark, ping, tests de connectivité, VirtualBox, GNS3, Marionnet."]],["Programmation et web",["Python, HTML, CSS, JavaScript, TypeScript, React, Vite, WordPress, Git, GitHub, Vercel."]],["Électronique numérique",["VHDL (RTL), FPGA, Vivado, QuestaSim."]],["Langues et certification",["Français natif, anglais B1, espagnol A2.","PIX : 399 points."]]],tags:[],note:""}};
const dlg=document.querySelector(".detail-dialog");
let previousFocus=null;
function openProject(key){
 const item=projects[key]; if(!item)return;
 previousFocus=document.activeElement;
 dlg.querySelector(".modal-eyebrow").textContent=item.type;
 dlg.querySelector("#modal-title").textContent=item.title;
 dlg.querySelector(".modal-intro").textContent=item.intro;
 const body=dlg.querySelector(".modal-body");body.replaceChildren();
 for(const [heading,lines] of item.sections){let h=document.createElement("h3");h.textContent=heading;body.append(h);let ul=document.createElement("ul");for(const line of lines){let li=document.createElement("li");li.textContent=line;ul.append(li)}body.append(ul)}
 const tags=dlg.querySelector(".modal-tags");tags.replaceChildren();
 for(const tag of item.tags){let span=document.createElement("span");span.textContent=tag;tags.append(span)}
 dlg.querySelector(".modal-note").textContent=item.note;
 dlg.showModal();dlg.scrollTop=0;document.body.style.overflow="hidden";dlg.querySelector(".close-dialog").focus();
}
document.querySelectorAll("[data-project]").forEach(b=>b.addEventListener("click",()=>openProject(b.dataset.project)));
dlg.querySelector(".close-dialog").addEventListener("click",()=>dlg.close());
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
dlg.addEventListener("close",()=>{document.body.style.overflow="";previousFocus?.focus()});
const theme=document.querySelector(".theme-toggle");
function setTheme(value){document.documentElement.dataset.theme=value;theme.querySelector(".theme-glyph").textContent=value==="dark"?"☼":"☾";theme.setAttribute("aria-label",value==="dark"?"Activer le thème clair":"Activer le thème sombre");try{localStorage.setItem("ms-theme",value)}catch{}}
try{setTheme(localStorage.getItem("ms-theme")==="light"?"light":"dark")}catch{setTheme("dark")}
theme.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
document.querySelector(".copy-email").addEventListener("click",async(e)=>{
 const b=e.currentTarget,email=b.dataset.copy,msg=document.querySelector(".contact-confirm");
 let success=false;
 try{await navigator.clipboard.writeText(email);success=true}catch{
  const area=document.createElement("textarea");area.value=email;area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();
  try{success=document.execCommand("copy")}catch{}area.remove();b.focus();
 }
 if(success){b.textContent="Adresse copiée !";msg.textContent="Adresse copiée dans le presse-papiers."}
 else{b.textContent="Copie non disponible";msg.textContent=email}
 setTimeout(()=>{b.textContent="Copier mon adresse";msg.textContent=""},3500)
});
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>{document.querySelectorAll("nav a").forEach(x=>x.classList.toggle("selected",x===a))}));

const scene=document.querySelector('.scene');
scene.onpointermove=e=>{
 if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const r=scene.getBoundingClientRect();
 scene.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*18+'deg');
 scene.style.setProperty('--y',(.5-(e.clientY-r.top)/r.height)*16+'deg');
};
scene.onpointerleave=()=>{scene.style.removeProperty('--x');scene.style.removeProperty('--y')};
document.querySelectorAll('.filters button').forEach((b,i)=>b.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 document.querySelectorAll('.case').forEach(x=>x.hidden=i!==0&&x.dataset.cat!==b.textContent);
});
const nav=[...document.querySelectorAll('nav a')];
function syncNav(){let active=nav.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=innerHeight*.28).pop()||nav[0];nav.forEach(a=>a.classList.toggle('selected',a===active))}
addEventListener('scroll',syncNav,{passive:true});syncNav();
