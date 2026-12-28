const fortunes = [
  ["雲開月自明", "心定清風近／且看花開眼前／行來不必急／月滿自團圓", "先安定心緒，眼前的迷霧會漸漸散去。把注意力放回能做到的一小步，方向自然清晰。"],
  ["春水映新枝", "一溪春水暖／兩岸新芽生／循光前行去／回首已逢春", "新的可能正在萌芽。珍惜手邊已有的，也給自己一些嘗試的勇氣，平凡日子會慢慢長成喜歡的模樣。"],
  ["行到水窮處", "山重莫自疑／水盡有新徑／暫歇聽風過／轉身見遠青", "暫時看不見方向，不代表走錯了路。先歇一歇、整理心情，再往前一步，轉彎後會有新的風景。"],
  ["花開有時節", "深根先蓄力／細雨正相宜／花信雖來晚／芬芳不負期", "每件事都有自己的時節。現在的努力並沒有白費，留一點耐心給未來，也留一點溫柔給自己。"],
  ["山路自有光", "石徑通幽處／微光引遠行／一步還一步／峰迴見月明", "眼前的路或許不平坦，但每一步都算數。專注眼前能做的事，慢慢走也能抵達想去的地方。"],
  ["靜聽松風起", "心閒聽葉落／風過有清音／萬事先安坐／答案在沉吟", "先讓心安靜下來，再聽聽自己真正的想法。放慢節奏不是停滯，而是為下一步留出空間。"],
  ["遠舟終靠岸", "潮來知進退／雲散見歸帆／莫問歸期遠／同心可渡灣", "正在等待的事需要一些時間。把能準備的做好，並記得向信任的人求助，靠岸的路會更踏實。"],
  ["一念種清歡", "心田播善念／日子有餘香／尋常皆可喜／回眸見晴光", "今天不必追求盛大的好消息。留意身邊的小確幸，也給自己一句善意的話，心情就有機會轉晴。"],
  ["竹影映書窗", "青竹窗前立／清風卷案香／讀書勤一刻／所學自成章", "把目標拆成一小段一小段完成，持續累積比臨時用力更可靠。遇到不懂的地方，主動請教也是進步。"],
  ["新芽破土時", "春泥藏暖意／新葉向天青／眼下雖微小／來日自成林", "目前的成果也許還不明顯，但小小的開始值得珍惜。照顧好習慣與節奏，時間會讓努力慢慢長大。"],
  ["暖日照歸途", "行遠記歸心／晴光落衣襟／家人常掛念／平安值萬金", "忙著向前時，也別忘了關心自己與重要的人。一通問候、一頓好好吃的飯，都能讓心重新安穩。"],
  ["明燈照遠山", "夜路不須怕／孤燈照遠山／心中留一願／腳下有千般", "即使答案還不完整，也可以先走出下一步。把願望化為今天做得到的行動，路就會逐漸亮起來。"],
  ["風來帆正舉", "識得順風勢／揚帆趁此時／胸中存定見／不隨浪波移", "眼前適合推進的事情，可以把握機會開始行動。前進時仍留意自身步調，不必為了跟上別人而失去方向。"],
  ["細雨潤良田", "春雨無聲落／禾苗日日長／耕耘不求速／秋來滿稻香", "持續而溫和的努力，常比急著求成果更長久。按計畫做好眼前的事，給成果一些醞釀的時間。"],
  ["雙星隔水望", "兩心存善意／千里不嫌遙／真誠常相照／相逢有佳期", "關係需要真誠溝通，也需要彼此保有空間。說出在意的事，並聽對方怎麼想，才能找到舒服的相處方式。"],
  ["一心自有安", "紛然千百緒／且向此心尋／不與他人比／自知冷與溫", "別人的進度不必成為自己的標準。先辨認心裡真正重視的事，再選擇適合自己的步伐。"],
  ["小滿勝圓滿", "月盈留一缺／茶淡有餘甘／不求事事滿／知足即心安", "不必等到一切完美才肯肯定自己。看見已經完成的部分，也允許仍在學習的自己慢慢進步。"],
  ["月上柳梢頭", "月明人未眠／柳色映窗前／若有心中事／輕聲說與天", "把掛念寫下來或找信任的人聊聊，往往能讓思緒更清楚。此刻先照顧心情，再決定下一步。"],
  ["溪聲入夢來", "山靜溪聲遠／夜深夢也柔／心事隨波去／明朝又一舟", "休息也是重要的準備。今晚給自己一段安靜時光，睡飽後再處理煩心事，或許會看見不同解法。"],
  ["蘭香滿庭階", "幽蘭生僻處／清香自遠來／但將真意守／知音不必猜", "不必為了被看見而勉強改變自己。真誠做好手邊的事，自會遇見欣賞這份心意的人。"],
  ["雲深不遮月", "雲起遮山色／清光仍未移／暫時看不見／不等於無期", "困難讓視線變窄，卻不代表希望消失。先把問題分成可處理的小部分，一件一件理清。"],
  ["千里始於步", "遠志藏胸口／近功在足下／莫嫌行路慢／累積自成家", "把遠大的計畫換成今天可完成的小目標。穩定行動比反覆擔心更能帶來前進的感覺。"],
  ["新橋通舊渡", "舊水仍東去／新橋接兩岸／放下昨日結／前行路自寬", "面對改變時，可以保留珍貴的經驗，也放下已不合適的做法。新的連結或方法值得試著了解。"],
  ["好風過竹林", "竹直心常定／風來葉自歌／人間多變化／從容即是歌", "外界的變動難以完全掌控，自己的回應卻可以選擇。先穩住呼吸，再決定怎麼應對。"],
  ["燈火照家門", "遠行千萬里／回首一燈溫／常把平安問／親情在日深", "關心不一定要等到有大事才表達。主動問候、分享近況，能讓彼此的牽掛有溫暖的落點。"],
  ["晨鐘醒遠夢", "一聲清早鐘／喚醒舊初心／昨日如翻頁／今朝可更新", "過去的失誤可以成為提醒，不必變成自我責備。今天重新整理計畫，就是一個新的開始。"],
  ["寒梅報春信", "霜雪枝頭過／梅開第一香／困時藏韌性／春近不須忙", "正在經歷的考驗也會留下能力。先顧好基本步伐，等待條件成熟時再穩穩把握機會。"],
  ["暫歇待潮平", "舟行逢急浪／收帆且聽潮／風平再舉棹／不遲此一朝", "若事情暫時不順，先停下來檢視資訊與資源。適時休整不是退縮，而是讓後續決定更周全。"],
  ["清泉石上流", "石上泉聲細／涓涓不問遲／常行終有道／清澈見初心", "穩定的小步驟能帶來長遠改變。回頭看看自己的初衷，確認目前做法是否仍符合真正想要的方向。"],
  ["相逢有因緣", "人海初相見／一言結善緣／珍惜相知意／往來在心田", "新的相遇值得保持開放，也記得以時間觀察彼此。真誠交流、尊重界線，關係才能舒服地發展。"],
  ["心田勤灌溉", "一念勤耕作／百事漸豐饒／日日添新土／收成不在朝", "想要的改變需要持續照顧。建立容易維持的習慣，偶爾檢視與調整，比一次做到完美更實際。"],
  ["霧散見青山", "晨霧漫山徑／日升色漸明／且把心放寬／遠峰入眼來", "不確定感會隨著資訊增加而減少。先確認事實、列出選項，再找可信任的人討論，不必獨自猜測。"],
  ["一帆過萬重", "船小心須定／長風送遠行／識得看水勢／千重也可平", "大目標可以分段完成，也要定期確認資源和風險。保持彈性，遇到變化時調整航向，不必否定整段努力。"],
  ["星火可成炬", "微光雖一點／相傳照長街／同心添暖意／夜路不徘徊", "一個小小善意也能帶來影響。若正需要支持，主動開口並接受協助，彼此都能成為力量。"],
  ["琴瑟和鳴時", "弦音各有調／合奏賴傾聽／先把心聲說／再將耳朵留", "相處中的分歧可以透過傾聽與清楚表達來整理。先談感受和需要，避免急著判斷誰對誰錯。"],
  ["秋實有來由", "春種經風雨／夏耘見日長／枝頭果漸熟／皆因日常忙", "正在收穫的成果，來自之前許多看似不起眼的付出。記得肯定自己，也整理哪些方法值得延續。"],
  ["笑看雲起時", "山前雲聚散／天際自寬明／不將一時困／誤作一生景", "現在的情況只是人生的一段，不是全部。給自己一些距離，先處理最重要的一件事，再看局勢變化。"],
  ["雨過天青色", "雨聲敲夜短／晨光洗遠空／走過濕滑路／衣袖有清風", "情緒低落時，先讓自己慢慢恢復，不需立刻振作。小小的休息與支持，會幫助你重新找到力量。"],
  ["溫言解千結", "言語如春水／柔聲可渡人／先聽心中意／再答眼前人", "若有誤會，選擇合適的時機平和溝通。把想說的重點整理清楚，給彼此完整表達的機會。"],
  ["柳暗又花明", "行過深林處／忽聞鳥語新／莫因前路窄／忘了轉身看", "原本以為沒有選擇時，不妨換個角度或請人提供意見。新的方案可能不在最初預想的路上。"],
  ["細水長流遠", "涓滴匯成海／微行也致遠／不求一朝變／守常自有功", "想培養的能力或關係，需要日常累積。選一個可持續的步調，讓時間替穩定的努力加深根基。"],
  ["轉角遇清風", "街巷深深處／微風忽入懷／放下舊成見／眼前自開懷", "改變熟悉的路線或做法，可能帶來新的靈感。嘗試之前先衡量實際條件，為自己保留選擇。"],
  ["螢火照微途", "夜色雖深遠／微光也可循／先行三兩步／前方有人迎", "不需要一次看見全部答案。找一個可行的小方向開始，同時尋找可以請益或同行的夥伴。"],
  ["與己言和好", "不必責無休／人皆有初學／回身相擁抱／昨日已成篇", "把對別人的寬容也分一些給自己。承認失誤、補上能做的修正，接著允許自己繼續前進。"],
  ["風止浪自平", "潮聲喧一時／岸石自安然／待得風波定／方知路可還", "情緒或局勢正激動時，先避免倉促承諾。等資訊更完整、心情平穩後，再做重要決定。"],
  ["一枝獨秀春", "百花各有色／一枝也成春／毋須同時放／自有好時辰", "不必用別人的成果衡量自己。專注培養個人長處，選擇適合你的機會，就能走出自己的樣子。"],
  ["心寬天地闊", "胸中留餘地／眼底納長空／少些執一念／多見萬千峰", "放鬆對單一結果的執著，並不等於放棄目標。保留替代方案，反而能更靈活地走向想要的生活。"],
  ["夕照染歸舟", "斜陽收遠色／歸棹帶霞光／今日辛勞畢／好好歇一場", "今天已經做了足夠多的事。暫時把未完成的留到明天，為休息安排一段不被打擾的時間。"],
  ["積步至千里", "鞋底沾新土／行囊載舊書／每程皆有得／回望路非虛", "學習與探索的過程本身就在累積能力。記錄每次嘗試的收穫，讓經驗成為下一次的底氣。"],
  ["玉蘭含露香", "晨露藏清白／玉蘭向日開／持心如有信／自然遇良材", "以清楚、誠實的方式表達自己，有助於遇到合適的合作與支持。重要事情記得留下具體約定。"],
  ["同行見遠方", "獨行能致步／同路可看山／分工相扶持／遠景共承擔", "合作時把期待、責任與時間說清楚。互相補位而非彼此比較，能讓共同目標更容易推進。"],
  ["一窗明月白", "清輝入小窗／萬籟漸安然／整理案頭事／心亦有餘閒", "把環境和待辦稍作整理，有助於重新取得掌控感。先完成一件重要的小事，再安排下一件。"],
  ["好雨知時節", "春雨應時落／新田得潤澤／所求先備好／機會來可接", "機會來臨前，先把基本準備做足。持續更新作品、技能或計畫，遇到合適時機便能從容回應。"],
  ["靜守待花開", "庭前勤照料／不問幾時開／晨昏皆有意／花來自有期", "正在等待的結果不完全由你控制。把心力放在可做的準備與生活照顧上，等待也能過得安穩。"],
  ["紅日出東山", "晨光穿薄霧／新日照千峰／舊頁翻過去／前程自從容", "新的開始不必等到一切就緒。先完成最小可行的一步，並在行動中逐漸修正方向。"],
  ["萬事有回音", "寄語隨風去／真心不落空／未聞非無應／靜候好消息", "暫時沒有回覆時，可以設定合適的追蹤時間，也繼續安排自己的計畫。耐心等待時仍保有主動權。"],
  ["斜陽入畫屏", "晚霞鋪遠色／尋常也成詩／停步看一眼／心中有餘暉", "忙碌裡留意片刻美好，能提醒自己生活不只剩下待辦清單。安排一段短暫休息，重新充電。"],
  ["遠客寄平安", "雁字過千山／家書抵枕邊／珍重添衣飯／相思有暖言", "遠距離的牽掛可以用簡單訊息傳達。也記得照顧自己的日常，讓關心不只停留在擔憂。"],
  ["穿石見水滴", "滴水經年月／堅石亦留痕／莫疑功不見／持久自成真", "短期看不出效果，不代表努力毫無作用。檢視方法是否合適，再持續一段時間，給自己公平的觀察期。"],
  ["漁火映江心", "夜渡憑微火／江深不失航／守住心中願／遠近有星光", "遇到不熟悉的局面時，先找可靠資訊與熟悉的人協助。保留核心目標，同時讓方法保持彈性。"],
  ["一葉報秋來", "風起知天候／葉落見時遷／變化先觀察／從容備新篇", "留意正在發生的變化，提早準備而不是等到最後一刻。適度調整計畫，就能減少臨時慌亂。"],
  ["竹報歲歲安", "新竹添清節／平安入歲時／家和常惦念／日日有歡怡", "把平安落實在日常：關心彼此、整理生活、量力安排。小小的照料累積起來，就是安定的根基。"],
  ["長路有知音", "山遠同行少／知心一二人／相逢多珍重／互照一程春", "不需要擁有很多人的認同，真誠可靠的支持已很珍貴。主動維繫值得珍惜的連結，也坦然接受陪伴。"],
  ["知足心常樂", "一飯知滋味／一衣惜暖陽／心中留感謝／平常即吉祥", "看見已經擁有的同時，也可以繼續追求想要的生活。感謝不是停止成長，而是讓前行不被匱乏感牽著走。"],
  ["風暖燕歸來", "舊巢添新草／春風入故檐／相迎不必語／一笑勝千言", "熟悉的關係可能在新的階段重新靠近。用真誠問候打開話題，並尊重彼此當下的需要。"],
  ["回首皆成路", "曾經崎嶇處／如今化坦途／走過方知己／肩上有功夫", "回顧曾經克服的困難，能看見自己已經累積的能力。把這些經驗帶進下一個挑戰，而不是只記得辛苦。"],
  ["一輪照古今", "月照千年瓦／清光落此身／前人留智慧／今人續善心", "從長輩、典籍或文化經驗中汲取提醒，再依照自己的處境判斷。傳承可以是參考，不必取代個人選擇。"],
  ["燈下有歸人", "窗前留盞燈／夜路有人等／不管行多遠／記得護自身", "無論最近忙得多遠，都要記得照顧身心與生活安全。向可信任的人保持聯絡，讓回家的路有依靠。"],
  ["海闊任舟行", "潮平天更遠／心定任舟行／看準風和水／自在向前程", "選擇變多時，先確認自己重視的條件，再比較利弊。方向清楚後，不必因旁人的不同選擇而猶疑。"],
  ["雨潤百花深", "一雨滋群卉／枝枝各自青／施恩無分別／回甘在日常", "善意可以從公平、細緻的小事開始。對他人好，也別忘了為自己的時間與界線留位置。"],
  ["心誠福自至", "所念歸於善／所行落於真／不問浮名早／心安即是春", "把心願化成誠實而踏實的行動，並照顧好自己的界線。所謂好運，也常藏在一次次清楚的選擇裡。"],
  ["歸來仍少年", "走過千山後／初心尚未遙／收好沿途景／再把新夢描", "經歷會讓人改變，也能讓初心更清楚。整理一路學到的事，選一個仍讓自己期待的方向重新出發。"]
].map(([title, verse, reading]) => ({ title, lines: verse.split("／").join("\n"), reading }));

