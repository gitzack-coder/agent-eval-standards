# Agent 能力评测开放标准（草案）

> SPDX-License-Identifier: Apache-2.0
>
> 本目录是「外部 Agent 评测平台」P3-5 的**标准草案**，目标是"开放标准、隔离实现"：
> 把 14 维能力定义、判分器接口契约、profile 数据契约沉淀为可被第三方独立实现与验证的规范，
> 而不暴露天枢核心评测引擎的实现细节。

## 定位与许可证边界

- **许可证**：Apache-2.0（见 `LICENSE`，全文取自 apache.org 官方文本），与主仓 `LICENSE` 第 2 节
  **L2 客户端生态 / 开发友好层**一致；契约/规范属非代码资产，沿用 L2 的零传染定位。
- **与 AGPL 核心的边界**：本目录**只含契约与规范，不含核心实现**，不复制/引用
  `apps/core-service/` 的 AGPL 代码。主仓 `LICENSE` 第六条（AGPL↔Apache 单向兼容）同样适用：
  Apache 契约可并入 AGPL 作品，**禁止**把 AGPL 核心代码反向并入本协议。
- **独立 repo**：本目录是草案的权威副本；正式对外发布时，由维护方创建独立 GitHub Repo 迁移此目录内容，
  并配置分支保护 / 状态检查 / Code Owners。迁移前的对外引用一律以本目录为准，不提前宣称"已独立开源"。

## 草案文件

| 文件 | 作用 | 权威来源 |
|---|---|---|
| `14-dimensions.openspec.md` | 14 维能力定义（技术宪法）：key / 权重 / 六维分类 / E 层 / 子指标 / In/Out of Scope | `apps/core-service/src/modules/capability-catalog/capability-dimensions.ts` |
| `grader.openapi.yaml` | 判分器 HTTP 契约（OpenAPI 3.0）：请求/响应 JSON Schema、认证、限流、错误码 | 进程内 `IGrader` 接口 + grader 族的 GradeInput/GradeResult |
| `profile.schema.json` | 声明式 profile 数据契约（JSON Schema Draft 2020-12） | `agent-benchmark/interfaces/aut-profile.interface.ts` |
| `LICENSE` | Apache-2.0 全文 | apache.org 官方文本 |

## 双轨接口说明

判分器契约采用**双轨**，避免"为了开源把内部实现改成 gRPC"的过度工程：

- **内部轨（实现契约）**：进程内 TypeScript `IGrader.grade(input): GradeResult`，
  位于 `apps/core-service/src/modules/eval/agent-benchmark/`，是天枢引擎的真实实现接口。
- **外部轨（开放契约）**：`grader.openapi.yaml` 描述判分能力的 HTTP 形态，供第三方独立实现/接入。
  本仓**不要求**实现该 HTTP 服务——开放契约与内部实现分离，正是"开放标准、隔离实现"的体现。

两轨的分数口径必须一致：0-100 百分制输入 → 编排层 `toBasisPoints()` 转 bp（0-10000）聚合，
14 维权重与 `14-dimensions.openspec.md` 一致。

## 诚实边界

- 本目录是**草案**，独立 repo 尚未创建；"已开源"的表述须等迁移与仓库配置完成后方可使用。
- OpenSpec 的子指标 weight 是**规范权重**，第三方实现可复现聚合结果；模型能力先验（modelPrior）
  属天枢内部标定数据，**不在**开放规范中固化，避免把某一时点的模型分数写成标准。
- 判分结果是机器可判证据的聚合，不是权威认证；可信等级（Verified 等）的判定规则见设计规范，
  本草案只定义数据结构与口径。
