# 游戏开发 Agent 技能指针（精选 10 项）

上游：[gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills)，作者 Abhishek Barali 与贡献者，**Apache-2.0**。在线目录：[awesome-gamedev-agent-skills](https://gamedev-skills.github.io/awesome-gamedev-agent-skills)。本说明对照的上游提交是 `c6ca6c41c839b68319ffc08430b99ab768debc32`。

上游一共 79 个技能，覆盖 Godot、Unity、Unreal、three.js 等引擎，外加一个会自动挑技能的路由。本仓库**不搬运这 79 份原文**，只收录一份精选清单和「用在我们这种片子里时看什么」的说明。完整技能请直接取上游仓库。

## 为什么只留这 10 个

万物拆解局的成片是 MotionHarness + GSAP 做的孔版科普动画，以后希望再往「游戏解说 / 游戏实况」的观感靠：HUD、关卡、Boss 战、连击和打击感。所以只留跟画面手感、界面、镜头、素材规格、着色、声音，以及以后可能用到的网页 3D / 2D 渲染有关的技能。

- **没有装路由 `router`**：技能正文会互相点名，但不依赖路由才能读；路由是给 79 项全装时做分发的，只装 10 个反而容易被它带到没用的技能上。
- **没有装 `genres/`**：卡牌、射击、平台、Roguelike 那些是在教怎么做这类游戏的规则，不是在教怎么让一条知识短片看起来像游戏视频。
- **没有装 `workflows/`**：立项文档、Game Jam、itch / Steam 上架、一小时灰盒原型，跟我们的成片流程无关。

主流程仍然是孔版动画，不改成做游戏。这些技能是参考，不是换引擎。

## 精选清单：在我们片子里干什么用

| 技能 | 上游分类 | 在我们片子里干什么 |
|---|---|---|
| `game-feel` | disciplines | 打击感：顿帧、屏幕震动、挤压回弹、击退。配合孔版打击特效，给关键数字、对错反馈、章节切换「打一下」的手感。 |
| `create-game-assets` | disciplines | 先锁定视觉规格，再成套出拆一、道具、图标，统一尺寸并放进画面检查；也提醒把来源和许可记清楚。 |
| `game-ui-ux` | disciplines | HUD 与菜单的锚点、安全区、缩放和层级。以后做血条、关卡条、连击槽、章节标题条时，按界面来排，而不是把字随便漂在画面上。 |
| `camera-systems` | disciplines | 镜头跟随、死区、预瞄、切镜。知识短片里的「运镜」可以借游戏摄像机的办法：跟着主体、别抖、别露出不该看的边。 |
| `shader-programming` | disciplines | 溶解、描边、菲涅尔、后期这类效果的算法。孔版主画面仍走平色与描边；需要局部特殊效果或以后做 3D 拆解时再查。 |
| `audio-design` | disciplines | 总线、响度、对白下方的音乐闪避、音效变化。可与现有的 earshot / 拟声配乐流程对照，不替代它们。 |
| `threejs-scene-setup` | web-engines | 以后若要穿插 3D 拆解或空镜：场景、相机、渲染循环怎么搭。现在不是主栈。 |
| `threejs-materials-lighting` | web-engines | three.js 的材质、灯光、阴影与色调映射。给 3D 辅镜打光时用。 |
| `threejs-gltf-loading` | web-engines | 把 GLB / glTF 模型与动画载入 three.js。有现成三维件要嵌进片子时用。 |
| `pixijs-rendering` | web-engines | 网页 2D 精灵与粒子。主流程仍是 GSAP；需要大量精灵或粒子层时可以参照。 |

## 游戏解说风，可以怎么用

方向是：看起来像在看一局游戏，但内容仍是科普。可以借的是游戏视频里常见的外壳，而不是去实现一套可玩的规则。

- 开场像闯关：关卡名、目标、倒计时或进度条（`game-ui-ux`）。
- 讲到关键机制时像 Boss 战或连击：命中瞬间顿一下、震一下、弹出一个字（`game-feel`，可与孔版打击特效一起用）。
- 镜头跟着「拆一」或被拆的对象走，切换章节像切机位（`camera-systems`）。
- 成套道具与图标先定规格再出图，避免每一集 HUD 比例都不一样（`create-game-assets`）。

主画面的孔版配色、平色描边、不用无意义淡出，这些规矩不变。

## 授权

上游是 **Apache License 2.0**。本包只写了这份中文指针，**没有**把 79 个（或这 10 个）`SKILL.md` 原文搬进仓库。引用或再分发上游技能时，请到上游仓库取原文，并保留其 `LICENSE` 与 `NOTICE`（版权声明：Copyright 2026 Abhishek Barali and the awesome-gamedev-agent-skills contributors）。引擎与框架名称是各自权利人的商标，上游声明仅作指认，不表示有关联或背书。
