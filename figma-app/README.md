# 高保真 App 还原

这是一个根据 Figma 高保真稿整理的静态交互原型，用于展示宠物陪伴类 App 的主要流程页面。

## 包含内容

- 首次唤醒
- 养宠情况
- 宠物形象生成
- 宠物档案
- 情感陪伴
- 行为预判
- 要事提醒
- 异常提醒

## 本地预览

直接打开 `index.html` 即可预览。

也可以在项目目录启动一个本地服务：

```bash
python3 -m http.server 5173
```

然后访问：

```text
http://localhost:5173
```

## 发布到 GitHub Pages

1. 新建一个 GitHub 仓库。
2. 把本目录下的所有文件上传到仓库根目录。
3. 打开仓库的 `Settings` -> `Pages`。
4. Source 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`。
6. 保存后等待 GitHub Pages 生成访问地址。

## 文件结构

```text
.
├── index.html
├── styles.css
├── script.js
├── README.md
├── LICENSE
├── .gitignore
└── .nojekyll
```

## 说明

当前版本是无构建步骤的静态页面，不依赖第三方框架，适合直接部署到 GitHub Pages、Netlify、Vercel 或任意静态网站托管服务。
