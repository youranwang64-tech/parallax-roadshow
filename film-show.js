(function(){
"use strict";
const {state:S,t,L,order,ch,view,stepData}=window.F,$=id=>document.getElementById(id),all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const prefers=window.matchMedia("(prefers-reduced-motion: reduce)"),oldNotes=Object.fromEntries(window.PITCH.chapters.map(x=>[x.id,x.notes]));

const serviceNotes={"model": ["Return to the graduate from the opening. PARALLAX uses the same budget and family commitments for both jobs. On Friday a deadline moves up. The graduate tries the commute, dinner and time to draw in both scenarios. If the result depends on how often overtime happens, that becomes a question for the employer before signing.", "开场那位毕业生把两份录用条件、生活预算和家庭安排交给视差。我们在两条路里放进同一个意外，周五临时加班。通勤要多久，回家还赶得上晚饭吗？还能不能画画？如果结果取决于加班频率，报告就把它变成一个签约前要问的问题。"], "openai": ["Why use BRANCH when I can ask ChatGPT? GPT helps the prototype write a possible continuation. We decide which earlier experiences stay fixed, where the user can intervene, and how to keep both versions together. In the 2045 business plan PARALLAX operates its own model. The customer buys an experience and a report.", "直接问 ChatGPT 也能得到一个故事。用 BRANCH 时，你可以回到一个具体节点，保留之前的经历，只改当时的决定，再对照两个版本。现有原型调用 GPT，选择怎么改、结果怎么比较、档案如何交到人手里，由我们设计和执行。设定中的视差则运营自己的模型。"], "saas": ["An individual can pay once online for two paths and a report. We would start with young adults aged 18 to 28. Someone weighing a move alongside family responsibilities could commission a tailored simulation and review it with a specialist. SaaS describes how we deliver the service. The plan targets 45% of revenue from online simulations and 40% from bespoke work. Neither percentage comes from campus sales.", "我们先面向 18 到 28 岁、想试另一种选择的年轻人。一次线上付费就能体验两条路线，保存一份报告。遇到转行、迁居和照顾家人交织的情况，可以委托顾问定制情境，再一起复盘。SaaS 指软件在线交付。商业计划里，线上模拟和定制项目的目标收入占比分别是 45% 和 40%，这两个数字是设想。"]};
let lastServiceSection="";
function syncServiceNote(key){
 if(lastServiceSection===key)return;
 lastServiceSection=key;oldNotes.model=serviceNotes[key];
 if(S.active==="model")syncNotes();
}
let revealObs=null,countObs=null,videoObs=null,scrollFrame=0,autoFrame=0,autoTime=0,autoTarget=0,sceneEls=[],beats=[],lastFocus=null,closeGeneration=0;
let counters=new Set(),pending=new WeakMap(),visVideos=new Set(),playing=new WeakMap(),lastShown="";
const maxY=()=>Math.max(0,document.documentElement.scrollHeight-window.innerHeight),fmt=(n,d)=>n.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
function clearWatchers(){for(const x of [revealObs,countObs,videoObs])if(x)x.disconnect();for(const el of counters){const id=pending.get(el);if(id)cancelAnimationFrame(id);}counters=new Set();visVideos=new Set();playing=new WeakMap();all("video").forEach(v=>v.pause());}
function amount(el,value){const inner=el.firstElementChild;if(inner)inner.textContent=el.dataset.pre+fmt(value,Number(el.dataset.dec))+el.dataset.end;}
function animateCount(el){const target=Number(el.dataset.val);const prior=pending.get(el);if(prior)cancelAnimationFrame(prior);
 if(!S.motion||target===0){amount(el,target);el.dataset.countState="done";return;}
 const start=performance.now();const dur=1290;el.dataset.countState="running";amount(el,0);function draw(now){if(!el.isConnected)return;const p=Math.min(1,Math.max(0,(now-start)/dur));amount(el,target*(1-Math.pow(1-p,2.4)));if(p<1&&S.motion)pending.set(el,requestAnimationFrame(draw));else{amount(el,target);el.dataset.countState="done";pending.delete(el);}}pending.set(el,requestAnimationFrame(draw));}
function refreshVideo(v){const layer=v.closest(".film-layer"),o=!!(S.motion&&!document.hidden&&visVideos.has(v)&&(!layer||layer.classList.contains("on"))&&v.getClientRects().length);if(playing.get(v)===o)return;playing.set(v,o);
 if(o){v.muted=true;const p=v.play();if(p&&p.catch)p.catch(()=>{});}else{v.pause();}}
// The continuous cut uses its own playback state, independent of the four looping previews.
let demoPlayer=null, demoInView=false, demoResume=false;
function followDemo(){
 const v=$("demo-film");
 if(!v)return;
 if(v!==demoPlayer){
   demoPlayer=v;demoResume=false;demoInView=false;
   v.addEventListener("pointerdown",()=>{if(S.auto)auto(true);});
   v.addEventListener("play",()=>{if(v===demoPlayer)demoResume=false;});
 }
 const r=v.getBoundingClientRect(),bar=$("mast").offsetHeight;
 const visible=Math.min(innerHeight,r.bottom)-Math.max(bar,r.top);
 const showing=!document.hidden&&visible>r.height*(demoInView?.30:.945);
 if(!showing){
  if(!v.paused&&!v.ended){demoResume=true;v.pause();}
  demoInView=false;return;
 }
 if(demoInView)return;
 demoInView=true;
 if(S.motion&&v.paused&&!v.ended&&(demoResume||v.currentTime===0)){
   v.muted=true;v.play().catch(()=>{});
 }
}
function holdDemo(){
 const v=$("demo-film");
 if(!v||v.paused||v.ended||S.active!=="demo")return false;
 const r=v.getBoundingClientRect(),bar=$("mast").offsetHeight;
 return r.top+r.height/2<=(innerHeight+bar)/2+1&&r.top>bar-6;
}

// End on the supplied mark. Replay on a new visit, never loop at rest.
let activeEnd=null,atEnd=false,endRun=0;
function playEnd(){
 const v=$("brand-outro"),block=$("roadmap");
 if(!v||!block)return;
 const token=++endRun;
 v.pause();v.muted=true;v.currentTime=0;
 block.classList.remove("still");
 v.onended=v.onerror=()=>{if(token===endRun)block.classList.add("still");};
 v.play().catch(()=>{if(token===endRun)block.classList.add("still");});
}
function watchEnd(){
 const block=$("roadmap"),v=$("brand-outro");
 if(!block||!v)return;
 const y=block.getBoundingClientRect().top;
 if(activeEnd!==v){activeEnd=v;atEnd=false;}
 const visible=y<=innerHeight*(atEnd?.52:.255);
 document.body.classList.toggle("at-end",y<=innerHeight*.26);
 if(visible!==atEnd){
   atEnd=visible;
   if(atEnd&&S.motion&&!document.hidden)playEnd();
   else{endRun++;v.pause();block.classList.toggle("still",atEnd);if(!atEnd)v.currentTime=0;}
 }
 if(!S.motion&&!atEnd)block.classList.add("still");
}
document.addEventListener("click",e=>{if(e.target.closest("#play-outro"))playEnd();});
document.addEventListener("visibilitychange",()=>{
 const v=$("brand-outro");
 if(!v||!atEnd)return;
 if(document.hidden)v.pause();
 else if(!v.ended&&!$("roadmap").classList.contains("still"))v.play().catch(()=>$("roadmap").classList.add("still"));
});

function playVisible(){for(const v of all("video.product-film"))refreshVideo(v);followDemo();}
function watch(){
 document.body.classList.toggle("js-motion",S.motion);const observed=all(".rise,.world-svg,.bars,.flow-row,.future-map");
 revealObs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add("lit");if(!e.target.matches(".bars"))revealObs.unobserve(e.target);}else if(e.target.matches(".bars"))e.target.classList.remove("lit");}},{threshold:.09});
 observed.forEach(e=>revealObs.observe(e));
 countObs=new IntersectionObserver(entries=>{for(const e of entries){const el=e.target;if(e.isIntersecting){animateCount(el);}else{const r=pending.get(el);if(r)cancelAnimationFrame(r);pending.delete(el);if(S.motion){amount(el,0);el.dataset.countState="idle";}else{amount(el,Number(el.dataset.val));el.dataset.countState="done";}}}},{threshold:.36});
 all(".count").forEach(e=>{counters.add(e);if(!S.motion)amount(e,Number(e.dataset.val));countObs.observe(e);});
 videoObs=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)visVideos.add(e.target);else visVideos.delete(e.target);refreshVideo(e.target);}},{threshold:0});
 all("video.product-film").forEach(v=>videoObs.observe(v));
}
function setStep(i,force=false){if(!force&&S.step===i)return;S.step=i;
 all(".film-layer").forEach((el,j)=>{el.classList.toggle("on",j===i);el.setAttribute("aria-hidden",String(j!==i));});
 all(".beat").forEach((el,j)=>el.classList.toggle("active",j===i));all(".step-ticks i").forEach((el,j)=>el.classList.toggle("on",j<=i));
 playVisible();}
