# MechWave Lab Website

这是为 `https://phonomech.github.io/` 准备的英文实验室网站。页面已包含四个栏目：

1. News：一句话新闻、点击显示对应媒体、展开全部新闻
2. Research：三个研究方向和可替换的动画媒体区域
3. People：PI、博后、博士生、硕士生、其他成员和已毕业成员分组
4. Join us · Contact：招募信息、申请材料和联系方式

## 你最常改的两个位置

- `app/content.ts`：新闻、研究方向和成员资料
- `app/page.tsx`：实验室简介、Join Us 文案和联系方式

当前版本使用完整的虚构资料作为演示：

- 正式名称：MechWave Laboratory for Non-Hermitian Dynamics
- PI：Dr. Evelyn Hart
- 单位：Department of Applied Physics, Meridian Institute of Technology
- 邮箱：evelyn.hart@meridian.example
- 办公室：Maxwell Research Building, Room 512

人物、单位、联系方式和新闻均属虚构；页面中已显示英文声明。`PHOTO PLACEHOLDER` 与 `ADD PHOTO` 是有意保留的媒体占位区域。

## 照片与视频

把图片放入 `public/images/`，例如：

```text
public/images/news/lab-opening.jpg
public/images/people/pi-name.jpg
public/images/research/experiment.gif
```

网页中使用 `/images/news/lab-opening.jpg` 这类地址。建议：

- 新闻照片：1600 × 1100 px 左右，JPG 或 WebP
- 成员照片：800 × 1000 px 左右，JPG 或 WebP
- 动图：优先使用体积较小的 WebP 或 MP4；不要上传超过 100 MB 的文件

## 发布到 GitHub Pages

1. GitHub 组织名为 `phonomech`，仓库必须命名为 `phonomech.github.io`
2. 将本项目全部文件上传到该仓库的 `main` 分支
3. 打开仓库的 **Settings → Pages**
4. 在 **Build and deployment** 中选择 **GitHub Actions**
5. 每次更新 `main` 分支后，GitHub 会自动重新构建并发布

发布网址将是：

```text
https://phonomech.github.io/
```

## 将来替换为真实资料时的清单

- [ ] 实验室正式英文名称
- [ ] PI 姓名、职称、简介和照片
- [ ] 所有成员姓名、身份、简介和照片
- [ ] 新闻日期、文案、照片和说明
- [ ] 三个研究方向的最终英文文案和媒体
- [ ] 邮箱、办公室、院系、学校与地址
- [ ] 确认公开照片均已获得本人同意
