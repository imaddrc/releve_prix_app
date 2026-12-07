window.addEventListener("error",e=>{const m=document.getElementById("err");if(m){m.style.display="block";m.textContent="⚠️ خطأ: "+e.message+" ("+String(e.filename||"").split("/").pop()+":"+e.lineno+")"}});
const VERSION=20;
const TYPES=[["سوق تجزئة","🛒"],["سوق جملة","🏬"],["سوبرماركت","🏪"],["محل تجاري","🏠"]];
/* الفئات بترتيبها الافتراضي (يمكن للعون تغيير الترتيب من زر «تعديل الترتيب») */
const CATS=[["الحبوب ومشتقاتها","🌾","Céréales et dérivés"],["البقوليات الجافة","🫘","Légumes secs"],["المواد الغذائية الأساسية والتحويلية","🛒","Produits alimentaires de base et transformés"],["الحليب ومنتجاته وتغذية الأطفال","🥛","Lait, produits laitiers et alimentation infantile"],["المكسرات والفواكه المجففة والتمور","🥜","Fruits à coque, fruits secs et dattes"],["الخضر","🥕","Légumes"],["الفواكه","🍎","Fruits"],["اللحوم والمنتجات الحيوانية والسمكية","🥩","Viandes, produits animaux et poissons"],["المياه والمشروبات","💧","Eaux et boissons"]];
/* المنتجات حسب ورقة «اسماء المنتوجات»: [الفئة، الاسم بالعربية، الاسم بالفرنسية، الوحدة] */
const DEFAULT_PRODUCTS=[
["الحبوب ومشتقاتها","المعكرونة","Pates alimentaires","500 غ"],
["البقوليات الجافة","الأرز","Riz","1 كلغ"],
["المواد الغذائية الأساسية والتحويلية","الخميرة الجافة","Levure seche","11 غ"],
["الحبوب ومشتقاتها","الكسكس العادي","couscous ordinaire","1 كلغ"],
["الحبوب ومشتقاتها","الفرينة","Farine","1 كلغ"],
["الحبوب ومشتقاتها","السميد العادي","Semoule ordinaire","25 كلغ"],
["الحبوب ومشتقاتها","السميد الممتاز","Semoule superieure","25 كلغ"],
["البقوليات الجافة","الفاصولياء الجافة","Haricots secs","1 كلغ"],
["البقوليات الجافة","الحمص","Pois chiches","1 كلغ"],
["البقوليات الجافة","العدس","Lentilles","1 كلغ"],
["المواد الغذائية الأساسية والتحويلية","الشاي","The","250 غ"],
["المواد الغذائية الأساسية والتحويلية","القهوة","Cafe","250 غ"],
["المواد الغذائية الأساسية والتحويلية","مركز الطماطم","Concentre de tomate","500 غ"],
["المواد الغذائية الأساسية والتحويلية","الزيوت الغذائية","Huiles alimentaires","5 لتر"],
["المواد الغذائية الأساسية والتحويلية","السكر الأبيض","Sucre blanc","1 كلغ"],
["الحليب ومنتجاته وتغذية الأطفال","دقيق الأطفال","Farine infantile","400 غ"],
["الحليب ومنتجاته وتغذية الأطفال","الحليب المجفف للأطفال","Lait en poudre infantile","400 غ"],
["الحليب ومنتجاته وتغذية الأطفال","الحليب المجفف للبالغين","Lait en poudre adultes","500 غ"],
["المكسرات والفواكه المجففة والتمور","البرقوق المجفف","Pruneaux","1 كلغ"],
["المكسرات والفواكه المجففة والتمور","المشمش المجفف","Abricot sec","1 كلغ"],
["المكسرات والفواكه المجففة والتمور","اللوز","Amandes","1 كلغ"],
["المكسرات والفواكه المجففة والتمور","الزبيب","Raisin sec","1 كلغ"],
["المكسرات والفواكه المجففة والتمور","التمور","Dattes","1 كلغ"],
["الخضر","البصل الأخضر","Oignon vert","1 كلغ"],
["الخضر","البطاطا","Pomme de terre","1 كلغ"],
["الخضر","الثوم الجاف","Ail sec","1 كلغ"],
["الخضر","الجزر","Carotte","1 كلغ"],
["الخضر","الخس","Salade","1 كلغ"],
["الخضر","الشمندر","Betterave","1 كلغ"],
["الخضر","الطماطم الطازجة","Tomate fraiche","1 كلغ"],
["الخضر","الكوسة","Courgette","1 كلغ"],
["الخضر","البصل الجاف","Oignon sec","1 كلغ"],
["الخضر","الثوم الأخضر","Ail vert","1 كلغ"],
["الخضر","الخيار","Concombre","1 كلغ"],
["الخضر","الفاصولياء الخضراء","Haricot vert","1 كلغ"],
["الخضر","الفلفل الحار","Piment","1 كلغ"],
["الخضر","الفلفل الحلو","Poivron","1 كلغ"],
["الخضر","اللفت","Navet","1 كلغ"],
["الفواكه","البرتقال","Oranges","1 كلغ"],
["الفواكه","الخوخ","Peches","1 كلغ"],
["الفواكه","الفراولة","Fraises","1 كلغ"],
["الفواكه","المشمش","Abricot","1 كلغ"],
["الفواكه","البطيخ الأصفر","Melons","1 كلغ"],
["الفواكه","التفاح المحلي","Pommes locales","1 كلغ"],
["الفواكه","العنب","Raisin","1 كلغ"],
["الفواكه","الموز","Bananes","1 كلغ"],
["الفواكه","البطيخ الأحمر","Pasteques","1 كلغ"],
["اللحوم والمنتجات الحيوانية والسمكية","التونة قطع كاملة (3 علب × 65 غ)","Thon entier (3p * 65 grs)","3 علب × 65 غ"],
["اللحوم والمنتجات الحيوانية والسمكية","التونة المفتتة (3 علب × 65 غ)","thon miettes (3p * 65 grs)","3 علب × 65 غ"],
["اللحوم والمنتجات الحيوانية والسمكية","البيض","Oeufs","بالوحدة"],
["اللحوم والمنتجات الحيوانية والسمكية","لحوم الأغنام الطازجة المستوردة (ذبيحة كاملة)","Viandes ovines fraiches importée carcasse","1 كلغ"],
["اللحوم والمنتجات الحيوانية والسمكية","اللحوم البيضاء المحلية (الدجاج)","Viande blanche locale (poulet)","1 كلغ"],
["اللحوم والمنتجات الحيوانية والسمكية","لحوم الأغنام المحلية","Viande ovine locale","1 كلغ"],
["اللحوم والمنتجات الحيوانية والسمكية","لحوم الأبقار الطازجة المستوردة (ذبيحة كاملة)","Viande bovines fraiches importée carcasse","1 كلغ"],
["اللحوم والمنتجات الحيوانية والسمكية","لحوم الأبقار المحلية","Viande bovine locale","1 كلغ"],
["اللحوم والمنتجات الحيوانية والسمكية","لحوم الأبقار المستوردة والمعبأة بالتفريغ الهوائي","Viande bovine importée sous vide","1 كلغ"],
["اللحوم والمنتجات الحيوانية والسمكية","لحوم الأغنام المستوردة والمعبأة بالتفريغ الهوائي","Viande ovine importée sous vide","1 كلغ"],
["اللحوم والمنتجات الحيوانية والسمكية","سمك السردين","Poisson sardine","1 كلغ"],
["المياه والمشروبات","المياه المعدنية","Eau minerale","1.5 لتر"]
].map(([cat,name,fr,unit])=>({cat,name,fr,unit}));
/* قائمة المنتجات القابلة للتحيين (تُحفظ في الهاتف عند الإضافة أو الحذف أو التعديل) */
/* تصحيحات على القوائم المحفوظة سابقاً في الهاتف: إعادة التسمية ونقل الفئات، مع إبقاء ترتيب الفئات */
function fixList(l){
 const ci=n=>{const i=CATS.findIndex(c=>c[0]===n);return i<0?99:i};
 l.forEach(p=>{
  if(p.name==="الشمام")p.name="البطيخ الأصفر";
  if(p.name==="الخميرة الجافة"&&p.cat==="الحبوب ومشتقاتها")p.cat="المواد الغذائية الأساسية والتحويلية";
  if(p.name==="الأرز"&&p.cat==="الحبوب ومشتقاتها")p.cat="البقوليات الجافة";
 });
 return l.map((p,i)=>[p,i]).sort((a,b)=>ci(a[0].cat)-ci(b[0].cat)||a[1]-b[1]).map(x=>x[0]);
}
function loadProducts(){try{const j=JSON.parse(localStorage.getItem("prods2")||"null");if(Array.isArray(j)&&j.length&&j.every(p=>p&&p.cat&&p.name))return fixList(j)}catch(e){}return fixList(DEFAULT_PRODUCTS.map(p=>({...p})))}
let PRODUCTS=loadProducts();
const ACT=()=>PRODUCTS.filter(p=>!p.hid);
const AV=[["كثرة","بكثرة"],["متوسط","متوسط"],["قليل","بقليل"],["غير متوفر","غير متوفر"]];
const TARGET=5,MAXP=20; /* العدّاد من 20 (الحد الأقصى لكل منتج في البلدية خلال اليوم) — يصبح أخضر ابتداءً من TARGET=5 */
/* صور المنتجات: [رمز تعبيري, اسم ملف الصورة في مجلد img أو ""] — إن غاب الملف يظهر الرمز */
const PICS={"الطماطم الطازجة":["🍅","tomato"],"البصل الجاف":["🧅","onion"],"الجزر":["🥕","carrot"],"التفاح المحلي":["🍎","apple"],"الموز":["🍌","banana"],"البرتقال":["🍊","orange"],
"البطاطا":["🥔",""],"الخيار":["🥒",""],"الكوسة":["🥒",""],"الخس":["🥬",""],"الثوم الجاف":["🧄",""],"الثوم الأخضر":["🧄",""],"الفلفل الحار":["🌶️",""],"الفلفل الحلو":["🫑",""],"الفاصولياء الخضراء":["🫛",""],"البصل الأخضر":["🌱",""],
"المشمش":["🍑",""],"الخوخ":["🍑",""],"الفراولة":["🍓",""],"العنب":["🍇",""],"البطيخ الأحمر":["🍉",""],"البطيخ الأصفر":["🍈",""],
"الأرز":["🍚",""],"المعكرونة":["🍝",""],"الشاي":["🍵",""],"القهوة":["☕",""],"الحليب المجفف للبالغين":["🥛",""],"الحليب المجفف للأطفال":["🥛",""],"دقيق الأطفال":["🥛",""],
"اللوز":["🥜",""],"البيض":["🥚",""],"سمك السردين":["🐟",""],"اللحوم البيضاء المحلية (الدجاج)":["🍗",""],"لحوم الأبقار المحلية":["🥩",""],"لحوم الأغنام المحلية":["🥩",""],
"المياه المعدنية":["💧",""],"الفاصولياء الجافة":["🫘",""],"الزيوت الغذائية":["🫒",""]};
const pic=n=>{const p=PICS[n];if(!p)return"";
 return p[1]?`<span class="pic"><img src="img/${p[1]}.jpg" alt="" onerror="this.parentNode.textContent='${p[0]}'"></span>`:`<span class="pic">${p[0]}</span>`};
