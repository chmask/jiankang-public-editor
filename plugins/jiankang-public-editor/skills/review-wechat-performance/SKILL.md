---
name: review-wechat-performance
description: Use when supplied real or simulated WeChat Official Account metrics or reader feedback need cautious interpretation, comparison with a relevant baseline, and testable next-step hypotheses. Open via the exact host-provided location, never a guessed path.
---

# 传播复盘

## 执行检查

以宿主给出的当前 SKILL.md 所在目录为基准解析相对路径，包括 ../ 和 ../../。用宿主提供的完整路径或资源定位符，勿猜安装目录、把别名当目录或在工作目录查找。先完整读齐必需材料，缺失时说明限制。交付前逐项复核；用户明确限定输出时以其范围为准，不附内部检查过程。

第一句标清数据性质。模拟、假设、演练或 synthetic 数据显式标「模拟数据」或 “Synthetic data”，全程按演练解读，禁止写成实绩。来源不明写明未核实。核对窗口、分母和比率，缺分母不算率。交代不能归因的原因及单变量验证。


只分析用户提供的数据和反馈，区分模拟与实绩。每次读取 `references/metrics-and-baselines.md` 和 `references/causal-boundaries.md`，先整理数据边界，再进行解释。

## 输入边界

记录文章、发布时间、观察窗口、指标口径、流量来源、可比较历史文章和真实反馈。没有提供的字段保持未知，不虚构或补造数据、反馈、行业基线和传播因果。

## 输出顺序

```text
观察
比较
可能解释
未知
下一轮假设
验证所需数据
```

- **观察**只写实际数据、时间范围和读者反馈；
- **比较**只使用口径与窗口足够相近的基线；
- **可能解释**同时保留合理的竞争解释，不写成确定原因；
- **未知**说明当前材料不能判断什么；
- **下一轮假设**最多提出三项高价值假设，每项只改变或重点观察一个因素；
- **验证所需数据**说明下一次需要记录的指标、窗口和对照。

## 工作边界

没有足够样本、曝光分布、对照或时间窗口时，不把一次文章表现归因于标题、发布时间或某种写法。复盘服务于下一次学习，不为结果寻找事后故事，也不擅自修改原文或账号定位。
