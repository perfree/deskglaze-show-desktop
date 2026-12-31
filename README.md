# 显示桌面 · Show Desktop

[DeskGlaze](https://github.com/perfree/deskglaze) 的一键显示桌面插件。单击顶栏或 Dock 的显示器图标，就能看到桌面。再次单击可恢复窗口，效果与 Windows 的 **Win+D** 相同。

![顶栏和 Dock 的显示桌面按钮](preview.png)

## 使用

1. 使用支持插件 API 10 的 DeskGlaze。在插件市场搜索「显示桌面」，也可从 [Releases](https://github.com/perfree/deskglaze-show-desktop/releases/latest) 下载 `show-desktop-版本号.zip`，将插件包解压到插件目录下的 `show-desktop` 文件夹，确保 `plugin.ini` 直接位于该文件夹下。普通安装版的路径是 `%APPDATA%\DeskGlaze\plugins\show-desktop\`。
2. 在「设置 → 插件中心」中启用「显示桌面」。
3. 在插件设置中分别切换「在顶栏显示」和「在 Dock 显示」。也可以调整图标在顶栏的位置。

在 DeskGlaze 0.2.9 中，若关闭顶栏并让 Dock 接管顶栏插件后出现两个按钮，请在本插件的设置中关闭「在顶栏显示」，保留「在 Dock 显示」。

插件只调用 DeskGlaze 内置的 `:desktop` 命令。它不会改变桌面图标的可见性，无需额外权限，不联网。

## 本地打包

使用 Node.js 22 或更新版本，无需安装依赖。

```sh
node --test
node tools/package.mjs
```

打包后的 ZIP 和校验文件在 `dist/` 目录中。

## English

Click the monitor icon on the top bar or Dock to show the Windows desktop. Click again to restore your windows. Extract the ZIP into the `show-desktop` folder in your DeskGlaze plugins directory, then enable **Show Desktop** in Settings → Plugins. Each shortcut can be turned off separately. Requires plugin API 10 and no additional permissions.

[MIT License](LICENSE)