const bgStyle=n=>PICS[n]&&PICS[n][1]?` style="--bg:url(img/${PICS[n][1]}.jpg)"`:"";
const $=s=>document.querySelector(s);
const DIRS=["سطيف","بجاية","جيجل","ميلة","مسيلة","برج بوعريريج","بوسعادة"];
const S={dir:"",base:"",commune:"",type:"",point:"" /* لم يعد يُدخل: نقطة البيع تُحدَّد بالبلدية والنوع فقط */,cat:"",lat:null,lng:null,acc:null};
let cur={}, allCache=[], stack=["home"];

/* ---------- IndexedDB ---------- */
let db;
function openDB(){return new Promise((res,rej)=>{const r=indexedDB.open("prix-db",1);
 r.onupgradeneeded=()=>r.result.createObjectStore("records",{keyPath:"key"});
 r.onsuccess=()=>{db=r.result;res()};r.onerror=()=>rej(r.error)})}
const st=m=>db.transaction("records",m).objectStore("records");
const rp=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const getAllRaw=()=>rp(st("readonly").getAll());
/* «خارج القائمة»: سجلات المنتجات المخفية لا تظهر في الرصد ولا في الملخصات ولا في التصدير (تبقى محفوظة وتعود عند إلغاء الخاصية) */
const getAll=async()=>{const a=await getAllRaw();const h=new Set(PRODUCTS.filter(p=>p.hid).map(p=>p.cat+"\u0001"+p.name));return h.size?a.filter(r=>!h.has(r.cat+"\u0001"+r.product)):a};
const put=o=>rp(st("readwrite").put(o));
const del=k=>rp(st("readwrite").delete(k));

/* ---------- utils ---------- */
const today=()=>new Date().toLocaleDateString("en-CA");
const nowT=()=>new Date().toTimeString().slice(0,5);
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2000)}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const keyOf=p=>[today(),S.commune,S.type,S.point,p].join("|");

/* ---------- navigation ---------- */
const TITLES={manage:"تحيين المنتجات",home:"رصد الأسعار",setup:"نقطة البيع",cats:"الفئات",prods:"المنتجات",prog:"المتابعة",exp:"التصدير والإرسال"};
function go(n,push=true){
 document.querySelectorAll(".screen").forEach(s=>s.classList.remove("on"));
 $("#s-"+n).classList.add("on");$("#title").textContent=TITLES[n];
 if(push)stack.push(n);
 $("#back").style.display=n==="home"?"none":"";
 if(n==="home")stack=["home"],refreshHome();
 window.scrollTo(0,0);
}
$("#back").onclick=()=>{stack.pop();go(stack[stack.length-1]||"home",false)};

async function refreshHome(){
 if(!S.dir){$("#homeStat").innerHTML="اختر المديرية الولائية للتجارة للبدء";return}
 const a=await getAll();const d=today();
 const t=a.filter(r=>r.date===d&&(r.dir||S.dir)===S.dir);
 const pts=new Set(t.map(r=>r.commune+"|"+r.type+"|"+r.point));
 $("#homeStat").innerHTML=`اليوم: <b>${pts.size}</b> نقطة بيع — <b>${t.filter(r=>r.price>0).length}</b> سعر مسجّل<br>المجموع المحفوظ: ${a.length} سجل`;
}

