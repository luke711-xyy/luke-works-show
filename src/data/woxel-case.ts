import type { Project } from "./projects";

export const woxelProject = {
  id: "worldmaker",
  title: "Woxel",
  chinese: "浏览器体素编辑器",
  medium: "体素建模 · 创作工具",
  accent: "#a57155",
  summary:
    "在浏览器里搭建、改造和组装体素模型，再把作品带到打印机、拼豆桌或游戏引擎。",
  description:
    "Woxel 是原 Moce Worldmaker，支持浏览器体素建模、模型体素化、本机 MCP 协作、打印检查和 MARD 立体拼豆图纸导出。",
  introduction: [
    "Woxel 由 Moce Worldmaker 演进而来。过去从模型导入和切片切入，现在用同一个编辑器完成搭建、改色、装配和导出。官方示例「云渡驿」把楼阁、山松和悬索栈桥放进一座可拆解的浮岛，初次打开就有场景可以上手。",
    "体素是几种创作方式共用的编辑单位。手绘、导入模型和助手生成的部件可以放在同一座场景里，继续修改，并按用途输出为模型或制作图纸。",
  ],
  decisions: [
    {
      title: "场景树、画布和实体属性各有位置",
      text: "改版把零件树叠在画布左侧，右侧面板显示当前选中实体的预览和属性。可以在场景里选择、组合或移动部件，也能把选中的组合另存成模板，下次拖入新场景继续用。",
    },
    {
      title: "局部编辑触发局部网格更新",
      text: "较复杂部件的体素表面由 Web Worker 分块生成。编辑时仅重建受影响的网格块，跨边界的变化会更新到相邻块，保留接缝处的阴影和轮廓。平移部件时复用原有网格，局部重建期间继续显示已有模型。",
    },
    {
      title: "导入后仍可逐格编辑",
      text: "VOX 保留原有体素和色板。GLB、glTF、OBJ、STL 网格可以先调整体素化分辨率和填充方式，再作为实体导入，在画布中改色、拆分或重新装配。",
    },
    {
      title: "手工操作和助手编辑进入同一份历史",
      text: "在「网站对话」里给当前场景发送文字、参考图或参考模型，可以请助手检查或编辑体素。对话会显示所用工具和回复。助手在一轮对话中完成的编辑归为一个撤销步骤，和手工操作一起列入历史。",
    },
    {
      title: "把本机 Agent 连到当前场景",
      text: "在浏览器完成授权后，可以用本机 Agent 经 MCP 读取和编辑场景。潮钟港从空场景搭建，分件模型可以下载回编辑器，继续调整报时塔、潮轮和领港船。",
    },
    {
      title: "为三种用途准备不同的输出",
      text: "打印前可定位悬空碎片和仅靠棱或顶点相接的体素，修补后按每格的实际尺寸导出 STL。拼豆可用 MARD 221 色卡限色，查看分层用豆量和装配顺序，再导出 PDF 或 PNG。游戏道具可导出保留色板的 VOX，或导出带顶点色的 GLB。",
    },
  ],
  chapters: [
    { media: ["woxel-cloud-station-cover"], decisions: [], layout: "wide" },
    {
      title: "在大场景中编辑一个部件",
      media: ["woxel-editor-entity"],
      decisions: [0, 1],
      layout: "wide",
    },
    {
      title: "把现有模型变成体素",
      media: ["woxel-editor-import", "woxel-editor-palette"],
      decisions: [2],
      layout: "wide",
    },
    {
      title: "在网页编辑器里和助手对话",
      media: ["woxel-web-assistant"],
      decisions: [3],
      layout: "wide",
    },
    {
      title: "用本机 Agent 搭建潮钟港",
      media: ["woxel-tideclock-harbor"],
      decisions: [4],
      layout: "left",
    },
    {
      title: "从模型到制作",
      media: [
        "woxel-print-card-stand",
        "woxel-bead-lantern",
        "woxel-game-shrine",
      ],
      decisions: [5],
      layout: "wide",
    },
  ],
  repo: "https://github.com/luke711-xyy/woxel",
  repoLabel: "GitHub 项目",
  demo: "https://woxel.luke-xu.asia/",
  demoLabel: "打开编辑器",
  actions: [
    {
      label: "浏览作品展厅",
      href: "https://woxel.luke-xu.asia/release/#works",
    },
  ],
  sources: [
    {
      label: "预览潮钟港并下载分件模型",
      href: "https://woxel.luke-xu.asia/release/#tideclock-harbor",
    },
    {
      label: "查看花灯装配工作台",
      href: "https://woxel.luke-xu.asia/release/#assembly-bench",
    },
    {
      label: "查看打印和游戏资产样例",
      href: "https://woxel.luke-xu.asia/release/#uses",
    },
    {
      label: "本机 MCP 接入指南",
      href: "https://woxel.luke-xu.asia/release/#connect",
    },
  ],
  cover: "https://woxel.luke-xu.asia/release/art/cover.jpg",
} satisfies Project;
