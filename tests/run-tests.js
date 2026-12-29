"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":`got ${JSON.stringify(a)} want ${JSON.stringify(b)}`);};
const near=(n,a,b,e=1e-9)=>{const ok=Math.abs(a-b)<=e;ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":`got ${a} want ${b}`);};
const ok=(n,v)=>eq(n,!!v,true);

// data integrity
eq("8 facts",C.FACTS.length,8);
eq("9 types",C.TYPES.length,9);
eq("8 quiz",C.QUIZ.length,8);
eq("5 fibres",C.FIBRES.length,5);
ok("fact ids unique",new Set(C.FACTS.map(f=>f.id)).size===8);
ok("type ids unique",new Set(C.TYPES.map(x=>x.id)).size===9);
C.FACTS.forEach(f=>{ok("fact "+f.id+" bilingual",f.en&&f.bn&&f.enT&&f.bnT&&f.src);});
C.TYPES.forEach(x=>{ok("type "+x.id+" bilingual",x.en&&x.bn&&x.noteEn&&x.noteBn);});
C.QUIZ.forEach((q,i)=>{ok("quiz "+i+" shape",q.optsEn.length===3&&q.optsBn.length===3&&q.a>=0&&q.a<3);});
eq("family count",C.TYPES.filter(x=>x.kind==="family").length,4);
eq("blend count",C.TYPES.filter(x=>x.kind==="blend").length,2);
eq("not count",C.TYPES.filter(x=>x.kind==="not").length,3);

// planner: 3m finished, 5% warp -> 3/0.95
let r=C.planFabric(3,110,5,3,140);
near("buy length",r.buyLengthM,3/0.95,1e-12);
near("buy width",r.buyWidthCm,110/0.97,1e-12);
near("extra cm",r.extraLengthCm,(3/0.95-3)*100,1e-9);
near("area",r.areaM2,(3/0.95)*(110/0.97)/100,1e-12);
near("weight kg",r.weightKg,r.areaM2*0.14,1e-12);
near("finished area",r.finishedAreaM2,3.3,1e-12);
r=C.planFabric(2,100,0,0,100);
near("zero shrink length",r.buyLengthM,2); near("zero shrink weight",r.weightKg,0.2);
eq("bad length",C.planFabric(0,110,5,3,140).error,"length");
eq("bad width",C.planFabric(3,-1,5,3,140).error,"width");
eq("bad warp",C.planFabric(3,110,31,3,140).error,"warp");
eq("bad weft",C.planFabric(3,110,5,-1,140).error,"weft");
eq("bad gsm",C.planFabric(3,110,5,3,0).error,"gsm");
eq("nan rejected",C.planFabric(NaN,110,5,3,140).error,"length");

// shrinkage pct: 50 -> 47 = 6%
near("shrinkage 6%",C.shrinkagePct(50,47).pct,6,1e-12);
near("shrinkage 0",C.shrinkagePct(50,50).pct,0);
near("growth negative",C.shrinkagePct(50,52).pct,-4,1e-12);
eq("shrinkage bad",C.shrinkagePct(0,47).error,"before");

// care checker
eq("viscose gentle low",C.careCheck("viscose",30,false,false).level,"low");
eq("viscose hot high",C.careCheck("viscose",60,false,false).level,"high");
eq("viscose wring medium",C.careCheck("viscose",30,false,true).level,"medium");
eq("viscose tumble+wring high",C.careCheck("viscose",30,true,true).level,"high");
eq("modal 40 low",C.careCheck("modal",40,false,false).level,"low");
eq("cotton 60 low",C.careCheck("cotton",60,false,false).level,"low");
eq("polyester 60 medium",C.careCheck("polyester",60,false,false).level,"medium");
eq("care bad fibre",C.careCheck("silk",30,false,false).error,"fibre");
eq("care bad temp",C.careCheck("viscose",101,false,false).error,"temp");
ok("wring reason",C.careCheck("viscose",30,false,true).reasons.includes("wring"));
ok("temp reason",C.careCheck("viscose",60,false,false).reasons.includes("temp"));

// log validation
const today="2026-12-29";
eq("log ok",C.validateLogEntry({date:"2026-12-20",item:"shirt",temp:30,note:""},today),null);
eq("log future",C.validateLogEntry({date:"2099-01-01",item:"shirt",temp:30},today),"future");
eq("log bad date",C.validateLogEntry({date:"20-12-2026",item:"shirt",temp:30},today),"date");
eq("log empty item",C.validateLogEntry({date:"2026-12-20",item:"  ",temp:30},today),"item");
eq("log bad temp",C.validateLogEntry({date:"2026-12-20",item:"shirt",temp:200},today),"temp");
eq("log long note",C.validateLogEntry({date:"2026-12-20",item:"shirt",temp:30,note:"x".repeat(201)},today),"note");
eq("import ok",C.parseLogImport(JSON.stringify([{date:"2026-12-20",item:"shirt",temp:30}]),today).entries.length,1);
eq("import bad json",C.parseLogImport("{nope",today).error,"json");
eq("import bad shape",C.parseLogImport("{}",today).error,"shape");
eq("import future rejected",C.parseLogImport(JSON.stringify([{date:"2099-01-01",item:"x",temp:30}]),today).error,"future");

// search
eq("search modal",C.searchTypes("modal","all").length,1);
eq("search not kind",C.searchTypes("","not").length,3);
eq("search family kind",C.searchTypes("","family").length,4);
eq("search empty query all",C.searchTypes("","all").length,9);
eq("search no match",C.searchTypes("zzzz","all").length,0);
ok("search bangla",C.searchTypes("মোডাল","all").length>=1);

// digits
eq("bn digits",C.toBnDigits("2026"),"২০২৬");
eq("bn digits mixed",C.toBnDigits("72%"),"৭২%");

console.log(`\n${pass}/${pass+fail} unit tests passed`);
process.exit(fail?1:0);
