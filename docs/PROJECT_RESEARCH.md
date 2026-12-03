# 项目材料与公开实现核对

材料：本目录 Word 亮点总结、23 张实际截图及约 73 秒宣传片。公开仓库以本次调研实际读取的代码为依据，README 与实现冲突时以当前代码为准。网站不推断业务指标、作者职责比例或未经测量的性能承诺。

| 作品 | 重点 | 公开实现与展示边界 |
| --- | --- | --- |
| [MOSIC](https://github.com/luke711-xyy/moodverse-care/tree/codex/mosic-copilot) | 音乐星图、同歌漫游、macOS 音乐副驾 | 对照桌面产品分支及 [v0.1.5 正式发布](https://github.com/luke711-xyy/moodverse-care/releases/tag/v0.1.5)，发布提交 `2794b4d`。音乐特征参与星球视觉映射。副驾的本机模型、远程接口和 CLI 都由用户在桌面端配置。 |
| [Meet Countdown](https://github.com/luke711-xyy/meet-countdown) | 低打扰双人陪伴、实时水波、涂鸦、录音与清单 | Worker、D1、R2、Durable Object / WebSocket。当前代码已有登录与房间流程，不复用旧 README 的免登录说法。 |
| [Water Reminder](https://github.com/luke711-xyy/Water-Reminder) | 动作感知硬件与 Flutter App、杯具校准和本地学习 | 配置中可确认 ESP32-S3，使用 ESP32 系列概括；MPU6050 与 BLE。设备有限事件缓存，不能描述为永不丢数据；不使用未测的精度、时延或成本数字。 |
| [Woxel](https://github.com/luke711-xyy/woxel) | 浏览器体素工作台、局部网格更新、Agent 协作、实体制作与游戏资产 | 对照 Woxel 公开项目说明、[官方发布页](https://woxel.luke-xu.asia/release/)与已部署的编辑器实现。新工作台以云渡驿为示例，局部编辑使用分块重建，网页助手与手工操作共用历史。输出示例附可下载模型或制作资料。 |
| [Moce Designer 宣传片](https://github.com/luke711-xyy/moce-designer-intro-vedio) | 真实 UI 材料、代码时间轴与产品叙述 | HTML、GSAP、Hyperframes。当前视频与 composition 时长约 73 秒，旧 SCRIPT 文档的 54 秒不用于交付；案例展示宣传片制作，不暗示整个产品由本项目开发。 |
| [Luke Teleprompter](https://github.com/luke711-xyy/luke-teleprompter) | 文稿约束的语音跟读、跳读追赶、稳定门槛 | React / Tauri；连续浏览器语音，云端 Whisper 备用，macOS 本地识别路径。向前匹配与确认门槛避免进度因识别抖动倒退。 |
| [Huazhi Displayboard](https://github.com/luke711-xyy/HuazhiAI_DisplayBoard) | 企业、技能与工业应用场景的关联探索 | Vue 3 / TypeScript；配置驱动、Excel 导入导出、筛选联动、双语、触控与待机演示。 |
| [LanBridge](https://github.com/luke711-xyy/lan-bridge) | Windows 与 macOS 之间的文字文件互传 | Electron / React；mDNS + UDP 发现、六位配对、WebSocket 控制、HTTP 文件流、临时文件更名和同名避让。面向可信局域网，不宣称端到端加密。 |

## Dithering 参考的落实

参考 MOSIC 的 `src/music/dither/shaders.ts`、`renderer.ts`、`appearance.ts` 与 `render-budget.ts`。本网站采用同一类 Bayer 8×8 有序阈值：先绘制真实几何与深度遮挡，再在固定 CSS 像素格上做有限色阶量化。指针改变几何而不是移动抖色网格。纸纹独立于此通道。

截图生成抖色与清晰两份派生图；视频预处理为 Bayer 调色板版本，减少播放时逐帧处理负担。语义文字保留可访问性，并应用低强度有序字形纹理；不把文字烘焙成图片。

## 内容编辑策略

每个案例用摘要、关键选择和实际画面展开。MOSIC 与 Woxel 按使用流程编排章节，补充新版产品的可访问资料。图片级来源记录在对应的 `*-media.json`。

- MOSIC 使用驾驶舱与副驾的浏览器验收截图，以及两张既有作品集截图，呈现撞歌界面和个人星球。
- Woxel 使用官方发布页的封面、编辑器截图及样例渲染。名片座、花灯及游戏道具画面用于说明模型和制作方案。 网页助手截自本地运行的当前编辑器。示例模型提供对话文本，编辑器对云渡驿实际执行打印连接检查。
