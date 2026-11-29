# 叙章 XUZHANG

[![Version](https://img.shields.io/badge/Version-0.8.13-0f172a?style=flat-square)](CHANGELOG.md)
[![Biz Novel Studio](https://img.shields.io/badge/Biz_Novel_Studio-0.8.13-b45309?style=flat-square)](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant)
[![License: MIT](https://img.shields.io/badge/License-MIT-15803d?style=flat-square)](LICENSE)
[![CI](https://github.com/FarEastSea/xuzhang-novel-gallery/actions/workflows/ci.yml/badge.svg)](https://github.com/FarEastSea/xuzhang-novel-gallery/actions/workflows/ci.yml)
[![Auto Release](https://github.com/FarEastSea/xuzhang-novel-gallery/actions/workflows/auto-release.yml/badge.svg)](https://github.com/FarEastSea/xuzhang-novel-gallery/actions/workflows/auto-release.yml)

与 Biz Novel Studio 联动的 AI 小说作品馆。支持作品陈列、作品档案、沉浸阅读、Web 配置和用户管理。

![Node.js 24](https://img.shields.io/badge/Node.js-24.x-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61dafb)
![TypeScript 5.7](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-node:sqlite-003b57?style=flat-square&logo=sqlite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-AMD64%20%2F%20ARM64-2496ed?style=flat-square&logo=docker&logoColor=white)

## 权限与配置

| 身份 | 能力 |
| --- | --- |
| 游客 | 仅阅读已上架且面向所有人开放的作品 |
| 成员 | 按可见范围阅读上架作品；创作台入口需单独授权 |
| 管理员 | 管理作品上架、可见范围、用户和站点配置，可预览未上架作品 |

账户由管理员创建。作品来源、创作台入口、离线阅读、连接超时和会话时长统一在 Web 管理中心配置，保存后生效。作品馆仅使用明确白名单的阅读接口；创作台仍使用自身的认证体系。

运行数据独立保存，不进入 Git 或 Docker 镜像。现有小说快照保留在本地 `data/snapshot.json`，同样遵循上架状态与可见范围。

新作品默认不上架。上架后可选择所有人、登录用户、指定用户或仅管理员可见。列表、详情、章节与离线快照均由服务端按同一权限过滤；切换作品来源时使用独立的上架设置。

## 版本规则

当前版本为 **0.8.13**，对齐 Biz Novel Studio **0.8.13**。

- 创作台版本不变时，独立更新依次为 `0.8.13.1`、`0.8.13.2`。
- 对齐创作台新版本时，重置为对应三段版本，例如 `0.8.14`。
- `VERSION` 是公开版本的唯一来源；Git 标签、镜像标签和健康接口保持一致。

```sh
npm run version:set -- 0.8.13
npm run version:next
npm run version:check
```

npm 元数据使用合法 SemVer：例如公开版本 `0.8.13.2` 对应内部包版本 `0.8.13+revision.2`。公开版本始终保留第四段编号。

## 本地开发与检查

需要 Node.js 24.x。开发时分别运行 `npm run dev:server` 和 `npm run dev`。

```sh
npm ci
npm test
npm run build
npm run check:release
```

生产交付采用 Docker Compose，提供 AMD64 和 ARM64 镜像。GitHub Actions 检查代码、构建和容器启动；向 `main` 推送版本更新时自动校验、构建镜像、创建 `v<VERSION>` 标签并发布 GitHub Release 与多架构镜像，同时也支持手动推送标签发布。

## 开源许可与社区

本项目基于 [MIT 许可证](LICENSE) 开源。参与协作请查阅 [贡献指南](CONTRIBUTING.md)、[行为准则](CODE_OF_CONDUCT.md) 与 [安全策略](SECURITY.md)。

[仓库](https://github.com/FarEastSea/xuzhang-novel-gallery) · [版本记录](CHANGELOG.md) · [发布维护规则](docs/RELEASING.md) · [贡献指南](CONTRIBUTING.md) · [开源许可](LICENSE)
