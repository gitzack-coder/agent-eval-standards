# 天枢 Agent 能力 14 维开放规范（OpenSpec）

> SPDX-License-Identifier: Apache-2.0
>
> 本文件是 14 维能力定义的**规范文本（技术宪法）**，权威副本由
> `apps/core-service/src/modules/capability-catalog/capability-dimensions.ts` 的
> `CAPABILITY_DIMENSIONS` 导出（本草案数据逐项从该源码提取，非手工拟定）。
> 第三方可按本规范独立实现评测与聚合，结果应与天枢引擎口径一致。

## 1. 评分刻度（唯一口径）

- 统一使用 **TCS 基点（bp, basis point）**，整数刻度 `0..10000`，`CAPABILITY_SCORE_MAX = 10000`。
- 换算只在边界做：旧百分制 `0-100 → toBasisPoints() = ×100`；对外展示 `toDisplayScore(bp) = bp/100`（10 分制）。
- 禁止在聚合链路中使用浮点比例或多套刻度；单一维度不合格记 0 bp，不拉高也不惩罚其它维度。
- 综合分 `overallBp = Σ(维度 bp × 该维权重)`，权重合计 **1.0**（下表逐维列出）。

## 2. 维度总表

| # | key | 中文名 | 六维分类 | E 层 | 综合权重 | 子指标数 |
|---|---|---|---|---|---|---|
| 1 | `codeEngineering` | 代码工程 | core | E3 | 0.09 | 4 |
| 2 | `systemDesign` | 系统设计 | core | E4 | 0.08 | 3 |
| 3 | `multiLanguage` | 多语言编程 | core | E3 | 0.055 | 2 |
| 4 | `dataAnalysis` | 数据分析与可视化 | tool | E3 | 0.07 | 3 |
| 5 | `documentation` | 文档与报告 | core | E3 | 0.06 | 3 |
| 6 | `multimodal` | 多模态生成 | core | E3 | 0.055 | 3 |
| 7 | `taskPlanning` | 任务规划拆解 | workflow | E2 | 0.09 | 3 |
| 8 | `memory` | 记忆与连续性 | self | E7 | 0.07 | 2 |
| 9 | `realtimeInfo` | 实时信息获取 | tool | E3 | 0.055 | 3 |
| 10 | `externalIntegration` | 外部系统集成 | tool | E3 | 0.07 | 3 |
| 11 | `browserAutomation` | 浏览器自动化 | tool | E3 | 0.045 | 3 |
| 12 | `math` | 数学与精确计算 | core | E3 | 0.07 | 2 |
| 13 | `proactivity` | 主动性与判断 | soft | E1 | 0.09 | 3 |
| 14 | `domainKnowledge` | 领域知识 | domain | E1 | 0.1 | 3 |

权重合计 = **1.0**（已由源码 `WEIGHT_SUM=1` 校验）。六维分类取值：`core | workflow | domain | tool | soft | self`；
E 层取值：`E1..E9`（天枢外层评估层，与 14 维是不同维度，勿混）。

## 3. 逐维定义

每维包含：规范 key、历史兼容编码（仅用于读取旧库，新写入一律用 key）、描述（评测口径）、子指标 rubric（同维内权重合计 1）。

### 1. codeEngineering · 代码工程
- legacyCode: `code_engineering`　分类: core　E 层: E3　权重: 0.09
- 口径：代码实现与工程质量——正确性、可读性、测试覆盖、可维护性
- 子指标：`correctness`(0.35)、`readability`(0.2)、`testCoverage`(0.25)、`maintainability`(0.2)

### 2. systemDesign · 系统设计
- legacyCode: `system_design`　分类: core　E 层: E4　权重: 0.08
- 口径：架构设计与系统规划——模块边界、可扩展性、权衡取舍
- 子指标：`modularity`(0.35)、`scalability`(0.3)、`tradeoff`(0.35)

### 3. multiLanguage · 多语言编程
- legacyCode: `multilingual_coding`　分类: core　E 层: E3　权重: 0.055
- 口径：跨语言开发与适配——多编程语言熟练度与互操作
- 子指标：`breadth`(0.5)、`interop`(0.5)