function setActive(id){if(id===S.active)return;S.active=id;syncNotes();
 try{if(location.protocol!=="file:"){history.replaceState(null,"","#"+id);}}catch(_){}}
function update(){scrollFrame=0;followDemo();watchEnd();const y=window.scrollY,H=window.innerHeight;
 $("read-line").style.transform=`scaleX(${maxY()?Math.min(1,y/maxY()):0})`;
 if(sceneEls.length){const line=H*.43;let id=sceneEls[0].id;for(const s of sceneEls){const edge=s.id==="posters"?Math.min(line,$("mast").offsetHeight+$("identity").offsetHeight*.68):line;if(s.getBoundingClientRect().top<=edge)id=s.id;else break;}if(y>=maxY()-2)id=order[order.length-1];if(id==="model")syncServiceNote($("saas").getBoundingClientRect().top<=line?"saas":$("openai").getBoundingClientRect().top<=line?"openai":"model");setActive(id);}
 if(beats.length){const mark=H*.53;let ix=0;for(let j=0;j<beats.length;j++){if(beats[j].getBoundingClientRect().top<=mark)ix=j;else break;}setStep(ix);}
 if(S.motion){const field=$("pilot"),hero=$("opening");if(hero)hero.style.setProperty("--hero-drift",Math.min(1,y/H).toFixed(3));if(field){const rect=field.getBoundingClientRect();if(rect.top<H&&rect.bottom>0)field.style.setProperty("--field-drift",((H-rect.top)/(rect.height+H)).toFixed(3));}}
}
function queue(){if(!scrollFrame)scrollFrame=requestAnimationFrame(update);}
function langButtons(){
 document.documentElement.lang=S.l?"zh-Hans":"en";$("language").textContent=t("中文","EN");$("language").ariaLabel=t("切换到中文","Switch to English");
 $("notes").querySelector("span").textContent=t("Notes","讲稿");$("notes").ariaLabel=t("Speaker notes","演讲稿");$("notes").title=t("Speaker notes (N)","演讲稿（N）");$("tools").ariaLabel=t("Presentation controls","路演控制");
 $("full").ariaLabel=document.fullscreenElement?t("Exit full screen","退出全屏"):t("Full screen","全屏");$("full").title=$("full").ariaLabel+" (F)";
 $("dismiss").ariaLabel=t("Close","关闭");$("skip").textContent=t("Skip to presentation","跳至路演正文");$("motion").ariaLabel=S.motion?t("Pause visual motion","暂停视觉动画"):t("Resume visual motion","恢复视觉动画");$("motion").title=$("motion").ariaLabel;$("motion").setAttribute("aria-pressed",String(S.motion));$("motion").querySelector("span").textContent=t("Motion","动效");
 $("play").setAttribute("aria-pressed",String(S.auto));$("play").querySelector("span").textContent=S.auto?t("Pause","暂停"):t("Auto-scroll","自动滚动");$("play").ariaLabel=S.auto?t("Pause auto-scroll","暂停自动滚动"):t("Start auto-scroll","开始自动滚动");$("play").title=$("play").ariaLabel+" (P)";
}
function auto(stopOnly=false){
 if(S.auto||stopOnly){S.auto=false;cancelAnimationFrame(autoFrame);autoTime=0;langButtons();syncNotes();return;}
 if($("sheet").open)return;if(window.scrollY>=maxY()-2)window.scrollTo(0,0);S.auto=true;autoTime=0;autoTarget=window.scrollY;langButtons();syncNotes();
 const tick=now=>{if(!S.auto)return;if(!autoTime)autoTime=now;const dt=Math.min(75,now-autoTime);autoTime=now;if(holdDemo()){autoFrame=requestAnimationFrame(tick);return;}const remaining=maxY()-autoTarget;
 if(remaining<innerHeight*.86&&S.motion){
   const u=Math.max(0,Math.min(1,remaining/(innerHeight*.86)));
   autoTarget+=dt*(.10+1.25*innerHeight/800*Math.sin(Math.PI*u));
 }else autoTarget+=dt*.042;window.scrollTo(0,Math.min(maxY(),autoTarget));if(autoTarget>=maxY()){auto(true);return;}autoFrame=requestAnimationFrame(tick);};autoFrame=requestAnimationFrame(tick);
}
function motion(){S.motion=!S.motion;activeEnd=null;watchEnd();demoInView=false;if(!S.motion&&demoPlayer&&!demoPlayer.paused){demoPlayer.pause();demoResume=true;}document.body.classList.toggle("js-motion",S.motion);langButtons();if(!S.motion){for(const el of counters){const k=pending.get(el);if(k)cancelAnimationFrame(k);pending.delete(el);amount(el,Number(el.dataset.val));el.dataset.countState="done";}}else for(const el of counters){const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)animateCount(el);}
 playVisible();queue();}
