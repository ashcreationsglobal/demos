/* Restaurant live guided tour — standalone, recorded clear voice.
   Parent: demos repo restaurant-live/tour.js hisebe upload, worker HTML e script tag.
   Root home demo landing e guide cholbe; /r/<slug> e sudhu cafe-adda ba ?tour=1.
   Asol client e kichui na. Auto tour na — age welcome popup, click e start. */
(function(){
  var qs=new URLSearchParams(location.search);
  var parts=location.pathname.split('/').filter(Boolean);
  var view=null,slug=null;
  if(!parts.length){view='home';}
  else if(parts[0]==='r'&&parts[1]){slug=parts[1];
    if(parts[2]==='table')view='customer';
    else if(['staff','kitchen','bill'].indexOf(parts[2])>=0)view=parts[2];
    else if(!parts[2])view='home';
  }else if(parts[0]==='admin'){view='admin';slug=qs.get('r');}
  if(!view)return;
  if(!(view==='home'&&!slug)&&slug!=='cafe-adda'&&qs.get('tour')!=='1')return;
  var STEPS={"home": [{"view": "home", "s": [".hero"], "bn": "রেস্টুরেন্ট QR সিস্টেমে স্বাগতম। কাস্টমার টেবিলের QR স্ক্যান করলেই মেন্যু খুলবে, অ্যাপ লাগবে না।", "en": "Welcome to the Restaurant QR system. Customers scan the table QR and the menu opens — no app needed.", "gi": 20}, {"view": "home", "s": [".card"], "bn": "প্রতি টেবিলে QR কার্ড থাকবে। স্টাফের দেওয়া কোড একবার বসালেই অর্ডার আর ওয়েটার ডাকা চলবে, ফেক অর্ডার হবে না।", "en": "Every table has a QR card. Entering the staff code once unlocks ordering and waiter call, and blocks fake orders.", "gi": 21}, {"view": "home", "s": ["#portalBox"], "bn": "স্টাফ লগইন এখানে। PIN দিলে স্টাফ, কিচেন আর বিলের পাতা খুলবে। মালিকের PIN দিলে অ্যাডমিনও খুলবে।", "en": "Staff login is here. The PIN opens the staff, kitchen and bill pages. The owner PIN also opens admin.", "gi": 22}], "customer": [{"view": "customer", "s": [".hero"], "bn": "এটা কাস্টমারের টেবিল পেজ। টেবিলের QR স্ক্যান করলেই এই মেন্যু খোলে, অ্যাপ লাগে না।", "en": "This is the customer table page. Scanning the table QR opens this menu — no app needed.", "gi": 0}, {"view": "customer", "s": ["#sessionCard"], "bn": "স্টাফের দেওয়া ৪ সংখ্যার কোড একবার বসালেই অর্ডার খুলবে। বাইরে থেকে QR-এর ছবি দিয়ে ফেক অর্ডার হবে না।", "en": "Enter the 4-digit staff code once to unlock ordering. A leaked QR photo cannot place fake orders.", "gi": 1}, {"view": "customer", "s": ["#waiterBtn"], "bn": "এই বোতামে ওয়েটার ডাকা যায়। স্টাফের পেজে সাথে সাথে কল দেখাবে।", "en": "This button calls the waiter. The call appears instantly on the staff page.", "gi": 2}, {"view": "customer", "s": [".phone-card", "#menuTop"], "bn": "কাস্টমার চাইলে মোবাইল নম্বর দেবে অফারের জন্য। না দিলেও অর্ডার হবে।", "en": "Customers may leave a mobile number for offers. Ordering works without it too.", "gi": 3}, {"view": "customer", "s": ["#menuTop"], "bn": "এখানে পুরো মেন্যু, ক্যাটাগরি অনুযায়ী। দামসহ সব দেখা যায়।", "en": "The full menu is here, by category, with prices.", "gi": 4}, {"view": "customer", "s": [".menu-card"], "bn": "আইটেমে চাপলে ঝাল, উপকরণ যোগ-বাদ, অ্যালার্জির নোট — সব সাজিয়ে কার্টে যোগ করা যায়।", "en": "Tap an item to set spice level, add or remove ingredients, and note allergies before adding to cart.", "gi": 5}, {"view": "customer", "s": ["#cartBox .card", "#cartBox", "#menuTop"], "bn": "কার্ট থেকে অর্ডার পাঠালেই সরাসরি কিচেনে যাবে। বিল শেষে রিসিট কাস্টমারের ফোনেই আসবে।", "en": "Sending the cart order goes straight to the kitchen. The receipt arrives on the customer phone after payment.", "gi": 6}], "staff": [{"view": "staff", "s": [".hero"], "bn": "এটা স্টাফের পেজ। কোন টেবিলে কী চলছে, সব লাইভ এখানে।", "en": "This is the staff page. Everything happening at every table, live.", "gi": 7}, {"view": "staff", "s": ["#staffCalls", ".wrap > h2.section", ".section"], "bn": "কাস্টমার ওয়েটার ডাকলে এখানে কল আসবে। গিয়ে এলে \"গিয়েছি, শেষ\" চাপুন।", "en": "Waiter calls from customers appear here. Tap done after going to the table.", "gi": 8}, {"view": "staff", "s": ["#staffTables", ".tablegrid"], "bn": "কাস্টমার বসলে টেবিল খুলুন। ৪ সংখ্যার কোড তৈরি হবে — কোডটা কাস্টমারকে বলুন, সে একবার বসালেই অর্ডার চলবে।", "en": "Open the table when customers sit. A 4-digit code is created — tell the customer; entering it once unlocks ordering.", "gi": 9}, {"view": "staff", "s": [".session-code", "#staffTables", ".tablegrid"], "bn": "খোলা টেবিলের কোড এখানে দেখা যায়। বিল শেষ হলে পুরনো কোড আর চলবে না, ফেক অর্ডার আটকাবে।", "en": "The open table code shows here. After billing, the old code stops working, blocking fake orders.", "gi": 10}], "kitchen": [{"view": "kitchen", "s": [".hero"], "bn": "এটা কিচেনের লাইভ পেজ। নতুন অর্ডার এলেই নিজে থেকে এখানে উঠবে, রিফ্রেশ লাগবে না।", "en": "This is the live kitchen page. New orders appear automatically — no refresh needed.", "gi": 11}, {"view": "kitchen", "s": ["#kitchenOrders", ".kitchen-card", ".card.empty", ".grid"], "bn": "প্রতি অর্ডারে টেবিল নম্বর, আইটেম, ঝাল আর অ্যালার্জির নোট থাকে। টাইমার দেখায় কতক্ষণ ধরে অপেক্ষা করছে।", "en": "Each order shows table number, items, spice and allergy notes. The timer shows waiting time.", "gi": 12}, {"view": "kitchen", "s": ["#kitchenOrders button", ".kitchen-card button", "#kitchenOrders", ".kitchen-card", ".card.empty"], "bn": "এই বোতামে ধাপ বদলান: কনফার্ম, রান্না শুরু, প্রস্তুত, পরিবেশন। কাস্টমার নিজের ফোনেই অবস্থা দেখবে।", "en": "Use this button to move stages: confirm, cooking, ready, served. The customer sees the status on their phone.", "gi": 13}], "bill": [{"view": "bill", "s": ["#billCard", ".wrap > .card", ".card"], "bn": "টেবিলের সব অর্ডার, ভ্যাটসহ মোট বিল এখানে। পেমেন্ট পেলে একবার চাপলেই রিসিট তৈরি, টেবিল বন্ধ।", "en": "All orders for the table with VAT total. One tap after payment creates the receipt and closes the table.", "gi": 14}], "admin": [{"view": "admin", "s": [".kpi"], "bn": "এটা মালিকের অ্যাডমিন পেজ। আজকের অর্ডার, বিক্রি আর টেবিল সংখ্যা উপরে লাইভ।", "en": "This is the owner admin page. Today orders, sales and table count live on top.", "gi": 15}, {"view": "admin", "s": ["#adminTables", "#qrSheet", ".kpi"], "bn": "টেবিল আর প্রতি টেবিলের QR লিংক এখানে থাকে।", "en": "Tables and each table QR link are here.", "gi": 16}, {"view": "admin", "s": ["#qrSheet", "#adminTables", ".kpi"], "bn": "টেবিলের QR কার্ড ছাপিয়ে টেবিলে লাগান। স্ক্যান করলে মেন্যু খুলবে, অর্ডারে স্টাফের কোড লাগবেই।", "en": "Print the table QR cards and place them on tables. Scanning opens the menu; ordering still needs the staff code.", "gi": 17}, {"view": "admin", "s": ["#itemForm"], "bn": "নতুন আইটেম এখানে যোগ করুন: নাম, দাম, খরচ, উপকরণ অপশন, ঝাল বাছাই — সব নিজে বদলানো যায়।", "en": "Add new items here: name, price, cost, ingredient options, spice choice — all editable by you.", "gi": 18}, {"view": "admin", "s": ["#itemsGrid", "#itemForm + h2.section + .grid", "#itemForm"], "bn": "সব আইটেম এখানে। দাম বদল, বন্ধ-চালু, মুছে ফেলা — মালিক নিজেই পারবে, কারো কাছে যেতে হবে না।", "en": "All items are here. Change prices, switch on or off, delete — the owner can do it alone.", "gi": 19}]};
  var steps=STEPS[view];if(!steps||!steps.length)return;
  var scriptEl=document.currentScript;
  var BASE=(scriptEl&&scriptEl.src)?scriptEl.src.replace(/[^/]*$/,''):'https://ashcreationsglobal.github.io/demos/restaurant-live/';
  var TOUR_OFF={"bn": [0.0, 7.24, 16.04, 22.18, 28.65, 34.62, 41.55, 49.15, 55.0, 61.88, 71.23, 79.19, 86.48, 95.3, 104.1, 112.16, 119.06, 123.25, 131.4, 139.46, 147.89, 156.09, 165.23], "en": [0.0, 7.5, 15.27, 21.31, 27.59, 32.21, 39.45, 46.74, 52.8, 58.96, 67.86, 75.58, 82.44, 90.33, 99.01, 107.07, 114.12, 117.95, 126.58, 134.47, 142.04, 150.07, 158.7]},TOUR_DUR={"bn": [6.84, 8.4, 5.74, 6.07, 5.57, 6.53, 7.2, 5.45, 6.48, 8.95, 7.56, 6.89, 8.42, 8.4, 7.66, 6.5, 3.79, 7.75, 7.66, 8.02, 7.8, 8.74, 8.81], "en": [7.1, 7.37, 5.64, 5.88, 4.22, 6.84, 6.89, 5.66, 5.76, 8.5, 7.32, 6.46, 7.49, 8.28, 7.66, 6.65, 3.43, 8.23, 7.49, 7.15, 7.63, 8.23, 9.05]};
  var KEY='ash-tour-rest-'+view;
  function lang(){try{var t=localStorage.getItem('ash-tour-lang');if(t)return t==='en'?'en':'bn';return localStorage.getItem('ui-lang-'+(slug||'cafe-adda'))==='en'?'en':'bn'}catch(e){return 'bn'}}
  var L=lang(),i=-1,ring,arrow,card,btn,recheck=null;
  var muted=false,spokenI=-2;try{muted=localStorage.getItem('ash-tour-voice')==='0'}catch(e){}
  var T={bn:{step:'ধাপ',next:'পরেরটা →',back:'← আগেরটা',skip:'বাদ দিন',done:'শেষ ✓ নিজে চেষ্টা করুন',guide:'▶ গাইড দেখুন'},
         en:{step:'Step',next:'Next →',back:'← Back',skip:'Skip',done:'Done ✓ Try it yourself',guide:'▶ Watch guide'}};
  var W={bn:{title:'রেস্টুরেন্ট QR সিস্টেমে স্বাগতম',body:'টেবিলের QR স্ক্যান, অর্ডার, কিচেন আর বিল — পুরো সিস্টেমটা ছোট্ট একটি গাইডেড ট্যুরে দেখে নিন, ভয়েসসহ। মাত্র এক মিনিট লাগবে।',start:'▶ গাইড শুরু করুন',skip:'নিজে দেখব',close:'বন্ধ করুন'},
         en:{title:'Welcome to the Restaurant QR System',body:'Table QR scan, ordering, kitchen and billing — see the whole system in a short guided tour, with voice. It takes about a minute.',start:'▶ Start the guide',skip:"I'll explore myself",close:'Close'}};
  var welcome=null;
  function el(s){try{return document.querySelector(s)}catch(e){return null}}
  function closeWelcome(save){if(welcome){welcome.remove();welcome=null}
    if(save){try{localStorage.setItem(KEY,'1')}catch(e){}}}
  function showWelcome(){if(welcome||i>=0)return;L=lang();var w=W[L];
    welcome=document.createElement('div');welcome.id='ashWelcome';
    welcome.setAttribute('role','dialog');welcome.setAttribute('aria-modal','true');welcome.setAttribute('aria-label',w.title);
    welcome.innerHTML='<div class="aw-card"><button type="button" class="aw-x" id="awX" aria-label="'+w.close+'">×</button>'
      +'<div class="aw-seal">✦</div><h2>'+w.title+'</h2><p>'+w.body+'</p>'
      +'<div class="aw-row"><button type="button" class="aw-start" id="awStart">'+w.start+'</button>'
      +'<button type="button" class="aw-skip" id="awSkip">'+w.skip+'</button></div></div>';
    document.body.appendChild(welcome);
    el('#awStart').onclick=function(){closeWelcome(false);start()};
    el('#awSkip').onclick=function(){closeWelcome(true)};
    el('#awX').onclick=function(){closeWelcome(true)};
    welcome.addEventListener('click',function(e){if(e.target===welcome)closeWelcome(true)});
    el('#awStart').focus();}
  addEventListener('keydown',function(e){if(e.key==='Escape'&&welcome)closeWelcome(true)});
  function target(st){
    var list=Array.isArray(st.s)?st.s:[st.s];
    for(var k=0;k<list.length;k++){var t=el(list[k]);if(t)return t}
    return null;
  }
  var tourAudio=null,tourEnd=0;
  function stopVoice(){try{if(tourAudio)tourAudio.pause()}catch(e){}}
  function speakNote(st,force){
    if(muted||!st)return;
    if(!force&&spokenI===i)return;spokenI=i;
    try{
      stopVoice();
      if(!tourAudio||tourAudio.dataset.lang!==L){
        tourAudio=new Audio(BASE+'tour-voice/'+L+'.mp3');
        tourAudio.dataset.lang=L;tourAudio.preload='auto';
        tourAudio.ontimeupdate=function(){if(tourEnd&&tourAudio.currentTime>=tourEnd){tourAudio.pause();tourEnd=0}};
      }
      var gi=st.gi||0,off=TOUR_OFF[L][gi]||0;
      tourEnd=off+(TOUR_DUR[L][gi]||0)+0.15;
      var go=function(){try{tourAudio.currentTime=off;var p=tourAudio.play();if(p&&p.catch)p.catch(function(){})}catch(e){}};
      if(tourAudio.readyState>=1)go();
      else tourAudio.addEventListener('loadedmetadata',go,{once:true});
    }catch(e){}
  }
  var css='#ashTourRing{position:fixed;z-index:99998;pointer-events:none;border:2.5px solid #e8b64c;border-radius:16px;box-shadow:0 0 0 9999px rgba(5,5,8,.66),0 0 24px rgba(232,182,76,.55);transition:all .45s cubic-bezier(.22,1,.36,1)}'
    +'#ashTourArrow{position:fixed;z-index:99999;pointer-events:none;font-size:30px;color:#e8b64c;text-shadow:0 2px 10px rgba(0,0,0,.7);transition:all .45s cubic-bezier(.22,1,.36,1);animation:ashBounce 1s ease-in-out infinite}'
    +'@keyframes ashBounce{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,8px)}}'
    +'#ashTourCard{position:fixed;z-index:100000;left:50%;transform:translateX(-50%);bottom:16px;width:min(430px,calc(100vw - 24px));background:rgba(16,16,22,.94);color:#f5efe2;border:1px solid rgba(232,182,76,.5);border-radius:18px;padding:16px 18px 14px;box-shadow:0 18px 50px rgba(0,0,0,.55);backdrop-filter:blur(10px);font-family:inherit}'
    +'#ashTourCard .at-step{font-size:11px;letter-spacing:.14em;color:#e8b64c;font-weight:700}'
    +'#ashTourCard .at-note{font-size:16.5px;line-height:1.55;margin:6px 0 12px;font-weight:600}'
    +'#ashTourCard .at-bar{height:4px;background:rgba(255,255,255,.14);border-radius:99px;overflow:hidden;margin-bottom:12px}'
    +'#ashTourCard .at-bar i{display:block;height:100%;background:#e8b64c;border-radius:99px;transition:width .4s}'
    +'#ashTourCard .at-row{display:flex;gap:8px;align-items:center}'
    +'#ashTourCard button{cursor:pointer;border-radius:99px;padding:10px 18px;font-size:14.5px;font-weight:700;font-family:inherit;border:1px solid rgba(255,255,255,.25);background:transparent;color:#f5efe2}'
    +'#ashTourCard button.at-next{background:#e8b64c;color:#17130a;border-color:#e8b64c;flex:1}'
    +'#ashTourCard button.at-skip{border:0;color:rgba(245,239,226,.65);padding:10px 6px}'
    +'#ashTourCard button.at-voice{position:absolute;top:10px;right:12px;padding:6px 11px;font-size:15px;line-height:1}'
    +'#ashTourCard button.at-lang{position:absolute;top:10px;right:62px;padding:6px 11px;font-size:13px;line-height:1;font-weight:800}'
    +'#ashTourBtn{position:fixed;z-index:99990;right:14px;bottom:14px;cursor:pointer;border:1px solid rgba(232,182,76,.6);background:rgba(16,16,22,.92);color:#e8b64c;border-radius:99px;padding:11px 18px;font-size:14.5px;font-weight:800;font-family:inherit;box-shadow:0 10px 30px rgba(0,0,0,.45)}'
    +'#ashWelcome{position:fixed;inset:0;z-index:100001;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(4,20,14,.62);backdrop-filter:blur(6px);animation:ashFade .35s ease}'
    +'#ashWelcome .aw-card{position:relative;width:min(440px,100%);background:linear-gradient(160deg,#0d4630,#07271b);color:#fdf6e9;border:1px solid rgba(232,182,76,.55);border-radius:22px;padding:30px 26px 24px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.5);animation:ashPop .4s cubic-bezier(.22,1,.36,1);font-family:inherit}'
    +'#ashWelcome .aw-seal{width:52px;height:52px;margin:0 auto 14px;border:1.5px solid #e8b64c;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#e8b64c;font-size:22px}'
    +'#ashWelcome h2{margin:0 0 10px;font-size:24px;line-height:1.3}'
    +'#ashWelcome p{margin:0 0 20px;font-size:15.5px;line-height:1.6;color:rgba(253,246,233,.85)}'
    +'#ashWelcome .aw-row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}'
    +'#ashWelcome button{cursor:pointer;font-family:inherit;font-weight:800;border-radius:99px}'
    +'#ashWelcome .aw-start{background:#e8b64c;color:#17301f;border:1px solid #e8b64c;padding:12px 22px;font-size:15px;flex:1;min-width:170px}'
    +'#ashWelcome .aw-skip{background:transparent;color:#fdf6e9;border:1px solid rgba(253,246,233,.4);padding:12px 20px;font-size:15px}'
    +'#ashWelcome .aw-x{position:absolute;top:10px;right:12px;background:transparent;border:0;color:rgba(253,246,233,.75);font-size:22px;line-height:1;padding:6px 10px}'
    +'@keyframes ashFade{from{opacity:0}to{opacity:1}}@keyframes ashPop{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}'
    +'@media(prefers-reduced-motion:reduce){#ashTourArrow{animation:none}#ashTourRing,#ashTourArrow{transition:none}#ashWelcome,#ashWelcome .aw-card{animation:none}}'
    +'@media print{#ashTourBtn,#ashTourCard,#ashTourRing,#ashTourArrow,#ashWelcome{display:none!important}}';
  function makeBtn(){
    if(btn)return;
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    btn=document.createElement('button');btn.id='ashTourBtn';btn.type='button';
    btn.textContent=T[L].guide;btn.onclick=function(){start()};
    document.body.appendChild(btn);
  }
  function start(){
    if(i>=0)return;
    L=lang();i=0;spokenI=-2;
    if(btn)btn.style.display='none';
    ring=document.createElement('div');ring.id='ashTourRing';
    arrow=document.createElement('div');arrow.id='ashTourArrow';arrow.textContent='▼';
    card=document.createElement('div');card.id='ashTourCard';card.setAttribute('role','dialog');
    document.body.appendChild(ring);document.body.appendChild(arrow);document.body.appendChild(card);
    clearInterval(recheck);
    recheck=setInterval(function(){
      if(i<0||!card)return;
      var t=target(steps[i]);if(t)placeRing(t);
    },1000);
    show();
  }
  function end(){
    stopVoice();spokenI=-2;clearInterval(recheck);
    [ring,arrow,card].forEach(function(x){if(x)x.remove()});
    ring=arrow=card=null;i=-1;
    try{localStorage.setItem(KEY,'1')}catch(e){}
    if(btn){btn.style.display='';btn.textContent=T[L].guide}
  }
  function show(){
    var st=steps[i];if(!st)return end();
    var t=target(st);
    if(!t){i++;return show()}
    t.scrollIntoView({behavior:'smooth',block:'center'});
    setTimeout(function(){var t2=target(st);if(t2)place(t2,st);else{i++;show()}},420);
  }
  function placeRing(t){
    if(!ring||!arrow)return;
    var r=t.getBoundingClientRect(),pad=7;
    ring.style.left=(r.left-pad)+'px';
    ring.style.top=(Math.max(4,r.top-pad))+'px';
    ring.style.width=(r.width+pad*2)+'px';
    ring.style.height=(Math.min(r.height,Math.max(60,innerHeight-280))+pad*2)+'px';
    var below=r.bottom>innerHeight-230;
    arrow.textContent=below?'▲':'▼';
    arrow.style.left=(r.left+r.width/2)+'px';
    arrow.style.top=(below?Math.max(6,r.top-pad-42):r.bottom+pad+4)+'px';
  }
  function place(t,st){
    if(!card)return;
    placeRing(t);
    var last=i===steps.length-1;
    card.innerHTML='<div class="at-step">'+T[L].step+' '+(i+1)+' / '+steps.length+'</div>'
      +'<div class="at-note">'+st[L]+'</div><div class="at-bar"><i style="width:'+((i+1)/steps.length*100)+'%"></i></div>'
      +'<div class="at-row">'+(i>0?'<button type="button" id="atBack">'+T[L].back+'</button>':'')
      +'<button type="button" class="at-next" id="atNext">'+(last?T[L].done:T[L].next)+'</button>'
      +(last?'':'<button type="button" class="at-skip" id="atSkip">'+T[L].skip+'</button>')
      +'<button type="button" class="at-voice" id="atVoice" aria-label="'+(L==='bn'?'ভয়েস চালু বা বন্ধ করুন':'Turn voice on or off')+'">'+(muted?'🔇':'🔊')+'</button>'
      +'<button type="button" class="at-lang" id="atLang" aria-label="'+(L==='bn'?'Switch guide to English':'গাইড বাংলায় করুন')+'">'+(L==='bn'?'EN':'বাংলা')+'</button></div>';
    speakNote(st);
    el('#atVoice').onclick=function(){
      muted=!muted;
      try{localStorage.setItem('ash-tour-voice',muted?'0':'1')}catch(e){}
      this.textContent=muted?'🔇':'🔊';
      if(muted)stopVoice();else speakNote(st,true);
    };
    el('#atLang').onclick=function(){
      L=L==='bn'?'en':'bn';
      try{localStorage.setItem('ash-tour-lang',L)}catch(e){}
      spokenI=-2;var t2=target(st);if(t2)place(t2,st);
    };
    el('#atNext').onclick=function(){i++;if(i>=steps.length)end();else show()};
    var b=el('#atBack');if(b)b.onclick=function(){i--;show()};
    var sk=el('#atSkip');if(sk)sk.onclick=end;
  }
  addEventListener('resize',function(){if(i>=0&&card)show()});
  var tries=0;
  (function wait(){
    if(el('.hero')||el('#staffPin')||el('#pin')||el('.kpi')){
      makeBtn();
      var seen=false;try{seen=!!localStorage.getItem(KEY)}catch(e){}
      if(qs.get('tour')==='1'||!seen)setTimeout(showWelcome,700);
      return;
    }
    if(++tries<60)setTimeout(wait,300);
  })();
})();
