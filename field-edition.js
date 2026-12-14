// Editorial scenes use the same bilingual copy and media routing as the original film.
window.makeFieldEdition = function ({t,pic,asset,motif}) {
  const photo=(file,en,zh)=>pic("photos/"+file,t(en,zh));
  const figure=(file,en,zh,code,cls="")=>`<figure class="photo-figure ${cls}">${photo(file,en,zh)}</figure>`;
  function pilot(){
    return `<section class="scene field-report dark" id="pilot" data-scene>
      <div class="field event-cover">
        <div class="field-image">${pic("media/people.webp",t("A visitor and a team member at the workstation","参与者与工作人员在电脑前体验人生改写"))}</div><div class="field-scrim"></div>
        <div class="field-copy wrap rise"><h2>${t("The <b>event</b>","活动<b>现场</b>")}</h2>
          <p>${t("Visitors brought a question. We prepared their starting path, helped them try a different choice and saved both versions in a personal archive.","大家带着想重选的问题来。我们根据报名资料准备起始路线，大家在现场改写一个选择，把两条路线一起存入个人档案。")}</p>
          <a class="quiet pilot-link" href="#experience">${t("How the service works","看看我们怎样服务个人")}</a>
        </div>
      </div>
      <div class="wrap event-record">${figure("ticket-visitor.webp","A visitor at the BRANCH ticket reader","参与者在体验终端刷票","BRANCH","visitor rise")}
      <div class="room-grid">
        ${figure("venue.webp","The event space","活动空间","01","room-wide rise")}
        ${figure("projection.webp","The projection and collection desk","投影与领取台","02","room-detail rise")}
      </div>
      <div class="backstage"><h3>${t("Event team","现场工作人员")}</h3>
      <div class="pair">${figure("staff-cut.webp","Staff preparing printed materials","工作人员裁切纸质物料","","rise")}${figure("staff-workstation.webp","Staff at the workstation during setup","工作人员在电脑前做准备","","rise")}</div></div>
      </div></section>`;
  }
  function goods(existing){
    const productHero=existing.replace("media/merch.webp","photos/archive-cutout.png"); // Embedded media is swapped below as well.
    const tmp=document.createElement("template");tmp.innerHTML=productHero;
    const hero=tmp.content.querySelector(".goods-photo img");hero.src=asset("photos/archive-cutout.png");hero.alt=t("The original paper archive and circuit-board stand","纸质档案与电路板纹底座的原始实拍");hero.width=1178;hero.height=998;
    tmp.content.querySelector("section").insertAdjacentHTML("beforeend",`<div class="wrap product-gallery">
      <div class="object-row">
        <figure class="object-stage rise"><div class="model-plinth">${photo("robot-prototype.webp","Original folding robot render","可折叠小机器人的原始设计渲染")}</div><figcaption>${t("Folding robot","折叠小机器人")}</figcaption></figure>
        <figure class="object-stage rise"><div class="sign-plinth">${photo("sign-open.webp","Flip sign showing Open","翻牌正面「营业中」")}${photo("sign-offline.webp","Flip sign showing Offline","翻牌反面「已下线」")}</div><figcaption>${t("Reversible sign","双面翻牌")}</figcaption></figure></div>
      <div class="materials-grid">
        ${figure("stickers.webp","Stickers from the robot pack","与小机器人同包的贴纸",t("Pack detail","包装细节"),"sticker-photo rise")}
        ${figure("coke.webp","Complimentary event drinks","现场赠饮",t("Coca-Cola","可口可乐"),"drink-photo rise")}
      </div></div>`);
    return tmp.innerHTML;
  }
  function business(){
    const columns=[
      [t("Role","分工"),t("Continues the story","根据已有经历续写故事"),t("Keeps both paths for comparison","保留原路线和改写后的路线")],
      [t("Job example","择业示例"),t("Describes a late shift","推演周五加班后的情境"),t("Keeps the family budget fixed","固定预算和家庭安排，只改变工作")],
      [t("Result","结果"),t("One possible outcome","一种可能的后续经历"),t("A report on rent, travel and free time","对照房租、通勤和可支配时间")],
    ];
    return `<section class="scene business" id="model" data-scene>
      <div class="wrap personal-intro">
        <div class="rise">
        <h2>${t("Would you pay to<br><b>compare two jobs?</b>","你愿意付费<br><b>比较两份工作吗？</b>")}</h2></div>
        <div class="model-story rise">
          <p>${t("Back in 2045, both teams ask you to work late on Friday. Could you make it home for dinner? Would you still have time to draw?","回到 2045 年。周五，两家公司都临时要求加班。你还能赶回家吃晚饭吗？这一周还剩多少时间画画？")}</p>
          <p>${t("With the same budget and family commitments, compare rent, commuting time and the hours left to draw.","保持预算和家庭安排不变，看看两份工作的房租、通勤和画画时间有何差别。")}</p>
        </div>
        <div class="choice-strip rise"><span>${motif("person")}${t("Set your budget","设定个人条件")}</span><span>${motif("fork")}${t("Live through two paths","体验两条路线")}</span><span>${motif("archive")}${t("Compare the trade-offs","拿到个人对照报告")}</span></div>
      </div>
      <div class="wrap compare-block" id="openai"><div class="rise"><h2>${t("OpenAI and <b>PARALLAX today</b>","今天的 OpenAI <b>与视差</b>")}</h2>
        <p class="model-deck">${t("Why use BRANCH when you could ask ChatGPT? Our prototype uses GPT to continue a story. BRANCH keeps the original path so you can compare both outcomes in one report.","原型用 OpenAI 的 GPT 续写故事。视差让用户改写一个决定，再把两条路线放在一起比较。")}</p></div>
        <div class="compare-table" role="table" aria-label="${t("How the services work","服务对照")}"><div role="row" class="compare-row compare-head"><div role="columnheader">${t("Company","公司")}</div><div role="columnheader">OpenAI GPT</div><div role="columnheader">PARALLAX</div></div>${columns.map(r=>`<div role="row" class="compare-row rise"><div role="rowheader">${r[0]}</div><div role="cell">${r[1]}</div><div role="cell">${r[2]}</div></div>`).join("")}</div>
      </div>
      <div class="wrap saas" id="saas">
        <div class="rise">
          
          <h2>${t("How BRANCH <b>earns money</b>","视差的<b>收入来源</b>")}</h2>
<p class="saas-lede">${t("Today, visitors pay only for physical items. Would graduates also pay for a detailed comparison of two job offers?","目前收入来自实物销售。毕业生愿意为两份工作的详细对比付费吗？")}</p>
        </div>
        <div class="saas-details rise">
          <div><h3>${t("Current sales","目前的实物销售")}</h3>
          <p>${t("The experience and digital file are free. Visitors can buy a printed report for ¥9.90 or a robot and sticker pack for ¥19.90.","现场体验和电子档案免费。纸质档案每份 9.90 元，小机器人和贴纸套装每套 19.90 元。")}</p></div>
          <div><h3>${t("Next pricing test","下一步尝试按次收费")}</h3>
<p>${t("We plan to keep basic access free and test a fee per simulation. A personal report would compare monthly costs and free time using real job offers.","保留免费体验，尝试按次收取深度模拟费用。用户提供真实录用条件，个人报告对照每月开销和每周空闲时间。")}</p></div>
        </div>
        <div class="saas-investors rise">
          <h3>${t("Our vision for 2045","2045 年的服务设想")}</h3>
          <div><p>${t("We imagine running BRANCH as software as a service (SaaS). For complex decisions like moving a family for work, we would charge per project for one-to-one advice.","我们设想以软件即服务（SaaS）的方式在线运营 BRANCH。遇到全家迁居等复杂选择，用户可以按项目付费，请顾问一对一协助。")}</p>
          </div>
        </div>
      </div>
    </section>`;
  }

  function identity(){
    return `<section class="scene identity" id="identity" data-scene>
      <div class="wrap construction rise">
        <div class="guide-title"><h2>${t("Logo <b>construction</b>","标志<b>标准制图</b>")}</h2></div>
        <button class="diagram" type="button" aria-label="${t("Enlarge the construction drawing","放大查看标志制图")}" aria-haspopup="dialog" onclick="document.getElementById('large-drawing').showModal()">${photo("PARALLAX-Grid.svg","PARALLAX bilingual wordmark and subtitle on the construction grid","视差 PARALLAX 中英文组合标志制图及尺寸标注")}</button>
      </div>
      <dialog id="large-drawing" aria-label="${t("Logo construction","标志标准制图")}"><form method="dialog"><button>${t("Close","关闭")} ×</button></form><div class="detail-scroll">${photo("PARALLAX-Grid.svg","Enlarged drawing","标志制图大图")}</div></dialog>
    </section>`;
  }
  function posters(){
    return `<section class="scene identity" id="posters" data-scene>
      <div class="wrap poster-show rise"><h2>${t("Event <b>posters</b>","活动<b>海报</b>")}</h2>
       <div class="poster-pair">${photo("poster-white.webp","White event poster","白色版活动海报")}${photo("poster-black.webp","Black event poster","黑色版活动海报")}</div>
      </div>
    </section>`;
  }
  function cards(){
    return `<section class="scene identity" id="cards" data-scene>
      <div class="wrap proof-heading"><h2>${t("Business <b>cards</b>","活动<b>名片</b>")}</h2></div>
      <div class="wrap print-proofs"><div class="physical-card">${figure("cards-sharp.webp","Business cards at the event","活动名片","PARALLAX","rise")}</div>
      ${figure("card-front.svg","Wang Youran · Name side","王悠然 · 姓名面",t("Print detail","印稿细节"),"rise")}
      ${figure("card-back.svg","Life Prediction Program · Identity side","人生预测方案 · 品牌面",t("Print detail","印稿细节"),"rise")}</div>
    </section>`;
  }
  return {pilot,goods,business,identity,posters,cards};
};