/* ---------- location (optional) ---------- */
function locShow(){
 const i=$("#locInfo");if(!i)return;
 if(S.lat==null){i.innerHTML="لم يُحدَّد الموقع — يمكنك المتابعة دون تحديده";return}
 i.innerHTML=`✅ ${S.lat.toFixed(5)} ، ${S.lng.toFixed(5)}${S.acc!=null?` (دقة ≈ ${Math.round(S.acc)} م)`:""} <button class="rm" style="padding:4px 10px;font-size:14px" onclick="clearLoc()">✕ إزالة</button>`;
}
function clearLoc(){S.lat=S.lng=S.acc=null;locShow()}
function getLoc(){
 if(!navigator.geolocation){toast("الجهاز لا يدعم تحديد الموقع");return}
 $("#locInfo").textContent="⏳ جارٍ تحديد الموقع…";
 navigator.geolocation.getCurrentPosition(async p=>{
  S.lat=p.coords.latitude;S.lng=p.coords.longitude;S.acc=p.coords.accuracy;locShow();
  validate();
  if(S.commune&&S.type){
   const ex=(await getAll()).filter(samePt);
   for(const r of ex){r.lat=S.lat;r.lng=S.lng;r.acc=S.acc;await put(r)}
  }
  toast("تم تحديد الموقع");
 },e=>{
  $("#locInfo").textContent=e.code===1?"تم رفض إذن الموقع — فعّله من إعدادات المتصفح أو تابع دون موقع":e.code===3?"انتهت المهلة — جرّب في مكان مفتوح أو تابع دون موقع":"تعذّر تحديد الموقع — يمكنك المتابعة دونه";
 },{enableHighAccuracy:true,timeout:20000,maximumAge:0});
}

/* ---------- setup ---------- */
function renderTypes(){
 $("#types").innerHTML=TYPES.map(([n,i])=>`<button class="card ${S.type===n?"sel":""}" data-v="${n}"><span class="ic">${i}</span>${n}</button>`).join("");
 $("#types").querySelectorAll(".card").forEach(b=>b.onclick=()=>{S.type=b.dataset.v;renderTypes();validate()});
}
function validate(){
 S.commune=$("#commune").value.trim();
 $("#toCats").classList.toggle("dis",!(S.commune&&S.type));
}
$("#commune").oninput=()=>{validate();renderComChips();refreshBase()};
/* قائمة البلديات المحفوظة لكل مديرية */
function comStore(){try{return JSON.parse(localStorage.getItem("communes")||"{}")}catch(e){return{}}}
function comSave(m){try{localStorage.setItem("communes",JSON.stringify(m))}catch(e){}}
async function communeList(){
 const m=comStore();
 if(!m[S.dir]){ /* أول استعمال: تُملأ من البلديات المسجّلة سابقاً في هذا الهاتف */
  const a=(await getAll()).filter(r=>(r.dir||S.dir)===S.dir).map(r=>r.commune).filter(Boolean);
  m[S.dir]=[...new Set(a)];comSave(m);
 }
 return [...m[S.dir]].sort((x,y)=>x.localeCompare(y,"ar"));
}
function addCommune(c){const m=comStore();m[S.dir]=[...new Set([...(m[S.dir]||[]),c])];comSave(m)}
function delCommune(c){
 if(!confirm(`حذف «${c}» من قائمة البلديات؟ (الأسعار المسجَّلة لا تتأثر)`))return;
 const m=comStore();m[S.dir]=(m[S.dir]||[]).filter(x=>x!==c);comSave(m);renderComChips();
}
async function renderComChips(){
 const l=await communeList(),box=$("#comChips");
 box.style.display=l.length?"":"none";
 box.innerHTML=l.map(c=>`<span class="cchip ${c===S.commune?"sel":""}"><button class="cn" data-c="${esc(c)}">${esc(c)}</button><button class="cx" data-x="${esc(c)}" title="حذف">✕</button></span>`).join("");
 box.querySelectorAll(".cn").forEach(b=>b.onclick=()=>{$("#commune").value=b.dataset.c;validate();renderComChips();refreshBase()});
 box.querySelectorAll(".cx").forEach(b=>b.onclick=()=>delCommune(b.dataset.x));
}
/* تحميل أسعار رصد سابق لنفس البلدية كقيم أولية (تُحفظ بتاريخ اليوم وتبقى القائمة القديمة) */
async function refreshBase(){
 const c=$("#commune").value.trim();S.base="";
 const a=(await getAll()).filter(r=>(r.dir||S.dir)===S.dir&&r.commune===c&&r.date!==today());
 const ds={};a.forEach(r=>{ds[r.date]=(ds[r.date]||0)+(r.price>0?1:0)});
 const dates=Object.keys(ds).sort().reverse();
 $("#baseBox").style.display=dates.length?"":"none";
 $("#baseSel").innerHTML='<option value="">— رصد جديد فارغ —</option>'+dates.map(d=>`<option value="${d}">${d} (${ds[d]} سعر)</option>`).join("");
 $("#baseSel").onchange=()=>{S.base=$("#baseSel").value};
}
function startNew(){if(!S.dir){toast("اختر المديرية أولاً");return}
 S.type="";S.point="";S.cat="";S.base="";clearLoc();
 $("#commune").value=localStorage.getItem("commune")||"";
 renderTypes();validate();renderComChips();refreshBase();go("setup")}
function startNewPointSameCommune(){S.type="";S.point="";S.base="";clearLoc();renderTypes();validate();renderComChips();refreshBase();stack=["home"];go("setup")}
async function toCats(){editOrder=false;
 validate();if(!(S.commune&&S.type)){toast("أكمل البيانات");return}
 if(S.lat==null){const ex=(await getAll()).find(r=>samePt(r)&&r.lat!=null);if(ex){S.lat=ex.lat;S.lng=ex.lng;S.acc=ex.acc}}
 localStorage.setItem("commune",S.commune);addCommune(S.commune);
 renderCats();go("cats");
}
function ctxHTML(){return `🏛 ${esc(S.dir)}<br>📍 <b>${esc(S.commune)}</b> — ${esc(S.type)}`}
/* ---------- ترتيب الفئات (يُحفظ في الهاتف) ---------- */
let editOrder=false;
function catList(){
 let o=[];try{o=JSON.parse(localStorage.getItem("catOrder")||"[]")}catch(e){}
 const names=CATS.map(c=>c[0]);
 const ord=[...o.filter(n=>names.includes(n)),...names.filter(n=>!o.includes(n))];
 return ord.map(n=>CATS.find(c=>c[0]===n));
}
function saveOrder(l){try{localStorage.setItem("catOrder",JSON.stringify(l.map(c=>c[0])))}catch(e){}}
const orderedProducts=()=>catList().flatMap(([c])=>ACT().filter(p=>p.cat===c));
function moveCat(i,d){const l=catList(),j=i+d;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];saveOrder(l);renderCats()}
function toggleOrder(){editOrder=!editOrder;renderCats()}
function resetOrder(){try{localStorage.removeItem("catOrder")}catch(e){}renderCats();toast("تمت استعادة الترتيب الافتراضي")}
async function renderCats(){
 $("#ctx1").innerHTML=ctxHTML();
 const a=(await getAll()).filter(samePt);
 const l=catList();
 $("#ordBtn").textContent=editOrder?"✔ تم — حفظ الترتيب":"↕ تعديل ترتيب الفئات";
 $("#ordReset").style.display=editOrder?"":"none";
 $("#cats").className=editOrder?"":"grid";
 if(editOrder){
  $("#cats").innerHTML=l.map(([n,i,fr],k)=>`<div class="ordrow"><span class="ic">${i}</span><span class="on">${esc(n)}<small class="fr">${esc(fr||"")}</small></span><button class="mv" ${k===0?"disabled":""} onclick="moveCat(${k},-1)">▲</button><button class="mv" ${k===l.length-1?"disabled":""} onclick="moveCat(${k},1)">▼</button></div>`).join("");
  return;
 }
 $("#cats").innerHTML=l.filter(([n])=>ACT().some(p=>p.cat===n)).map(([n,i,fr])=>{const c=new Set(a.filter(r=>r.cat===n).map(r=>r.product)).size,t=ACT().filter(p=>p.cat===n).length;
  return `<button class="card" data-v="${esc(n)}"><span class="ic">${i}</span>${esc(n)}<small class="fr">${esc(fr||"")}</small>${c?`<br><small style="color:var(--g)">✔ <bdi dir="ltr">${c} / ${t}</bdi> منتج</small>`:""}</button>`}).join("");
 $("#cats").querySelectorAll(".card").forEach(b=>b.onclick=()=>openCat(b.dataset.v));
}