function mount(){clearWatchers();$("show").innerHTML=view();sceneEls=order.map($);beats=all(".beat");langButtons();watch();setStep(0,true);queue();}
function flip(){
 auto(true);const old=$(S.active),id=old?old.id:"opening",H=window.innerHeight,rel=old?(-old.getBoundingClientRect().top+H*.38)/old.offsetHeight:0;
 S.l=1-S.l;const hash=location.hash;try{if(location.protocol!=="file:"){const u=new URL(location.href);if(S.l)u.searchParams.set("lang","zh");else u.searchParams.delete("lang");u.hash=hash;history.replaceState(null,"",u);}}catch(_){}
 mount();const restore=()=>{const to=$(id);if(to){const y=to.getBoundingClientRect().top+window.scrollY+rel*to.offsetHeight-H*.38;window.scrollTo({top:Math.max(0,y),behavior:"instant"});}update();};restore();requestAnimationFrame(()=>requestAnimationFrame(restore));if($("sheet").open&&S.panel)panelContent();syncNotes();
}
function sectionUrl(id){if(id==="roadmap"){window.scrollTo({top:maxY(),behavior:"instant"});return;}const a=$(id);if(a)window.scrollTo({top:Math.max(0,a.getBoundingClientRect().top+window.scrollY-$("mast").offsetHeight),behavior:"instant"});}
function noteBody(){const c=ch(S.active);return `<h2 id="sheet-title">${L(c.name)}</h2><p class="speech">${L(oldNotes[S.active])}</p><div class="sheet-foot"><button type="button" class="quiet" data-panel="sources">${t("Credits & sources","资料与出处")}</button><button class="sheet-btn" data-act="present" type="button">${t("Separate notes window","打开独立讲稿窗")}</button></div>`;}
function panelContent(){
 let h="";if(S.panel==="notes")h=noteBody();
 if(S.panel==="issues")h=`<h2 id="sheet-title">${t("Seven field notes","七个现场问题")}</h2><ol class="field-list">${window.PITCH.issues.map((r,i)=>`<li><strong>${String(i+1).padStart(2,"0")} · ${L(r[0])}</strong><p>${L(r[1])}</p></li>`).join("")}</ol>`;
 if(S.panel==="sources")h=`<h2 id="sheet-title">${t("Credits & sources","资料与出处")}</h2><ul class="credits-list">
 <li><strong>${t("Product footage","产品影像")}</strong><p>BRANCH Website Showcase EN · Refined Devices v7. BRANCH / Lin · Parallel lives, Personal life file, Life report. ${t("The 15-second cut and four interface clips use the original footage and the fictional profile Lin.","15 秒演示和四段界面片段均剪自原版影像，使用虚构演示档案 Lin。")}</p></li>
 <li><strong>${t("The event","活动记录")}</strong><p>${t("The team’s original venue and product photographs, process book and peer-testing notes. The team recorded ¥550 received, approximately ¥300 spent and approximately ¥250 remaining. Item quantities were not supplied.","采用团队现场与实物照片、活动记录和同学测试回忆。团队确认实收 550 元、总成本约 300 元、结余约 250 元。未提供逐项销量。")}</p></li>
 <li><strong>${t("World & technology","世界观与技术")}</strong><p>${t("PARALLAX world and company brief and Highly Correct Society CI proposal. Early GPT prototype; the company’s own model and database are the future plan.","依据视差公司与世界观设定及《高度正确的社会》CI 方案。GPT 用于早期原型，长期计划为自有模型与数据库。")}</p></li>
 <li><strong>OpenAI / PARALLAX</strong><p><a href="https://openai.com/index/a-business-that-scales-with-the-value-of-intelligence/" target="_blank" rel="noopener noreferrer">OpenAI · A business that scales with the value of intelligence</a> (2026). ${t("PARALLAX’s offer and plans are drawn from the project brief and the PARALLAX team.","视差的服务与发展计划来自项目设定和团队说明。")}</p></li>
<li><strong>${t("Personal services and online delivery","个人服务与在线交付")}</strong><p>${t("The PARALLAX business plan describes self-service orders and bespoke projects. The 45% and 40% shares are planning targets, separate from actual campus receipts.","《PARALLAX 商业计划书》列出按次付费的线上自助模拟和按项目收费的一对一定制。45% 和 40% 为计划中的收入占比目标，院校测试收支单列。")}</p><a href="https://aws.amazon.com/what-is/saas/" target="_blank" rel="noopener noreferrer">AWS, What is SaaS?</a></li>
<li><strong>${t("Business structure & original artwork","商业结构与项目原稿")}</strong><p>${t("The commercial framework follows pages 4, 5 and 8 of the supplied CIBE reference. The visuals are PARALLAX’s event photographs, original product renders and card print artwork.","商业模式的组织参考《cibe商业》第 4、5、8 页。视觉素材来自视差的活动实拍、原始产品渲染和名片印稿。")}</p></li>
<li><strong>${t("Typography","字体")}</strong><p>Raleway · SIL Open Font License. <a href="${window.PITCH.prototype}" target="_blank" rel="noopener noreferrer">${t("Original BRANCH website","BRANCH 原型网站")}</a></p></li></ul>`;
 if(S.panel==="fullscreen")h=`<h2 id="sheet-title">${t("Full screen","全屏")}</h2><p>${t("This window did not allow full screen. Open the offline file in Edge or Chrome and use F11.","当前窗口未允许全屏，可用 Edge 或 Chrome 打开离线文件，按 F11 全屏。")}</p>`;
 if(["lin-archive","lin-compare","lin-report"].includes(S.panel)){
  const view=$(S.panel),name=document.querySelector('[aria-controls="'+S.panel+'"]').textContent;
  h=`<div class="lin-light"><h2 id="sheet-title">Lin / ${name}</h2><div class="lin-zoom"><button type="button" aria-label="${t("Toggle zoom","切换缩放")}" aria-pressed="false">${view.querySelector("img").outerHTML}</button></div><p>${t("Select a detail to enlarge it. Select it again to return.","点图放大，可以滚动查看细节。再点一次恢复。")}</p></div>`;
 }


 $("sheet-inner").innerHTML=h;
}
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-lin]");
 if(b){
   auto(true);
   for(const el of all("[data-lin]")){
     const on=el===b;
     el.setAttribute("aria-pressed",String(on));
     $("lin-"+el.dataset.lin).hidden=!on;
   }
   return;
 }
 const btn=e.target.closest(".lin-zoom button");
 if(btn){
  const old=btn.getAttribute("aria-pressed")==="true",frame=btn.parentElement;
  const rect=btn.getBoundingClientRect();
  const x=e.detail?(e.clientX-rect.left)/rect.width:.5,y=e.detail?(e.clientY-rect.top)/rect.height:.5;
  btn.setAttribute("aria-pressed",String(!old));
  frame.scrollLeft=old?0:x*btn.offsetWidth-frame.clientWidth/2;
  frame.scrollTop=old?0:y*btn.offsetHeight-frame.clientHeight/2;
 }
});


