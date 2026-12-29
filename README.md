# xiaoyao.su — GitHub Pages 部署说明

这个目录是一个最小可用的静态网站，包含：

- `index.html` — 首页
- `style.css` — 样式
- `CNAME` — GitHub Pages 自定义域名，内容为 `xiaoyao.su`

## 先决条件

1. 域名 `xiaoyao.su` 在 Beget 的状态必须是 **DELEGATED**（WHOIS 显示 `state: DELEGATED` 且有 `nserver`）。
2. 如果 WHOIS 显示 `NOT DELEGATED, UNVERIFIED`，先到 Beget 面板完成 Госуслуги/ЕСИА 身份确认。

## 上传到 GitHub

1. 在 GitHub 新建一个 public 仓库，例如 `xiaoyao-site`。
2. 把本目录的 `index.html`、`style.css`、`CNAME` 上传到仓库根目录。
3. 仓库 `Settings` → `Pages` → `Build and deployment`：
   - Source: `Deploy from a branch`
   - Branch: `main`，目录 `/ (root)`
   - 保存。
4. 等 Pages 第一次部署完成后，在 `Custom domain` 填 `xiaoyao.su`，保存。
5. 如果 GitHub 要求验证域名，按页面提示在 Beget 添加它给出的 TXT 记录：
   - 名称通常类似 `_github-pages-challenge-<username>`
   - 值以 GitHub 页面显示为准。
6. 打开 `Enforce HTTPS`。

## Beget DNS 记录

在 Beget 面板的「DNS-записи」中编辑 `xiaoyao.su` 的 DNS 区域：

| 类型 | 名称 | 值 |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `<你的GitHub用户名>.github.io` |

注意：

- 删除会冲突的 `@` 的旧 A/AAAA/CNAME 记录，以及 `www` 的旧 A/CNAME 记录。
- 如果域名已经绑定邮箱，不要删除 MX 和 SPF/DKIM 等 TXT 记录。
- DNS 生效通常几分钟到 24 小时；等 GitHub 的 DNS check 通过后再开 Enforce HTTPS。
- GitHub Pages 只能托管静态网站，不支持 PHP、数据库或 WordPress 后端。

## 验证命令

```powershell
Resolve-DnsName xiaoyao.su -Type A
Resolve-DnsName www.xiaoyao.su -Type CNAME
curl.exe -I https://xiaoyao.su
```
