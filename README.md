# 小满的衣柜 · Xiaoman's Wardrobe

一个装进 DeepSeek Harness 侧栏的衣橱图库：把衣服成图、参考图和画图提示词放在一起，按主人和分类翻看，设「今天穿」，复制提示词就能去画下一张。

只读写本机文件，不上传，不联网。

![衣柜面板预览](docs/preview-grid.jpg)

## 它做什么

- **侧栏入口 + 全高面板**：在 DSH 左侧栏点衣架图标进入，不离开当前会话。
- **多主人的衣柜**：默认一个叫「我」的主人，可以在面板里改名，也可以再加几位（最多 8 位）；各自记各自的「今天穿」，衣服按主人分开看。
- **缩略图网格 + 分类筛选 + 搜索**：网格只加载 480px 小图，点开才看大图。
- **详情页**：大图、原图、参考图灯箱、描述、标签、画图设定和出处。
- **今天穿**：一键设为当前穿着，写入 `wardrobe.json`，重新加载或重启后还在。
- **提示词**：每套可存「当前版」和「原稿」两份，一键复制；原稿只供对照，避免误用旧设定。
- **自己添衣服**：填名称、分类、成图路径，参考图可留空；会自动生成长边 480 的缩略图。
- **两个入口共用一套逻辑**：面板、HTTP API、Host 工具都操作同一个数据文件。

## 安装

要求：DSH `>=0.4.0-rc.1 <0.5.0-0`，Node.js `>=20`。

从 npm 安装：

```bash
dsh plugin --profile <你的 profile> add dsh-xiaoman-wardrobe
```

从本地目录 / tarball 安装：

```bash
dsh plugin --profile <你的 profile> add E:/path/to/dsh-xiaoman-wardrobe-market
# 或
dsh plugin --profile <你的 profile> add E:/path/to/dsh-xiaoman-wardrobe-1.0.0.tgz
```

安装完成后启动对应的 DSH profile。侧栏出现衣架图标即表示已加载。

> 如果 DSH 提示 `restart-required`，说明 Host 侧需要重启才会挂载路由和工具；按提示重启 DSH。Client 面板的改动通常会热更新。

## 第一次打开

第一次打开是空衣柜——这是正常的，包里没有夹带任何图片。

1. 点「＋ 添一件」或空态里的「＋ 添第一套」。
2. 填衣服名，选分类和主人。
3. 「成图路径」填本机已有图片的绝对路径，例如 `E:/pictures/looks/night-walk.jpg`。
4. 「参考图路径」一行一张，可留空。
5. 保存。成图和参考图不会被复制或上传，衣柜只记住路径。

主人名字：默认显示「我」，点顶部「⚙ 管理主人」可以改名或再加主人。衣柜其实不分性别和身份，谁用就写给谁。

### 缩略图（可选）

保存时会尝试调用 Python + Pillow 生成长边 480px 的缩略图，让网格加载更快。没有 Python 也能正常使用，只是网格会直接加载原图，可能慢一点。

自定义 Python 路径：在 profile 的 `cordis.patch.yml` 里给 `xiaoman-wardrobe` 条目加：

```yaml
- insert:
    - id: xiaoman-wardrobe
      name: dsh-xiaoman-wardrobe
      config:
        pythonPath: 'C:/path/to/python.exe'
```

## 数据放在哪

默认目录：

```text
~/.dsh/xiaoman-wardrobe/
  wardrobe.json          # 条目、当前穿着、主人
  thumbs/                # 主缩略图（可选）
  thumbs/refs/           # 参考图预览（可选）
```

