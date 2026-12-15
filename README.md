# 清华园攻防

在浏览器里玩的原创战术射击游戏：回合制据点攻防，你带电脑队友对电脑对手，场景是程序化生成的清华大学校园模型。
电脑用键盘鼠标，手机用触屏，画质可选。另有不打仗的校园漫游模式。

非官方作品，与清华大学无关。

## 说明

- 电脑：`W` `A` `S` `D` 移动，鼠标瞄准，左键开火，右键狙击镜，`R` 换弹，`1` `2` / `Q` 切枪，空格跳，`C` 蹲，`Shift` 静步，`Tab` 计分板，`Esc` 暂停；
  `B` 购买菜单（经济对抗），`G` 投掷（`Shift`+`G` 低抛），`4` 切换烟雾弹 / 闪光弹 / 训练手雷，`F` 检视武器。
- 手机：横屏。左半屏拖动移动，右半屏拖动转视角，其余用屏幕上的按钮。默认开启自动开火和辅助瞄准。
- 两种玩法：经济对抗（每回合用经费购买武器、护甲和投掷物，存活者保留装备）和快速对抗（自选主武器，每回合满护甲和三枚投掷物）。
- 画质在菜单和暂停界面里切换，共 8 档（3 档手机、5 档电脑）。第一次打开时按显卡自动选择，RTX 5080 这一档默认“电脑·极致”：
  级联阴影、GTAO、泛光、8× 多重采样、视差遮蔽、三维草地、水面倒影、光线步进体积烟、太阳光束。

## 来源与许可

- 场景由 OpenStreetMap 数据程序化生成：地图数据 © OpenStreetMap 贡献者，按 [ODbL](https://www.openstreetmap.org/copyright) 许可使用；
  `assets/` 里由这些数据派生的文件同样按 ODbL 提供。
- 渲染使用 [three.js](https://threejs.org) r170（MIT 许可，已打包在 `dist/game.js` 中）。
- `assets/tex/` 里的表面贴图（砖、石材、屋瓦、沥青、草地、树皮等 18 套）来自 [Poly Haven](https://polyhaven.com)，CC0；
  由 1K 原图重新压缩。作者：Rob Tuytel、Charlotte Baglioni、Amal Kumar、Dimitrios Savva、Dario Barresi、Jenelle van Heerden、eye-candy.xyz。
- `assets/models/` 里的五把枪和士兵模型是用 Blender 脚本程序化建模的，没有使用外部素材；树叶、粒子、弹孔、迷彩等纹理由代码生成。