function toChineseNumber(number) {
  const digits = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  if (number < 10) return digits[number];
  const tens = Math.floor(number / 10);
  const ones = number % 10;
  if (number < 20) return `十${ones ? digits[ones] : ""}`;
  return `${digits[tens]}十${ones ? digits[ones] : ""}`;
}

const topicOptions = [...document.querySelectorAll(".topic-option")];
const poemPlaceholder = document.querySelector("#poem-placeholder");
const poemResult = document.querySelector("#poem-result");
const drawButton = document.querySelector("#draw-button");
let selectedTopic = "心情";
let lastFortune = -1;

topicOptions.forEach((button) => {
  button.addEventListener("click", () => {
    topicOptions.forEach((option) => option.classList.remove("selected"));
    button.classList.add("selected");
    selectedTopic = button.dataset.topic;
  });
});

function drawFortune() {
  let index = Math.floor(Math.random() * fortunes.length);
  if (fortunes.length > 1 && index === lastFortune) {
    index = (index + 1) % fortunes.length;
  }
  lastFortune = index;
  const fortune = fortunes[index];
  document.querySelector("#poem-rank").textContent = `第${toChineseNumber(index + 1)}籤・新境原創`;
  document.querySelector("#poem-title").textContent = fortune.title;
  document.querySelector("#poem-lines").textContent = fortune.lines;
  document.querySelector("#poem-reading").textContent = fortune.reading;
  document.querySelector("#poem-topic-label").textContent = `${selectedTopic}之問`;
  poemPlaceholder.hidden = true;
  poemResult.hidden = false;
  poemResult.classList.remove("reveal");
  void poemResult.offsetWidth;
  poemResult.classList.add("reveal");
}

