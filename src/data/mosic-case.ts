import type { Project } from "./projects";

const repository = "https://github.com/luke711-xyy/moodverse-care";
const releaseRef = `${repository}/blob/v0.1.5`;

export const mosicProject = {
  id: "mosic",
  title: "MOSIC",
  chinese: "音乐宇宙",
  medium: "音乐探索 · Web 与 macOS",
  accent: "#927289",
  summary: "用三首歌点亮星球，沿着共同喜欢的音乐拜访另一位听众。",
  description:
    "MOSIC 是一座可航行的音乐宇宙。选曲生成像素星球，沿着同一首歌发现其他听众，在星图旁与自己的舰载副驾对话。",
  introduction: [
    "第一次登舰时，选三首歌就能生成一颗像素星球。沿着一首共同选过的歌，可以拜访另一位听众的公开星球，听对方的唱片架，翻看公开的 Moment，再挑一首歌继续航行。",
    "网页和 Mac 应用共用驾驶舱与音乐宇宙。舰载副驾可以缩在星图旁，也可以展开查找歌曲、播放推荐和翻阅通讯记录。",
  ],
  decisions: [
    {
      title: "用三首歌做出一颗星球",
      text: "选曲时即时预览星球，确认前可以改名、调整歌曲并选择公开或私密。之后唱片架最多可放五首。曲风、情绪和速度等特征经过确定性映射，形成星球的色彩、纹理与运动。",
    },
    {
      title: "让一首歌成为下一站的坐标",
      text: "「撞歌」按同一首歌查找公开星球。抵达后可以看看对方把哪些歌放在一起，再从另一首歌继续找，或从星图按曲风、艺人和歌曲浏览。",
    },
    {
      title: "把副驾放在舷窗里",
      text: "紧凑通讯与展开面板共用对话，随着飞船航行仍可切换。副驾把推荐曲目变成可播放的卡片。Mac 上按住对讲键会显示实时转写，松手可以校对，再决定是否发送。通讯记录可按日、周、月、年翻阅。",
    },
    {
      title: "让听众选择自己的模型连接",
      text: "副驾初次使用时等待配置。网页和 Mac 都可接入 Ollama、LM Studio 或自定义 HTTPS API。Mac v0.1.5 也支持通过已登录的 Codex CLI 或 GitHub Copilot CLI 使用自己的订阅。离线电台可查看已保存在本机的曲目和聊天。",
    },
    {
      title: "减少仪表和航行中的重复绘制",
      text: "同尺寸的 CRT 仪表复用噪声帧，页面隐藏时暂停相关定时器。飞行等待数据时暂停状态更新，并限制高刷屏上的更新频率，让航行、星图与驾驶舱仪表连续工作。",
    },
  ],
  chapters: [
    { media: ["mosic-cockpit"], decisions: [], layout: "right" },
    {
      title: "选曲与撞歌",
      media: ["mosic-onboarding", "mosic-shared-track"],
      decisions: [0, 1],
      layout: "wide",
    },
    {
      title: "舰载副驾",
      media: ["mosic-copilot"],
      decisions: [2],
      layout: "left",
    },
    {
      title: "Mac 连接与离线电台",
      media: ["mosic-mac-connection", "mosic-offline-radio"],
      decisions: [3],
      layout: "wide",
    },
    {
      title: "驾驶舱渲染",
      media: ["mosic-planet"],
      decisions: [4],
      layout: "left",
    },
  ],
  repo: `${repository}/tree/codex/mosic-copilot`,
  repoLabel: "音乐版源码",
  demo: "https://moodverse-care.pages.dev/",
  demoLabel: "打开网页端",
  actions: [
    {
      label: "下载 Mac 版 v0.1.5（Apple Silicon）",
      href: "https://moodverse-care.pages.dev/desktop/",
    },
  ],
  sources: [
    {
      label: "GitHub v0.1.5 发行记录",
      href: `${repository}/releases/tag/v0.1.5`,
    },
    { label: "桌面端安装与连接文档", href: `${releaseRef}/desktop/README.md` },
    {
      label: "驾驶舱性能验证记录",
      href: `${releaseRef}/docs/performance-2026-10-10.md`,
    },
  ],
  cover: "MOSIC 桌面驾驶舱实机截图",
} satisfies Project;
