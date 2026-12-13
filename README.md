# 封锁 07 · LOCKDOWN 07

> 浏览器第一人称射击。**单文件** HTML，three.js 内联，模型 / 贴图 / 音效全部由代码程序化生成 —— 零外部素材，双击即玩。

**在线试玩** → https://littleyellowbicycle.github.io/lockdown07/

---

## 1. 怎么玩

点击画面锁定鼠标，WASD 移动，左键开火，守住码头。

| 输入 | 作用 |
| --- | --- |
| `WASD` | 移动 |
| 鼠标 | 转向（点击画面锁定指针） |
| 左键 | 开火（步枪按住连发） |
| `R` | 换弹 |
| `1` `2` `3` | 步枪 / 霰弹枪 / 手枪 |
| `Shift` | 疾跑 |
| `空格` | 跳 |
| `Esc` | 暂停 |

三种敌人轮番涌进：**感染者**贴脸、**无人机**悬空点射、**重装**血厚重击。每波数量与血量递增。

---

## 2. 技术构成

整个游戏是一个 `index.html`（约 640KB），三部分：

```
<style>   全屏后期 + HUD 排版
<script>  three.js r150（UMD 内联，约 600KB）
<script>  游戏本体（约 900 行）
```

### 2.1 渲染

- `WebGLRenderer` + `ACESFilmicToneMapping`，`shadowMap` 用 PCFSoft
- 月光 `DirectionalLight` 投影 + 4 盏灯柱 `PointLight` 呼吸
- `FogExp2` 指数雾（密度 0.028）压远景、拉开纵深
- 贴图全部是运行时用 `CanvasTexture` 生成的噪声/网格图，没有一个图片文件

### 2.2 程序化几何

敌人、枪械、掩体全是 `BoxGeometry / CapsuleGeometry / OctahedronGeometry / TorusGeometry` 拼的：

- 感染者：胶囊躯干 + 方形头 + 发光面罩条 + 两条手臂
- 无人机：八面体核心 + 旋转环 + 绿色光眼（自带 `PointLight`）
- 重装：加宽箱体 + 胸甲 + 更大面罩
- 步枪：机匣 / 护木 / 枪管 / 弹匣 / 枪托 / 发光导轨，共 7 个部件

材质走深色金属（`metalness 0.88 / roughness 0.36`）+ `MeshBasicMaterial` 发光件，避免"卡通糖果色"。

### 2.3 战斗

命中判定用 `THREE.Raycaster` 沿相机视线打，霰弹枪一次 8 条射线各自带散布。两个必须踩的坑：

```js
// 1) 相机矩阵可能是上一帧的，必须手动刷新
camera.updateMatrixWorld(true);

// 2) 敌人刚生成时 world matrix 还是单位阵，
//    不刷新的话射线打到的是"原点处的敌人"
enemyRoot.updateMatrixWorld(true);
```

命中后沿父链回溯到敌人 Group，再打上受击闪光（把材质 `emissive` 拉到白色 3 帧）。

### 2.4 HUD 与后期

- HUD 是 **DOM**，不是 Canvas 画字：`Bahnschrift Condensed` 压缩字体 + `.14em` 字距 + 等宽数字
- 后期拆成两层：WebGL 内做色调映射与阴影，CSS 层叠暗角（径向渐变）、胶片颗粒（SVG 噪声 + `mix-blend-mode: overlay`）、受伤红晕

---

## 3. 版本演进（这条值得说）

| 版本 | 做法 | 结果 |
| --- | --- | --- |
| v1 | Canvas 2D **Raycasting** 伪 3D，全部手写 | 能玩，但墙永远竖直等宽、人物是像素贴图 —— 一眼"网页玩具" |
| v2 | 加 ACES 色调 LUT + 泛光 + 颗粒 + DOM HUD | 质感上来了，但**几何天花板还在** |
| **v3** | **换 three.js 真 3D**，程序化模型 + 真实光照阴影 | 立体投影、视差、材质高光都对了 |

拆解 `Saltline`（1.42MB 单文件 FPS）源码后的结论是：它 12 项屏幕后处理是"像游戏"的原因之一，但**根因是它真的在渲染 3D**。所以 v2 → v3 不是加特效，是换引擎。

Raycasting 版本仍保留在 git 历史里可查。

---

## 4. 实测

| 项 | 结果 |
| --- | --- |
| 文件体积 | 642 KB（单文件，含 three.js） |
| 外部请求 | 0（无 CDN、无字体、无图片） |
| 渲染 | WebGL，阴影 + 指数雾 + 4 动态点光 |
| 步枪单发 | 16 伤害，4 发击杀 51 血感染者 |
| 霰弹枪 | 8 弹丸 × 12 伤害，近身一枪清场 |

自动化验证入口：`window.LD` 暴露 `startGame / fire / spawnEnemy / updatePlayer / updateEnemies / enemies / player`，可用脚本驱动跑断言而不依赖真人操作。

---

## 5. 目录

```
index.html        游戏本体（唯一必需文件）
README.md         本说明
shot_battle.png   实战画面
shot_title.png    开始界面
test/             自动化验证脚本（CDP 注入用）
```