Windows 下通常是 `C:\Users\<你的用户名>\.dsh\xiaoman-wardrobe\`。

想换位置，在 profile 的 `cordis.patch.yml` 里给插件条目加 `config.dataDir`，或设置环境变量 `DSH_WARDROBE_DATA`。

数据文件是普通 UTF-8 JSON，可以直接备份；迁移时把整个目录搬走即可。

## 面板怎么用

- **主人标签**：顶部切换主人，各看各的衣服和「今天穿」；「⚙ 管理主人」里能改名、加人、删人（要先把名下衣服清空或搬走）。
- **分类 chips**：全部、日常、女仆、校服、职业、婚纱礼服、古风戏服、睡衣、季节装、居家；分类是条目的自由字段，可以自己加。
- **搜索**：搜名字、场合、描述、标签。
- **详情**：点卡片打开；「原图 ↗」用浏览器打开原图；点参考图看大图。
- **设为当前穿着**：详情底部；设好后卡片和顶部都会显示「今天穿」。
- **编辑**：详情右上角；可以改任何字段，也可以改主人的归属。
- **生成提示词**：详情底部，复制「当前版」或「原稿」。

## Host 工具

Agent 也可以直接操作衣柜：

| 工具 | 作用 |
| --- | --- |
| `wardrobe_list` | 列出条目，可按主人、分类、关键词筛选 |
| `wardrobe_get` | 取一套的完整信息（含参考图和两份提示词） |
| `wardrobe_prompt` | 取一套的当前版或原稿提示词 |
| `wardrobe_set_current` | 设为「今天穿」 |
| `wardrobe_save` | 新增或编辑一套，支持只传要改的字段 |
| `wardrobe_owners` | 列出 / 新增 / 改名 / 删除主人 |

## HTTP API

插件挂载在 `/xiaoman-wardrobe` 下，由 DSH 的鉴权保护：

- `GET /api/state?owner=<主人名字或 id>`
- `GET /api/item?id=<id>`
- `GET /api/prompt?id=<id>&variant=current|original`
- `POST /api/current` `{ "id": "..." }`
- `POST /api/items`（新增或编辑；带 `id` 为编辑）
- `POST /api/owners` `{ "action": "list|add|rename|remove", "owner": "...", "name": "..." }`
- `GET /media/thumb/<id>`、`/media/full/<id>`、`/media/ref/<id>/<n>`

## 数据格式

`wardrobe.json`：

```json
{
  "version": 1,
  "updatedAt": "2026-01-01T00:00:00.000Z",
  "current": "",
  "owners": [
    { "id": "me", "name": "", "current": "" }
  ],
  "items": [
    {
      "id": "night-walk",
      "owner": "me",
      "name": "夜航",
      "category": "日常",
      "occasion": "傍晚的海边",
      "description": "深靛蓝长风衣…",
      "image": "E:/pictures/looks/night-walk.jpg",
      "thumb": "thumbs/night-walk.jpg",
      "references": [],
      "referenceThumbs": [],
      "tags": ["日常", "风衣"],
      "traits": { "earFins": false, "tail": "optional" },
      "prompt": "…",
      "originalPrompt": "…",
      "source": { "model": "doubao-seedream-5-0-flash-260915", "size": "1152x2048" }
    }
  ]
}
```

`owners[].name` 留空时界面按语言显示「我 / Me」。`current` 是当前主人的穿着；每位主人的 `owners[].current` 各自独立，空字符串表示还没选。

手工编辑这个文件也可以，插件每次读取都会补上缺的字段；读到不认识的主人 id 时，那几件衣服会归到第一位主人名下。

## 已知限制

- 成图和参考图必须是本机已存在的文件；暂时没有拖拽上传或复制文件的功能。
- 没有 Python/Pillow 时不会生成缩略图，网格会直接加载原图。
- 弹窗（详情 / 编辑 / 提示词）做了 `aria-modal`，但没有焦点陷阱，键盘用户需要自己 Tab 回面板。
- 历史成图可能与当前版提示词不一致（改过设定的衣服尤其明显）；详情页的「画图设定」说的是提示词，不是对旧图的标注。

## 开发

```bash
node --check index.js
node --check client.js
```

- `index.js`：Host 侧，读写数据、HTTP 路由、六个工具。
- `client.js`：浏览器侧，注册侧栏入口和主面板，不依赖框架，只用 `--dsw-alias-*` 主题变量。
- `thumbs.py`：可选的 Pillow 缩略图脚本。
- `docs/DETAIL.md`：插件详情页文案。
- `cordis.patch.yml`：bundle 的插入条目。

## License

MIT © 2026 Red1ling
