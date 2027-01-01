// Mtsanga : plateforme vidéo de démonstration. Les vidéos sont dessinées en direct sur canvas.
const V = [
  ["Une heure au bord du lagon","Carnet de mer","Nature","lagon",184,"Les vagues, le vent, et rien d'autre."],
  ["Le récif raconté par ses poissons","Sous la surface","Nature","recif",205,"Une plongée lente au milieu des bancs de poissons."],
  ["Lire le ciel sans télescope","Nuit claire","Science","nuit",312,"Trois repères suffisent pour s'orienter la nuit."],
  ["Composer avec quatre notes","Atelier Sonore","Musique","ondes",148,"Une boucle, quatre notes et beaucoup de silence."],
  ["La ville quand tout le monde dort","Plan fixe","Ville","ville",226,"Les fenêtres s'éteignent une à une."],
  ["Lever de soleil sur les crêtes","Carnet de mer","Nature","crete",167,"Départ à 4 h 30, arrivée juste à temps."],
  ["Pourquoi les marées se décalent","Nuit claire","Science","lagon",274,"La Lune tourne, et l'horaire glisse chaque jour."],
  ["Session basse et percussions","Atelier Sonore","Musique","ondes",239,"Prise unique, enregistrée en fin de journée."],
  ["Filmer une rue avec un téléphone","Plan fixe","Ville","ville",196,"Cadre, lumière, stabilité : les bases."],
  ["Marcher vers le sommet","Grand air","Sport","crete",288,"Le rythme compte plus que la vitesse."],
  ["Respirer en apnée","Grand air","Sport","recif",153,"Exercices à sec, à faire accompagné."],
  ["Une pluie d'étoiles en accéléré","Plan fixe","Science","nuit",121,"Six heures de pose résumées en deux minutes."]
].map(([title,ch,cat,scene,dur,desc],id)=>({id,title,ch,cat,scene,dur,desc}));
const $=s=>document.querySelector(s), app=$("#app");
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const flat=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;

// Données gardées dans le navigateur
let S={likes:[],later:[],subs:[],hist:[],pos:{},talk:{},dark:false,auto:true,vol:.4};
try{Object.assign(S,JSON.parse(localStorage.getItem("mtsanga")||"{}"))}catch{}
const save=()=>{try{const own=new Set(V.filter(v=>v.url).map(v=>v.id)),k=a=>a.filter(i=>!own.has(i));
  const pos={...S.pos},talk={...S.talk};own.forEach(i=>{delete pos[i];delete talk[i]});
  localStorage.setItem("mtsanga",JSON.stringify({...S,likes:k(S.likes),later:k(S.later),hist:k(S.hist),pos,talk}))}catch{}};
const flip=(k,x)=>{const on=!S[k].includes(x);S[k]=on?[x,...S[k]]:S[k].filter(y=>y!==x);save();return on};
let tt;const toast=m=>{$("#toast").textContent=m;$("#toast").classList.add("show");clearTimeout(tt);tt=setTimeout(()=>$("#toast").classList.remove("show"),2200)};

