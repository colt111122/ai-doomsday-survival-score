// 题库：每对大括号是一道题。选项按 A、B、C、D 的顺序显示。
const questions = [
  {
    dimension: "爆炸半径",
    title: "假如 AI 助手突然失控，它能改动你电脑上的哪些文件？",
    options: [
      "它只能提建议，改不了文件",
      "只能改指定的测试文件",
      "能改整个项目或资料库",
      "几乎都能改，或我不清楚权限"
    ]
  },
  {
    dimension: "爆炸半径",
    title: "AI 想在你电脑上运行一条新命令，谁来拍板？",
    options: [
      "它没有运行命令的权限",
      "每条命令都要我看过并确认",
      "部分命令可以直接运行，其余要我确认",
      "它自己拍板，或者我不清楚规则"
    ]
  },
  {
    dimension: "急停开关",
    title: "AI 正在批量做错事，你知道怎么让任务停下来吗？",
    options: [
      "没开自动任务，或已经亲手试过怎么停",
      "知道停止按钮在哪，但没试过",
      "得先翻一下设置或帮助文档",
      "只能在对话框里狂发「停！」"
    ]
  },
  {
    dimension: "急停开关",
    title: "如果一个 AI 工具出了问题，你能撤销它的访问权限吗？",
    options: [
      "没给过权限，或实际操作过撤销流程",
      "知道撤销入口，暂时没用过",
      "得先查清楚当初在哪儿授权的",
      "不清楚，可能会先把聊天记录删了"
    ]
  },
  {
    dimension: "离线兜底",
    title: "所有 AI 停服一天，今天的学习或工作还能继续吗？",
    options: [
      "照常进行，本来就能独立完成",
      "会慢一些，但重要任务能做完",
      "只能做简单的部分，难题得等它回来",
      "进度条和 AI 一起下线"
    ]
  },
  {
    dimension: "离线兜底",
    title: "断网后，你还能打开多少重要资料？",
    options: [
      "关键资料全有本地副本，试过能打开",
      "大部分存在本地，少数还得联网",
      "只剩零散的下载文件和截图",
      "基本都在云端或 AI 聊天记录里"
    ]
  },
  {
    dimension: "离线兜底",
    title: "如果 AI 把一份重要文档改坏了，你怎么找回原版？",
    options: [
      "用备份或版本记录恢复，我实际试过",
      "应该有备份，但没试过恢复",
      "翻翻聊天记录、邮件和发给朋友的附件",
      "只有这一份，得从头再写"
    ]
  },
  {
    dimension: "账号绑定",
    title: "你给 AI 工具接入了多少个外部账号？",
    options: [
      "没有接入邮箱、网盘、代码仓库等账号",
      "只接入了 1 个",
      "接入了 2 到 3 个",
      "至少 4 个，或者已经记不清了"
    ]
  },
  {
    dimension: "账号绑定",
    title: "AI 通过这些账号，最多能替你做什么？",
    options: [
      "没接入账号，或只能看我指定的内容",
      "可以读取整个邮箱、网盘或仓库的内容",
      "能修改内容，但对外发送或发布要我确认",
      "能直接代我发送或发布，或者权限不明"
    ]
  },
  {
    dimension: "账号绑定",
    title: "试用一个新的 AI 工具时，你通常拿什么账号给它授权？",
    options: [
      "不授权，或只用没有真实资料的测试账号",
      "用单独的小号，只放这次需要的资料",
      "用日常主账号，逐项核对它要的权限",
      "主账号一路点同意，主打一个信任"
    ]
  }
];

// 数组从 0 开始编号，所以第 1 题是 questions[0]。
let currentIndex = 0;
let answers = []; // 例如 answers[0] = 1 表示第 1 题选了 B。刷新后清空。

const quiz = document.querySelector("#quiz");
const scan = document.querySelector("#scan");
const resultPage = document.querySelector("#result");
const question = document.querySelector("#question");
const choices = document.querySelector("#choices");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");

// 按题库长度创建进度条，以后增减题目不用手改进度条。
const progress = document.querySelector("#progress");
document.querySelector("#total").textContent = questions.length;
for (const item of questions) {
  progress.append(document.createElement("span"));
}

function showQuestion() {
  const item = questions[currentIndex];
  const number = currentIndex + 1;
  document.querySelector("#number").textContent = String(number).padStart(2, "0");
  document.querySelector("#dimension").textContent = item.dimension;
  question.textContent = item.title;

  // 亮到当前这一题，表示答题位置。
  for (let i = 0; i < questions.length; i++) {
    progress.children[i].classList.toggle("lit", i <= currentIndex);
  }

  choices.replaceChildren(); // 先清掉上一题的选项。
  item.options.forEach((text, optionIndex) => {
    // 同名 radio 只能选一个。用 label 包住它，点整行都可以选。
    const row = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.checked = answers[currentIndex] === optionIndex;

    const letter = document.createElement("span");
    letter.textContent = "ABCD"[optionIndex];
    row.append(radio, letter, text);
    choices.append(row);

    radio.addEventListener("change", () => {
      answers[currentIndex] = optionIndex;
      next.disabled = false;
    });
  });

  previous.disabled = currentIndex === 0;
  // A 的编号是 0，只有 undefined 才表示还没选。
  next.disabled = answers[currentIndex] === undefined;
  document.querySelector("#nextText").textContent =
    number === questions.length ? "完成答题" : "下一题";
}

