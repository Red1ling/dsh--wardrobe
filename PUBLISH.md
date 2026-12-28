# 发布到 npm / GitHub / DSH 插件市场

这份文件只给维护者看，不打进 npm 包（`package.json.files` 不含它）。

## 需要先确认

- GitHub 账号和仓库名。当前元数据按 `RedTiling/dsh--wardrobe` 写好。
- 如果实际不是这个地址，改这三处：
  - `package.json` 的 `repository` / `homepage` / `bugs`
  - `docs/market-entry.yml` 的 `url` / `name`
  - `docs/market-entry.yml` 里 `icon` 和 `tarball` 的 raw/release 地址
- npm 账号已登录，并且 `dsh-xiaoman-wardrobe` 这个包名没有被占用（检查时 404，可用）。

## 1. 建 GitHub 仓库并推代码

```bash
git init
git add .
git commit -m "release: dsh-xiaoman-wardrobe 1.0.0"
git branch -M main
git remote add origin https://github.com/RedTiling/dsh--wardrobe.git
git push -u origin main
```

仓库需要：
- 加 topic `dsh-plugin`
- 仓库里保留 `assets/icon-512.png`（市场图标）
- 创建满 1 天后才能投市场

## 2. 发布 npm 包

```bash
npm publish --access public
```

发布后确认：

```bash
npm view dsh-xiaoman-wardrobe dist-tags.latest
npm view dsh-xiaoman-wardrobe dist.tarball
```

注意：`dsh plugin add` 不会安装发布不到 24 小时的版本，这是 DSH 的保护，不是失败。

## 3. 创建 GitHub Release

把本目录的 `dsh-xiaoman-wardrobe-1.0.0.tgz` 上传到 Release，标签用 `v1.0.0`。

```bash
git tag v1.0.0
git push origin v1.0.0
```

然后在 GitHub 页面创建 Release、附加 tgz。`docs/market-entry.yml` 里的 `tarball` 地址就是按这个 Release 写的。

## 4. 投 DSH 插件市场

市场列表来自 `awesome-dsh-plugin`，不是 dshmarket 仓库。

把 `docs/market-entry.yml` 的内容保存成：

```text
data/plugins/RedTiling__dsh--wardrobe.yml
```

然后向 `awesome-dsh-plugin` 提交 PR。一个 PR 最多 3 条，category 用 `ui`。

投稿前确认：
- `package.json` 有 `dsh.bundle`
- 仓库有真实可用代码
- 描述和实际功能一致
- GitHub 仓库创建满 1 天
- 仓库 topic 有 `dsh-plugin`

## 5. 本机验证命令（已实测）

```bash
# 从本地目录安装到临时 profile
dsh plugin --profile wardrobe-market-test add E:/大肥鱼桌宠/dsh-xiaoman-wardrobe-market

# 从 tarball 安装
dsh plugin --profile wardrobe-market-test add E:/大肥鱼桌宠/dsh-xiaoman-wardrobe-market/dsh-xiaoman-wardrobe-1.0.0.tgz

# 检查配置里有没有插件
dsh --profile wardrobe-market-test --dump-config
```

安装后 pnpm 会提示三个 `@deepseek-ai/dsh-client-*` peer 缺失。DSH 运行时会提供这三个客户端模块，面板能正常加载；这是 peer 检查的提示，不是安装失败。