// Scènes
const rnd=n=>{const x=Math.sin(n*127.1+3.7)*43758.5;return x-Math.floor(x)};
function draw(c,v,t){
  const g=c.getContext("2d"),w=c.width,h=c.height,k=v.id*17;
  const sky=(...a)=>{const q=g.createLinearGradient(0,0,0,h);a.forEach((x,i)=>q.addColorStop(i/(a.length-1),x));g.fillStyle=q;g.fillRect(0,0,w,h)};
  const disc=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  const band=(y,a,f,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+8;x+=8)g.lineTo(x,y*h+f(x/w)*a*h);g.lineTo(w,h);g.fill()};
  const D={
    lagon(){const e=v.id>5;sky(...(e?["#1d2b5c","#8a5a8f","#f0a27a"]:["#8fd8dc","#d9f2e4","#fff1c9"]));disc(w*(.68+.04*Math.sin(t/30)),h*.33,h*.09,e?"#fdf3da":"#f4b92b");
      (e?["#3c5f86","#2b4b74","#1b355c","#10233f"]:["#4fbfc0","#279aa3","#127681","#0b4f5a"]).forEach((col,i)=>band(.5+i*.13,.022+i*.007,x=>Math.sin(x*(13-i*2)+t*(.7+i*.25)+i*2),col))},
    recif(){sky("#27a8b5","#0c6273","#07303f");for(let i=0;i<5;i++){g.fillStyle="#ffffff12";g.beginPath();const x=w*(i/5+.04*Math.sin(t/3+i));g.moveTo(x,0);g.lineTo(x+w*.08,0);g.lineTo(x-w*.1,h);g.lineTo(x-w*.24,h);g.fill()}
      for(let i=0;i<16;i++){const s=h*(.018+rnd(i+k)*.035),dir=rnd(i+9)>.4?1:-1,p=(rnd(i+k+3)+t*(.02+rnd(i)*.03))%1.2-.1,x=(dir>0?p:1-p)*w,y=h*(.15+rnd(i*3+k)*.6)+Math.sin(t*2+i)*h*.01;g.fillStyle=["#f4b92b","#ff7d5c","#e9f7ef"][i%3];g.beginPath();g.ellipse(x,y,s*1.6,s*.8,0,0,7);g.fill();g.beginPath();g.moveTo(x-dir*s*1.3,y);g.lineTo(x-dir*s*2.5,y-s*.8);g.lineTo(x-dir*s*2.5,y+s*.8);g.fill()}
      for(let i=0;i<13;i++){g.strokeStyle=["#e2604a","#c94f7c","#e0a02c"][i%3];g.lineWidth=h*.022;g.lineCap="round";const x=w*(i+.5)/13;for(let j=-1;j<2;j++){g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x,h*.9,x+j*w*.022+Math.sin(t+i)*w*.006,h*(.78+rnd(i+j+k)*.1));g.stroke()}}},
    nuit(){sky("#070b24","#15275a","#33608a");g.save();g.translate(w*.5,h*.75);g.rotate(t*.008);for(let i=0;i<170;i++){const a=rnd(i+k)*6.28,r=Math.sqrt(rnd(i*2+k))*w*.75;g.globalAlpha=.45+.5*Math.abs(Math.sin(t+i));disc(Math.cos(a)*r,Math.sin(a)*r,h*(.0015+rnd(i*5)*.004),"#fff8e0")}g.restore();
      const p=t%5;if(p<.7){g.strokeStyle="#fff";g.lineWidth=h*.005;const x=w*(.2+p*.6),y=h*(.12+p*.25);g.beginPath();g.moveTo(x,y);g.lineTo(x-w*.08,y-h*.06);g.stroke()}
      band(.82,.06,x=>Math.sin(x*7+k)+.5*Math.sin(x*17),"#050a1a")},
    ondes(){sky(...(v.id>5?["#4b1f45","#8e3350"]:["#123f45","#0a2529"]));for(let j=0;j<7;j++){g.strokeStyle=["#f4b92b","#ff7d5c","#8fe0d0"][j%3];g.lineWidth=h*.009;g.beginPath();for(let x=0;x<=w;x+=6){const u=x/w;g.lineTo(x,h*.5+Math.sin(u*(6+j*1.6)+t*(1+j*.2))*Math.sin(u*3.14)*h*(.08+.045*j)*(.7+.3*Math.sin(t*2.2+j)))}g.stroke()}},
    ville(){sky("#131735","#4a3566","#cf6f62");disc(w*.2,h*.25,h*.07,"#fbe7c0");for(let l=0;l<2;l++)for(let i=0;i<15;i++){const bw=w/14,x=i*bw-(l?0:bw/2),H=h*(.2+rnd(i+l*40+k)*(l?.32:.5));g.fillStyle=l?"#0e1129":"#292650";g.fillRect(x,h-H,bw*.94,H);if(l)for(let a=0;a<3;a++)for(let b=0;b<H/(h*.06)-1;b++)if(rnd(i*31+a*7+b*3+k+Math.floor(t/4+rnd(a+b+i)))>.5){g.fillStyle="#f7c65b";g.fillRect(x+bw*(.14+a*.27),h-H+h*(.025+b*.06),bw*.15,h*.028)}}},
    crete(){const u=Math.min(1,t/v.dur);sky("#35507f","#f09a76","#ffe0a0");disc(w*(v.id>5?.3:.62),h*(.58-.3*u),h*.085,"#fff3c4");["#a9788a","#75607f","#43506d","#1c3a48"].forEach((col,i)=>band(.5+i*.12,.085,x=>Math.sin((x+t*.002*(i+1))*(6+i*2)+i*4+k)+.45*Math.sin((x+t*.002*(i+1))*19+i),col))}
  };D[v.scene]();
}