/* ---------- products ---------- */
const samePt=r=>r.date===today()&&(r.dir||S.dir)===S.dir&&r.commune===S.commune&&r.type===S.type&&r.point===S.point;
/* آخر رصد سابق لنفس المنتج في نفس نقطة البيع (نفس البلدية والنوع والاسم) — مرجع «السعر ثابت» */
/* القيم الثابتة: التسجيلات السابقة التي فُعّلت فيها خانة «ثابت» (سعر أو «غير متوفر») */
function prevList(name){
 const t=today();
 const base=allCache.filter(r=>(r.dir||S.dir)===S.dir&&r.commune===S.commune&&r.product===name&&r.date<t&&r.fixed&&(r.price>0||r.avail==="غير متوفر"));
 const pick=a=>{const d=a.reduce((m,r)=>r.date>m?r.date:m,"");return a.filter(r=>r.date===d).sort((x,y)=>(x.seq||0)-(y.seq||0)).map(r=>({price:r.price,date:r.date,avail:r.avail}))};
 const same=base.filter(r=>r.type===S.type);
 if(same.length)return pick(same);
 return base.length?pick(base).slice(0,1):[]; /* نفس البلدية، نوع نقطة بيع آخر: قيمة واحدة */
}
const blank=ref=>({avail:"",price:"",size:"",fixed:false,ref:ref||null});
const fromPrev=ref=>({avail:ref.avail,price:ref.price>0?String(ref.price):"",size:"",fixed:true,ref});
async function openCat(cat,fresh){
 S.cat=cat;S.fresh=!!fresh;allCache=await getAll();cur={};
 ACT().filter(p=>p.cat===cat).forEach(p=>{
  const rs=allCache.filter(r=>samePt(r)&&r.product===p.name).sort((a,b)=>(a.seq||0)-(b.seq||0));
  const pv=prevList(p.name);
  if(!fresh&&rs.length){
   cur[p.name]=[...rs.map((r,i)=>({avail:r.avail,price:r.price>0?String(r.price):"",size:r.size||"",fixed:!!r.fixed,ref:pv[i]||null})),blank()];
  }else if(p.off){
   /* منتج غير متوفر موسمياً: يظهر «غير متوفر» مسبقاً */
   cur[p.name]=[{avail:"غير متوفر",price:"",size:"",fixed:false,ref:null}];
  }else if(!fresh&&S.base){
   /* أسعار محمّلة من رصد سابق: تُعدَّل فقط التي تغيّرت */
   const br=allCache.filter(r=>(r.dir||S.dir)===S.dir&&r.commune===S.commune&&r.date===S.base&&r.product===p.name);
   const bt=(br.some(r=>r.type===S.type)?br.filter(r=>r.type===S.type):br).sort((a,b)=>(a.seq||0)-(b.seq||0));
   cur[p.name]=[...bt.map(r=>r.price>0||r.avail==="غير متوفر"?fromPrev({price:r.price,date:S.base,avail:r.avail}):{avail:r.avail,price:"",size:"",fixed:false,ref:null}),blank()];
  }else if(!fresh&&p.def>0){
   /* سعر افتراضي معرَّف في «تحيين المنتجات»: يُكتب مسبقاً وخانة «ثابت» مفعّلة */
   cur[p.name]=[fromPrev({price:p.def,avail:"متوسط",def:true,date:""}),blank()];
  }else{
   /* لا تسجيلات اليوم: تُعبَّأ أسعار الرصد السابق وخانة «ثابت» مفعّلة افتراضياً */
   const rest=pv.slice(rs.length);
   cur[p.name]=[...rest.map(fromPrev),blank()];
  }
 });
 const prev=allCache.filter(r=>samePt(r)&&r.cat===cat&&r.price>0).length;
 $("#ctx2").innerHTML=ctxHTML()+`<br>الفئة: <b>${esc(cat)}</b>`+(S.base&&!fresh?`<br>📅 الأسعار محمّلة من رصد ${S.base} — غيّر فقط ما تغيّر (تُحفظ بتاريخ اليوم)`:"")+(fresh&&prev?`<br>➕ نموذج جديد — الأسعار السابقة (${prev}) محفوظة وتُحسب في العدّاد`:"");
 renderProds();go("prods");
}
function othersCount(name){
 return allCache.filter(r=>r.date===today()&&(r.dir||S.dir)===S.dir&&r.commune===S.commune&&r.product===name&&r.price>0&&(S.fresh||!samePt(r))).length;
}
function findInput(n,i){
 for(const el of document.querySelectorAll(".prod"))if(el.dataset.n===n){const x=el.querySelectorAll(".ent")[i];return x&&x.querySelector(".price input")}
}
function renderProds(){
 $("#plist").innerHTML=ACT().filter(p=>p.cat===S.cat).map(p=>{
  const es=cur[p.name];
  return `<div class="prod${p.off?" off":""}" data-n="${esc(p.name)}"${bgStyle(p.name)}>
  <div class="top"><div>${pic(p.name)}<span class="nm">${esc(p.name)}</span> <span class="un">— ${esc(p.unit)}</span>${p.fr?`<small class="fr">${esc(p.fr)}</small>`:""}${p.off?`<small class="offtag">🚫 غير متوفر موسمياً</small>`:""}</div><span class="badge"></span></div>
  ${es.map((c,i)=>`<div class="ent" data-i="${i}">
   ${es.length>1?`<div class="muted" style="margin-top:6px">السعر ${i+1}</div>`:""}
   <div class="chips">${AV.map(([v,l])=>`<button class="chip ${c.avail===v?"sel":""}" data-v="${v}">${l}</button>`).join("")}</div>
   <label class="fx"><input type="checkbox" class="fxc" ${c.fixed?"checked":""}> 🔒 ثابت — لا يُعاد إدخاله${c.ref?(c.ref.def?` <small>(السعر الافتراضي: <bdi dir="ltr">${c.ref.price}</bdi> دج)</small>`:` <small>(رصد ${c.ref.date}: ${c.ref.avail==="غير متوفر"?"غير متوفر":`<bdi dir="ltr">${c.ref.price}</bdi> دج`})</small>`):""}</label>
   <div class="price"><input type="number" inputmode="decimal" min="0" step="any" placeholder="${c.ref&&!c.fixed?esc("كان: "+c.ref.price):"السعر"}" value="${esc(c.price)}" ${c.avail==="غير متوفر"?"disabled":""}${c.fixed?" readonly":""}><span>دج</span>${es.length>1?`<button class="rm">✕</button>`:""}</div>
  </div>`).join("")}
  <button class="addp">＋ سعر آخر لنفس المنتج (محل آخر في السوق)</button>
  </div>`}).join("");
 document.querySelectorAll(".prod").forEach(el=>{
  const n=el.dataset.n;
  el.querySelectorAll(".ent").forEach(ent=>{
   const i=+ent.dataset.i;
   ent.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{
    const v=b.dataset.v,c=cur[n][i],was=c.avail;c.avail=c.avail===v?"":v;
    if(c.avail==="غير متوفر")c.price="";
    if(c.avail==="غير متوفر"||was==="غير متوفر")c.fixed=false;
    renderProds();
   });
   const fx=ent.querySelector(".fxc");
   if(fx)fx.onchange=()=>{const c=cur[n][i];
    if(fx.checked){
     if(c.avail!=="غير متوفر"&&!(parseFloat(c.price)>0)){
      if(c.ref){c.avail=c.ref.avail;c.price=c.ref.price>0?String(c.ref.price):""}
      else{fx.checked=false;toast("أدخل السعر أو اختر «غير متوفر» أولاً ثم فعّل الخانة");return}
     }
     if(!c.avail)c.avail="متوسط";
     c.fixed=true;renderProds();
    }else{
     c.fixed=false;if(c.avail==="غير متوفر")c.avail="";c.price="";
     renderProds();const inp=findInput(n,i);if(inp&&!inp.disabled)inp.focus();
    }};
   ent.querySelector(".price input").oninput=e=>{const c=cur[n][i];c.price=e.target.value;
    if(c.price&&!c.avail){c.avail="متوسط";ent.querySelectorAll(".chip").forEach(x=>x.classList.toggle("sel",x.dataset.v===c.avail))}
    badge(el,n)};
   const rm=ent.querySelector(".rm");
   if(rm)rm.onclick=()=>{cur[n].splice(i,1);renderProds()};
  });
  el.querySelector(".addp").onclick=()=>{if(othersCount(n)+cur[n].length>=MAXP){toast(`الحد الأقصى ${MAXP} سعراً لهذا المنتج`);return}cur[n].push(blank(prevList(n)[cur[n].length+(S.fresh?allCache.filter(r=>samePt(r)&&r.product===n).length:0)]));renderProds();
   const inp=findInput(n,cur[n].length-1);if(inp)inp.scrollIntoView({block:"center"})};
  badge(el,n);
 });
}
/* تعديل كل مواد الفئة دفعة واحدة (نهاية موسم الخضر والفواكه مثلاً) */
function bulk(kind){
 const names=ACT().filter(p=>p.cat===S.cat).map(p=>p.name);
 if(kind==="lock"){
  let k=0;names.forEach(n=>cur[n].forEach(c=>{if(c.avail==="غير متوفر"||parseFloat(c.price)>0){if(!c.fixed)k++;c.fixed=true}}));
  toast(k?`تم تثبيت ${k} مادة`:"لا توجد مواد مُدخلة لتثبيتها");
 }else if(kind==="unlock"){
  if(!names.some(n=>cur[n].some(c=>c.fixed))){toast("لا توجد مواد مثبتة");return}
  if(!confirm("سيُفرَّغ سعر المواد المثبتة (أو حالة «غير متوفر») لتعيد إدخاله. متابعة؟"))return;
  names.forEach(n=>cur[n].forEach(c=>{if(c.fixed){c.fixed=false;if(c.avail==="غير متوفر")c.avail="";c.price=""}}));
 }else if(kind==="na"){
  if(!confirm("وضع كل مواد هذه الفئة «غير متوفر»؟ (تُمسح الأسعار غير المحفوظة في هذه الشاشة)"))return;
  names.forEach(n=>{cur[n]=[{avail:"غير متوفر",price:"",size:"",fixed:false,ref:(cur[n][0]&&cur[n][0].ref)||null}]});
  toast("الآن فعّل «ثابت» أو اضغط «تثبيت الكل» كي لا يُعاد الإدخال");
 }
 renderProds();
}
function badge(el,n){
 const es=cur[n];
 const c=othersCount(n)+es.filter(x=>parseFloat(x.price)>0).length;
 const b=el.querySelector(".badge");b.innerHTML=`<bdi dir="ltr">${c} / ${MAXP}</bdi> `+(c>=MAXP?"— الحد الأقصى":"أسعار");
 b.classList.toggle("ok",c>=TARGET);
 el.classList.toggle("has",es.some(x=>x.avail));
}
async function saveCat(again){
 for(const p of ACT().filter(p=>p.cat===S.cat)){
  const tot=othersCount(p.name)+cur[p.name].filter(x=>parseFloat(x.price)>0).length;
  if(tot>MAXP){toast(`${p.name}: ${tot} سعراً — الحد الأقصى ${MAXP}. احذف ${tot-MAXP} بزر ✕`);return}
 }
 let n=0;const all=await getAll();
 for(const p of ACT().filter(p=>p.cat===S.cat)){
  let seq=0;
  if(S.fresh){seq=Math.max(-1,...all.filter(r=>samePt(r)&&r.product===p.name).map(r=>r.seq||0))+1}
  else for(const r of all)if(samePt(r)&&r.product===p.name)await del(r.key);
  for(const c of cur[p.name]){
   const price=parseFloat(c.price);
   if(!c.avail&&!(price>0))continue;
   await put({key:[today(),S.dir,S.commune,S.type,S.point,p.name,seq].join("|"),seq,dir:S.dir,date:today(),time:nowT(),commune:S.commune,type:S.type,point:S.point,cat:p.cat,
    lat:S.lat,lng:S.lng,acc:S.acc,product:p.name,fr:p.fr||"",unit:p.unit,size:"",price:price>0?price:0,avail:c.avail||"متوسط",fixed:!!(c.fixed&&(price>0||c.avail==="غير متوفر"))});
   seq++;n++;
  }
 }
 toast(`تم الحفظ (${n} تسجيل)`);
 stack=["home","setup"];await renderCats();go("cats",false);stack.push("cats");
 if(again)await openCat(S.cat,true);
}

