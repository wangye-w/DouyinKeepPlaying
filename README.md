# Douyin Keep Playing（保持抖音后台播放）

防止抖音直播在标签页长时间无操作或切到后台时自动暂停的 Chrome 扩展。

## 问题

抖音通过 Page Visibility API 检测标签页是否在后台，一旦检测到就会暂停直播播放。想在切到其他标签页工作时继续听直播，这个扩展解决了这个问题。

## 原理

扩展在 `document_start` 时机注入内容脚本，覆盖以下 API：

- `document.hidden` → 始终返回 `false`
- `document.visibilityState` → 始终返回 `"visible"`
- `document.hasFocus()` → 始终返回 `true`
- `webkitHidden` / `webkitVisibilityState` → 伪造为可见
- `visibilitychange` 和 `pagehide` 事件 → 在捕获阶段阻断
- `<video>` 的 `suspend` / `stalled` 事件 → 拦截注册，阻止抖音感知
- 定期伪造 `mousemove` 事件 → 对抗空闲检测导致的暂停

抖音的后台检测代码读到这些伪造值，始终认为标签页处于活跃状态。

## 安装（开发者模式）

1. 打开 `chrome://extensions`
2. 开启右上角的**开发者模式**
3. 点击**加载已解压的扩展程序**
4. 选择 `douyinc/` 目录
5. 打开 `live.douyin.com` 进入任意直播间即可

## 支持的域名

- `live.douyin.com`
- `www.douyin.com`
- `douyin.com`

## 已知限制

- `requestAnimationFrame` 的降频由浏览器底层控制，JavaScript 无法绕过。如果抖音通过 rAF 计时来检测后台标签页，此扩展无法阻止。实际上抖音主要依赖 Visibility API 来检测。
- 需要 Chrome 102+（`world: "MAIN"` content script 的最低支持版本）。

## 许可证

MIT
