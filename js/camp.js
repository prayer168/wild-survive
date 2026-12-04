(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const missions = [
    {
      title: '找到方向', time: '15–40 分鐘', duration:25,
      goal: '讓指南針保持水平，避開金屬與磁性物，辨認東西南北，再用地標確認。',
      materials: ['每組：指南針 1 個，3 組共 3 個；全場另備 1 個，共 4 個。','每組：校園定向任務卡 1 套、紀錄紙 1 份、筆 1 支。','全場共用：東西南北方位標示、地標／任務卡、安全範圍與集合點標示各 1 套，計時器 1 個。','雨天替代：室內方位圖或方格路線圖每組 1 份；指南針沿用，場地由講師先實測。'],
      steps: ['講師先實測校園四方位、標出地標；學生玩「人體指南針」，指出講師指定方向。','保持指南針水平，離開金屬與磁性物，等磁針穩定。由講師示範北端辨識，不只靠針的顏色猜。','依實測任務卡在安全範圍尋寶；不因網頁示意路線跨越校園警戒線。'],
      lower: '用身體指出四方位，與同伴一起找地標。', upper: '加入八方位或簡單方位角，解釋磁北與地圖真北可能不同。',
      evidence: '用指南針指出四方位，並說出一個可能干擾讀值的物品。',
      safety: '這裡的方格只是方向練習，不是實際校園地圖。太陽和影子只能當輔助線索；迷途先停下、通知成人，不自行尋寶。',
      link: 'index.html#compass-lab', linkText: '開啟指南針與辨位術完整教材',
      activity: `<h3>方向任務：先想，再核對</h3><p>圖上方固定為北。從起點向北 2 格，再向東 1 格，應到哪裡？</p><div class="grid-map" role="img" aria-label="五乘五方格，上方為北、右方為東；起點C5，A3在左方，D3在右上方，C2在正上方">${Array.from({length:25},(_,i)=>{const col=String.fromCharCode(65+i%5),row=Math.floor(i/5)+1,id=col+row;return `<span class="${id==='C5'?'start':['A3','D3','C2'].includes(id)?'target':''}">${id}${id==='C5'?' 起':''}</span>`;}).join('')}</div>`,
      question: '選擇終點，並與同伴說明理由。', options:['A3','D3','C2'], answer:1,
      feedback:['再看東方：往東是圖上的右方。','正確：C5 → C3 → D3。現場需由講師先確認校園真實方向。','先向北兩格，再向東一格；注意不要把兩段移動混成一段。']
    },
    {
      title:'一條繩子的力量',time:'40–65 分鐘',duration:25,
      goal:'至少完成兩種繩結，能說出適合用途，再用玩偶或輕物練習固定。',
      materials:['每人：軟繩／傘繩練習段 1 段，12 人共 12 段；繩端由成人課前處理。','每組：玩偶或輕量求生包 1 個，共 3 個；安全低固定柱／桿 1 處，共 3 處，由成人確認穩固。','全場共用：不同顏色示範繩 1 組、三種繩結步驟卡 1 套、警戒線／動線標示 1 套。','紀錄與雨天：每組紀錄紙 1 份、筆 1 支；室內沿用材料，以安全低固定點練習。'],
      steps:['成人用不同顏色繩端慢速示範，讓每位學生先分清工作端與主繩。','練習平結、雙半結；高年級挑戰稱人結（固定繩圈）。拉整、檢查，再由成人確認。','不跨警戒線，用繩結固定輕物或把玩偶移回安全區；不把繩圈套在人身上。'],
      lower:'先練平結與雙半結，協助握繩、辨識繩端。',upper:'加做稱人結，說明為什麼固定物品與承載人體是不同任務。',
      evidence:'現場正確完成至少兩種繩結，說出一項用途與一項限制。',
      safety:'全關只用輕物練習：禁止人體懸吊、攀爬、高處承重或把繩圈套頭頸。平結用於包束，不當作承重接繩或救援結；稱人結也不因名字有「人」就可供學生救援人體。',
      activity:`<h3>三種繩結，先選用途再練習</h3>
      <details class="knot-detail" open><summary>平結｜包束輕物</summary><ol><li>兩繩端交叉，以右壓左打一個半結。</li><li>改以左壓右再打一個半結，左右兩側繩端成對、拉整。</li><li>由成人核對是否誤打成外婆結；只練包束，不做承重接繩。</li></ol><a href="https://www.animatedknots.com/square-knot" target="_blank" rel="noopener">看平結逐步示範（英文，新視窗）</a></details>
      <details class="knot-detail"><summary>雙半結｜固定在低柱或桿上</summary><ol><li>工作端先繞過固定柱。</li><li>工作端繞主繩一圈並穿回圈內，形成第一個半結。</li><li>以相同方向再做一個半結，拉整、保留繩尾，請成人檢查。</li></ol><a href="https://www.animatedknots.com/two-half-hitches-knot" target="_blank" rel="noopener">看雙半結逐步示範（英文，新視窗）</a></details>
      <details class="knot-detail"><summary>稱人結｜高年級固定繩圈挑戰</summary><ol><li>預留大繩圈長度，在主繩做一個小圈。</li><li>工作端穿出小圈，繞過主繩背後，再穿回小圈。</li><li>整理收緊結體，確認大圈不被收成活套，交由成人檢查。</li></ol><p>無負載或反覆鬆緊時仍可能鬆脫，本課程不供人體承重。</p><a href="https://www.animatedknots.com/bowline-knot" target="_blank" rel="noopener">看稱人結逐步示範（英文，新視窗）</a></details>`,
      question:'要把庇護繩固定在安全低柱上，這一關應優先練哪種？',options:['平結，並拿來吊人','雙半結，固定後由成人檢查','把繩子套住同學頸部'],answer:1,
      feedback:['平結是包束用途，本活動禁止人體承重。','正確：雙半結練習固定在柱或桿上；實作仍要成人檢查。','先停止！繩圈不能套住人的頭頸或身體。']
    },
    {
      title:'生火科學 × 火箭爐',time:'65–105 分鐘',duration:40,
      goal:'說出熱、燃料、氧氣三要素，排出燃料分級，解釋進氣與熱氣上升。',
      materials:['每組冷態練習：乾燥火絨（棉花或細纖維）、引火柴（細枝／木片）、燃料木（較粗乾木）各 1 份，共 3 套；火三角與燃料排序卡各 1 套。','成人示範共用：預製、修邊且結構穩固的教學火箭爐 1–2 組；每爐配耐熱墊、長夾、金屬盤各 1 件。','成人控管：打火石或點火器 1 套、示範燃料 1 批；備耐熱手套，型式與數量依設備及成人操作人數配置。','安全配置共用：熱區與冷卻區警戒標示、水桶與足量清水、滅火毯、適用滅火器材；數量依場地、爐型及校方要求配置，不以固定套數取代安全評估。','雨天／禁火替代：每組紙筒或預製 L 形冷態模型 1 套、紙帶 1 份；小風扇全場共用 1 個，可輪流觀察。透明盒可作模型支架；紙材模型絕不點火。','紀錄：每組觀察紙 1 份、筆 1 支；計時器全場共用 1 個。'],
      steps:['0–8 分：火三角快問快答，比較乾濕、粗細材料。','8–15 分：排出「火絨 → 引火柴 → 燃料木」，用未點燃材料設計搭柴。','15–25 分：觀察 L 形通道，預測進氣不順的影響；實爐不做堵口實驗。','25–35 分：僅在許可與天候合適的戶外由成人示範；高年級協助送柴須成人一對一監督。','35–40 分：由成人依設備規範熄火，隔離冷卻區；學生回顧觀察。'],
      lower:'排序燃料、觀察氣流示意與冷態模型，不操作明火。',upper:'解釋氧氣供應、熱氣上升與煙霧的關係；送柴僅限成人一對一監督。',
      evidence:'能說出火三角、正確排序三種燃料，解釋進氣與上升通道的作用。',
      safety:'明火只在校方允許、合適天候的戶外由成人控管。教室、穿堂、帳篷及庇護內不點火；燃燒有一氧化碳風險，煙少不代表無毒。禁用酒精、汽油等液態助燃劑。熄火不等於冷卻，爐體與金屬零件不能立即觸碰。',
      link:'index.html#fire-lab',linkText:'開啟原站火三角與生火安全教材',
      activity:`<h3>先預測：空氣從哪裡來？</h3><p>這是氣流路徑示意，不是爐具製作圖；沒有溫度、效率或燃燒量的量測。</p><svg class="diagram" viewBox="0 0 600 300" role="img" aria-label="L形火箭爐剖面示意：空氣從左方進入下方燃燒區，受熱氣體沿右側直立通道上升"><defs><marker id="air-tip" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#235d85" stroke-width="1.5"/></marker><marker id="heat-tip" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#a44920" stroke-width="1.5"/></marker></defs><path d="M140 170 H300 V65 M140 250 H390 V65" stroke="#697367" stroke-width="16"/><path class="air" d="M35 210 H270" marker-end="url(#air-tip)"/><path class="hot" d="M310 215 Q345 215 345 175 V30" marker-end="url(#heat-tip)"/><text x="30" y="165">空氣進入</text><text x="410" y="75">熱氣上升</text><text x="180" y="287">燃燒區／燃料末端</text><text x="410" y="135">上升通道</text></svg><label>選擇冷態模型的情境 <select id="air-state"><option value="open">進氣口通暢</option><option value="blocked">進氣口被遮住</option></select></label><p id="air-result" role="status">先預測再揭示；不要在燃燒中的真爐上做堵口測試。</p><button type="button" id="air-check">揭示氣流解釋</button><h3>燃料準備順序</h3><p>火絨（乾燥細纖維）→ 引火柴（細枝木片）→ 燃料木（較粗乾木）。燃料乾濕、通風、保溫與設計都會影響結果；L 形不保證完全燃燒或一定更省柴。</p>`,
      question:'發現爐口被塞滿、冒煙增加，學生應怎麼做？',options:['湊近吸聞煙味判斷','請成人停止並處理，學生離開煙霧與熱區','加酒精讓火更大'],answer:1,
      feedback:['不靠近吸聞煙霧，也不能從爐口上方探頭。','正確：先降低風險。進氣不足可能影響燃燒，但現場處理由成人負責。','禁止使用酒精等液態助燃劑，可能造成閃燃。']
    },
    {
      title:'荒野濾水器',time:'105–135 分鐘',duration:30,
      goal:'設計濾材層次，以相同水量比較流速與清澈度，說明過濾的限制。',
      materials:['每組濾水器：成人預切並包覆銳邊的透明寶特瓶 1 個、瓶口濾布或棉 1 份、細砂／粗砂／小礫石／大礫石各 1 份，共 3 套。濾材用量依瓶身大小課前試裝。','每組容器：混濁水分裝容器 1 個、濾出水收集容器 1 個，共各 3 個；另備相同刻度量杯每組 1 個，共 3 個，便於控制水量。','全場共用：人工混濁水 1 批、清洗與收整用清水 1 批、實驗廢水收集桶 1 個；每組取得相同體積，水量由講師按試做結果準備。','每組：觀察紀錄表 1 份、筆 1 支、計時工具 1 個（可共用或輪流）；每個水樣與接水容器貼「實驗用，不可飲用」。','選配：活性碳每組 1 份，只作延伸觀察，不是基本必備，也不保證飲用安全。','雨天替代：沿用濾水材料，另備每組防水托盤／桌面保護墊 1 個，共 3 個，於室內安全區操作。'],
      steps:['只用人工混濁水，比較顏色與懸浮物；不品嘗、不直接嗅聞未知水樣。','瓶口朝下，瓶口用濾布固定；沿水流由大礫石、小礫石、粗砂、細砂到濾布。濾布也支撐上方材料。','每組倒入相同體積的水，記錄收集相同水量所需時間及清澈度。一次只改一個條件；濾材量、倒水方式等盡量相同。','比較結果，討論看不見的微生物與溶解污染物；濾出水集中處理。'],
      lower:'描述前後外觀、協助倒入講師分裝的等量水。',upper:'控制水量與濾材量，記錄時間；說明流速快不等於過濾好。',
      evidence:'記錄一次公平比較，並說出「清澈不等於可飲用」。',
      safety:'所有水樣與濾出水都標示「實驗用，不可飲用」，與飲水杯分開。砂石、棉布或活性碳不能單獨保證去除病菌與化學污染。煮沸也不能去除所有化學污染；有疑慮需更換安全水源。',
      link:'index.html#water-filter-deck',linkText:'開啟原站濾水器探究投影片',
      activity:`<h3>讀懂水流方向</h3><p>瓶口朝下。這裡從進水端到出水端排列：大礫石 → 小礫石 → 粗砂 → 細砂 → 瓶口濾布。這是本次示範設計，並非所有濾水器唯一的排列方式。</p><label>比較紀錄（示範數據，非實驗結果） <select id="water-case"><option value="same">兩組皆倒入相同體積的人工混濁水</option><option value="different">一組倒入100mL，另一組倒入300mL</option></select></label><button type="button" id="water-check">檢查比較是否公平</button><p id="water-result" class="feedback" role="status"></p>`,
      question:'自製濾水器流出的水變透明了，接下來呢？',options:['喝一口證明過濾成功','仍當實驗水，不飲用，記錄外觀與流速','只要加活性碳就一定安全'],answer:1,
      feedback:['外觀不能證明微生物或溶解污染物已移除。','正確：這堂課觀察物理過濾，不製造飲用水。','活性碳不是萬用消毒法，也不能單獨保證飲用安全。']
    },
    {
      title:'緊急庇護所',time:'135–160 分鐘',duration:25,
      goal:'應用繩結，用防水布搭出遮蔽，觀察風向與排水，再依測試改良。',
      materials:['每組：可遮蔽 1–2 人的防水布 1 塊，共 3 塊；搭設繩索、大型夾子各 1 套，共 3 套，繩長與夾數依課前試搭配置。','每組：經成人確認的安全低固定點 1 組，共 3 組；繩索可與繩結課共用，但需另確認長度與數量足夠。','每組測試：噴水壺 1 個，共 3 個，少量清水 1 份；觀察紀錄紙 1 份、筆 1 支。','全場共用：動線與拉繩警示標示 1 套、計時器 1 個、收整用布與垃圾袋 1 批。','雨天替代：每組小塊防水布、短繩、夾子、成人確認穩固的桌面低支架各 1 套，共 3 套；接水托盤每組 1 個。只做小模型與少量噴水，避開電器。'],
      steps:['5 分：講師勘查地點，避開危險設施、枯枝與低窪積水，確認安全動線。','15 分：搭出可遮蔽 1–2 人的簡易庇護。低固定點、布面有坡度、開口不直接迎風、繩索不橫跨走道。','5 分：學生先退出庇護，由成人控制少量噴水測試，觀察積水與漏水後改良，最後拆除與復原。'],
      lower:'夾布、觀察水流並描述漏水位置。',upper:'選用合適繩結、調整坡度與迎風面，說明改良依據。',
      evidence:'庇護具排水坡度且固定安全，能根據人工降雨測試提出一項改良。',
      safety:'禁止攀樹、欄杆或高處固定；不折樹、不拉危險設施。禁止在庇護內用火。防水布不是雷雨避難設施；惡劣天候改進校方指定安全室內空間。',
      activity:`<h3>檢查搭設方案</h3><p>逐項確認這個「預定方案」，再揭示缺漏。實作安全仍需講師現場檢查。</p><label><input type="checkbox" data-shelter> 布面有坡度，雨水能往外流</label><label><input type="checkbox" data-shelter> 開口避開直接迎風</label><label><input type="checkbox" data-shelter> 低處固定，拉繩避開通道</label><label><input type="checkbox" data-shelter> 已安排測試、改良與收整</label><button type="button" id="shelter-check">檢查方案</button><p id="shelter-result" class="feedback" role="status"></p>`,
      question:'測試時布中央形成積水袋，應怎麼改良？',options:['調整支撐與張力，讓布面有向外排水的坡度','爬上欄杆綁得更高','在棚內生火烘乾'],answer:0,
      feedback:['正確：先請成人確認結構安全，再調整坡度與張力，重測排水。','本課程禁止攀高；改用安全低固定點。','庇護內禁止用火，且有燙傷、火災與一氧化碳風險。']
    },
    {
      title:'SOS 求救挑戰',time:'160–175 分鐘',duration:15,
      goal:'提出至少兩種提高可見度或可聽度的方法，說清楚求救所需資訊。',
      materials:['每組：哨子 1 個、反光板或鏡面 1 面，共各 3 個；哨子固定個人使用，不共用吹嘴。','每組：醒目布條、製作大型 SOS 的紙板、地面排字用繩各 1 套，共 3 套；尺寸與用量依可用安全區域配置。','每組：模擬求救通報卡 1 份、紀錄紙 1 份、筆 1 支，共各 3 份／支。','全場共用：安全空地與活動範圍標示 1 套；手機或通訊工具 1 部由成人保管，模擬通話不撥打緊急號碼。','雨天替代：沿用紙板、醒目布與通報卡，在室內排字、比較可見度並模擬通報；哨音練習須先告知校方與周邊人員。'],
      steps:['在安全區用醒目布或紙板排大型 SOS，討論與背景的對比，不破壞植被。','比較哨音、反光、顏色與地面圖形的適用情境。練哨音要先告知校方與周邊人員，避免誤報。','兩人一組角色扮演求救通話：位置、人數、傷況、目前危險與回電方式。這是模擬，不實際撥打緊急電話。'],
      lower:'排醒目標誌，說出地標與人數。',upper:'比較聲光訊號的限制，完整模擬通報位置、傷況、人數與現場風險。',
      evidence:'提出至少兩種訊號，完成包含位置、人數與傷況的模擬通報。',
      safety:'真實危急先用可用通訊工具聯絡救援；臺灣可撥 119，112 仍須有可用行動網路，不是衛星電話。不為找訊號攀高、渡溪或離開安全待援點；鏡面不照人眼或車輛。',
      link:'index.html#emergency',linkText:'開啟原站緊急通報與待援教材',
      activity:`<h3>SOS：短短短，長長長，短短短</h3><div class="signal" role="img" aria-label="SOS摩斯碼：三短、三長、三短">··· ——— ···</div><p>SOS 是一組求救訊號；「重複三次哨音」是另一種常見方式，兩者不要混為一談。發出訊號後停下來聆聽，不保證一定被發現。</p><h3>求救通報，哪個最有幫助？</h3>`,
      question:'請選擇資訊最完整的模擬通報。',options:['快來，我不知道在哪！','我們在校園操場北側旗桿旁，4人，1人跌倒無法行走，遠離熱源，有成人陪同，請告知下一步。','我先一個人爬到高處再打電話'],answer:1,
      feedback:['先保持冷靜，找地標或已知位置，說出人數、傷況與風險。','正確：位置、人數、傷況與現場風險清楚，並聽從救援指示。真實山區也要提供可取得的座標。','不要為了訊號增加危險，也不要讓隊伍分散。']
    }
  ];
  let current = 0;
  const answers = Array(6).fill(null);
  const attempts = Array(6).fill(false);
  const activityState = {air:'open',airShown:false,water:'same',waterShown:false,shelter:[false,false,false,false],shelterShown:false};
  const completed = Array(6).fill(false);
  const nav = $('#mission-nav');
  const root = $('#mission');
  function updateProgress() {
    $('#progress').textContent = `完成 ${completed.filter(Boolean).length} / 6 項學習檢核`;
    nav.querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-current',i===current?'step':'false');b.querySelector('small').textContent=completed[i]?'學習檢核通過':missions[i].time;});
  }
  missions.forEach((m,i)=>{
    const button=document.createElement('button');button.type='button';button.innerHTML=`<b>0${i+1}</b><span>${m.title}<small>${m.time}</small></span>`;
    button.addEventListener('click',()=>{current=i;render();root.focus({preventScroll:true});root.scrollIntoView({block:'start',behavior:'instant'});});nav.append(button);
  });
  function render() {
    const m=missions[current],rain=$('#rain').checked;
    const alternative=rain? (current===2?'全程改用冷態模型、紙帶與小風扇，不點火、不燃燒。用風扇只示意流向，不代表熱對流的實測結果。依原40分鐘順序進行火三角、燃料排序、結構預測、模型觀察與收整。':current===4?'取消戶外搭設；改在安全室內以桌面小模型練習坡度、固定與少量噴水測試，避開電器。':current===0?'改在室內做方位模擬；指南針仍要避開金屬與磁性物，以講師實測為準。':'移至校方指定的安全室內空間，保留本關低風險活動。'):'';
    root.innerHTML=`<p class="time">任務 ${current+1} / 6 · ${m.time} · ${m.duration} 分鐘</p><h2 id="mission-title">${m.title}</h2><p class="mission-lead">${m.goal}</p>${alternative?`<aside class="safety"><strong>雨天／禁止明火課程</strong><p>${alternative}</p></aside>`:''}<section class="materials" aria-label="本關材料清單"><h3>材料清單</h3><p class="small">以 12 人、3 組估算；原企劃未指定的細項數量為備課建議，可依實際人數調整。跨關共用器材不需重複購置。全場另備急救箱、手套、垃圾袋與任務卡各 1 批，由成人管理。</p><ul>${m.materials.map(item=>`<li>${item}</li>`).join('')}</ul></section><h3>現場任務</h3><ol>${m.steps.map(s=>`<li>${rain&&current===2&&s.startsWith('25–35')?'25–35 分：以冷態模型觀察通道；紙帶顯示小風扇吹送的流向，全程不燃燒。':rain&&current===4?s.replace('搭出可遮蔽 1–2 人的簡易庇護','改做桌面庇護小模型'):s}</li>`).join('')}</ol><aside class="safety"><strong>先讀安全界線</strong><p>${m.safety}</p></aside><div class="activity">${m.activity}<h3>學習檢核</h3><p>${m.question}</p><div class="choices">${m.options.map((s,i)=>`<button type="button" data-answer="${i}" aria-pressed="${answers[current]===i}">${s}</button>`).join('')}</div><p id="answer-result" class="feedback" role="status">${answers[current]===null?'請先選擇，再核對理由。':m.feedback[answers[current]]}</p><button type="button" class="quiet" id="retry">重做本關檢核</button></div><h3>混齡分工</h3><p><strong>低年級：</strong>${m.lower}<br><strong>高年級：</strong>${m.upper}</p><div class="record"><h3>現場成功證據</h3><p>${m.evidence}</p><p class="small">由講師觀察實作後回饋。頁面檢核只代表情境判斷，不是技能證照。</p></div>${m.link?`<a class="text-link" href="${m.link}">${m.linkText} →</a>`:''}<div class="tools"><button type="button" id="previous" class="quiet" ${current===0?'disabled':''}>上一關</button><button type="button" id="next" ${current===5?'disabled':''}>下一關</button></div>`;
    root.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{
      const chosen=Number(b.dataset.answer);answers[current]=chosen;attempts[current]=true;completed[current]=chosen===m.answer;
      root.querySelectorAll('[data-answer]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      $('#answer-result').textContent=m.feedback[chosen];updateProgress();
    }));
    $('#retry').addEventListener('click',()=>{answers[current]=null;completed[current]=false;attempts[current]=false;render();root.querySelector('[data-answer]').focus();});
    $('#previous').addEventListener('click',()=>{if(current>0){current--;render();root.focus();}});
    $('#next').addEventListener('click',()=>{if(current<5){current++;render();root.focus();}});
    if(current===2){
      $('#air-state').value=activityState.air;
      const explainAir=()=>{$('#air-result').textContent=activityState.air==='open'?'進氣提供氧氣；燃燒產生的熱氣沿通道上升，形成抽氣。實際效果還受燃料、通道與散熱影響。':'遮住進氣口可能使氧氣供應不足、煙霧增加；不代表安全熄火方式，也不能在熱爐上實驗。';};
      if(activityState.airShown)explainAir();
      $('#air-state').addEventListener('change',e=>{activityState.air=e.target.value;activityState.airShown=false;$('#air-result').textContent='情境已改變，先預測再揭示解釋。';});
      $('#air-check').addEventListener('click',()=>{activityState.airShown=true;explainAir();});
    }
    if(current===3){
      $('#water-case').value=activityState.water;
      const explainWater=()=>{$('#water-result').textContent=activityState.water==='same'?'水量相同是公平比較的第一步；還要控制濾材量、倒水方式等條件，才容易解釋差異。':'兩組水量不同，不能直接用總時間比較過濾速度；改用相同水量，並控制其他條件。';};
      if(activityState.waterShown)explainWater();
      $('#water-case').addEventListener('change',e=>{activityState.water=e.target.value;activityState.waterShown=false;$('#water-result').textContent='條件已改變，請重新檢查。';});
      $('#water-check').addEventListener('click',()=>{activityState.waterShown=true;explainWater();});
    }
    if(current===4){
      const items=[...root.querySelectorAll('[data-shelter]')];
      const explainShelter=()=>{const missing=['排水坡度','避風開口','固定點與動線','測試改良與收整'].filter((_,i)=>!activityState.shelter[i]);$('#shelter-result').textContent=missing.length?`方案尚缺：${missing.join('、')}。請補齊再檢查。`:'方案涵蓋四項重點，下一步請講師檢查實際場地與結構，再進行測試。';};
      items.forEach((b,i)=>{b.checked=activityState.shelter[i];b.addEventListener('change',()=>{activityState.shelter[i]=b.checked;activityState.shelterShown=false;$('#shelter-result').textContent='方案已更新，請重新檢查。';});});
      if(activityState.shelterShown)explainShelter();
      $('#shelter-check').addEventListener('click',()=>{activityState.shelterShown=true;explainShelter();});
    }
    updateProgress();
  }
  $('#rain').addEventListener('change',render);
  $('#reset').addEventListener('click',()=>{
    if(!window.confirm('要清除六關的學習檢核與練習狀態嗎？'))return;
    answers.fill(null);completed.fill(false);attempts.fill(false);Object.assign(activityState,{air:'open',airShown:false,water:'same',waterShown:false,shelter:[false,false,false,false],shelterShown:false});current=0;render();
  });
  const schedule=[['0–15 分','任務啟動','隊名、分工、安全範圍與停看想做'],...missions.map(m=>[m.time,m.title,m.evidence]),['175–180 分','總結與收整','口頭回顧、清點器材、成人確認冷卻']];
  $('#schedule-body').innerHTML=schedule.map(row=>`<tr>${row.map((c,i)=>i===0?`<th scope="row">${c}</th>`:`<td>${c}</td>`).join('')}</tr>`).join('');
  const printRecords=document.createElement('div');printRecords.className='print-records';document.querySelector('.teacher').append(printRecords);
  const preparePrint=()=>{printRecords.innerHTML='<h2>六關學習與觀察紀錄</h2><p>組別：＿＿＿＿　講師：＿＿＿＿　日期：＿＿＿＿</p><p>材料以12人、3組估算；原企劃未指定的細項數量為備課建議。跨關共用不重複購置；全場另備急救箱、手套、垃圾袋與任務卡各1批，由成人管理。</p>'+missions.map((m,i)=>`<section><h3>任務 ${i+1}｜${m.title}</h3><p>${m.evidence}</p><h4>本關材料</h4><ul>${m.materials.map(item=>`<li>${item}</li>`).join('')}</ul><p>網頁判斷：${completed[i]?'通過':attempts[i]?'需再練習':'尚未作答'}；現場操作：□可獨立完成 □需協助 □需再練習</p><p>觀察／改良：________________________________________________</p></section>`).join('');};
  window.addEventListener('beforeprint',preparePrint);$('#print').addEventListener('click',()=>{preparePrint();window.print();});
  render();
})();