/* ---------- progress ---------- */
async function showProgress(){
 if(!S.dir){toast("اختر المديرية أولاً");return}
 const a=(await getAll()).filter(r=>(r.dir||S.dir)===S.dir);
 const coms=[...new Set(a.map(r=>r.commune))],dates=[...new Set(a.map(r=>r.date))].sort().reverse();
 if(!a.length){toast("لا توجد بيانات بعد");return}
 $("#pcom").innerHTML=coms.map(c=>`<option>${esc(c)}</option>`).join("");
 const fillDates=()=>{ /* فقط الأيام التي تم فيها الرصد في البلدية المختارة */
  const c=$("#pcom").value,ds=[...new Set(a.filter(r=>r.commune===c).map(r=>r.date))].sort().reverse();
  $("#pdate").innerHTML=ds.map(d=>`<option>${d}</option>`).join("");
 };
 fillDates();
 $("#pcom").onchange=()=>{fillDates();drawProg()};$("#pdate").onchange=()=>drawProg();
 drawProg(a);go("prog");
}
async function drawProg(a){
 if(!Array.isArray(a))a=(await getAll()).filter(r=>(r.dir||S.dir)===S.dir);
 const c=$("#pcom").value,d=$("#pdate").value;
 const rows=a.filter(r=>r.commune===c&&r.date===d);
 const pts=new Set(rows.map(r=>r.type+"|"+r.point));
 $("#ptab").innerHTML=`<tr><th>المنتج</th><th>الأسعار</th><th>متوفر</th><th>غير متوفر</th></tr>`+
 orderedProducts().map((p,k,arr)=>{const r=rows.filter(x=>x.product===p.name);
  const np=r.filter(x=>x.price>0).length,nu=r.filter(x=>x.avail==="غير متوفر").length,na=r.length-nu;
  return (k===0||arr[k-1].cat!==p.cat?`<tr class="gr"><td colspan="4">${esc(p.cat)}</td></tr>`:"")+`<tr><td>${pic(p.name)}${esc(p.name)} <small class="muted">${esc(p.unit)}</small></td><td style="color:${np>=TARGET?"var(--g)":"var(--rd)"};font-weight:700"><bdi dir="ltr">${np} / ${MAXP}</bdi></td><td>${na}</td><td>${nu}</td></tr>`}).join("");
 $("#pnote").textContent=`عدد نقاط البيع المعاينة: ${pts.size}. الأحمر = أقل من 5 أسعار، والأخضر ابتداءً من 5 (الحد الأقصى 20).`;
}

