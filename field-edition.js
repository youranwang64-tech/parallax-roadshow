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
      [t("Service","服务"),t("General AI for writing, coding and other tasks","写作、编程等通用 AI 服务"),t("Personal simulations of a job change, a move or further study","面向个人的择业、搬家和升学模拟")],
      [t("Delivery","交付"),t("ChatGPT and API access","ChatGPT 和 API 接口"),t("Two scenarios and a personal comparison report","两种可体验的生活情境和个人对照报告")],
      [t("Payment","付费"),t("Subscriptions or metered API use","订阅或按 API 调用量付费"),t("Individuals pay per simulation or bespoke project","个人按次购买模拟，或按项目购买定制服务")]
    ];
    return `<section class="scene business" id="model" data-scene>
      <div class="wrap personal-intro">
        <div class="rise">
        <h2>${t("Try the same week<br><b>in both jobs.</b>","两份工作，<br><b>同一个星期。</b>")}</h2></div>
        <div class="model-story rise">
          <p>${t("Back in 2045, both teams ask you to work late on Friday. Could you make it home for dinner? Would you still have time to draw?","回到 2045 年。周五，两家公司都临时要求加班。你还能赶回家吃晚饭吗？这一周还剩多少时间画画？")}</p>
          <p>${t("With BRANCH, you try both jobs on the same budget and family schedule. Your report compares rent, travel and free time, then lists what to check before you sign.","视差把预测报告里的工时和收入放进具体的日常。你带着同一份预算和家庭安排，在 BRANCH 里分别试过两种生活。个人报告会对照房租、通勤和空闲时间，列出签约前还要问清的事。")}</p>
        </div>
        <div class="choice-strip rise"><span>${motif("person")}${t("Set your budget","设定个人条件")}</span><span>${motif("fork")}${t("Live through two paths","体验两条路线")}</span><span>${motif("archive")}${t("Compare the trade-offs","拿到个人对照报告")}</span></div>
      </div>
      <div class="wrap compare-block" id="openai"><div class="rise"><h2>${t("OpenAI and <b>PARALLAX</b>","OpenAI <b>与视差</b>")}</h2>
        <p class="model-deck">${t("Our prototype uses GPT to write a possible continuation. We design how people change a decision, compare both paths and keep the report. In the 2045 setting, PARALLAX runs its own model and scenario library.","现有原型用 GPT 推演后续。视差设计改写规则，保留原路线，让用户逐段比较，最后交付个人报告。到了故事中的 2045 年，视差运营自己的模型和情境库。")}</p></div>
        <div class="compare-table" role="table" aria-label="${t("How the services work","服务对照")}"><div role="row" class="compare-row compare-head"><div role="columnheader">${t("Company","公司")}</div><div role="columnheader">OpenAI</div><div role="columnheader">PARALLAX / 2045</div></div>${columns.map(r=>`<div role="row" class="compare-row rise"><div role="rowheader">${r[0]}</div><div role="cell">${r[1]}</div><div role="cell">${r[2]}</div></div>`).join("")}</div>
      </div>
      <div class="wrap saas" id="saas">
        <div class="rise">
          
          <h2>${t("What do people <b>pay for?</b>","用户为<b>什么付费？</b>")}</h2>
          <p class="saas-lede">${t("Self-service starts with young adults aged 18 to 28. People facing a move or a career change can ask a specialist for a tailored simulation.","线上自助模拟先面向 18 到 28 岁、想探索另一种选择的年轻人。转行、搬家和照顾家人牵涉在一起时，也可以请视差做一对一定制。")}</p>
        </div>
        <div class="saas-details rise">
          <div><h3>${t("Pay per simulation","线上自助模拟，按次付费")}</h3>
          <p>${t("Enter your circumstances, change one decision and compare two lives. One payment covers the simulation and a personal report.","输入个人条件，改写一个决定，比较两条人生路线。一次费用包含线上模拟和个人对照报告。")}</p></div>
          <div><h3>${t("Pay per bespoke project","一对一定制，按项目收费")}</h3>
          <p>${t("A specialist works with you to define constraints, build the scenarios and review what each option would cost in time and money.","顾问先与你梳理预算、家庭责任和工作安排，再定制生活情境，陪你复盘每条路要付出的时间和金钱。")}</p></div>
        </div>
        <div class="saas-investors rise">
          <h3>${t("Software as a Service","软件即服务（SaaS）")}</h3>
          <div><p>${t("PARALLAX operates BRANCH online and updates its scenarios. Users can return for a new simulation when another decision comes up.","视差在线运营 BRANCH，持续更新情境。遇到下一次人生选择时，用户可以按需再次购买。")}</p>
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