function openPanel(k){auto(true);S.panel=k;lastFocus=document.activeElement;panelContent();if(!$("sheet").open)$("sheet").showModal();document.body.classList.add("has-dialog");$("sheet").scrollTop=0;}
function closePanel(){if($("sheet").open)$("sheet").close();}
function notesPopup(){
 let w=S.presenter;try{if(!w||w.closed){w=window.open("","branchScrollSpeaker","width=720,height=660,resizable=yes,scrollbars=yes");
 if(!w){$("sheet-inner").insertAdjacentHTML("beforeend",`<p class="fc-foot" role="status">${t("The browser blocked the second window. You can still read the notes here.","浏览器阻止了新窗口，仍可在此处查看讲稿。")}</p>`);return;}
 S.presenter=w;w.document.open();w.document.write(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BRANCH / Presenter</title><style>*{box-sizing:border-box}body{background:#111311;color:#fcfcf9;margin:0;font:18px/1.65 system-ui,"Microsoft YaHei",sans-serif}main{padding:clamp(22px,5vw,50px);max-width:850px;margin:auto}small,aside{color:#bec3b9}h1{line-height:1.12;letter-spacing:-.04em;margin:15px 0 23px}p{font-size:clamp(20px,3vw,26px)}aside{border-top:1px solid #74796f;padding-top:14px}button{background:transparent;color:white;border:1px solid #a0a49c;font:inherit;margin:17px 7px 0 0;padding:6px 12px;cursor:pointer}</style></head><body><main><small id="mark"></small><h1 id="current"></h1><p id="speak"></p><aside id="upcoming"></aside><button id="roll"></button><button id="langs"></button></main></body></html>`);w.document.close();w.document.getElementById("roll").onclick=()=>auto();w.document.getElementById("langs").onclick=flip;}
 closePanel();syncNotes();w.focus();}catch(_){S.presenter=null;}}
function syncNotes(){if(S.panel==="notes"&&$("sheet").open)panelContent();const w=S.presenter;if(!w||w.closed)return;try{const d=w.document,f=x=>d.getElementById(x),i=order.indexOf(S.active);d.documentElement.lang=S.l?"zh-Hans":"en";f("mark").textContent=`BRANCH  /  ${String(i+1).padStart(2,"0")} · ${t("Live speaker notes","同步演讲稿")}`;f("current").textContent=L(ch(S.active).name);f("speak").textContent=L(oldNotes[S.active]);f("upcoming").textContent=i===order.length-1?t("End of presentation","演讲结束"):t("Next","接下来")+" · "+L(ch(order[i+1]).name);f("roll").textContent=S.auto?t("Pause","暂停"):t("Auto-scroll","自动滚动");f("langs").textContent=t("中文","EN");}catch(_){S.presenter=null;}}
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else openPanel("fullscreen");}catch(_){openPanel("fullscreen");}}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.panel){openPanel(b.dataset.panel);return;}if(b.dataset.act==="present"){notesPopup();return;}
 switch(b.id){case"play":auto();break;case"motion":motion();break;case"notes":openPanel("notes");break;case"language":flip();break;case"full":fullscreen();break;case"dismiss":closePanel();break;}});
