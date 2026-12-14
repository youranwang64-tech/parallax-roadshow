(function(){
const D=window.PITCH,A=D.actual;
const state={l:new URLSearchParams(location.search).get("lang")==="zh"?1:0,active:"opening",step:0,auto:false,motion:!window.matchMedia("(prefers-reduced-motion: reduce)").matches,panel:"",actualCounts:new Set()};
const t=(a,b)=>state.l?b:a, L=x=>x[state.l],safe=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),
asset=n=>(window.PITCH_MEDIA||{})[n]||n, pic=(n,a,cl="")=>`<img class="${cl}" src="${asset(n)}" alt="${safe(a)}" draggable="false" decoding="async">`,
film=(n,a)=>`<video class="product-film" data-film="${n}" poster="${asset("film/"+n+".webp")}" muted playsinline loop preload="none" aria-label="${safe(a)}"><source src="${asset("film/"+n+".mp4")}" type="video/mp4"></video>`,
famt=(n,dec=0)=>Math.abs(n).toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec}),
count=(value,pre="",dec=0,post="")=>`<span class="count" data-val="${value}" data-pre="${safe(pre)}" data-dec="${dec}" data-end="${safe(post)}" aria-label="${safe(pre+famt(value,dec)+post)}"><span aria-hidden="true">${pre+famt(0,dec)+post}</span></span>`,
siteLink=()=>`<a class="quiet" href="${D.prototype}" target="_blank" rel="noopener noreferrer">${t("Original website","原型网站")}</a>`;
const order=D.chapters.map(c=>c.id);
const sv=(body,view,alt,cl="")=>`<svg class="${cl}" viewBox="${view}" role="img" aria-label="${safe(alt)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
function motif(id){
 const shapes={
  person:'<circle cx="24" cy="14" r="6"/><path d="M11 38v-4c0-8 6-12 13-12s13 4 13 12v4"/>',
  campus:'<path d="m5 17 19-10 19 10zM9 39h30M13 20v15m8-15v15m8-15v15m8-15v15"/>',
  fork:'<path d="M4 24h8c13 0 15-13 25-13m-25 13c13 0 15 13 25 13"/><circle cx="39" cy="11" r="3"/><circle cx="39" cy="37" r="3"/><circle cx="13" cy="24" r="2.5"/>',
  archive:'<path d="M6 15h13l4-5h17v26H6zM10 19h26M11 24h17"/>',
  pack:'<path d="M10 8h28v32H10zM10 16h28"/><rect x="15" y="21" width="18" height="11" rx="3"/><circle cx="20.5" cy="26" r="1.1"/><circle cx="27.5" cy="26" r="1.1"/>',
  host:'<rect x="5" y="9" width="38" height="24" rx="2"/><path d="M24 33v6m-9 1h18"/><path d="M14 21h5c6 0 6-5 12-5m-12 5c5 0 7 4 12 4"/>',
  database:'<ellipse cx="24" cy="11" rx="15" ry="5"/><path d="M9 11v24c0 7 30 7 30 0V11M9 19c0 7 30 7 30 0M9 27c0 7 30 7 30 0"/>',
  model:'<path d="m8 24 15-13 15 13-15 13zm0 0h30M23 11v26"/><circle cx="8" cy="24" r="3"/><circle cx="23" cy="11" r="3"/><circle cx="38" cy="24" r="3"/><circle cx="23" cy="37" r="3"/>',
  terminal:'<path d="M8 21h32l2 16H6zM11 26h26M15 33h7"/><path d="M15 7h19l-2 12H13z"/>',
  repeat:'<path d="M10 21a14 14 0 1 1 1 12M9 12v10h10"/>'
 };return `<svg class="icon-line" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${shapes[id]}</svg>`;
}
function hero(){return `<section id="opening" class="scene hero" data-scene><div class="hero-layout wrap"><div class="hero-copy">
 <h1>2045<span>${t("The Highly<br>Correct Society","高度正确的社会")}</span></h1>
 <p class="hero-sub">${t("A forecast can tell me which job is safer. Can it tell me which life I’d prefer?","预测能告诉我哪份工作更稳妥。可它知道我想过怎样的生活吗？")}</p></div>
 <figure class="hero-device">${film("home",t("The original BRANCH website on a laptop, from its demo film","原版 demo video 中，笔电播放 BRANCH 网站"))}</figure></div>
 </section>`;}
function world(){
 const labels=[t("Graduation","毕业"),t("Stay in my city","留在本地"),t("Move for a studio","为工作室搬去外地"),t("Familiar support","熟悉的照应"),t("A new circle","新的社交圈")];
 const v=`<g fill="none" stroke-linecap="round"><path class="way common" pathLength="1" d="M24 135H124"/><path class="way first" pathLength="1" d="M124 135C194 135 205 69 284 69H464"/><path class="way second" pathLength="1" d="M124 135C197 135 210 204 284 204H464"/></g>
 <g class="seeds"><circle cx="24" cy="135" r="5"/><circle cx="124" cy="135" r="5"/><circle cx="285" cy="69" r="4"/><circle cx="285" cy="204" r="4"/><circle cx="464" cy="69" r="4"/><circle cx="464" cy="204" r="4"/></g>
 <g class="map-labels"><text x="22" y="165">${labels[0]}</text><text x="278" y="53">${labels[1]}</text><text x="278" y="188">${labels[2]}</text></g><g class="map-sub"><text x="278" y="97">${labels[3]}</text><text x="278" y="231">${labels[4]}</text></g>`;
 return `<section id="world" class="scene world dark" data-scene><div class="world-grid wrap"><div class="scene-type rise"><h2>${t("The forecast favors","预测系统推荐")}<br><b>${t("the safest path.","最稳妥的路。")}</b></h2><p class="one-line">${t("A graduate has two offers. The forecast favors the steadier salary. But which job leaves time to draw? BRANCH lets the graduate try both paths and compare an ordinary week.","一位毕业生拿到两份录用通知。报告推荐收入更稳的那份，可他还想知道，哪份工作能留出时间画画？视差让他在 BRANCH 里试过两份工作各自的一周。")}</p></div>
 <figure class="world-chart">${sv(v,"0 0 505 265",t("One graduate, two routes: stay in the city or move for a studio, with different support networks.","同一位毕业生的两种选择，留在本地或为工作室搬去外地，对应不同的生活支持。"),"world-svg")}</figure></div></section>`;}
const stepData=()=>[
 {title:t("Tell us your question.","你想重选什么？"),small:t("Register with a nickname, your stage of life, what you value and a choice. Lin, 22, wants to work in design and values freedom.","报名时填下昵称、人生阶段、最看重的事和想重选的决定。演示中的 Lin 今年 22 岁，想做设计，也看重自由。"),name:t("Register","报名"),art:()=>pic("media/register.webp",t("BRANCH registration page in English","BRANCH 的英文报名页"),"register-shot")},
 {title:t("Open your starting path.","调出你的原路线"),small:t("We prepare a starting story from your answers. At the event, enter your nickname or short code and slide the pass into the on-screen reader.","我们根据报名资料提前生成起始路线。到场后用昵称或短码调出个人票，在网页里插票，打开自己的路线。"),name:t("Insert","刷票"),art:()=>film("reader",t("The actual 3D reader accepts the BRANCH pass","真实网页中的 3D 读票器接收票据"))},
 {title:t("Change one decision.","改写一次选择"),small:t("Lin chooses to explore before starting work. GPT generates a possible continuation. BRANCH keeps earlier events fixed and shows both routes together.","Lin 把毕业就工作改成先探索。GPT 根据已有经历推演后续，BRANCH 保留改写前的经历，把两条路线并排展示。"),name:t("Rewrite","改写"),art:()=>film("paths",t("BRANCH’s life graph grows from a single point","BRANCH 的人生路线从一个节点生长"))},
 {title:t("Keep your report.","带走个人档案"),small:t("Save a digital record of your original path, what you changed and what followed. For a paper copy, staff use the receipt to find and print your PDF.","电子档案保留原路线、改写的决定和后续变化。保存后会收到回执，选购纸质版时，工作人员按回执找到对应的 PDF 并打印。"),name:t("Archive","档案"),art:()=>film("archive",t("The electronic report and its paper version from the film","原片中的电子档案和纸质报告"))}
];
function linArchive(){
 const shots=[
   ["archive",t("Personal archive","个人档案"),t("Lin's archive holds both paths and the choices behind them.","Lin 的个人档案保留两条路线和每次改写的选择。")],
   ["compare",t("Compare paths","两条路线"),t("Both routes start at graduation. The first change is how Lin learns design.","两条路线都从毕业出发，最先改变的是 Lin 学习设计的方式。")],
   ["report",t("Report","个人报告"),t("The report records Lin's goal, the original path, the change and what followed.","报告记录 Lin 期待的生活、原有路线、改写的决定和后续变化。")]
 ];
 return `<section id="archive" class="scene lin-result" data-scene aria-labelledby="archive-head"><div class="wrap">
 <div class="rise lin-intro">
 <h2 id="archive-head">${t("Start working or <b>explore first?</b>","毕业就工作，<b>还是先探索？</b>")}</h2></div>
 <div class="lin-layout">
 <div class="lin-text rise"><p class="lin-lead">${t("Lin wants a career in design with room to live freely. One decision changes how that career begins.","Lin 想做设计，也想保留生活的自由。在毕业这个节点，Lin 只改了一个决定。")}</p>
 <div class="lin-row"><h3>${t("Start work right away","原计划是直接工作")}</h3><p>${t("Lin joins a team and learns to work with others and meet deadlines on real projects.","Lin 加入设计团队，在真实项目里学习协作，按时交付作品。")}</p></div>
 <div class="lin-row"><h3>${t("Try a few directions first","改成先试几个方向")}</h3><p>${t("Small projects give Lin a way to discover which tasks feel right and which skills need work.","Lin 先做几个小项目，记下自己喜欢的任务、还缺的技能和不适应的工作条件。")}</p></div>
 <p class="lin-prompt">${t("Both paths can lead to independent work. What does Lin need more right now, a team or time to experiment?","两条路以后都可能走向独立接案。Lin 现在更需要的是带自己入行的团队，还是一段试方向的时间？")}</p></div>
 <div class="lin-output rise">
 <div class="lin-switch" role="group" aria-label="${t("View Lin's files","查看 Lin 的档案")}">${shots.map(([id,name],i)=>`<button type="button" aria-pressed="${!i}" data-lin="${id}" aria-controls="lin-${id}">${name}</button>`).join("")}</div>
 ${shots.map(([id,name,caption],i)=>`<figure id="lin-${id}" class="lin-view" ${i?"hidden":""}><button class="lin-enlarge" type="button" data-panel="lin-${id}" aria-label="${t("Enlarge","放大")} ${name}">${pic("photos/lin-"+id+".png",caption)}</button><figcaption><span>${caption}</span><button type="button" class="quiet" data-panel="lin-${id}">${t("Enlarge","放大查看")}</button></figcaption></figure>`).join("")}
 </div></div></div></section>`;
}

function demo(){return `<section id="demo" class="scene demo" data-scene aria-labelledby="demo-heading">
 <div class="demo-stage">
  <header><h2 id="demo-heading">${t("BRANCH web demo","BRANCH 网页演示")}</h2></header>
  <video id="demo-film" width="1920" height="1080" muted playsinline controls preload="metadata" poster="${asset("film/demo.jpg")}" src="${asset("film/demo.mp4")}" aria-label="${t("A visitor changes a decision and compares two paths in BRANCH","在 BRANCH 网页中改写一次选择，对照两条人生路线")}" aria-describedby="demo-caption"></video>
  <div class="demo-foot"><p id="demo-caption">${t("Lin changes one decision at graduation.","演示档案中的 Lin 改写毕业时的一个选择。")}</p>${siteLink()}</div>
 </div>