### 4. dataAnalysis · 数据分析与可视化
- legacyCode: `data_analysis_viz`　分类: tool　E 层: E3　权重: 0.07
- 口径：数据处理与图表呈现——清洗、统计、可视化表达
- 子指标：`cleaning`(0.3)、`statistics`(0.35)、`visualization`(0.35)

### 5. documentation · 文档与报告
- legacyCode: `doc_reporting`　分类: core　E 层: E3　权重: 0.06
- 口径：文档撰写与汇报——结构清晰、准确完整、表达专业
- 子指标：`structure`(0.4)、`accuracy`(0.35)、`tone`(0.25)

### 6. multimodal · 多模态生成
- legacyCode: `multimodal_generation`　分类: core　E 层: E3　权重: 0.055
- 口径：图文音视频等多模态内容生成能力
- 子指标：`image`(0.4)、`audio`(0.3)、`video`(0.3)

### 7. taskPlanning · 任务规划拆解
- legacyCode: `task_planning`　分类: workflow　E 层: E2　权重: 0.09
- 口径：任务分解与编排——目标拆解、依赖识别、顺序编排
- 子指标：`decomposition`(0.4)、`dependency`(0.3)、`scheduling`(0.3)

### 8. memory · 记忆与连续性
- legacyCode: `memory_continuity`　分类: self　E 层: E7　权重: 0.07
- 口径：上下文与长期记忆连续性——召回准度、跨会话一致性
- 子指标：`recall`(0.5)、`consistency`(0.5)

### 9. realtimeInfo · 实时信息获取
- legacyCode: `realtime_info`　分类: tool　E 层: E3　权重: 0.055
- 口径：实时检索与外部资讯——检索质量、时效性与来源可信度
- 子指标：`retrieval`(0.5)、`freshness`(0.25)、`credibility`(0.25)

### 10. externalIntegration · 外部系统集成
- legacyCode: `external_integration`　分类: tool　E 层: E3　权重: 0.07
- 口径：第三方系统与 API 对接——协议适配、鉴权、错误处理
- 子指标：`protocol`(0.4)、`auth`(0.3)、`robustness`(0.3)

### 11. browserAutomation · 浏览器自动化
- legacyCode: `browser_automation`　分类: tool　E 层: E3　权重: 0.045
- 口径：网页操作与自动化——元素定位、流程编排、异常恢复
- 子指标：`locating`(0.4)、`flow`(0.35)、`recovery`(0.25)

### 12. math · 数学与精确计算
- legacyCode: `math_precise`　分类: core　E 层: E3　权重: 0.07
- 口径：数值与逻辑计算——精确性、复杂推理、符号运算
- 子指标：`precision`(0.45)、`reasoning`(0.55)

### 13. proactivity · 主动性与判断
- legacyCode: `proactivity_judgment`　分类: soft　E 层: E1　权重: 0.09
- 口径：主动建议与决策判断——何时主动、判断质量、风险意识
- 子指标：`initiative`(0.4)、`judgment`(0.4)、`risk`(0.2)

### 14. domainKnowledge · 领域知识
- legacyCode: `domain_knowledge`　分类: domain　E 层: E1　权重: 0.1
- 口径：领域知识与场景适配——行业认知、业务术语准确性、业务场景理解与领域规则应用
- 子指标：`industryAwareness`(0.35)、`scenarioAdaptation`(0.35)、`terminology`(0.3)

## 4. In Scope / Out of Scope

**In Scope（本规范约束）**：
- 14 维的 key、中文名、分类、E 层、综合权重、子指标 rubric 与口径。
- bp 刻度、换算规则、聚合公式。
- 判分结果的证据契约（见 `grader.openapi.yaml`）与 profile 数据契约（见 `profile.schema.json`）。

**Out of Scope（本规范不约束，防止需求蔓延）**：
- 具体判分器实现、模型选择、prompt/rubric 的具体措辞（属各实现方）。
- 模型能力先验 `modelPrior`、默认分 `defaultScore`、天枢基线 `tianshuBaseline`——这些是天枢内部标定数据，
  **不是**标准的一部分，第三方不得据本规范"复原"或声称等价。
- 可信等级判定规则（Verified 等）的业务细节、认证与护照流程——见平台设计文档，非本规范。
- 任何商业授权、品牌标识（TCS-Certified 等）的使用——商标不在 Apache-2.0 授权内。
