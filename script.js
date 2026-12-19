/* ====== UBAH ISI DI SINI ====== */
const CFG = {
  name: "Ridwan",
  from: "Putri",
  date: "20 Desember 2026",
  // Foto: taruh file di folder "foto" (sebelah index.html), lalu tulis namanya di img.
  // Kalau img dikosongkan, yang tampil emoji (e).
  memories: [
    {img:"foto/1.jpeg", e:"", t:"Widihh ganteng nyoo,cuma ini doang foto yang aku punya hehe"},
    {img:"foto/2.jpeg", e:"", t:"ini waktu kamu beliin jajan sebagai sogokan mau di tinggal LDR."},
    {img:"foto/3.jpeg", e:"", t:"Main ke puncak karena ngerengek mulu mau ksini akunya hehe."},
    {img:"foto/4.jpeg", e:"", t:"inget gak ini waktu kapan? kenangan banget ya fotonyaa."}
  ],
  messages: [
    {s:"Ucapan", t:"Happy Birthday sayangku,yang ke 29,Udah tua juga ya heheh."},
    {s:"harapan", t:"Semoga sehat selalu,murah rezeki,selalu dalam lindungan allah,makin sayang aku heheh."},
    {s:"Terimakasih", t:"Terima kasih udah sabar ngadepin sifat aku yang rumit ini,terimaksih selalu bikin ketawa dengan cara kamu sendiri."},
    {s:"Penutup", t:"Pokoknya mah doa yang terbaik aja buat kamu ya sayang,sekali lagi Happy Birthday sayang."}
  ],
  quiz: [
    {q:"Makanan favorit aku apa?", o:["Nasi goreng","Mie ayam","Sate","Pizza"], a:1},
    {q:"Warna favorit aku?", o:["Pink","Hitam","Putih","Biru"], a:0},
    {q:"Dimana pertama kali kita ketemu?", o:["Kantor","Steam","Puncak","cafe"], a:1},
    {q:"Kapan pertama kali kita jadian?", o:["19 sept","10 okt","09 sept","16 okt"], a:0}
  ]
};
/* =============================== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const T=[["1","KENANGAN","Reel foto","🎞️","c1","s-memory"],["2","PESAN","Popcorn & surat","🍿","c2","s-msg"],["3","KUE","Tiup lilin","🎂","c3","s-cake"],["4","MEMORIES","Video kenangan","🎬","c4","s-ost"],["5","KUIS","Seberapa kenal?","⭐","c5","s-quiz"],["6","KREDIT","Penutup","🎬","c6","s-credits"]];
const done=new Set(); let ac, muted=false;
const song=$("#song");
let songReady=false, songRequested=false;

function sendSongMessage(type){
  song.contentWindow.postMessage({"x-tiktok-player":true,type},"https://www.tiktok.com");
}
function startSong(){
  songRequested=true;
  sendSongMessage("play");
  sendSongMessage(muted?"mute":"unMute");
}
window.addEventListener("message",event=>{
  if(event.origin!=="https://www.tiktok.com"||event.source!==song.contentWindow)return;
  if(event.data&&event.data["x-tiktok-player"]&&event.data.type==="onPlayerReady"){
    songReady=true;
    if(songRequested)startSong();
  }
});

function chime(f=660,d=.25){ try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); const o=ac.createOscillator(),g=ac.createGain(); o.type="sine"; o.frequency.value=f; g.gain.setValueAtTime(.07,ac.currentTime); g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d); o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime+d);}catch(e){} }
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2200)}
function go(id){ $$(".scene").forEach(s=>s.classList.toggle("on",s.id===id)); $("#back").style.display=(id==="s-ticket"||id==="s-lobby")?"none":"block"; }

/* tiket -> tirai -> lobi */
$("#tName").textContent=CFG.name; $("#tDate").textContent=CFG.date; $("#cName").textContent=CFG.name.toUpperCase();
document.title="Happy Birthday "+CFG.name+" — Premiere";
$("#ticket").onclick=function(){
  if(this.classList.contains("tear")) return; startSong(); this.classList.add("tear"); chime(300,.4);
  setTimeout(()=>{ const c=$("#curtain"); c.classList.add("on"); requestAnimationFrame(()=>requestAnimationFrame(()=>c.classList.add("open"))); chime(440,.6); setTimeout(()=>{go("s-lobby");renderLobby()},900); setTimeout(()=>{c.classList.remove("on","open")},2600); },900);
};