drawButton.addEventListener("click", drawFortune);
document.querySelector("#draw-again").addEventListener("click", drawFortune);
document.querySelectorAll(".hero-actions .button, .closing-banner > a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#fortune").scrollIntoView({ behavior: "smooth" });
  });
});

const filters = [...document.querySelectorAll(".filter-chip")];
const blessingCards = [...document.querySelectorAll(".blessing-card")];
filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((chip) => chip.classList.remove("active"));
    filter.classList.add("active");
    const category = filter.dataset.filter;
    blessingCards.forEach((card) => {
      card.hidden = category !== "all" && card.dataset.category !== category;
    });
  });
});

const wishInput = document.querySelector("#wish-input");
const amuletWish = document.querySelector("#amulet-wish");
const charCount = document.querySelector("#char-count");
wishInput.addEventListener("input", () => {
  amuletWish.textContent = wishInput.value.trim() || "願心安，願順遂";
  charCount.textContent = `${wishInput.value.length} / 12`;
});

const colorOptions = [...document.querySelectorAll(".color-option")];
colorOptions.forEach((option) => {
  option.addEventListener("click", () => {
    colorOptions.forEach((color) => color.classList.remove("active"));
    option.classList.add("active");
    document.querySelector("#amulet-preview").style.setProperty("--amulet-color", option.dataset.color);
  });
});

