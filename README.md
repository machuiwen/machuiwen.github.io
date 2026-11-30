# 小游戏目录

我做的小游戏的目录页：https://machuiwen.github.io/

- 小朋友：https://machuiwen.github.io/kids/
- 大人：https://machuiwen.github.io/grown-ups/

每个游戏还在自己的 repo 里，网址不变。这个 repo 只放目录页。

## 加一个新游戏

1. 在 `icons/` 里放一个 128×128 的 SVG 图标
2. 在 `apps.js` 里对应的组（`kids` 或 `grownups`）加一行

纯 HTML，不用 build。本地预览：

```bash
python3 -m http.server 8123
```

然后打开 http://localhost:8123/
