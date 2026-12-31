# Frost Ridge Curling · 霜岭冰壶

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/phniex491/northlight-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/phniex491/northlight-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

用桌面浏览器打开本目录的 `index.html` 即可离线对战电脑。点击右上角的问号查看规则。比赛设置提供入门、标准、高手三档难度，可选 2、4、6 或 8 局。更改局数后点击“重新开始”生效，当前比分会清零。

## 投出第一壶

1. 在冰面上移动鼠标瞄准营心。虚线显示预计轨迹，圆圈标出停点或第一次碰撞的位置。
2. 按 Q 或 E，或滚动鼠标滚轮调节旋度。负值向上弯，正值向下弯。第一壶可以先用零旋度直投。
3. 按住鼠标左键蓄力，力度条会来回移动。试着在白色标记附近松开左键，让壶滑向营心。
4. 如果预计投短了，在自己的壶首次碰撞前再次按住左键扫冰。冰壶会滑得更远，弯曲幅度也会减小。松开左键停止扫冰。

按 Esc 可取消蓄力或扫冰，也可关闭帮助和设置。

## 计分与后手

你和电脑每局交替投壶，各投 6 壶。冰壶要完全越过红色 HOG 线才有效，触及冰面边界会被移除。

每局结束时，只计算触及圆形得分区（大本营）的壶。最靠近营心的一方得分，每有一壶比对方最近的壶更靠近营心，就得 1 分。例如，你有两壶在营内，分别排在第一和第三近，电脑的壶排第二，你就得 1 分。

金锤标记表示该方最后投壶。得分方下一局先投，若双方都未得分，后手不变。全部局数打完后总分高者获胜，同分为平局。

## 打包

打包需要 Node.js 24。将游戏入口及资源放在 `game/`，将截图放在 `screenshots/`，并确保 `vendor/makefun-game.ts` 已就位。这三个目录都应与 `main.ts` 同级。若使用本目录的单文件游戏，将 `index.html` 复制为 `game/index.html`。

在入口程序所在目录运行以下命令。

```sh
node main.ts ./out
```

输出目录依次取环境变量 `MAKEFUN_OUTPUT_DIR`、第一个命令行参数或当前工作目录下的 `./out`。建议使用空目录。打包成功后，目录中会有 `game/`、`screenshots/` 和 `dossier.json`。打包失败时，程序打印错误并以状态码 1 退出。