/* ---------- export ---------- */
const NAME_AR="اسم المنتج بالعربية حسب اسماء المنتوجات",NAME_FR="اسم المنتج بالفرنسية حسب اسماء المنتوجات";
const HEAD=["المديرية","التاريخ","الوقت","البلدية","نوع نقطة البيع","الفئة",NAME_AR,NAME_FR,"الوحدة","السعر (دج)","درجة التوفر","خط العرض","خط الطول","الدقة (م)","رابط الخريطة","سعر ثابت"];
const AVL={"كثرة":"متوفر بكثرة","متوسط":"متوفر بكمية متوسطة","قليل":"متوفر بقليل","غير متوفر":"غير متوفر"};
const frOf=r=>r.fr||(PRODUCTS.find(p=>p.name===r.product)||{}).fr||"";
const toRow=r=>[r.dir||"",r.date,r.time,r.commune,r.type,r.cat,r.product,frOf(r),r.unit,r.price>0?r.price:"",AVL[r.avail]||r.avail,r.lat!=null?+r.lat.toFixed(6):"",r.lat!=null?+r.lng.toFixed(6):"",r.acc!=null?Math.round(r.acc):"",r.lat!=null?`https://maps.google.com/?q=${r.lat},${r.lng}`:"",r.fixed?"نعم":""];
const SH=["المديرية","التاريخ","البلدية","الفئة",NAME_AR,NAME_FR,"الوحدة","درجة التوفر","عدد الأسعار","أدنى سعر","أعلى سعر","المتوسط","الوسيط"];
function med(a){const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2}
const r2=x=>Math.round(x*100)/100;
/* الترتيب: المديرية ← التاريخ ← البلدية ← ترتيب الفئات ← ترتيب المنتجات في قائمة «اسماء المنتوجات» */
const catIdx=c=>{const i=catList().findIndex(x=>x[0]===c);return i<0?99:i};
const prodIdx=n=>{const i=PRODUCTS.findIndex(p=>p.name===n);return i<0?9999:i};
const cmp=(a,b)=>a<b?-1:a>b?1:0;
function sorter(){const ci={};catList().forEach((c,i)=>ci[c[0]]=i);const pi={};PRODUCTS.forEach((p,i)=>pi[p.name]=i);
 return (x,y)=>cmp(x.dir||"",y.dir||"")||cmp(x.date,y.date)||cmp(x.commune,y.commune)||cmp(x.type||"",y.type||"")||((ci[x.cat]??99)-(ci[y.cat]??99))||((pi[x.product]??9999)-(pi[y.product]??9999))||((x.seq||0)-(y.seq||0))}
const AV_ORDER=["كثرة","متوسط","قليل","غير متوفر"];
function summaryRows(rows){
 const g={},order=[],srt=sorter();
 rows.forEach(r=>{
  const k=[r.dir||"",r.date,r.commune,r.cat,r.product,r.unit].join("|");
  if(!g[k]){g[k]={r,v:[],av:{}};order.push(k)}
  if(r.price>0)g[k].v.push(r.price);
  g[k].av[r.avail]=(g[k].av[r.avail]||0)+1;
 });
 return order.map(k=>g[k]).sort((a,b)=>srt(a.r,b.r)).map(({r,v,av})=>{
  const top=AV_ORDER.filter(x=>av[x]).sort((x,y)=>av[y]-av[x])[0];
  return [r.dir||"",r.date,r.commune,r.cat,r.product,frOf(r),r.unit,AVL[top]||"",v.length||"",v.length?Math.min(...v):"",v.length?Math.max(...v):"",v.length?r2(v.reduce((a,b)=>a+b,0)/v.length):"",v.length?r2(med(v)):""];
 });
}
async function showExport(){
 if(!S.dir){toast("اختر المديرية أولاً");return}
 const a=await getAll();
 if(!a.length){toast("لا توجد بيانات بعد");return}
 const dates=[...new Set(a.map(r=>r.date))].sort().reverse();
 $("#edate").innerHTML=`<option value="">كل البيانات (${a.length} سجل)</option>`+dates.map(d=>`<option>${d}</option>`).join("");
 $("#expStat").innerHTML=`المحفوظ في الهاتف: <b>${a.length}</b> سجل`;
 const ds=[...new Set(a.map(r=>r.dir||"").filter(Boolean))];
 $("#edir").innerHTML='<option value="">كل المديريات</option>'+ds.map(x=>`<option>${x}</option>`).join("");
 $("#edir").value=ds.includes(S.dir)?S.dir:"";
 $("#mailHelp").style.display="none";prep=null;
 $("#edate").onchange=$("#edir").onchange=()=>{prep=null;$("#mailHelp").style.display="none";prepShare()};
 go("exp");prepShare();
}
async function selRows(){const d=$("#edate").value;const a=await getAll();
 return a.filter(r=>(!d||r.date===d)&&(!$("#edir").value||(r.dir||"")===$("#edir").value)).sort(sorter())}
/* اسم الملف: تاريخ ووقت التصدير */
function stamp(){const d=new Date(),p=n=>String(n).padStart(2,"0");return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}`}
const fname=ext=>`prix_${stamp()}.${ext}`;
const named=f=>new File([f],fname("xlsx"),{type:f.type});
function csvBlob(rows,sum){
 const q=v=>`"${String(v).replace(/"/g,'""')}"`;
 const t="\ufeff"+(sum?[SH,...summaryRows(rows)]:[HEAD,...rows.map(toRow)]).map(r=>r.map(q).join(";")).join("\r\n");
 return new Blob([t],{type:"text/csv;charset=utf-8"});
}
/* minimal xlsx writer (zip "store") */
function crc32(b){let c,t=crc32.t;if(!t){t=crc32.t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}}
 let r=-1;for(let i=0;i<b.length;i++)r=t[(r^b[i])&255]^(r>>>8);return(r^-1)>>>0}
