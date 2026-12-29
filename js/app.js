"use strict";
const C=window.ViscoseCore;
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem("viscosebd:"+k);return v?JSON.parse(v):d;}catch(_){return d;}},
             set(k,v){try{localStorage.setItem("viscosebd:"+k,JSON.stringify(v));}catch(_){}}};
let lang=store.get("lang","en")==="bn"?"bn":"en";
let favs=new Set(store.get("favs",[]));
let log=store.get("log",[]);
const T={
 en:{tag:"Viscose (rayon) in Bangladesh, honestly: wood-pulp fibre, wet weakness, imported supply, and the MMF numbers kept apart. Works fully offline.",
  tabs:{guide:"Guide",types:"Family & look-alikes",planner:"Shrinkage planner",care:"Care checker",log:"Wash log",quiz:"Quiz"},
  search:"Search fibres…",all:"All",family:"Regenerated family",blend:"Blends",not:"Not viscose",none:"No fibre matches that search.",
  finLength:"Finished length needed (m)",finWidth:"Finished width needed (cm)",
  warpShrink:"Expected warp/length shrinkage (%) — your estimate",weftShrink:"Expected weft/width shrinkage (%) — your estimate",
  gsm:"Fabric weight (GSM)",calculate:"Calculate",
  fibre:"Fibre",washTemp:"Wash temperature (°C)",tumble:"Hot tumble dry?",wring:"Wring it out?",check:"Check care",
  yes:"Yes",no:"No",
  date:"Date",item:"Garment / fabric",note:"Note (optional)",add:"Add entry",
  export:"Export JSON",import:"Import JSON",erase:"Erase all",best:"Best score",
  footer:"Sources are labelled on every card. Planner outputs use your shrinkage estimates — test-wash a sample first. Care checker is general guidance; the garment label wins. No network calls; your log stays in this browser.",
  buyLength:"Buy at least (length)",buyWidth:"Fabric width needed",extra:"Extra length for shrinkage",
  weight:"Fabric weight",area:"Fabric area",
  invalid:"Please check the numbers: length, width, shrinkage 0-30%, GSM 1-2000.",
  careInvalid:"Pick a fibre and a temperature 0-100°C.",
  riskLow:"Low risk — this matches gentle care for this fibre.",
  riskMedium:"Medium risk — one habit here can damage or shrink it.",
  riskHigh:"High risk — this is how viscose garments get ruined.",
  rTemp:"Water hotter than the gentle-care limit for this fibre.",
  rTumble:"Hot tumble drying drives shrinkage and creasing.",
  rWring:"Wringing wet viscose stretches and distorts weak wet fibres.",
  rWringMild:"Wringing is rough on any fabric; press water out instead.",
  logEmpty:"No wash entries yet.",future:"Date cannot be in the future.",logBad:"Check date, item and temperature.",
  imported:"Imported",entries:"entries.",importBad:"Import rejected: not a valid wash-log JSON.",
  eraseConfirm:"Type DELETE to erase the whole wash log:",erased:"Log erased.",score:"Score",again:"Play again"},
 bn:{tag:"বাংলাদেশে ভিসকোস (রেয়ন), সত্যভাবে: কাঠের মণ্ডের তন্তু, ভিজলে দুর্বলতা, আমদানি সরবরাহ, আর MMF-এর সংখ্যাগুলো আলাদা করে। সম্পূর্ণ অফলাইনে চলে।",
  tabs:{guide:"গাইড",types:"পরিবার ও মিল-ভুল",planner:"সংকোচন পরিকল্পনা",care:"যত্ন পরীক্ষা",log:"ধোয়ার লগ",quiz:"কুইজ"},
  search:"তন্তু খুঁজুন…",all:"সব",family:"পুনর্জাত পরিবার",blend:"মিশ্রণ",not:"ভিসকোস নয়",none:"এই খোঁজে কোনো তন্তু মেলেনি।",
  finLength:"প্রয়োজনীয় তৈরি দৈর্ঘ্য (মিটার)",finWidth:"প্রয়োজনীয় তৈরি প্রস্থ (সেমি)",
  warpShrink:"প্রত্যাশিত লম্বালম্বি সংকোচন (%) — আপনার অনুমান",weftShrink:"প্রত্যাশিত আড়াআড়ি সংকোচন (%) — আপনার অনুমান",
  gsm:"কাপড়ের ওজন (GSM)",calculate:"হিসাব করুন",
  fibre:"তন্তু",washTemp:"ধোয়ার তাপমাত্রা (°C)",tumble:"গরম টাম্বল ড্রাই?",wring:"মোচড়াবেন?",check:"যত্ন দেখুন",
  yes:"হ্যাঁ",no:"না",
  date:"তারিখ",item:"পোশাক / কাপড়",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",
  export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",best:"সেরা স্কোর",
  footer:"প্রতিটি কার্ডে সূত্র দেওয়া আছে। পরিকল্পনার ফল আপনার সংকোচন-অনুমান ব্যবহার করে — আগে নমুনা ধুয়ে পরীক্ষা করুন। যত্ন পরীক্ষা সাধারণ নির্দেশনা; পোশাকের লেবেলই শেষ কথা। কোনো নেটওয়ার্ক কল নেই; লগ এই ব্রাউজারেই থাকে।",
  buyLength:"কমপক্ষে কিনুন (দৈর্ঘ্য)",buyWidth:"প্রয়োজনীয় কাপড়ের প্রস্থ",extra:"সংকোচনের জন্য অতিরিক্ত দৈর্ঘ্য",
  weight:"কাপড়ের ওজন",area:"কাপড়ের ক্ষেত্রফল",
  invalid:"সংখ্যাগুলো যাচাই করুন: দৈর্ঘ্য, প্রস্থ, সংকোচন ০-৩০%, GSM ১-২০০০।",
  careInvalid:"তন্তু ও ০-১০০°C তাপমাত্রা বেছে নিন।",
  riskLow:"কম ঝুঁকি — এই তন্তুর আলতো যত্নের সঙ্গে মেলে।",
  riskMedium:"মাঝারি ঝুঁকি — এখানকার একটি অভ্যাস ক্ষতি বা সংকোচন ঘটাতে পারে।",
  riskHigh:"উচ্চ ঝুঁকি — এভাবেই ভিসকোস পোশাক নষ্ট হয়।",
  rTemp:"এই তন্তুর আলতো-যত্ন সীমার চেয়ে গরম পানি।",
  rTumble:"গরম টাম্বল ড্রাই সংকোচন ও কুঁচকানো বাড়ায়।",
  rWring:"ভেজা ভিসকোস মোচড়ালে দুর্বল ভেজা তন্তু টানে ও আকার বদলায়।",
  rWringMild:"মোচড়ানো যেকোনো কাপড়ের জন্যই কঠিন; পানি চেপে বের করুন।",
  logEmpty:"এখনো কোনো এন্ট্রি নেই।",future:"তারিখ ভবিষ্যতের হতে পারে না।",logBad:"তারিখ, পোশাক ও তাপমাত্রা যাচাই করুন।",
  imported:"আমদানি হয়েছে",entries:"টি এন্ট্রি।",importBad:"আমদানি বাতিল: বৈধ লগ JSON নয়।",
  eraseConfirm:"পুরো লগ মুছতে DELETE লিখুন:",erased:"লগ মুছে গেছে।",score:"স্কোর",again:"আবার খেলুন"}
};
const t=()=>T[lang];
const num=v=>{const s=typeof v==="number"?v.toLocaleString("en-US",{maximumFractionDigits:2}):String(v);return lang==="bn"?C.toBnDigits(s):s;};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderTabs(active){
  $("tabs").innerHTML=Object.keys(t().tabs).map(k=>
    `<button type="button" role="tab" data-tab="${k}" aria-selected="${k===(active||"guide")}">${esc(t().tabs[k])}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>showTab(b.dataset.tab));
}
function showTab(k){
  document.querySelectorAll("#tabs button").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.tab===k)));
  ["guide","types","planner","care","log","quiz"].forEach(x=>$("panel-"+x).hidden=x!==k);
}
function renderFacts(){
  $("facts").innerHTML=C.FACTS.map(f=>`<article class="card"><h3>${esc(lang==="bn"?f.bnT:f.enT)}</h3>
    <p>${esc(lang==="bn"?f.bn:f.en)}</p><p class="src">${esc(f.src)}</p></article>`).join("");
}
function renderTypes(){
  const list=C.searchTypes($("typeSearch").value,$("typeKind").value);
  $("typesEmpty").hidden=list.length>0; $("typesEmpty").textContent=t().none;
  $("types").innerHTML=list.map(x=>`<article class="card">
    <button type="button" class="fav" data-fav="${x.id}" aria-label="favourite">${favs.has(x.id)?"★":"☆"}</button>
    <span class="badge ${x.kind==="not"?"not":""}">${esc(t()[x.kind])}</span>
    <h3>${esc(lang==="bn"?x.bn:x.en)}</h3><p>${esc(lang==="bn"?x.noteBn:x.noteEn)}</p></article>`).join("");
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{
    favs.has(b.dataset.fav)?favs.delete(b.dataset.fav):favs.add(b.dataset.fav);
    store.set("favs",[...favs]); renderTypes();});
}
function renderFibreOptions(){
  const cur=$("careFibre").value||"viscose";
  $("careFibre").innerHTML=C.FIBRES.map(f=>
    `<option value="${f.id}">${esc(lang==="bn"?f.bn:f.en)}</option>`).join("");
  $("careFibre").value=cur;
  ["tumble","wring"].forEach(id=>{[...$(id).options].forEach(o=>o.textContent=t()[o.value]);});
}
function renderLog(){
  const box=$("logList");
  if(!log.length){box.innerHTML=`<p class="empty">${esc(t().logEmpty)}</p>`;return;}
  box.innerHTML=log.map((e,i)=>`<div class="logRow"><span>${esc(num(e.date))} · ${esc(e.item)} · ${num(e.temp)}°C${e.note?" · "+esc(e.note):""}</span>
    <button type="button" data-del="${i}">✕</button></div>`).join("");
  box.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(+b.dataset.del,1);store.set("log",log);renderLog();});
}
let quizIdx=0,quizScore=0,quizAnswered=false;
function renderQuiz(){
  const box=$("quizBox");
  if(quizIdx>=C.QUIZ.length){
    const best=Math.max(store.get("best",0),quizScore); store.set("best",best);
    box.innerHTML=`<div class="card"><h3>${esc(t().score)}: ${num(quizScore)}/${num(C.QUIZ.length)}</h3>
      <button type="button" id="quizAgain">${esc(t().again)}</button></div>`;
    $("quizAgain").onclick=()=>{quizIdx=0;quizScore=0;renderQuiz();};
  }else{
    const q=C.QUIZ[quizIdx]; quizAnswered=false;
    box.innerHTML=`<div class="card"><h3>${num(quizIdx+1)}. ${esc(lang==="bn"?q.qBn:q.qEn)}</h3>`+
      (lang==="bn"?q.optsBn:q.optsEn).map((o,i)=>`<button type="button" class="quizOpt" data-i="${i}">${esc(o)}</button>`).join("")+"</div>";
    box.querySelectorAll(".quizOpt").forEach(b=>b.onclick=()=>{
      if(quizAnswered)return; quizAnswered=true;
      const ok=+b.dataset.i===q.a; if(ok)quizScore++;
      b.classList.add(ok?"correct":"wrong");
      box.querySelectorAll(".quizOpt")[q.a].classList.add("correct");
      setTimeout(()=>{quizIdx++;renderQuiz();},900);});
  }
  $("quizBest").textContent=t().best+": "+num(store.get("best",0))+"/"+num(C.QUIZ.length);
}
function applyLang(){
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("langToggle").textContent=lang==="bn"?"English":"বাংলা";
  $("tagline").textContent=t().tag; $("footer").textContent=t().footer;
  $("typeSearch").placeholder=t().search;
  [...$("typeKind").options].forEach(o=>o.textContent=t()[o.value]);
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t()[el.dataset.i18n]);
  const active=document.querySelector('#tabs button[aria-selected="true"]')?.dataset.tab||"guide";
  renderTabs(active); showTab(active);
  renderFacts(); renderTypes(); renderFibreOptions(); renderLog(); renderQuiz();
}
$("langToggle").onclick=()=>{lang=lang==="bn"?"en":"bn";store.set("lang",lang);applyLang();};
$("typeSearch").oninput=renderTypes; $("typeKind").onchange=renderTypes;
$("planForm").onsubmit=e=>{e.preventDefault();
  const r=C.planFabric(+$("finLength").value,+$("finWidth").value,+$("warpShrink").value,+$("weftShrink").value,+$("gsm").value);
  if(r.error){$("planOut").textContent=t().invalid;return;}
  $("planOut").innerHTML=
    `${esc(t().buyLength)}: <strong>${num(+r.buyLengthM.toFixed(2))} m</strong><br>`+
    `${esc(t().buyWidth)}: <strong>${num(+r.buyWidthCm.toFixed(1))} cm</strong><br>`+
    `${esc(t().extra)}: ${num(+r.extraLengthCm.toFixed(1))} cm<br>`+
    `${esc(t().area)}: ${num(+r.areaM2.toFixed(2))} m² · ${esc(t().weight)}: ${num(+r.weightKg.toFixed(2))} kg`;};
$("careForm").onsubmit=e=>{e.preventDefault();
  const r=C.careCheck($("careFibre").value,+$("washTemp").value,$("tumble").value==="yes",$("wring").value==="yes");
  if(r.error){$("careOut").textContent=t().careInvalid;return;}
  const head=r.level==="high"?t().riskHigh:r.level==="medium"?t().riskMedium:t().riskLow;
  const why=r.reasons.map(x=>esc(t()[{temp:"rTemp",tumble:"rTumble",wring:"rWring",wringMild:"rWringMild"}[x]])).join("<br>");
  $("careOut").innerHTML=`<strong>${esc(head)}</strong>${why?"<br>"+why:""}`;};
$("logForm").onsubmit=e=>{e.preventDefault();
  const entry={date:$("logDate").value,item:$("logItem").value.trim(),temp:+$("logTemp").value,note:$("logNote").value.trim()};
  const today=new Date().toISOString().slice(0,10);
  const bad=C.validateLogEntry(entry,today);
  if(bad){$("logMsg").textContent=bad==="future"?t().future:t().logBad;return;}
  log.push(entry); log.sort((a,b)=>a.date<b.date?-1:1); store.set("log",log);
  $("logMsg").textContent=""; e.target.reset(); renderLog();};
$("exportBtn").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(log,null,2)],{type:"application/json"}));
  a.download="viscose-bd-wash-log.json"; a.click(); URL.revokeObjectURL(a.href);};
$("importFile").onchange=async e=>{
  const f=e.target.files[0]; if(!f)return;
  const r=C.parseLogImport(await f.text(),new Date().toISOString().slice(0,10));
  if(r.error){$("logMsg").textContent=t().importBad;return;}
  log=r.entries; store.set("log",log); renderLog();
  $("logMsg").textContent=t().imported+" "+num(log.length)+" "+t().entries; e.target.value="";};
$("eraseBtn").onclick=()=>{
  if(prompt(t().eraseConfirm)==="DELETE"){log=[];store.set("log",log);renderLog();$("logMsg").textContent=t().erased;}};
applyLang();
