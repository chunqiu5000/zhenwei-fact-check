// 开源演示逻辑（示例数据，不联网）
// 在任意静态页面中引入后调用 runDemo(claim) 返回示例查证结果。
export function runDemo(claim) {
  return {
    claim,
    score: 42,
    verdict: "夸大",
    breakdown: { true: "活动存在", exaggerated: "并非人人免费", unconfirmed: "名额数量" },
    evidence: [],
  };
}