function goTo(index) {
  currentIndex = index;
  scan.hidden = true;
  resultPage.hidden = true;
  quiz.hidden = false;
  showQuestion();
  question.focus({ preventScroll: true }); // 键盘用户可以从新题的标题继续读。
}

previous.addEventListener("click", () => goTo(currentIndex - 1));

next.addEventListener("click", () => {
  if (currentIndex < questions.length - 1) {
    goTo(currentIndex + 1);
  } else {
    showScan();
  }
});

// 第二屏：用户可以主动选择文件，也可以完全跳过。
const folder = document.querySelector("#folder");
const files = document.querySelector("#files");
const scanStatus = document.querySelector("#scanStatus");
const findings = document.querySelector("#findings");
const clearScan = document.querySelector("#clearScan");
const showResult = document.querySelector("#showResult");
let report = null;

function showScan() {
  quiz.hidden = true;
  resultPage.hidden = true;
  scan.hidden = false;
  document.querySelector("#scanTitle").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function resetScan() {
  report = null;
  scanStatus.textContent = "";
  findings.replaceChildren();
  clearScan.hidden = true;
  showResult.textContent = "跳过，查看结果";
}

async function readSelection(event) {
  const picker = event.target;
  if (!picker.files.length) return;
  resetScan();
  scanStatus.textContent = "正在本地读取文件…";
  // 扫描期间禁止换页或重复启动，防止旧结果覆盖新选择。
  const buttons = scan.querySelectorAll("button");
  buttons.forEach(button => button.disabled = true);
  try {
    const data = await scanFiles(picker.files);
    const count = "已读 " + data.read + " 个，跳过 " + data.skipped + " 个，读取失败 " + data.errors + " 个。";
    if (!data.read) {
      scanStatus.textContent = count + "没有可检查的文本，请重新选择或跳过。";
      return;
    }
    report = data;
    scanStatus.textContent = count + (data.hits.length ? "命中 " + data.hits.length + " 类线索。" : "在已读内容中未发现四类关键词。");
    for (const hit of data.hits) {
      const detail = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = hit.name + " · " + hit.count + " 个文件 · 扣 " + hit.cost + " 分";
      detail.append(summary);
      for (const path of hit.examples) {
        const line = document.createElement("div");
        line.textContent = path; // 文件名也可能包含 HTML，始终作为纯文本显示。
        detail.append(line);
      }
      findings.append(detail);
    }
    clearScan.hidden = false;
    showResult.textContent = "查看结果";
  } catch {
    resetScan();
    scanStatus.textContent = "本次读取未完成，请重新选择或跳过。";
  } finally {
    picker.value = "";
    buttons.forEach(button => button.disabled = false);
  }
}

const chooseFolder = document.querySelector("#chooseFolder");
chooseFolder.hidden = !("webkitdirectory" in folder);
chooseFolder.addEventListener("click", () => folder.click());
document.querySelector("#chooseFiles").addEventListener("click", () => files.click());
folder.addEventListener("change", readSelection);
files.addEventListener("change", readSelection);
clearScan.addEventListener("click", resetScan);
document.querySelector("#review").addEventListener("click", () => goTo(currentIndex));

// 第三屏：页面和海报共用同一份计分结果。
const poster = document.querySelector("#poster");
showResult.addEventListener("click", () => {
  const result = calculateScore(questions, answers, report ? report.penalty : 0);
  poster.src = makePoster(result, Boolean(report));
  document.querySelector("#scoreText").textContent = "生存指数　" + result.total + " / 100";
  document.querySelector("#resultTitle").textContent = result.rating.title;
  document.querySelector("#comment").textContent = result.rating.comment;
  document.querySelector("#tip").textContent = result.tip;
  document.querySelector("#formula").open = false;
  const breakdown = document.querySelector("#breakdown");
  breakdown.replaceChildren();
  for (const part of result.parts) {
    const row = document.createElement("div");
    row.textContent = part.name + "　" + part.earned + "/" + part.possible + " 点 → " + part.base + " 分";
    if (part.deduction) row.textContent += " − " + part.deduction + " = " + part.score + " 分";
    breakdown.append(row);
  }
  document.querySelector("#scanSummary").textContent = report
    ? "命中 " + report.hits.length + " 类，按规则应扣 " + report.penalty + " 分，实际扣 " + result.parts[0].deduction + " 分。"
    : "已跳过本地扫描，本次只计算问卷分数。";
  scan.hidden = true;
  resultPage.hidden = false;
  document.querySelector("#resultTitle").focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

document.querySelector("#save").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "我的AI末日生存指数.png";
  link.href = poster.src;
  link.click();
});
document.querySelector("#backToScan").addEventListener("click", showScan);
document.querySelector("#restart").addEventListener("click", () => {
  answers = [];
  resetScan();
  poster.removeAttribute("src");
  goTo(0);
  window.scrollTo(0, 0);
});

showQuestion(); // 打开网页，先显示第一题。