$("sheet").addEventListener("close",()=>{S.panel="";document.body.classList.remove("has-dialog");if(lastFocus&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});lastFocus=null;});
$("sheet").addEventListener("click",e=>{if(e.target===$("sheet")){let b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closePanel();}});
document.addEventListener("keydown",e=>{if(e.ctrlKey||e.altKey||e.metaKey||["INPUT","TEXTAREA","SELECT","VIDEO"].includes(e.target.tagName))return;if($("sheet").open){if(e.key==="Escape"){e.preventDefault();closePanel();}return;}
 if(["ArrowDown","ArrowUp","PageDown","PageUp","Home","End"," "].includes(e.key)){if(S.auto)auto(true);return;}
 switch(e.key.toLowerCase()){case"n":e.preventDefault();openPanel("notes");break;case"f":e.preventDefault();fullscreen();break;case"p":e.preventDefault();auto();break;case"m":e.preventDefault();motion();break;case"escape":if(S.auto)auto(true);break;}
});
window.addEventListener("wheel",()=>{if(S.auto)auto(true);},{passive:true});window.addEventListener("touchstart",e=>{if(S.auto&&!e.target.closest("#play"))auto(true);},{passive:true});
window.addEventListener("scroll",queue,{passive:true});window.addEventListener("resize",queue);document.addEventListener("fullscreenchange",langButtons);
document.addEventListener("visibilitychange",()=>{if(document.hidden&&S.auto)auto(true);playVisible();});
prefers.addEventListener("change",e=>{if(e.matches===S.motion)motion();});
const initial=location.hash==="#invitation"?"pilot":location.hash.slice(1);mount();if(order.includes(initial)||["saas","openai"].includes(initial)){requestAnimationFrame(()=>{sectionUrl(initial);update();});}
window.addEventListener("load",()=>{
 queue();
 if(initial==="roadmap")document.fonts.ready.then(()=>requestAnimationFrame(()=>{
   if($("roadmap").getBoundingClientRect().top<=Math.max(innerHeight*.25,90)){
     sectionUrl("roadmap");queue();
   }
 }));
});
})();
