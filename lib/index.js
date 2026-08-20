import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "恐惧缓解";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "fear_pet",
    description: "恐惧缓解：按参数返回行为纠正建议。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  return { output: { tips: ["恐惧源（雷声/烟花/陌生人）分级暴露", "配合零食（恐惧源+奖励=关联）", "别过度安慰（强化恐惧）", "给它安全角落（不强迫面对）", "严重恐惧（焦虑）就医（药物辅助）"] , note: "宠物恐惧：'脱敏+反条件'（渐进暴露+零食奖励）、别过度安慰（强化）、安全角；雷声恐惧可用压力衣。" } };
})(args),
  }));
}

export { apply, inject, name };
