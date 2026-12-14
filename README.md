# 清华园攻防

在浏览器里玩的原创战术射击游戏：回合制据点攻防，你带电脑队友对电脑对手，场景是程序化生成的清华大学校园模型。
电脑用键盘鼠标，手机用触屏，画质可选。另有不打仗的校园漫游模式。

非官方作品，与清华大学无关。

## 说明

- 电脑：`W` `A` `S` `D` 移动，鼠标瞄准，左键开火，右键狙击镜，`R` 换弹，`1` `2` / `Q` 切枪，空格跳，`C` 蹲，`Shift` 静步，`Tab` 计分板，`Esc` 暂停。
- 手机：横屏。左半屏拖动移动，右半屏拖动转视角，其余用屏幕上的按钮。默认开启自动开火和辅助瞄准。
- 画质在菜单和暂停界面里切换，共 7 档（3 档手机、4 档电脑）。

## 来源与许可

- 场景由 OpenStreetMap 数据程序化生成：地图数据 © OpenStreetMap 贡献者，按 [ODbL](https://www.openstreetmap.org/copyright) 许可使用；
  `assets/` 里由这些数据派生的文件同样按 ODbL 提供。
- 渲染使用 [three.js](https://threejs.org) r170（MIT 许可，已打包在 `dist/game.js` 中）。
- `assets/tex/` 里的表面贴图（砖、石材、屋瓦、沥青、草地、树皮等 18 套）来自 [Poly Haven](https://polyhaven.com)，CC0；
  由 1K 原图重新压缩。作者：Rob Tuytel、Charlotte Baglioni、Amal Kumar、Dimitrios Savva、Dario Barresi、Jenelle van Heerden、eye-candy.xyz。
