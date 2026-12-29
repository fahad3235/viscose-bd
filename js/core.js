"use strict";
/* Viscose BD core: data + pure logic. Browser (window.ViscoseCore) and Node (module.exports). */
const FACTS = [
 {id:"what", enT:"Wood pulp, dissolved and reborn as fibre", bnT:"কাঠের মণ্ড গলিয়ে আবার তন্তু",
  en:"Viscose is regenerated cellulose: wood pulp is treated with sodium hydroxide and carbon disulphide to form cellulose xanthate, dissolved into a thick 'viscous' solution, then extruded through spinnerets into an acid bath where it solidifies back into cellulose fibre. It is man-made, but not a petroleum synthetic like polyester. In the US market the same fibre is called rayon (name adopted 1924).",
  bn:"ভিসকোস হলো পুনর্জাত সেলুলোজ: কাঠের মণ্ডকে সোডিয়াম হাইড্রোক্সাইড ও কার্বন ডাইসালফাইড দিয়ে সেলুলোজ জ্যান্থেট বানিয়ে ঘন 'ভিসকাস' দ্রবণে গলানো হয়, তারপর স্পিনারেট দিয়ে অ্যাসিড বাথে ছেড়ে আবার সেলুলোজ তন্তুতে জমাট বাঁধানো হয়। এটি মানব-তৈরি, কিন্তু পলিয়েস্টারের মতো পেট্রোলিয়াম-কৃত্রিম নয়। আমেরিকার বাজারে একই তন্তুর নাম রেয়ন (১৯২৪ সালে গৃহীত)।",
  src:"Textile Learner, Viscose Rayon Manufacturing Process (checked 2026-12-29)"},
 {id:"history", enT:"1891 patent, 1905 first commercial fibre", bnT:"১৮৯১ পেটেন্ট, ১৯০৫ প্রথম বাণিজ্যিক তন্তু",
  en:"English chemists Charles Cross, Edward Bevan and Clayton Beadle discovered the viscose process in 1891 and patented it in 1892. Courtaulds began the first commercial production in England in 1905, making viscose the first viable manufactured 'artificial silk'. The earlier Chardonnet silk (patented 1884, cellulose nitrate) was highly flammable and left the market.",
  bn:"ইংরেজ রসায়নবিদ চার্লস ক্রস, এডওয়ার্ড বেভান ও ক্লেটন বিডল ১৮৯১ সালে ভিসকোস প্রক্রিয়া আবিষ্কার করে ১৮৯২ সালে পেটেন্ট করেন। ১৯০৫ সালে ইংল্যান্ডে কোর্টল্ডস প্রথম বাণিজ্যিক উৎপাদন শুরু করে — ভিসকোস হয় প্রথম টেকসই মানব-তৈরি 'কৃত্রিম রেশম'। আগের শার্ডোনে রেশম (১৮৮৪ পেটেন্ট, সেলুলোজ নাইট্রেট) অত্যন্ত দাহ্য বলে বাজার ছাড়ে।",
  src:"IJERA 2012;2(5):675-680; Textile Learner (checked 2026-12-29)"},
 {id:"wet", enT:"Strong enough dry, weak when wet", bnT:"শুকনোয় চলনসই, ভিজলেই দুর্বল",
  en:"Regular viscose loses about 30-50% of its strength when wet (some trade sources claim up to 50-60% — kept apart here). Typical tenacity is 1.5-2.4 g/denier dry and 0.7-1.2 g/denier wet; elongation at break rises from about 15% dry to about 25% wet. That is why wet viscose stretches, shrinks and distorts if agitated or wrung.",
  bn:"সাধারণ ভিসকোস ভিজলে প্রায় ৩০-৫০% শক্তি হারায় (কিছু বাণিজ্য-সূত্রে ৫০-৬০% পর্যন্ত দাবি আছে — এখানে আলাদা রাখা হলো)। সাধারণ টেনাসিটি শুকনোয় ১.৫-২.৪ গ্রাম/ডেনিয়ার, ভিজলে ০.৭-১.২; ছিঁড়ার আগের প্রসারণ শুকনোয় প্রায় ১৫% থেকে ভিজলে প্রায় ২৫%। তাই ভেজা ভিসকোস নাড়াচাড়া বা মোচড়ালে টানে, সংকুচিত হয়, আকার বদলায়।",
  src:"Textile Learner; fibre-property summaries (checked 2026-12-29)"},
 {id:"absorb", enT:"The thirstiest cellulose fibre", bnT:"সবচেয়ে তৃষ্ণার্ত সেলুলোজ তন্তু",
  en:"Viscose moisture regain is about 11-13% under standard conditions, against roughly 8% for cotton in common comparisons (one source quotes cotton moisture content of 6% at 70°F — a different measure, kept apart). It absorbs perspiration well and takes dye deeply, giving vivid colours and a silk-like drape — comfort in Bangladeshi heat, at the price of wet weakness.",
  bn:"মানক অবস্থায় ভিসকোসের আর্দ্রতা-পুনরুদ্ধার (ময়েশ্চার রিগেইন) প্রায় ১১-১৩%, সাধারণ তুলনায় সুতির প্রায় ৮% (এক সূত্রে ৭০°F-এ সুতির আর্দ্রতা ৬% বলা হয়েছে — আলাদা মাপ, আলাদা রাখা হলো)। ঘাম ভালো শোষে, রং গভীর ধরে, রেশমের মতো ঝুলে পড়ে — বাংলাদেশের গরমে আরাম, বিনিময়ে ভিজলে দুর্বলতা।",
  src:"Textile Learner; Swicofil viscose overview (checked 2026-12-29)"},
 {id:"bd-mmf", enT:"Bangladesh: cotton-heavy, MMF-hungry", bnT:"বাংলাদেশ: সুতি-নির্ভর, MMF-ক্ষুধার্ত",
  en:"About 72% of Bangladesh's apparel exports are cotton-based and only 24-27% man-made fibre (MMF), per BFTI/BGMEA figures reported in 2026, while MMF is over half of global apparel trade (PwC-BGMEA MMF Study 2024). EPB data tell a related but different story: MMF-based RMG exports were $3.68 billion in H1 FY2025-26, up 14.1% year on year, a 19.0% share. Different definitions — this app keeps the two apart. Viscose itself is mostly imported, mainly from China, Taiwan and South Korea.",
  bn:"২০২৬ সালে প্রকাশিত BFTI/BGMEA হিসাব অনুযায়ী বাংলাদেশের পোশাক রপ্তানির প্রায় ৭২% সুতি-ভিত্তিক, মানব-তৈরি তন্তু (MMF) মাত্র ২৪-২৭%; অথচ বিশ্ব পোশাক বাণিজ্যের অর্ধেকের বেশি MMF (PwC-BGMEA MMF Study ২০২৪)। EPB-এর হিসাব কাছাকাছি কিন্তু আলাদা: ২০২৫-২৬ অর্থবছরের প্রথমার্ধে MMF-ভিত্তিক RMG রপ্তানি ৩.৬৮ বিলিয়ন ডলার, আগের বছরের চেয়ে ১৪.১% বেশি, অংশ ১৯.০%। সংজ্ঞা আলাদা — অ্যাপে দুটোই আলাদা। ভিসকোস নিজে বেশিরভাগই আমদানি, প্রধানত চীন, তাইওয়ান ও দক্ষিণ কোরিয়া থেকে।",
  src:"Textile Today MMF reports citing BFTI, BGMEA, PwC-BGMEA 2024, EPB (checked 2026-12-29)"},
 {id:"env", enT:"Biodegradable fibre, chemical process", bnT:"পচনশীল তন্তু, রাসায়নিক প্রক্রিয়া",
  en:"The finished fibre is cellulose and biodegrades, but the standard viscose process uses carbon disulphide, which is toxic and harmed factory workers for decades. Modern plants recover much of it; not all do. So 'plant-based' on a label says nothing about pulp sourcing or effluent control — ask where the fibre was made, not just what it is made from.",
  bn:"তৈরি তন্তু সেলুলোজ, প্রকৃতিতে পচে যায়; কিন্তু প্রমিত ভিসকোস প্রক্রিয়ায় কার্বন ডাইসালফাইড লাগে, যা বিষাক্ত এবং দশকের পর দশক কারখানা-শ্রমিকদের ক্ষতি করেছে। আধুনিক কারখানা এর বেশিরভাগ পুনরুদ্ধার করে; সবাই করে না। তাই লেবেলে 'উদ্ভিদ-ভিত্তিক' লেখা মণ্ডের উৎস বা বর্জ্য নিয়ন্ত্রণ সম্পর্কে কিছুই বলে না — কী থেকে তৈরি শুধু নয়, কোথায় তৈরি তাও জিজ্ঞেস করুন।",
  src:"Engineering Textile viscose guide; care/fibre guides (checked 2026-12-29)"},
 {id:"care", enT:"Care: cool, gentle, never wring", bnT:"যত্ন: ঠান্ডা, আলতো, কখনো মোচড় নয়",
  en:"Wash at about 30°C, delicate cycle or by hand, inside out, mild detergent. Do not wring or tumble dry hot; press water out with a towel and dry flat or on a hanger away from direct sun. Iron inside out at low-to-medium heat while slightly damp. Expect a few percent shrinkage in the first wash unless the fabric was pre-shrunk — the planner tab lets you allow for it before cutting.",
  bn:"প্রায় ৩০°C-এ ডেলিকেট সাইকেলে বা হাতে, উল্টো করে, হালকা ডিটারজেন্টে ধুয়ে নিন। মোচড়াবেন না, গরম টাম্বল ড্রাই নয়; তোয়ালে দিয়ে পানি চেপে বের করে সমতলে বা হ্যাঙ্গারে সরাসরি রোদ ছাড়া শুকান। হালকা ভেজা অবস্থায় উল্টো পাশে কম-মাঝারি তাপে ইস্ত্রি করুন। আগে সংকুচিত করা না থাকলে প্রথম ধোয়ায় কয়েক শতাংশ সংকোচন আশা করুন — কাটার আগে প্ল্যানার ট্যাবে হিসাব করে নিন।",
  src:"Engineering Textile viscose care guide (checked 2026-12-29)"},
 {id:"uses", enT:"Where viscose earns its place", bnT:"ভিসকোস যেখানে কাজে লাগে",
  en:"Dresses, blouses, shirts, linings and printed fabrics use viscose for drape, breathability and deep colour. It blends readily: with cotton for softness, with polyester (PV) for strength and lower shrinkage, with spandex for stretch. Each blend trades away some of pure viscose's drape or absorbency — the label percentages tell you which trade was made.",
  bn:"পোশাক, ব্লাউজ, শার্ট, আস্তর ও ছাপা কাপড়ে ভিসকোস লাগে ঝুলন, বাতাস-চলাচল ও গভীর রঙের জন্য। সহজে মেশে: নরমত্বে সুতির সঙ্গে, শক্তি ও কম সংকোচনে পলিয়েস্টারের (PV) সঙ্গে, টানটান ভাবে স্প্যানডেক্সের সঙ্গে। প্রতিটি মিশ্রণ খাঁটি ভিসকোসের ঝুলন বা শোষণক্ষমতার কিছুটা ছাড় দেয় — লেবেলের শতাংশই বলে কোন ছাড়টা দেওয়া হয়েছে।",
  src:"Swicofil; Engineering Textile (checked 2026-12-29)"}
];
const TYPES = [
 {id:"viscose", kind:"family", en:"Regular viscose (rayon)", bn:"সাধারণ ভিসকোস (রেয়ন)", noteEn:"The original 1905 fibre. Drapey, absorbent, vivid colour; weak and shrink-prone when wet.", noteBn:"১৯০৫ সালের মূল তন্তু। ঝুলনশীল, শোষণক্ষম, গভীর রং; ভিজলে দুর্বল ও সংকোচনপ্রবণ।"},
 {id:"modal", kind:"family", en:"Modal", bn:"মোডাল", noteEn:"High-wet-modulus (HWM) viscose, usually beech pulp, stretched during spinning so chains align. Softer, stronger wet, shrinks less than regular viscose.", noteBn:"উচ্চ ভেজা-মডুলাস (HWM) ভিসকোস, সাধারণত বিচ কাঠের মণ্ড, কাটার সময় টেনে শৃঙ্খল সাজানো হয়। নরমতর, ভিজলে শক্ততর, সাধারণ ভিসকোসের চেয়ে কম সংকুচিত হয়।"},
 {id:"lyocell", kind:"family", en:"Lyocell (Tencel)", bn:"লাইওসেল (টেনসেল)", noteEn:"Regenerated cellulose by a different route: direct dissolution in NMMO solvent, recovered and reused, no carbon disulphide. Strong wet or dry; US rules treat it as a rayon that may be labelled by its own name.", noteBn:"আলাদা পথে পুনর্জাত সেলুলোজ: NMMO দ্রাবকে সরাসরি গলানো হয়, দ্রাবক পুনরুদ্ধার করে আবার ব্যবহার, কার্বন ডাইসালফাইড নেই। ভেজা-শুকনো দুই অবস্থায়ই শক্ত; আমেরিকার নিয়মে এটি রেয়ন-পরিবারের, নিজের নামে লেবেল করা যায়।"},
 {id:"bamboo", kind:"family", en:"Bamboo viscose", bn:"বাঁশের ভিসকোস", noteEn:"Same viscose process, bamboo pulp feedstock. The process chemistry is unchanged — 'bamboo' on the label names the pulp, not a gentler method.", noteBn:"একই ভিসকোস প্রক্রিয়া, কাঁচামাল বাঁশের মণ্ড। প্রক্রিয়ার রসায়ন বদলায় না — লেবেলে 'বাঁশ' মণ্ডের নাম, নরম পদ্ধতির নয়।"},
 {id:"pv", kind:"blend", en:"PV (polyester-viscose)", bn:"PV (পলিয়েস্টার-ভিসকোস)", noteEn:"Common BD shirting/suiting blend: polyester adds strength and wrinkle resistance, viscose adds absorbency and drape. Shrinkage far below pure viscose.", noteBn:"বাংলাদেশে প্রচলিত শার্টিং/সুটিং মিশ্রণ: পলিয়েস্টার শক্তি ও কুঁচকানো-রোধ দেয়, ভিসকোস শোষণ ও ঝুলন। সংকোচন খাঁটি ভিসকোসের চেয়ে অনেক কম।"},
 {id:"vc", kind:"blend", en:"Viscose-cotton", bn:"ভিসকোস-সুতি", noteEn:"Softer and drapier than pure cotton, more stable wet than pure viscose. Check percentages: majority fibre drives care.", noteBn:"খাঁটি সুতির চেয়ে নরম ও ঝুলনশীল, খাঁটি ভিসকোসের চেয়ে ভিজলে স্থিতিশীল। শতাংশ দেখুন: প্রধান তন্তুই যত্ন ঠিক করে।"},
 {id:"cotton", kind:"not", en:"Cotton — NOT viscose", bn:"সুতি — ভিসকোস নয়", noteEn:"Natural cellulose grown as fibre, not dissolved and regenerated. Cotton gets stronger when wet; viscose gets weaker. Opposite behaviour, similar chemistry.", noteBn:"প্রাকৃতিক সেলুলোজ, তন্তু হিসেবেই জন্মে, গলিয়ে পুনর্জাত নয়। সুতি ভিজলে শক্ত হয়; ভিসকোস দুর্বল। রসায়ন কাছাকাছি, আচরণ উল্টো।"},
 {id:"polyester", kind:"not", en:"Polyester — NOT viscose", bn:"পলিয়েস্টার — ভিসকোস নয়", noteEn:"Petroleum-based synthetic, moisture regain near 0.4%. Does not absorb sweat like viscose, barely shrinks, melts under a hot iron instead of scorching.", noteBn:"পেট্রোলিয়াম-ভিত্তিক কৃত্রিম, আর্দ্রতা-পুনরুদ্ধার প্রায় ০.৪%। ভিসকোসের মতো ঘাম শোষে না, প্রায় সংকুচিত হয় না, গরম ইস্ত্রিতে পুড়ে না গলে যায়।"},
 {id:"silk", kind:"not", en:"Silk — NOT viscose", bn:"রেশম — ভিসকোস নয়", noteEn:"Viscose was marketed as 'artificial silk' for its drape and lustre, but silk is a protein fibre from silkworms. Similar look, entirely different fibre.", noteBn:"ঝুলন ও চকচকে ভাবের জন্য ভিসকোস 'কৃত্রিম রেশম' নামে বাজারজাত হয়েছিল, কিন্তু রেশম রেশমপোকার প্রোটিন তন্তু। দেখতে মিল, তন্তু সম্পূর্ণ আলাদা।"}
];
const FIBRES = [
 {id:"viscose", en:"Viscose / rayon", bn:"ভিসকোস / রেয়ন", maxTemp:30, wetWeak:true},
 {id:"modal", en:"Modal", bn:"মোডাল", maxTemp:40, wetWeak:false},
 {id:"lyocell", en:"Lyocell", bn:"লাইওসেল", maxTemp:40, wetWeak:false},
 {id:"cotton", en:"Cotton", bn:"সুতি", maxTemp:60, wetWeak:false},
 {id:"polyester", en:"Polyester", bn:"পলিয়েস্টার", maxTemp:40, wetWeak:false}
];
const QUIZ = [
 {qEn:"Viscose is made from…", qBn:"ভিসকোস তৈরি হয়…", optsEn:["Petroleum","Wood-pulp cellulose","Silkworm protein"], optsBn:["পেট্রোলিয়াম থেকে","কাঠের মণ্ডের সেলুলোজ থেকে","রেশমপোকার প্রোটিন থেকে"], a:1},
 {qEn:"Who patented the viscose process in 1892?", qBn:"১৮৯২ সালে ভিসকোস প্রক্রিয়ার পেটেন্ট করেন কারা?", optsEn:["Cross, Bevan & Beadle","Chardonnet alone","Courtaulds in 1905"], optsBn:["ক্রস, বেভান ও বিডল","শুধু শার্ডোনে","১৯০৫ সালে কোর্টল্ডস"], a:0},
 {qEn:"First commercial viscose production began in…", qBn:"প্রথম বাণিজ্যিক ভিসকোস উৎপাদন শুরু হয়…", optsEn:["1884","1905","1924"], optsBn:["১৮৮৪ সালে","১৯০৫ সালে","১৯২৪ সালে"], a:1},
 {qEn:"When wet, regular viscose…", qBn:"ভিজলে সাধারণ ভিসকোস…", optsEn:["Gets stronger like cotton","Loses about 30-50% strength","Melts"], optsBn:["সুতির মতো শক্ত হয়","প্রায় ৩০-৫০% শক্তি হারায়","গলে যায়"], a:1},
 {qEn:"Viscose moisture regain is about…", qBn:"ভিসকোসের আর্দ্রতা-পুনরুদ্ধার প্রায়…", optsEn:["0.4%","11-13%","50%"], optsBn:["০.৪%","১১-১৩%","৫০%"], a:1},
 {qEn:"About what share of BD apparel exports is cotton-based (BFTI/BGMEA)?", qBn:"BFTI/BGMEA হিসেবে বাংলাদেশের পোশাক রপ্তানির কত অংশ সুতি-ভিত্তিক?", optsEn:["About 27%","About 50%","About 72%"], optsBn:["প্রায় ২৭%","প্রায় ৫০%","প্রায় ৭২%"], a:2},
 {qEn:"Lyocell differs from viscose because it…", qBn:"লাইওসেল ভিসকোসের চেয়ে আলাদা কারণ এটি…", optsEn:["Uses recovered NMMO solvent, no carbon disulphide","Is made from petroleum","Is a protein fibre"], optsBn:["পুনরুদ্ধার করা NMMO দ্রাবক ব্যবহার করে, কার্বন ডাইসালফাইড নেই","পেট্রোলিয়াম থেকে তৈরি","প্রোটিন তন্তু"], a:0},
 {qEn:"Safe wash temperature for regular viscose is about…", qBn:"সাধারণ ভিসকোস ধোয়ার নিরাপদ তাপমাত্রা প্রায়…", optsEn:["30°C, gentle","60°C, normal","90°C, boil"], optsBn:["৩০°C, আলতো","৬০°C, সাধারণ","৯০°C, ফুটন্ত"], a:0}
];
function planFabric(finishedLengthM, finishedWidthCm, warpShrinkPct, weftShrinkPct, gsm){
  if(!Number.isFinite(finishedLengthM)||finishedLengthM<=0||finishedLengthM>10000) return {error:"length"};
  if(!Number.isFinite(finishedWidthCm)||finishedWidthCm<=0||finishedWidthCm>1000) return {error:"width"};
  if(!Number.isFinite(warpShrinkPct)||warpShrinkPct<0||warpShrinkPct>30) return {error:"warp"};
  if(!Number.isFinite(weftShrinkPct)||weftShrinkPct<0||weftShrinkPct>30) return {error:"weft"};
  if(!Number.isFinite(gsm)||gsm<=0||gsm>2000) return {error:"gsm"};
  const buyLengthM = finishedLengthM/(1-warpShrinkPct/100);
  const buyWidthCm = finishedWidthCm/(1-weftShrinkPct/100);
  const areaM2 = buyLengthM*buyWidthCm/100;
  const weightKg = areaM2*gsm/1000;
  const finishedAreaM2 = finishedLengthM*finishedWidthCm/100;
  return {buyLengthM, buyWidthCm, areaM2, weightKg, finishedAreaM2,
          extraLengthCm:(buyLengthM-finishedLengthM)*100};
}
function shrinkagePct(beforeCm, afterCm){
  if(!Number.isFinite(beforeCm)||beforeCm<=0||beforeCm>100000) return {error:"before"};
  if(!Number.isFinite(afterCm)||afterCm<=0||afterCm>100000) return {error:"after"};
  return {pct:(beforeCm-afterCm)/beforeCm*100};
}
function careCheck(fibreId, tempC, tumbleHot, wring){
  const f=FIBRES.find(x=>x.id===fibreId); if(!f) return {error:"fibre"};
  if(!Number.isFinite(tempC)||tempC<0||tempC>100) return {error:"temp"};
  const reasons=[];
  if(tempC>f.maxTemp) reasons.push("temp");
  if(tumbleHot) reasons.push("tumble");
  if(wring&&f.wetWeak) reasons.push("wring");
  else if(wring) reasons.push("wringMild");
  const level = reasons.includes("temp")&&f.wetWeak ? "high"
    : reasons.length>=2 ? "high" : reasons.length===1 ? "medium" : "low";
  return {fibre:f, tempC, level, reasons};
}
function validateLogEntry(e, todayISO){
  if(!e||typeof e!=="object") return "entry";
  if(!/^\d{4}-\d{2}-\d{2}$/.test(e.date||"")) return "date";
  if(todayISO && e.date>todayISO) return "future";
  if(typeof e.item!=="string"||!e.item.trim()||e.item.length>120) return "item";
  if(!Number.isFinite(e.temp)||e.temp<0||e.temp>100) return "temp";
  if(e.note!=null && (typeof e.note!=="string"||e.note.length>200)) return "note";
  return null;
}
function parseLogImport(text, todayISO){
  let data; try{ data=JSON.parse(text); }catch(_){ return {error:"json"}; }
  if(!Array.isArray(data)||data.length>5000) return {error:"shape"};
  for(const e of data){ const bad=validateLogEntry(e,todayISO); if(bad) return {error:bad}; }
  return {entries:data.map(e=>({date:e.date,item:e.item,temp:e.temp,note:e.note||""}))};
}
function searchTypes(query, kind){
  const q=(query||"").trim().toLowerCase();
  return TYPES.filter(t=>(!kind||kind==="all"||t.kind===kind) &&
    (!q || (t.en+" "+t.bn+" "+t.noteEn+" "+t.noteBn).toLowerCase().includes(q)));
}
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
function toBnDigits(s){ return String(s).replace(/[0-9]/g,d=>BN_DIGITS[+d]); }
const api={FACTS,TYPES,FIBRES,QUIZ,planFabric,shrinkagePct,careCheck,validateLogEntry,parseLogImport,searchTypes,toBnDigits};
if(typeof module!=="undefined"&&module.exports) module.exports=api;
if(typeof window!=="undefined") window.ViscoseCore=api;