/* lobi */
function renderLobby(){
  const g=$("#grid"); g.innerHTML="";
  T.forEach((t,i)=>{
    const last=i===5, locked=last&&done.size<5;
    const b=document.createElement("button"); b.className=`card ${t[4]}${done.has(t[5])?" done":""}${last&&!locked&&!done.has(t[5])?" unlock":""}`;
    if(locked) b.disabled=true;
    b.innerHTML=`<span class="n">TEATER ${t[0]}</span><span class="ck">✓</span><span class="ic">${locked?"🔒":t[3]}</span><h3>${locked?"TERKUNCI":t[1]}</h3><p>${locked?"Selesaikan semua dulu":t[2]}</p>`;
    b.onclick=()=>enter(t[5]); g.appendChild(b);
  });
}
function enter(id){ chime(520); go(id); const init=({"s-memory":initMem,"s-msg":initMsg,"s-cake":initCake,"s-ost":initMemoriesVideo,"s-quiz":initQuiz,"s-credits":initCredits})[id]; if(init) init(); if(id!=="s-credits") done.add(id); }
$("#back").onclick=()=>{pauseMemoriesVideo();go("s-lobby");renderLobby()};
$("#snd").onclick=function(){
  muted=!muted;
  this.textContent=muted?"🔇":"🔊";
  if(songReady)sendSongMessage(muted?"mute":"unMute");
};

/* memories video */
function initMemoriesVideo(){
  const video=$("#memoriesVideo");
  video.onplay=()=>{if(songReady&&!muted)sendSongMessage("pause")};
  video.onpause=()=>{if(!muted)startSong()};
  video.onended=()=>{if(!muted)startSong()};
  video.play().catch(()=>{});
}
function pauseMemoriesVideo(){
  const video=$("#memoriesVideo");
  if(video) video.pause();
}

/* kenangan */
let mi=0;
function initMem(){mi=0;showMem()}
function showMem(){const m=CFG.memories[mi];const f=$("#mFrame");f.textContent="";
  if(m.img){const im=new Image();im.alt=m.t;im.onload=()=>{f.textContent="";f.appendChild(im)};im.onerror=()=>{f.textContent=m.e};im.src=m.img;f.textContent=m.e}else{f.textContent=m.e}
  f.style.background=["#4a3a2a","#7a4a3a","#3a4a5a","#4a2a4a"][mi%4];$("#mCap").textContent=m.t;$("#mPrev").disabled=mi===0;$("#mNext").textContent=mi===CFG.memories.length-1?"Selesai ✓":"Berikutnya →"}
$("#mPrev").onclick=()=>{if(mi>0){mi--;showMem();chime(400)}};
$("#mNext").onclick=()=>{if(mi<CFG.memories.length-1){mi++;showMem();chime(500)}else{go("s-lobby");renderLobby()}};

/* pesan */
let pi=0;
function initMsg(){pi=0;$("#msgText").textContent="";$("#msgTag").hidden=true;$("#popHint").style.display="";$("#popHint").textContent="Ketuk popcorn-nya"}
$("#pop").onclick=()=>{
  chime(300+pi*80,.2); const m=CFG.messages[pi%CFG.messages.length];
  $("#popHint").style.display="none"; $("#msgTag").hidden=false;
  $("#msgTag").textContent=`Scene ${pi+1} · ${m.s}`; $("#msgText").textContent=m.t; pi++;
  if(pi>=CFG.messages.length){pi=0; toast("Itu pesan terakhir. Ketuk lagi untuk mengulang.")}
};