// Lecteur : canvas pour la démo, <video> pour un fichier ajouté
let P=null,audio=null;
const now=()=>P.el?P.el.currentTime:P.t, len=()=>P.el?(P.el.duration||0):P.v.dur, playing=()=>P.el?!P.el.paused:P.on;
function sound(){
  const on=P&&!P.el&&P.on&&S.vol>0;
  if(on&&!audio){try{const a=new (window.AudioContext||window.webkitAudioContext)(),g=a.createGain();g.gain.value=0;g.connect(a.destination);
    audio={a,g,o:[1,1.5,2.25].map(()=>{const o=a.createOscillator();o.type="sine";o.connect(g);o.start();return o})}}catch{return}}
  if(!audio)return;if(on){audio.a.resume();audio.o.forEach((o,i)=>o.frequency.value=(98+P.v.id*7)*[1,1.5,2.25][i])}
  audio.g.gain.setTargetAtTime(on?S.vol*.07:0,audio.a.currentTime,.15);
}
function toggle(force){if(!P)return;const on=force??!playing();if(P.el){on?P.el.play().catch(()=>{}):P.el.pause()}else{if(on&&P.t>=P.v.dur)P.t=0;P.on=on}sound();ui()}
function seek(t){t=Math.max(0,Math.min(len(),t));if(P.el)P.el.currentTime=t;else{P.t=t;draw(P.c,P.v,t)}ui()}
function keep(){if(P){S.pos[P.v.id]=now()>=len()-1?0:now();save()}}
function stop(){if(P){keep();if(P.el)P.el.pause();P.on=false;sound();P=null}}
function ended(){const v=P.v;keep();if(S.auto)location.hash="#/v/"+V[(V.indexOf(v)+1)%V.length].id;else toggle(false)}
function ui(){if(!P||!$("#play"))return;const l=len();$("#play").textContent=playing()?"Pause":"Lire";$("#time").textContent=`${mmss(now())} / ${mmss(l)}`;
  if(document.activeElement!==$("#seek")||!P.drag)$("#seek").value=l?now()/l*1000:0;$("#seek").setAttribute("aria-valuetext",mmss(now()));$("#mute").textContent=S.vol?"Couper le son":"Remettre le son"}
let last=0,hover=null,tick=0;
requestAnimationFrame(function loop(ts){const d=Math.min(.1,(ts-last)/1000);last=ts;
  if(P&&!P.el&&P.on){P.t+=d*P.rate;draw(P.c,P.v,P.t);if(P.t>=P.v.dur){P.t=P.v.dur;P.on=false;sound();ended()}}
  if(P&&ts-tick>250){tick=ts;ui()}
  if(hover){hover.t+=d*2;draw(hover.c,hover.v,hover.t)}requestAnimationFrame(loop)});