function zip(files){
 const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const[name,txt]of files){
  const nb=enc.encode(name),d=enc.encode(txt),c=crc32(d);
  const h=new DataView(new ArrayBuffer(30));
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);
  h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nb.length,true);
  parts.push(h.buffer,nb,d);
  const e=new DataView(new ArrayBuffer(46));
  e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);
  e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,d.length,true);e.setUint16(28,nb.length,true);e.setUint32(42,off,true);
  cen.push(e.buffer,nb);off+=30+nb.length+d.length;
 }
 let cs=0;cen.forEach(x=>cs+=x.byteLength||x.length);
 const z=new DataView(new ArrayBuffer(22));
 z.setUint32(0,0x06054b50,true);z.setUint16(8,files.length,true);z.setUint16(10,files.length,true);z.setUint32(12,cs,true);z.setUint32(16,off,true);
 return new Blob([...parts,...cen,z.buffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
function colL(i){return String.fromCharCode(65+i)}
function sheetXml(all,widths){
 const sd=all.map((r,ri)=>`<row r="${ri+1}">`+r.map((v,ci)=>{
  const ref=colL(ci)+(ri+1);
  if(typeof v==="number")return `<c r="${ref}"><v>${v}</v></c>`;
  return `<c r="${ref}" t="inlineStr"><is><t>${esc(v)}</t></is></c>`}).join("")+`</row>`).join("");
 return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+`<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView rightToLeft="1" workbookViewId="0"/></sheetViews><cols>${(Array.isArray(widths)?widths:Array(widths).fill(18)).map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${sd}</sheetData></worksheet>`;
}
function xlsxBlob(rows){
 const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 return zip([
 ["[Content_Types].xml",X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
 ["_rels/.rels",X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
 ["xl/workbook.xml",X+'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="الأسعار" sheetId="1" r:id="rId1"/><sheet name="الملخص" sheetId="2" r:id="rId2"/><sheet name="اسماء المنتوجات" sheetId="3" r:id="rId3"/></sheets></workbook>'],
 ["xl/_rels/workbook.xml.rels",X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/></Relationships>'],
 ["xl/worksheets/sheet1.xml",sheetXml([HEAD,...rows.map(toRow)],[14,12,8,16,14,30,36,34,14,12,20,12,12,10,30,10])],
 ["xl/worksheets/sheet2.xml",sheetXml([SH,...summaryRows(rows)],[14,12,16,30,36,34,14,20,12,10,10,10,10])],
 ["xl/worksheets/sheet3.xml",sheetXml(orderedProducts().map(p=>[p.name,p.fr||""]),[48,44])]
 ]);
}
async function makeFile(kind){const rows=await selRows();
 if(!rows.length){toast("لا توجد بيانات");return null}
 const b=kind==="xlsx"?xlsxBlob(rows):csvBlob(rows,kind==="csvsum");
 return new File([b],kind==="csvsum"?fname("csv").replace("prix_","resume_"):fname(kind),{type:b.type});
}
function download(f){const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function doExport(k){const f=await makeFile(k);if(f){download(f);toast("تم إنشاء الملف")}}
/* الملف والنص يُجهَّزان مسبقاً حتى تُستدعى المشاركة مباشرة عند الضغط (المتصفح يرفضها إن تأخرت) */
let prep=null;
const prepKey=()=>$("#edate").value+"|"+$("#edir").value;
async function prepShare(){
 const key=prepKey();
 const f=await makeFile("xlsx");
 prep=f?{key,f,text:await summary()}:null;
}
async function ensurePrep(){if(!prep||prep.key!==prepKey())await prepShare();return prep}
/* المشاركة تُستدعى مرة واحدة فقط: أي محاولة ثانية تُرفض بـ NotAllowedError لأن المحاولة الأولى تستهلك إذن الضغط */
async function doShare(data,note){
 const f=data.files[0];
 if(!(navigator.share&&navigator.canShare&&navigator.canShare({files:[f]}))){note.err="المشاركة بالملفات غير مدعومة في هذا المتصفح";return false}
 try{await navigator.share(data);return true}catch(e){
  if(e.name==="AbortError")return true;
  note.err=e.name+(e.message?" — "+e.message:"");return false;
 }
}
async function shareFile(){
 const p=await ensurePrep();if(!p){toast("لا توجد بيانات");return}
 const nf=named(p.f);
 if(await doShare({files:[nf],title:"رصد الأسعار"},{}))return;
 download(nf);toast("المشاركة غير مدعومة هنا — تم تنزيل الملف");
}
const RISE_MIN=0; /* نسبة الارتفاع الدنيا لوسم 🟡 (0 = أي ارتفاع) */
async function summary(only){
 let rows=await selRows();
 const D=$("#edate").value||rows.reduce((m,r)=>r.date>m?r.date:m,"");
 rows=rows.filter(r=>r.date===D);
 const all=await getAll();
 const by={};
 rows.forEach(r=>{const k=(r.dir?r.dir+" — ":"")+r.commune;(by[k]=by[k]||[]).push(r)});
 let t=only?`🔴 منتجات غير متوفرة — ${D}\n`:`رصد أسعار — ${D}\n🟡 = ارتفاع عن آخر رصد سابق | 🔴 = غير متوفر\n`;
 let any=false;
 for(const k in by){
  const R=by[k];let blk=`\n📍 ${k}\n`;const warn=[];
  orderedProducts().forEach(p=>{
   const pr=R.filter(r=>r.product===p.name);
   const v=pr.filter(r=>r.price>0).map(r=>r.price);
   const un=pr.filter(r=>r.avail==="غير متوفر").length;
   if(v.length&&!only){
    const m=v.reduce((x,y)=>x+y,0)/v.length,md=med(v);
    const ref=all.filter(r=>r.product===p.name&&r.commune===R[0].commune&&(r.dir||"")===(R[0].dir||"")&&r.date<D&&r.price>0);
    let flag="• ",tail="";
    if(ref.length){
     const pd=ref.reduce((x,r)=>r.date>x?r.date:x,"");
     const pm=med(ref.filter(r=>r.date===pd).map(r=>r.price));
     if(md>pm*(1+RISE_MIN)){flag="🟡 ⬆️ ";tail=` (ارتفاع +${((md/pm-1)*100).toFixed(0)}% عن ${pd})`}
    }
    blk+=`${flag}${p.name} (${p.unit}): ${v.length} أسعار، من ${Math.min(...v)} إلى ${Math.max(...v)}، متوسط ${m.toFixed(0)}، وسيط ${md.toFixed(0)} دج${tail}\n`;
   }
   if(un)warn.push(`🔴 ⚠️ ${p.name} (${p.unit}): غير متوفر${pr.length>1?` في ${un} من ${pr.length} نقطة`:""}`);
  });
  if(only){if(warn.length){any=true;t+=`\n📍 ${k}\n`+warn.join("\n")+"\n"}}
  else{t+=blk;if(warn.length)t+=`\n🔴 تحذير — منتجات غير متوفرة:\n`+warn.join("\n")+"\n"}
 }
 if(only&&!any)t+="\n✅ لا توجد منتجات غير متوفرة\n";
 return t;
}
async function shareWA(){window.open("https://wa.me/?text="+encodeURIComponent(await summary(true)),"_blank")}
/* البريد: لا يمكن إرفاق ملف عبر رابط mailto، لذا نستعمل قائمة المشاركة بالملف. إن لم تتوفر ننزّل الملف ثم يفتح العون البريد بنفسه */
async function shareMail(){
 /* إن كان الملف جاهزاً تُستدعى المشاركة فوراً داخل نفس الضغطة (قبل أي await) */
 let p=(prep&&prep.key===prepKey())?prep:null;
 if(!p){p=await ensurePrep();if(!p){toast("لا توجد بيانات");return}}
 const subject="رصد الأسعار — "+($("#edate").value||"كل البيانات"),note={};
 const nf=named(p.f);lastName=nf.name;lastFile=nf;
 if(await doShare({files:[nf],title:subject,text:p.text},note))return;
 download(nf);
 $("#mailHelp").style.display="block";
 $("#mailHelp").innerHTML=`📥 تم تنزيل الملف <b>${esc(nf.name)}</b> في هاتفك.${note.err?`<br><small>تعذّرت المشاركة المباشرة: ${esc(note.err)}</small>`:""}<br>جرّب «إعادة المشاركة» (ملف فقط)، أو افتح البريد ثم اضغط 📎 وأرفق الملف من «التنزيلات».<button class="btn" onclick="retryShare()">📤 إعادة المشاركة (الملف فقط)</button><button class="btn alt" onclick="openMail()">✉️ فتح البريد</button>`;
 $("#mailHelp").scrollIntoView({block:"center"});
}
let lastFile=null;
async function retryShare(){ /* ضغطة جديدة = إذن جديد؛ بدون عنوان ولا نص */
 if(!lastFile)return;const note={};
 if(await doShare({files:[lastFile]},note))return;
 toast("تعذّرت المشاركة: "+(note.err||""));
}
function openMail(){
 location.href="mailto:?subject="+encodeURIComponent("رصد الأسعار — "+($("#edate").value||"كل البيانات"))+"&body="+encodeURIComponent("مرفق: "+lastName+" (من مجلد التنزيلات)");
}
async function wipe(){
 const d=$("#edate").value;
 if(!confirm(d?`حذف كل بيانات ${d} ؟ (تأكد أنك صدّرتها)`:"حذف كل البيانات المحفوظة ؟ (تأكد أنك صدّرتها)"))return;
 const a=await getAllRaw();for(const r of a)if((!d||r.date===d)&&(!$("#edir").value||(r.dir||"")===$("#edir").value))await del(r.key);
 toast("تم الحذف");go("home");
}

/* ---------- تحيين المنتجات ---------- */
let mEdit=-1;
function showManage(){
 $("#mcat").innerHTML=CATS.map(([n,i,fr])=>`<option value="${esc(n)}">${esc(n)} — ${esc(fr)}</option>`).join("");
 $("#mcat").onchange=()=>{mEdit=-1;renderManage()};
 mEdit=-1;renderManage();go("manage");
}
function renderManage(){
 const c=$("#mcat").value;
 const l=PRODUCTS.map((p,i)=>[p,i]).filter(([p])=>p.cat===c);
 $("#mlist").innerHTML=l.length?l.map(([p,i],k)=>`<div class="ordrow${i===mEdit?" editing":""}${p.off?" off":""}${p.hid?" hid":""}"><span class="on">${esc(p.name)} <small class="muted">— ${esc(p.unit)}${p.def>0?` — <bdi dir="ltr">${p.def}</bdi> دج`:""}</small><small class="fr">${esc(p.fr||"")}</small>${p.off?'<small class="offtag">🚫 غير متوفر موسمياً</small>':""}${p.hid?'<small class="offtag hidtag">👁‍🗨 خارج القائمة — مخفي من الرصد والتصدير</small>':""}</span><button class="mv sm" ${k===0?"disabled":""} onclick="moveProd(${i},-1)">▲</button><button class="mv sm" ${k===l.length-1?"disabled":""} onclick="moveProd(${i},1)">▼</button><button class="mv sm" title="${p.hid?'إرجاع إلى القائمة':'خارج القائمة (إخفاء)'}" onclick="toggleHid(${i})">${p.hid?"👁":"🙈"}</button><button class="mv sm" title="غير متوفر موسمياً" onclick="toggleOff(${i})">${p.off?"✅":"🚫"}</button><button class="mv sm" onclick="editProd(${i})">✎</button><button class="mv sm" style="color:var(--rd)" onclick="delProd(${i})">🗑</button></div>`).join(""):'<p class="muted">لا توجد منتجات في هذه الفئة</p>';
 const e=mEdit>=0?PRODUCTS[mEdit]:null;
 $("#mmoveBox").style.display=e?"":"none";
 if(e){$("#mmove").innerHTML=CATS.map(([n,i,fr])=>`<option value="${esc(n)}">${esc(n)}</option>`).join("");$("#mmove").value=e.cat}
 $("#mname").value=e?e.name:"";$("#mfr").value=e?(e.fr||""):"";$("#munit").value=e?e.unit:"";$("#mdef").value=e&&e.def>0?e.def:"";
 $("#mok").textContent=e?"💾 حفظ التعديل":"➕ إضافة المنتج";
 $("#mcancel").style.display=e?"":"none";
 $("#mform").querySelector("h2").textContent=e?"تعديل المنتج":"إضافة منتج جديد";
}
/* ترتيب المنتجات داخل الفئة + «غير متوفر موسمياً» (يُنزَل المنتج إلى آخر الفئة) */
function catIdxs(cat){return PRODUCTS.map((p,i)=>p.cat===cat?i:-1).filter(i=>i>=0)}
function moveProd(i,d){
 const ix=catIdxs(PRODUCTS[i].cat),k=ix.indexOf(i),j=ix[k+d];if(j===undefined)return;
 [PRODUCTS[i],PRODUCTS[j]]=[PRODUCTS[j],PRODUCTS[i]];if(mEdit===i)mEdit=j;else if(mEdit===j)mEdit=i;
 persistProducts();renderManage();
}
function toggleOff(i){
 const p=PRODUCTS[i];p.off=!p.off;if(!p.off)delete p.off;
 PRODUCTS.splice(i,1);
 const cat=p.cat,ix=catIdxs(cat);
 let pos;
 if(p.off){pos=ix.length?ix[ix.length-1]+1:PRODUCTS.length}            /* إلى آخر الفئة */
 else{const f=ix.find(x=>PRODUCTS[x].off);pos=f===undefined?(ix.length?ix[ix.length-1]+1:PRODUCTS.length):f} /* قبل أول منتج غير متوفر */
 PRODUCTS.splice(pos,0,p);
 mEdit=-1;persistProducts();renderManage();
 toast(p.off?"نُقل المنتج إلى الأسفل: غير متوفر موسمياً":"أُعيد المنتج: متوفر");
}
function toggleHid(i){
 const p=PRODUCTS[i];p.hid=!p.hid;if(!p.hid)delete p.hid;
 persistProducts();renderManage();
 toast(p.hid?"«"+p.name+"»: خارج القائمة — لن يظهر في الرصد ولا في الملف":"«"+p.name+"»: أُعيد إلى القائمة");
}
function editProd(i){mEdit=i;renderManage();$("#mname").focus()}
function cancelEdit(){mEdit=-1;renderManage()}
function saveProduct(){
 const defv=parseFloat($("#mdef").value),def=defv>0?defv:0;
 const name=$("#mname").value.trim(),fr=$("#mfr").value.trim(),unit=$("#munit").value.trim()||"1 كلغ",cat=$("#mcat").value;
 if(!name){toast("اكتب اسم المنتج بالعربية");return}
 if(!fr){toast("اكتب اسم المنتج بالفرنسية");return}
 if(PRODUCTS.some((p,i)=>i!==mEdit&&p.cat===cat&&p.name===name)){toast("هذا المنتج موجود في الفئة");return}
 if(mEdit>=0){const p=PRODUCTS[mEdit];p.name=name;p.fr=fr;p.unit=unit;if(def)p.def=def;else delete p.def;
  const nc=$("#mmove").value;
  if(nc&&nc!==p.cat){ /* نقل إلى فئة أخرى: يوضع في آخر الفئة الجديدة */
   PRODUCTS.splice(mEdit,1);p.cat=nc;const ix=catIdxs(nc);PRODUCTS.splice(ix.length?ix[ix.length-1]+1:PRODUCTS.length,0,p);
   $("#mcat").value=nc;
  }}
 else PRODUCTS.push(def?{cat,name,fr,unit,def}:{cat,name,fr,unit});
 persistProducts();mEdit=-1;renderManage();toast("تم الحفظ");
}
function persistProducts(){try{localStorage.setItem("prods2",JSON.stringify(PRODUCTS))}catch(e){toast("تعذّر حفظ القائمة في هذا المتصفح")}}
function delProd(i){
 if(!confirm(`حذف «${PRODUCTS[i].name}» من القائمة؟ (الأسعار المسجَّلة سابقاً تبقى محفوظة)`))return;
 PRODUCTS.splice(i,1);persistProducts();mEdit=-1;renderManage();
}
function resetProducts(){
 if(!confirm("استعادة قائمة المنتجات الافتراضية؟ (تُحذف المنتجات المضافة والتعديلات)"))return;
 try{localStorage.removeItem("prods2")}catch(e){}
 PRODUCTS=loadProducts();mEdit=-1;renderManage();toast("تمت استعادة القائمة");
}

/* ---------- init ---------- */
function net(){$("#off").style.display=navigator.onLine?"none":"block"}
addEventListener("online",net);addEventListener("offline",net);net();
function gateHome(){document.querySelectorAll(".hb").forEach(b=>b.classList.toggle("dis",!S.dir))}
function initDir(){
 const sel=$("#dirSel");
 sel.innerHTML='<option value="">— اختر المديرية —</option>'+DIRS.map(d=>`<option>${d}</option>`).join("");
 let v="";try{v=localStorage.getItem("dir")||""}catch(e){}
 S.dir=DIRS.includes(v)?v:"";sel.value=S.dir;
 sel.onchange=()=>{S.dir=sel.value;try{localStorage.setItem("dir",S.dir)}catch(e){}gateHome();refreshHome()};
 gateHome();
}
initDir();
$("#ver").textContent="المديرية الجهوية للتجارة-سطيف "+"01";
openDB().then(refreshHome);
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