/* kue */
function initCake(){
  $$(".candle").forEach(c=>c.remove()); $("#cakeMsg").textContent=""; $("#cakeHint").style.display="";
  [70,102,134,166].forEach(x=>{ const c=document.createElement("button"); c.className="candle"; c.style.left=x+"px"; c.setAttribute("aria-label","Lilin"); c.innerHTML='<span class="flame"></span>'; c.onclick=()=>{ if(c.classList.contains("off"))return; c.classList.add("off"); chime(250,.15); if(!$(".candle:not(.off)")){ $("#cakeHint").style.display="none"; $("#cakeMsg").textContent="Semoga semua yang kamu minta terkabul."; confetti(); chime(784,.8);} }; $("#cake").appendChild(c); });
}
function confetti(){const cols=["#ffd774","#ff6b81","#6bd5ff","#9cff8a","#fff"];for(let i=0;i<60;i++){const p=document.createElement("i");p.className="conf";p.style.left=Math.random()*100+"vw";p.style.background=cols[i%5];p.style.animationDuration=2+Math.random()*2+"s";p.style.animationDelay=Math.random()*.5+"s";document.body.appendChild(p);setTimeout(()=>p.remove(),4800)}}

/* kuis */
let qi=0,score=0;
function initQuiz(){qi=0;score=0;renderQ()}
function renderQ(){
  const box=$("#quiz");
  if(qi>=CFG.quiz.length){box.innerHTML=`<p class="q" style="text-align:center">Skor kamu ${score} dari ${CFG.quiz.length}.</p><div style="text-align:center"><button class="btn" id="qback">Kembali ke lobi</button></div>`;$("#qback").onclick=()=>{go("s-lobby");renderLobby()};if(score>=CFG.quiz.length/2)confetti();return}
  const q=CFG.quiz[qi];
  box.innerHTML=`<div class="qhead"><span>PERTANYAAN ${qi+1}/${CFG.quiz.length}</span><span>Skor ${score}</span></div><p class="q">${q.q}</p>`;
  q.o.forEach((o,i)=>{const b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=()=>{ $$(".opt").forEach(x=>x.disabled=true); if(i===q.a){b.classList.add("ok");score++;chime(660)}else{b.classList.add("no");$$(".opt")[q.a].classList.add("ok");chime(200)} setTimeout(()=>{qi++;renderQ()},1000)};box.appendChild(b)});
}

/* kredit */
let ct=[];
function initCredits(){
  ct.forEach(clearTimeout); ct=[];
  const L=[["DIBINTANGI OLEH",CFG.name.toUpperCase()],["DISUTRADARAI OLEH",CFG.from.toUpperCase()],["MUSIK","LAGU KITA"],["LOKASI SYUTING","SEMUA TEMPAT KITA PERNAH TERTAWA"]];
  $("#cl").innerHTML=L.map(l=>`<div class="cl"><small>${l[0]}</small><b>${l[1]}</b></div>`).join(""); $("#crow").classList.remove("in");
  $$(".cl").forEach((e,i)=>ct.push(setTimeout(()=>e.classList.add("in"),700+i*1100)));
  ct.push(setTimeout(()=>$("#crow").classList.add("in"),700+L.length*1100)); confetti(); chime(523,1);
}
$("#replay").onclick=()=>{done.clear();go("s-ticket");$("#ticket").classList.remove("tear")};
$("#tolobby").onclick=()=>{go("s-lobby");renderLobby()};
$("#share").onclick=async()=>{
  const d={title:document.title,text:"Ada kejutan ulang tahun untukmu.",url:location.href};
  try{ if(navigator.share){await navigator.share(d)} else {await navigator.clipboard.writeText(location.href);toast("Tautan disalin")} }catch(e){toast("Salin tautan dari address bar")}
};
