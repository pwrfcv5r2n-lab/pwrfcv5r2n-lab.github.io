# 范志晶的作品集 · GitHub Pages 部署版

这是已构建的静态网站，含 CSS、JS、14 部完整视频、首页视频及制作过程图片。
请解压后将所有文件放在仓库根目录，使 index.html 与 assets 文件夹并列。

## 首次发布
1. 安装 GitHub Desktop 并登录。
2. File → New repository，仓库名填写“你的GitHub用户名.github.io”（用户名用小写）。
3. 用 Repository → Show in Explorer 打开本地仓库。
4. 把本压缩包解压出的内容复制进去，保留 .nojekyll。不要把 ZIP 或单文件离线版 HTML 上传。
5. Commit to main → Publish repository，取消 Keep this code private，确认发布。
6. GitHub 仓库网页 → Settings → Pages。
7. Source 选择 Deploy from a branch；Branch 选择 main，Folder 选择 /(root)，Save。
8. 等待 Pages 显示 Visit site，再检查首页、筛选、视频、制作过程及手机访问。

## 地址要求
本包使用 /assets/ 根路径，按 username.github.io 用户站点部署即可。
若使用普通仓库名（网址带 /repository/ 子路径），需重新构建并同步修改代码中的媒体路径；仅修改 Vite base 不足以修复全部 /assets/ 引用。
如已有 username.github.io 网站，不要覆盖原内容，应先规划新作品集的路径。

## 维护
此包为已构建网页；修改 React 源码请使用原始完整备份，运行 npm ci 和 npm run build，再用新 dist 内容更新本仓库。
不要上传 node_modules、原始 RAR 资产包或账号密钥。
公开仓库中的文件可被查看和下载，访客不会因此拥有你的仓库写权限。
GitHub Pages 支持静态网页；此包的邮箱按钮会打开邮件应用，不是服务器邮件表单。
GitHub Pages 不保证所有地区、网络和内置浏览器均可访问；求职投递前需在目标网络实测。

## 本次检查
已检查网页入口、JS/CSS 与媒体文件齐全，单个文件均小于 100 MiB。
来源：原网站第 8 版备份（源码 2fa7b340654c02d83f8deb7eed01770f58b8b7dc）。
保留原站的作品性质、AI 制作与第三方权利说明。
