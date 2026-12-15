#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const errors = [];
const check = (ok, msg) => { if (!ok) errors.push(msg); };
try {
  const schema = JSON.parse(fs.readFileSync(path.join(ROOT, "profile.schema.json"), "utf8"));
  check(schema.$schema && schema.title === "AutProfile", "profile.schema.json 缺 $schema/title");
  const dimEnum = schema.$defs?.DimKey?.enum;
  check(Array.isArray(dimEnum) && dimEnum.length === 14, "profile.schema.json DimKey 枚举不是 14");
} catch (e) { errors.push("profile.schema.json 解析失败: " + e.message); }
const yaml = fs.readFileSync(path.join(ROOT, "grader.openapi.yaml"), "utf8");
check(/^openapi:\s*3\.0\.\d+/m.test(yaml), "grader.openapi.yaml 不是 OpenAPI 3.0.x");
check(/^\s{2}\/grade:/m.test(yaml), "grader.openapi.yaml 缺 /grade 路径");
check(!yaml.includes("\t"), "grader.openapi.yaml 含 tab 缩进");
check(/GradeInput:|GradeResult:/.test(yaml), "grader.openapi.yaml 缺 GradeInput/GradeResult schema");
const spec = fs.readFileSync(path.join(ROOT, "14-dimensions.openspec.md"), "utf8");
const rows = [...spec.matchAll(/^\| \d+ \| `([^`]+)` \| [^|]+ \| (\w+) \| (E\d) \| ([\d.]+) \| (\d+) \|$/gm)];
check(rows.length === 14, `OpenSpec 维度行数 ${rows.length} ≠ 14`);
const weightSum = rows.reduce((s, r) => s + Number(r[4]), 0);
check(Math.abs(weightSum - 1) < 1e-9, `OpenSpec 权重合计 ${weightSum} ≠ 1.0`);
for (const f of ["README.md", "14-dimensions.openspec.md", "grader.openapi.yaml", "profile.schema.json"]) {
  const text = fs.readFileSync(path.join(ROOT, f), "utf8");
  check(text.includes("SPDX-License-Identifier: Apache-2.0"), `${f} 缺 SPDX 头`);
}
if (errors.length) { console.error("❌ 校验失败:"); errors.forEach((e) => console.error("  - " + e)); process.exit(1); }
console.log("✅ 开放标准草案校验通过（14 维 / 权重 1.0 / JSON+OpenAPI 合法 / SPDX 齐备）");
