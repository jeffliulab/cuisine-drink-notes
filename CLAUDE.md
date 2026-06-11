# 项目说明

本项目是一个基于 MkDocs + Material 主题的**美食美酒笔记**网站——《刘杰夫的美食美酒笔记》。按地域记录中国南北菜系、世界各地料理，以及蒸馏酒 / 发酵酒 / 低度酒三档酒类的品鉴笔记。

## 技术栈

- MkDocs + mkdocs-material 主题
- mkdocs-static-i18n（suffix 模式）中英双语：中文 `x.md` 默认，英文 `x.en.md`（英文页暂未撰写，自动回退中文）
- GitHub Pages 自动部署（GitHub Actions）
- 自定义顶栏悬停下拉导航（tab_dropdown.js，由 nav 自动生成）
- 不使用数学公式（无 KaTeX）

## 关键文件

- `mkdocs.yml` — 站点核心配置，包含导航结构（nav）与 i18n 配置
- `docs/site_extra_styles/javascripts/tab_dropdown.js` — 顶部标签悬停下拉菜单（**生成产物，勿手改**）
- `docs/site_extra_styles/stylesheets/extra.css` — 自定义样式（h2 色带、下拉菜单、diagram 配色变量 `--dia-*`）
- `docs/index.md` — 首页卡片导航
- `hooks/generate_dropdown.py` — 从 nav 生成 tab_dropdown.js

## 目录结构

9 个顶级分类，顺序固定：**北方菜 → 南方菜 → 西洋美食 → 东洋美食 → 蒸馏酒 → 发酵酒 → 低度酒**。

- 中国菜以**秦岭—淮河**线分南北两类：`docs/north/`、`docs/south/`。
- 海外料理分东西两洋：`docs/foreign-west/`（西洋）、`docs/foreign-east/`（东洋）。
- 酒按酒精度/工艺分三档：`docs/distilled/`（蒸馏酒）、`docs/fermented/`（发酵酒）、`docs/low-abv/`（低度酒）。
- 每个顶级目录第一个子页是该分类「总览」(`index.md`)，其后挂各菜系/酒款内容页。

## 开发规范

- 每个顶级目录下必须有 `index.md` 作为分类总览导航页。
- 笔记**不写 YAML frontmatter**（首页除外），以 `# 标题` 开头 + 一句定位。
- 列表缩进使用 **2 空格**。
- 菜系页统一二级标题：地理与风味 / 代表菜品 / 风味密码 / 名店与老字号（可选）/ 配酒建议。
- 酒款页统一二级标题：原料与工艺 / 风味与品鉴 / 代表品类·品牌 / 饮用与搭配。
- 配图优先用内联 `<svg>`（Tufte 风格），配色**只能用** `var(--dia-*)` CSS 变量，包在 `<div class="diagram">` 中，配 `<p class="figure-caption">` 字幕；不引外部图片资源。
- **添加新内容时必须同步更新三处**：mkdocs.yml 的 nav、运行 `python hooks/generate_dropdown.py`、对应 `index.md` 总览页链接。
- 本站为独立站点，**不与其他笔记本互加友情链接**。

## 常用命令

- `mkdocs serve` — 本地预览（http://127.0.0.1:8000）
- `mkdocs build --strict` — 构建并检查坏链
- `python hooks/generate_dropdown.py` — 改 nav 后重新生成下拉菜单
- `mkdocs gh-deploy --force` — 手动部署到 GitHub Pages
