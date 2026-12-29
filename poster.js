// 海报只画分数和评语。直接用 Canvas 画像素风夜景，离线双击也能导出，
// 不需要把本地图片读进画布，也不会把扫描路径或答案带到海报里。
function makePoster(result, scanned) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const pen = canvas.getContext("2d");
  pen.scale(2, 2); // 下文使用 540 × 675 的坐标，导出时保留双倍清晰度。
  const navy = "#101832";
  const orange = "#ff7b42";
  const cream = "#fff9ec";

  function box(x, y, w, h, color) {
    pen.fillStyle = color;
    pen.fillRect(x, y, w, h);
  }
  function word(text, x, y, size, color, weight = 700, maxWidth = 472) {
    pen.fillStyle = color;
    pen.font = weight + " " + size + "px 'Microsoft YaHei', 'PingFang SC', sans-serif";
    pen.fillText(text, x, y, maxWidth);
  }

  // 天空、落日、城市剪影
  const sky = pen.createLinearGradient(0, 0, 0, 255);
  sky.addColorStop(0, "#0f1936");
  sky.addColorStop(0.48, "#292550");
  sky.addColorStop(0.83, "#e25b52");
  sky.addColorStop(1, "#ffb455");
  box(0, 0, 540, 270, sky);
  for (let i = 0; i < 36; i++) {
    box((i * 139) % 540, (i * 71) % 147, 2, 2, "#ffdfac80");
  }
  pen.fillStyle = "#ffda72";
  pen.beginPath();
  pen.arc(329, 198, 52, 0, Math.PI * 2);
  pen.fill();
  for (let i = 0; i < 24; i++) {
    const top = 205 + (i * 17) % 38;
    box(i * 23, top, 24, 270 - top, "#472c4c");
    box(i * 23 + 6, top + 6, 5, 4, "#ff9963");
  }

  // 用几个矩形拼出方头机器人和亮起的眼睛。
  box(420, 46, 6, 59, navy);
  box(415, 40, 16, 16, orange);
  box(366, 79, 113, 112, navy);
  box(352, 91, 141, 90, navy);
  box(340, 116, 166, 48, navy);
  box(361, 94, 123, 74, "#393758");
  box(362, 94, 7, 74, orange);
  box(376, 110, 96, 45, "#080f25");
  box(385, 126, 29, 13, "#ff6335");
  box(432, 126, 29, 13, "#ff6335");
  box(397, 188, 54, 28, navy);
  box(354, 202, 139, 59, navy);
  box(322, 216, 200, 52, navy);
  box(389, 219, 64, 8, "#393758");
  for (let i = 0; i < 30; i++) {
    const top = 226 + (i * 13) % 24;
    box(i * 18, top, 19, 270 - top, navy);
  }

  word("AI  /  DOOMSDAY SURVIVAL SCORE", 32, 40, 15, "#ffa067");
  word("我的 AI 末日生存指数", 30, 91, 32, cream);
  word(result.total, 26, 202, 118, cream, 900, 167);
  const numberWidth = Math.min(167, pen.measureText(String(result.total)).width);
  word("/ 100", 37 + numberWidth, 201, 27, "#ffe0bc");

  box(0, 270, 540, 353, cream);
  word(result.rating.title, 32, 324, 36, navy);
  word(result.rating.comment, 33, 361, 20, "#484761", 500);
  for (let x = 34; x < 507; x += 12) box(x, 388, 6, 2, "#d8ccbf");

  // 每一格代表 1 分，四条各有 25 格。
  result.parts.forEach((part, row) => {
    const y = 436 + row * 49;
    word(part.name, 33, y, 21, navy);
    for (let i = 0; i < 25; i++) {
      box(138 + i * 12, y - 16, 10, 17, i < part.score ? orange : "#e4dfd9");
    }
    pen.textAlign = "right";
    word(part.score + "/25", 508, y, 19, navy);
    pen.textAlign = "left";
  });

  box(0, 623, 540, 52, navy);
  word("如果明天 AI 失控，你能活多久？", 32, 656, 17, cream);
  word(scanned ? "含本地扫描" : "仅问卷", 416, 656, 16, "#ffae77");
  return canvas.toDataURL("image/png");
}
