# AI GAME · 游戏与互动作品

[打开游戏大厅](https://shfzhangjian.github.io/AI_GAME/)　·　[下载游戏和实机录像](https://github.com/shfzhangjian/AI_GAME/releases/tag/v1)

大厅收录 110 个入口，支持分类、搜索和本机收藏。网页运行时会加载模型、着色器和声音。大型游戏建议使用开启硬件加速的新版 Chrome 或 Edge。部分游戏另提供 Windows、局域网或离线版本，详情页列出了对应下载。

## 尘线行动 V7.2 · 零点电台

[在线试玩](https://shfzhangjian.github.io/AI_GAME/dustline/#brief=relay,signal)　·　[30 秒实机预览](https://shfzhangjian.github.io/AI_GAME/hub/previews/dustline.mp4?v=72)　·　[下载 Windows x64 便携版（EXE，33 MB）](https://github.com/shfzhangjian/AI_GAME/releases/download/v1/Dustline-v7.2-Windows-x64.zip)　·　[操作指南](./dustline/controls.txt)

潜入赤峡截收信号，接回雾谷的两名报务员，再守住码头信标。按 **B** 切换第一人称、**X** 切换越肩、**F4** 呼叫掩护组。守卫会转移到掩体后反击，交替压制并包抄。队友会在桥头让路，护送队伍沿桥面过河。

网页首次载入约 34 MB。Windows 版需完整解压，保留同目录的 DLL 和 game 文件夹，再双击 `Dustline.exe`。程序未签名，运行环境见[安装说明](./dustline/controls.txt)。[资源署名](./dustline/credits.txt)

## 经纬纪元 · 四行仓库与加勒比海双任务

| 试玩 | 目标 | 实机录像 |
| --- | --- | --- |
| [四行仓库](https://shfzhangjian.github.io/AI_GAME/meridian/?mission=sihang) | 西街阻击与屋顶防空。炮弹按落点炸开沙袋和墙面，失去支撑的砖梁会坠落。按 B 看守军转移，西街按 N 观察瓦砾后的敌军。两项炮战均为虚构。另可体验六层步战和八波塔防。 | [64 秒实机 · 局部坍塌与废墟还击](https://shfzhangjian.github.io/AI_GAME/meridian/media/sihang.mp4?v=sh8) · [下载 720p 实录](https://github.com/shfzhangjian/AI_GAME/releases/download/v1/Meridian-Sihang-Rubble.mp4) |
| [哈瓦那潮汐](https://shfzhangjian.github.io/AI_GAME/meridian/?mission=cuba) | 指挥美国舰队登陆、夺港，接应三类海运补给。步兵与装甲协同控制指挥部 12 秒。 | [2 分 34 秒](https://shfzhangjian.github.io/AI_GAME/meridian/media/havana.mp4) |
| [逆潮](https://shfzhangjian.github.io/AI_GAME/meridian/?mission=counter) | 在三处虚构战区共享能量，调度无人机群、导弹与地面分队。105 秒内三线都要达到 6 格并保持 6 秒。 | [44 秒](https://shfzhangjian.github.io/AI_GAME/meridian/media/counter.mp4) |

[动作与建筑破坏测试 · 15 秒](https://shfzhangjian.github.io/AI_GAME/meridian/media/motion-check.mp4)　·　[哈瓦那城市图](https://shfzhangjian.github.io/AI_GAME/meridian/?atlas=havana)　·　[东京湾遭遇战](https://shfzhangjian.github.io/AI_GAME/meridian/?view=encounter&nation=CHN)　·　[Windows x64 离线版](https://github.com/shfzhangjian/AI_GAME/releases/download/v1/Meridian-Sihang-Rubble-Windows-x64.zip)

[士兵半速动作与关节对照 · 12 秒](https://shfzhangjian.github.io/AI_GAME/meridian/media/sihang-motion.mp4)

《四行仓库》参考[上海四行仓库抗战纪念馆](https://m.thepaper.cn/baijiahao_25066761)与[《淞沪抗战纪实》馆藏说明](https://www.filmarchive.gov.hk/sc/web/hkfa/2025/cmwnr/pe-event-2025-cmwnr-fs-film01.html)。半封窗口、二楼西北角夜袭与烟纸店出口取自史料。多次突入、街区、编制、空袭、战列舰炮击与武器升级按玩法改编。加勒比海两条任务为虚构剧情。城市地形取材于公开地图，军事部署与低轨监视画面由游戏模拟。部分装备沿用游戏内现有模型。

哈瓦那游戏地图使用 [OpenFreeMap](https://openfreemap.org/) 和 [OpenMapTiles](https://openmaptiles.org/) 数据，© [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)。[派生地图数据](https://shfzhangjian.github.io/AI_GAME/meridian/cities/survey-havana.bin) 按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 许可。高程来自 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) 及其[上游数据集](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)。

## 发行说明

本库只发布门户、已构建的网页游戏和必要的运行资源。网页所需的 JavaScript、CSS 与 WebAssembly 随游戏提供。原始工程、建模文件、构建工具和调试映射不随本库发布。

GitHub Pages 提供静态试玩。局域网联机需要相应的下载版，部分体感功能需要用户授权摄像头。像素破坏实验室提供单人版，可导入本地截图。
