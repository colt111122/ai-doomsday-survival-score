// 从高到低查找，第一个达到的门槛就是本次评级。时间只是一句玩笑。
const ratings = [
  { min: 90, title: "末日生存者", comment: "AI 重启那天，可能还得找你借备份。" },
  { min: 75, title: "能撑一个月", comment: "别人忙着找替代品，你在给离线文档编目录。" },
  { min: 60, title: "能撑一周", comment: "网断了，手感还在。只是打字有点累。" },
  { min: 40, title: "能撑三天", comment: "第一天靠缓存，第二天靠截图，第三天靠回忆。" },
  { min: 20, title: "熬到今晚", comment: "计划写了十页，第一步是打开 AI。" },
  { min: 0, title: "第一批被收割", comment: "急停按钮在哪？你决定先问一下 AI。" }
];

const advice = {
  "爆炸半径": "挑一个常用工具，检查它能读写哪些文件，试着只给它一个测试目录。",
  "急停开关": "找出停止任务和撤销授权的入口，用一个无关紧要的任务练习一次。",
  "离线兜底": "关掉网络，试着打开关键资料，再从备份中恢复一份测试文件。",
  "账号绑定": "打开主账号的第三方授权列表，检查还有哪些不用的工具能访问它。"
};

// 每题 A/B/C/D 得 3/2/1/0 点。四个维度各占 25 分，题数多不会更占优势。
// 爆炸半径 Q1–2、急停开关 Q3–4 各除以 6；离线兜底 Q5–7、账号绑定 Q8–10 各除以 9。
// 每项先四舍五入到整数，只有爆炸半径再减去本次扫描的分类扣分，最低为 0。
function calculateScore(questions, answers, penalty = 0) {
  const points = [3, 2, 1, 0];
  const parts = [];
  for (const name of Object.keys(advice)) {
    let earned = 0;
    let possible = 0;
    questions.forEach((question, index) => {
      if (question.dimension !== name) return;
      earned += points[answers[index]];
      possible += 3;
    });

    const base = Math.round(25 * earned / possible);
    const deduction = name === "爆炸半径" ? Math.min(penalty, base) : 0;
    parts.push({ name, earned, possible, base, deduction, score: base - deduction });
  }

  const total = parts.reduce((sum, part) => sum + part.score, 0);
  const rating = ratings.find(item => total >= item.min);
  const weakest = parts.reduce((a, b) => a.score <= b.score ? a : b);
  const tip = total === 100 ? "四项都拿到了满分。下次新增工具时，再检查一次授权范围。" : advice[weakest.name];
  return { parts, total, rating, tip };
}
