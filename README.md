# Workroom Hotel ORCA

面向酒店经营团队的独立开源 ORCA 项目。PC 工作台用于房务、订单事件追踪、渠道和收益。移动 B 端用于成员登录与审批。住客端用于基于实际渠道身份的咨询与服务承接。

[ORCA 改造方案](docs/ORCA-HOTEL.md) · [源码基线](https://github.com/geniusdapeng-collab/workloom-hotel/tree/337115db61158fd20c4c5f7cf564b80278cb8fc1) · [Apache-2.0](LICENSE)

## 从空工作区开始

1. 使用 `package.json` 声明的 Node.js 和 pnpm 工具链。运行 `pnpm setup` 初始化本地 PostgreSQL 和数据库结构。使用单独的 PostgreSQL 时，在 `.env` 设置三种数据库连接，再运行 `pnpm db:migrate`。
2. 只在可信终端给进程环境注入 `WORKLOOM_ORCA_OWNER_PASSWORD`（12–128 字符），运行 `pnpm orca:owner <工作区识别码> <管理员邮箱> <酒店名称> [管理员手机号]`，完成后清除该环境变量。
3. 执行 `pnpm preview:all`。PC、移动 B 和住客前台默认分别监听 3510、3511、3512。用工作区识别码、邮箱和口令登录。桌面源码入口为 `pnpm app`。
4. 配置实际酒店资料与行业包，然后录入或接入订单、房态、渠道和经营数据。住客入口需要发布到绑定该工作区的可信渠道。房价、订单和会员服务在取得真实数据源后开放。

## 用 ORCA 开发与验证

在 Stably Orca 中打开本仓。新工作树按 `orca.yaml` 安装锁定依赖。运行服务的工作树须使用独立数据库、端口和本地配置。

执行 `pnpm orca:verify` 核对类型、产品身份、桌面引导、测试边界和酒店快扫。行业回归夹具需要显式启用并指向隔离测试数据库。客户首次启动为干净的工作区入口。
