const fortunes = [
  {
    rank: "第二十六籤・中上",
    title: "雲開月自明",
    lines: "心定自有清風至<br>且看花開在眼前",
    reading: "此刻不必急著追問答案。把步伐放慢一些，眼前的雲霧會漸漸散去；你已經在往適合自己的方向前進。"
  },
  {
    rank: "第十二籤・上上",
    title: "春水映新枝",
    lines: "一溪春水向東流<br>新綠枝頭好個秋",
    reading: "新的可能正在悄悄萌芽。珍惜手邊已經擁有的，也給自己一點嘗試的勇氣；眼前看似平凡的日子，會慢慢長成喜歡的模樣。"
  },
  {
    rank: "第三十八籤・中平",
    title: "行到水窮處",
    lines: "山重水複莫心憂<br>轉過溪頭月一鉤",
    reading: "如果暫時看不見方向，不代表你走錯了路。先歇一歇、整理心情，再往前一步；轉彎之後，自有新的風景等著你。"
  },
  {
    rank: "第七籤・上上",
    title: "花開有時節",
    lines: "不須催問幾時開<br>一縷春風入夢來",
    reading: "每件事都有自己的時節。現在做的努力並沒有白費，請留一點耐心給未來，也留一點溫柔給此刻的自己。"
  }
];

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
  document.querySelector("#poem-rank").textContent = fortune.rank;
  document.querySelector("#poem-title").textContent = fortune.title;
  document.querySelector("#poem-lines").innerHTML = fortune.lines;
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