// Vues
const card=v=>{const p=(S.pos[v.id]||0)/(v.dur||1)*100;return `<article class="card"><a class="pic" href="#/v/${v.id}" tabindex="-1" aria-hidden="true"><canvas width="480" height="270" data-v="${v.id}"></canvas>${v.dur?`<span>${mmss(v.dur)}</span>`:""}${p>1?`<i style="width:${p}%"></i>`:""}</a><div><h3><a href="#/v/${v.id}">${esc(v.title)}</a></h3><p class="meta">${esc(v.ch)}</p><button class="later" data-act="later" data-id="${v.id}">${S.later.includes(v.id)?"Retirer de ma liste":"Regarder plus tard"}</button></div></article>`};
const grid=a=>`<div class="grid">${a.map(card).join("")}</div>`;
const empty=(a,b)=>`<div class="empty"><h2>${a}</h2><p>${b}</p><a class="btn" href="#/">Voir toutes les vidéos</a></div>`;
const byId=a=>a.map(i=>V.find(v=>v.id===i)).filter(Boolean);
const TABS=[["","Accueil"],["abos","Abonnements"],["liste","À regarder"],["aimees","Aimées"],["historique","Historique"]];
let cat="Tout";
function paint(){document.querySelectorAll("canvas[data-v]").forEach(c=>{const v=V.find(x=>x.id==c.dataset.v);if(v.url){const g=c.getContext("2d");g.fillStyle="#0b5a60";g.fillRect(0,0,480,270);g.fillStyle="#fff";g.font="700 26px sans-serif";g.textAlign="center";g.fillText("Ma vidéo",240,144)}else draw(c,v,v.dur*.4)})}
function render(focus){
  let r="";try{r=decodeURIComponent(location.hash.slice(2))}catch{}
  stop();hover=null;
  const [p,...rest]=r.split("/"),arg=rest.join("/");
  $(".tabs").innerHTML=TABS.map(([k,l])=>`<a href="#/${k}"${k===p?' aria-current="page"':""}>${l}</a>`).join("");
  $("#q").value=p==="q"?arg:"";
  const v=p==="v"&&V.find(x=>x.id==arg);
  if(v)watch(v);
  else if(p==="v")app.innerHTML=empty("Cette vidéo n'est plus là","Les fichiers ajoutés disparaissent quand la page est rechargée.");
  else if(p==="q"){const a=V.filter(x=>flat([x.title,x.ch,x.cat,x.desc].join(" ")).includes(flat(arg.trim())));app.innerHTML=a.length?`<h2>${a.length} résultat${a.length>1?"s":""} pour « ${esc(arg)} »</h2>`+grid(a):empty(`Aucun résultat pour « ${esc(arg)} »`,"Essaie un mot plus court, par exemple « lagon » ou « ville ».")}
  else if(p==="abos"){const a=V.filter(x=>S.subs.includes(x.ch));app.innerHTML=a.length?"<h2>Tes abonnements</h2>"+grid(a):empty("Aucun abonnement","Ouvre une vidéo et abonne-toi à sa chaîne pour la retrouver ici.")}
  else if(p==="liste"){const a=byId(S.later);app.innerHTML=a.length?"<h2>À regarder</h2>"+grid(a):empty("Ta liste est vide","Utilise « Regarder plus tard » sous une vidéo.")}
  else if(p==="aimees"){const a=byId(S.likes);app.innerHTML=a.length?"<h2>Vidéos aimées</h2>"+grid(a):empty("Aucune vidéo aimée","Les vidéos que tu aimes s'affichent ici.")}
  else if(p==="historique"){const a=byId(S.hist);app.innerHTML=a.length?`<div class="row" style="margin:0 0 18px"><h2 class="who" style="margin-bottom:0">Historique</h2><button class="btn ghost" data-act="clear">Effacer l'historique</button></div>`+grid(a):empty("Aucune vidéo vue","Les vidéos que tu ouvres s'affichent ici.")}
  else{const h=V.find(x=>x.id===0),a=V.filter(x=>cat==="Tout"||x.cat===cat);
    app.innerHTML=`<section class="hero"><canvas width="960" height="540" data-v="0"></canvas><div><h1>${h.title}</h1><p>${h.desc}</p><a class="btn" href="#/v/0">Regarder</a></div></section><div class="cats">${["Tout",...new Set(V.map(x=>x.cat))].map(c=>`<button class="btn ghost${c===cat?" on":""}" aria-pressed="${c===cat}" data-act="cat" data-id="${c}">${c}</button>`).join("")}</div>${grid(a)}`}
  paint();if(focus){scrollTo(0,0);app.focus({preventScroll:true})}
}
const talk=id=>(S.talk[id]||[]).map(x=>`<li><b>Toi</b> <span class="meta">${esc(x.d)}</span><br>${esc(x.m)}</li>`).join("")||`<li class="meta">Aucun commentaire. Écris le premier.</li>`;
function watch(v){
  S.hist=[v.id,...S.hist.filter(i=>i!==v.id)].slice(0,50);save();
  const next=[...V.filter(x=>x!==v&&x.cat===v.cat),...V.filter(x=>x.cat!==v.cat)].slice(0,7);
  app.innerHTML=`<div class="watch"><div><div class="stage">${v.url?`<video src="${v.url}" playsinline data-act="play"></video>`:`<canvas width="1280" height="720" data-act="play"></canvas>`}<input id="seek" type="range" min="0" max="1000" value="0" aria-label="Position"><div class="ctl"><button id="play" data-act="play">Lire</button><time id="time"></time><button id="mute" data-act="mute">Son</button><input id="vol" type="range" min="0" max="1" step=".05" value="${S.vol}" aria-label="Volume"><button data-act="rate" aria-label="Vitesse de lecture">1×</button><button data-act="full">Plein écran</button></div></div>
  <div class="info"><h1>${esc(v.title)}</h1><div class="row"><div class="who"><b>${esc(v.ch)}</b><span class="meta">${esc(v.cat)}</span></div><button class="btn${S.subs.includes(v.ch)?" ghost":""}" data-act="sub">${S.subs.includes(v.ch)?"Abonné":"S'abonner"}</button><button class="btn ghost${S.likes.includes(v.id)?" on":""}" aria-pressed="${S.likes.includes(v.id)}" data-act="like">J'aime</button><button class="btn ghost" data-act="later" data-id="${v.id}">${S.later.includes(v.id)?"Retirer de ma liste":"Regarder plus tard"}</button></div><p class="desc">${esc(v.desc)}</p></div>
  <section class="talk"><h2>Commentaires</h2><form><input name="m" maxlength="400" placeholder="Ton commentaire" aria-label="Ton commentaire" autocomplete="off"><button class="btn">Publier</button></form><ul>${talk(v.id)}</ul></section></div>
  <aside class="side"><h2>À suivre</h2><label class="auto"><input type="checkbox" id="auto"${S.auto?" checked":""}> Enchaîner automatiquement</label>${next.map(card).join("")}</aside></div>`;
  const el=$(".stage video"),t=S.pos[v.id]||0;P={v,el,c:$(".stage canvas"),t,on:false,rate:1};
  if(el){el.volume=S.vol;el.onloadedmetadata=()=>{v.dur=el.duration;if(t)el.currentTime=t;ui()};el.onended=ended;el.onplay=el.onpause=ui}else draw(P.c,v,t);
  toggle(true);
}

