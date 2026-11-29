# 发布维护规则

公开版本以根目录 `VERSION` 为准，前三段对齐 Biz Novel Studio，第四段标记本站独立更新。

```sh
# 对齐创作台版本，清零独立更新编号
npm run version:set -- 0.8.13
# 创作台未变时，依次生成 0.8.13.1、0.8.13.2 等
npm run version:next
```

命令同步更新 npm 元数据；四段公开版本映射为带构建元数据的合法 SemVer，以保证 npm 安装和构建正常。发布前执行测试、构建与 `npm run check:release`。

Git 标签必须为 `v<VERSION>`。向 `main` 分支推送包含 `VERSION` 变更的提交且对应 `v<VERSION>` 标签尚未存在时，自动发布工作流（`.github/workflows/auto-release.yml`）会完成校验、多架构镜像构建推送、标签创建及 GitHub Release 发布；手动推送 `v<VERSION>` 标签时，容器发布工作流（`.github/workflows/release.yml`）同样会验证标签与源码版本一致并发布精确版本镜像与 `latest`。不使用会丢弃第四段编号的 SemVer 标签转换。`latest` 指向最近一次正式发布。

运行数据、凭据和原小说快照不得提交。项目采用 MIT 开源许可证。