</section>`;}


function journey(){const st=stepData();return `<section id="experience" class="scene journey" data-scene><div class="wrap">
 <div class="journey-title rise"><h2>${t("How <b>BRANCH works today</b>","我们现在<b>怎样服务个人</b>")}</h2><p class="scope-note">${t("You bring a decision you want to revisit. We turn it into two paths you can compare and save. You can register online. The full experience runs when our team opens a session.","带来一个想重选的决定，我们帮你把原计划和另一种走法放到一起看。你可以在线报名，完整体验需要我们在现场开启服务。")}</p></div>
 <div class="journey-grid"><div class="beat-list">${st.map((a,i)=>`<article class="beat" id="beat-${i}" data-beat="${i}"><div class="beat-copy"><h3>${a.title}</h3><p>${a.small}</p></div><figure class="mobile-art">${a.art()}</figure></article>`).join("")}</div>
 <div class="film-column"><figure class="film-sticky"><div class="film-box">${st.map((a,i)=>`<div class="film-layer ${i===0?"on":""}" data-layer="${i}" ${i?"aria-hidden=true":""}>${a.art()}</div>`).join("")}</div><div class="step-ticks" aria-hidden="true">${st.map(()=>"<i></i>").join("")}</div></figure></div></div>
 </div></section>`;}
function goods(){let rows=[[t("Robot + stickers","小机器人＋贴纸"),t("One pack","同一包装"),A.pack,2],[t("Printed archive","纸质档案"),t("Optional","自选"),A.archive,2],[t("Coca-Cola","可口可乐"),t("On us","免费赠送"),0,0]];
return `<section class="scene goods" id="sales" data-scene><div class="goods-grid wrap"><figure class="goods-photo rise">${pic("media/merch.webp",t("Robot, sticker packaging and kraft archive from the actual event","现场小机器人、贴纸包装和牛皮纸档案夹实物"))}</figure>
<div class="goods-copy"><h2 class="rise">${t("Take a piece<br><b>home.</b>","带一份档案<br><b>回家。</b>")}</h2><div class="goods-rows">${rows.map(r=>`<div class="product-row"><div><strong>${r[0]}</strong></div><b>${count(r[2],"¥",r[3])}</b></div>`).join("")}</div></div></div></section>`;}
function econ(){
 const n=A.revenue-A.cost,percent=Math.round(n/A.revenue*1000)/10,rows=[[t("Revenue","实收"),A.revenue,"","total"],[t("Costs","成本"),A.cost,"≈ ","cost"],[t("Surplus","结余"),n,"≈ ","surplus"]];
 return `<section class="scene econ dark" id="economics" data-scene><div class="wrap"><div class="econ-grid">
 <div class="econ-key"><h2>${t("Pilot surplus","测试结余")}</h2><div class="hero-amount">${count(n,"≈ ¥")}</div><div class="amount-label">${t("Printed archives and merchandise","纸质档案与周边销售")}</div></div>
 <figure class="bars" role="group" aria-label="${t("Actual event finances, renminbi","实际活动收支，单位为元")}">${rows.map(r=>`<div class="bar-row ${r[3]}"><div class="bar-head"><span>${r[0]}</span><b>${count(r[1],r[2]+"¥")}</b></div><div class="bar-track"><i class="bar-fill" style="width:${100*r[1]/A.revenue}%"></i></div></div>`).join("")}
 <figcaption>${t("Admission was free. All ¥550 came from printed archives and merchandise. The simulation itself was free to try.","本场免门票，550 元实收全部来自纸质档案和周边。体验人生模拟本身没有收费。")}</figcaption></figure></div>
 <div class="econ-bottom"><span>${count(percent,"≈ ",1,"%")} ${t("of receipts remained","的实收留下作为结余")}</span></div></div></section>`;}
function endFilm(){
 return `<section class="scene" id="roadmap" data-scene aria-label="视差 PARALLAX">
  <button type="button" id="play-outro" aria-label="${t('Replay the PARALLAX closing animation','重播视差片尾动画')}">
    <video id="brand-outro" width="1920" height="1080" muted playsinline preload="auto" disablepictureinpicture aria-hidden="true" src="${asset('film/outro.mp4')}"></video>
    <img width="1920" height="1080" src="${asset('film/outro.png')}" alt="视差 PARALLAX">
  </button>
 </section>`;
}
const edition=window.makeFieldEdition({t,pic,asset,motif});
function diagrams(){
const arrow='<span class="dbArrow" aria-hidden="true">→</span>';
const section=(id,head,sub,body,dark='')=>'<div id="'+id+'" class="dbPage '+dark+'"><div class="wrap"><h2>'+head+'</h2><p>'+sub+'</p>'+body+'</div></div>';
const style=`<style>
.dbPage{background:#f8f7f3;color:#181918;display:grid;align-items:center;min-height:100svh;box-sizing:border-box;padding:105px 0 68px;--db:#be3326}
.dbPage.dbDark{background:#171918;color:#fff;--db:#ff917f}
.dbPage .wrap{width:90%;max-width:1440px;margin:auto}
.dbPage h2{font-size:clamp(34px,4.7vw,80px);font-weight:750;line-height:1.1;letter-spacing:-.035em;margin:0}
.dbPage p{font-size:clamp(18px,1.7vw,31px);margin:1em 0;color:var(--db);line-height:1.4}
.dbFlow,.dbFlow>div>div,.dbFuture{display:flex;align-items:center;justify-content:space-between;gap:1.4vw}
.dbFlow{font-size:clamp(20px,2.15vw,40px);line-height:1.25;font-weight:700;padding:5vh 0}
.dbFlow>div{flex:1.5}.dbFlow>div>div{padding:.85em 0;border-bottom:1px solid #9998}
.dbFlow>span:not(.dbArrow){flex:1;text-align:center}
.dbFlow strong,.dbArrow,.dbFuture b{color:var(--db)}.dbArrow{font-family:Arial;font-size:1.75em}
.dbFuture{background:#171918;color:#fff;padding:1em 1.3em;font-size:clamp(18px,1.6vw,32px);line-height:1.45;margin-top:4vh;justify-content:flex-start}.dbFuture b{font-size:1.6em;color:#ff917f}
@media(max-width:760px){.dbFlow{flex-direction:column;padding:20px 0;gap:8px}.dbFlow>div{width:100%}.dbArrow{transform:rotate(90deg);font-size:28px}.dbFuture{flex-direction:column;align-items:flex-start}.dbPage{padding:88px 0 45px}}
</style>`
const row=(a,b)=>'<div>'+a+'<strong>'+b+'</strong></div>'
const flow=(...args)=>'<div class="dbFlow">'+args.join(arrow)+'</div>'
const label=x=>'<span>'+x+'</span>'
let sales=section('purchases',t('What do visitors pay for?','参加者为什么付费？'),t('Free entry and a digital file. Both physical items are optional.','现场体验和电子档案免费，实物可单独选购。'),flow(label(t('Free session','免费体验')),label(t('Digital file','电子档案')),'<div>'+row(t('Keep the file','保存电子档案'),'¥0')+row(t('Printed report','纸质档案'),'¥9.90')+row(t('Robot + stickers','小机器人和贴纸'),'¥19.90')+'</div>'))
let gpt=section('openai',t('OpenAI and PARALLAX','OpenAI 与视差'),t('GPT continues the story. PARALLAX compares the two paths.','GPT 续写故事，视差让两条路线可以对照。'),flow(label(t('Same budget','同一份家庭预算')),'<div>'+row(t('Local company','本地公司'),t('Late shift','周五加班'))+row(t('Design studio','外地工作室'),t('Late shift','周五加班'))+'</div>',label(t('One report','一份对照报告')))+'<p>'+t('Compare rent and commuting time. Which job leaves time to draw?','对照房租和通勤，哪份工作还能给画画留出时间？')+'</p>','dbDark')
let pay=section('saas',t('Would graduates pay for a comparison?','毕业生愿意为对照报告付费吗？'),t('We plan to keep the basic experience free and offer a paid simulation.','下一步保留免费体验，测试深度模拟按次收费。'),flow(label(t('Two job offers','两份真实录用条件')),label(t('One paid report','一次付费，一份报告')),label(t('Time and cost','每周空闲时间与每月开销')))+'<p>'+t('Track the purchase rate and the cost of model use and staff review per report.','记录付费率，核算每份报告的模型调用和人工复核成本。')+'</p><div class="dbFuture"><b>2045</b>'+t('We imagine BRANCH as an online service (SaaS), with a project fee for personal advice.','未来设想中，BRANCH 以 SaaS 方式在线运营，一对一咨询按项目收费。')+'</div>')
return style+'<section class="scene" id="economics" data-scene>'+sales+econ().replace('id="economics" data-scene','id="sales-result"')+'</section><section class="scene" id="model" data-scene>'+gpt+pay+'</section>'
}
const view=()=>[hero(),world(),edition.identity(),edition.posters(),edition.cards(),edition.goods(goods()),edition.pilot(),journey(),demo(),linArchive(),diagrams(),endFilm()].join("");
window.F={state,t,L,safe,asset,order,ch:id=>D.chapters.find(c=>c.id===id),view,stepData};
})();

