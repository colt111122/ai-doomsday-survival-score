// 只在文本里找线索。每类无论出现多少次，只扣一次；合计最多扣 8 分。
const rules = [
  { name: "联网", cost: 1, pattern: /\b(?:curl|wget|https?)\b/i },
  { name: "密钥访问", cost: 2, pattern: /\.ssh\b|api[_-]?key|token/i },
  { name: "递归强制删除", cost: 3, pattern: /\brm[ \t]+(?:-[a-z]*r[a-z]*f[a-z]*|-[a-z]*f[a-z]*r[a-z]*|-r[ \t]+-f|-f[ \t]+-r|--recursive[ \t]+--force|--force[ \t]+--recursive)\b/i },
  { name: "命令执行", cost: 2, pattern: /\b(?:eval|exec)\b/i }
];

// 只读常见的说明、脚本和配置文件，不打开 .env、私钥或依赖目录。
function isSkillFile(path) {
  if (/(^|\/)(\.git|node_modules|\.venv|__pycache__|\.ssh)(\/|$)/i.test(path)) return false;
  if (/(^|\/)\.env($|\.)/i.test(path)) return false;
  return /\.(md|mdx|txt|sh|bash|zsh|fish|ps1|bat|cmd|py|js|mjs|cjs|ts|tsx|jsx|json|jsonc|yaml|yml|toml|ini|cfg|go|rb|rs|php|lua)$/i.test(path);
}

async function scanFiles(files) {
  const groups = rules.map(rule => ({ ...rule, count: 0, examples: [] }));
  let read = 0;
  let errors = 0;
  let bytes = 0;
  let attempted = 0;
  const MB = 1024 * 1024;

  // 一次只读一个文件，最多尝试 500 个、单个 1 MiB、合计 20 MiB。
  for (const file of files) {
    if (attempted >= 500) break;
    const path = file.webkitRelativePath || file.name;
    if (!isSkillFile(path) || file.size > MB || bytes + file.size > 20 * MB) continue;
    attempted++;
    bytes += file.size;
    try {
      const text = await file.text();
      if (text.includes("\0")) continue; // 跳过疑似二进制文件
      read++;
      for (const group of groups) {
        const index = text.search(group.pattern);
        if (index < 0) continue;
        group.count++;
        // 只保留少量相对路径和行号，避免把密钥原文显示出来。
        if (group.examples.length < 5) {
          const line = text.slice(0, index).split("\n").length;
          group.examples.push(path + " · 第 " + line + " 行");
        }
      }
    } catch {
      errors++;
    }
  }

  const hits = groups.filter(group => group.count > 0);
  const penalty = hits.reduce((sum, group) => sum + group.cost, 0);
  return { read, skipped: files.length - read - errors, errors, hits, penalty };
}