// Interactions
const setVol=x=>{S.vol=x;if(P?.el)P.el.volume=x;if($("#vol"))$("#vol").value=x;save();sound();ui()};
const ACT={
  play:()=>toggle(),mute:()=>setVol(S.vol?0:.4),
  rate(b){const r=[1,1.25,1.5,2,.5];P.rate=r[(r.indexOf(P.rate)+1)%r.length];if(P.el)P.el.playbackRate=P.rate;b.textContent=String(P.rate).replace(".",",")+"×"},
  full(){document.fullscreenElement?document.exitFullscreen():$(".stage").requestFullscreen?.().catch(()=>toast("Plein écran bloqué ici"))},
  like(b){const on=flip("likes",P.v.id);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)},
  sub(b){const on=flip("subs",P.v.ch);b.textContent=on?"Abonné":"S'abonner";b.classList.toggle("ghost",on);toast(on?`Abonné à ${P.v.ch}`:"Abonnement retiré")},
  later(b){const on=flip("later",+b.dataset.id);b.textContent=on?"Retirer de ma liste":"Regarder plus tard";toast(on?"Ajoutée à ta liste":"Retirée de ta liste");if(location.hash==="#/liste")render()},
  cat(b){cat=b.dataset.id;render();document.querySelector(`[data-act=cat][data-id="${cat}"]`).focus()},
  clear(){S.hist=[];save();render()},
  theme(){S.dark=!S.dark;save();document.documentElement.classList.toggle("dark",S.dark)}
};
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(b)ACT[b.dataset.act](b)});
document.addEventListener("input",e=>{if(e.target.id==="seek")seek(e.target.value/1000*len());if(e.target.id==="vol")setVol(+e.target.value);if(e.target.id==="auto"){S.auto=e.target.checked;save()}});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.matches(".search")){const q=$("#q").value.trim();location.hash=q?"#/q/"+encodeURIComponent(q):"#/"}
  else{const i=e.target.m,m=i.value.trim();if(!m)return;(S.talk[P.v.id]??=[]).unshift({m,d:new Date().toLocaleDateString("fr-FR")});save();i.value="";$(".talk ul").innerHTML=talk(P.v.id)}});
document.addEventListener("keydown",e=>{if(e.target.matches("input,textarea")||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==="/"){e.preventDefault();return $("#q").focus()}if(!P)return;
  const K={k:()=>toggle(),ArrowLeft:()=>seek(now()-5),ArrowRight:()=>seek(now()+5),m:ACT.mute,f:ACT.full};if(!e.target.closest("button,a"))K[" "]=K.k;
  if(K[e.key]){e.preventDefault();K[e.key]()}});
const still=matchMedia("(prefers-reduced-motion:reduce)");
document.addEventListener("pointerover",e=>{const c=e.target.closest(".pic")?.querySelector("canvas");if(hover&&hover.c!==c){draw(hover.c,hover.v,hover.v.dur*.4);hover=null}
  if(c&&!hover&&!still.matches){const v=V.find(x=>x.id==c.dataset.v);if(!v.url)hover={c,v,t:v.dur*.4}}});
$("#file").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const v={id:Date.now(),title:f.name.replace(/\.[^.]+$/,""),ch:"Ma chaîne",cat:"Mes vidéos",dur:0,url:URL.createObjectURL(f),desc:"Fichier lu depuis ton ordinateur, sans envoi en ligne."};V.unshift(v);e.target.value="";location.hash="#/v/"+v.id});
addEventListener("hashchange",()=>render(true));addEventListener("pagehide",keep);
document.documentElement.classList.toggle("dark",S.dark);render();