document.querySelector("#download-card").addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 960;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("無法建立祝福卡圖片。");
  }
  const color = document.querySelector(".color-option.active").dataset.color;
  context.fillStyle = "#eee7da";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#c7b895";
  context.lineWidth = 2;
  context.strokeRect(34, 34, 652, 892);

  context.fillStyle = color;
  context.beginPath();
  context.moveTo(180, 150);
  context.lineTo(540, 150);
  context.lineTo(540, 750);
  context.lineTo(360, 835);
  context.lineTo(180, 750);
  context.closePath();
  context.fill();

  context.strokeStyle = "#f0d9a8";
  context.lineWidth = 3;
  context.strokeRect(201, 172, 318, 555);
  context.fillStyle = "#f7e7c4";
  context.textAlign = "center";
  context.font = "28px serif";
  context.fillText("平 安 符", 360, 230);
  context.fillStyle = "#f1d18f";
  context.font = "64px serif";
  context.fillText("✳", 360, 350);
  context.fillStyle = "#f7e7c4";
  context.font = "38px serif";
  context.fillText(wishInput.value.trim() || "願心安，願順遂", 360, 445, 270);
  context.font = "22px serif";
  context.fillText("心 誠 則 靈", 360, 540);

  context.fillStyle = "#746b5e";
  context.font = "24px serif";
  context.fillText("籤語新境  ·  心意所繫，皆是平安", 360, 880);
  const downloadLink = document.createElement("a");
  downloadLink.download = "籤語新境-我的平安符.png";
  downloadLink.href = canvas.toDataURL("image/png");
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
});
