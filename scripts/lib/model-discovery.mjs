// Parses the response of `opencode api get /api/model` (OpenCode V2).
export function parseOpenCodeModels(output, providerId) {
  const models = Object.fromEntries(JSON.parse(output).data
    .filter((model) => model.providerID === providerId && model.type === "chat")
    .map((model) => [model.id, {
      name: model.name,
      reasoning: model.variants.some((variant) => variant.settings?.reasoningEffort),
      input: ["text", "image"].filter((kind) => model.capabilities.input.includes(kind)),
      contextWindow: model.limit.context,
      maxTokens: model.limit.output,
      // Cost is a list of pricing tiers; subscription providers report none.
      cost: {
        input: model.cost[0]?.input ?? 0,
        output: model.cost[0]?.output ?? 0,
        cacheRead: model.cost[0]?.cache?.read ?? 0,
        cacheWrite: model.cost[0]?.cache?.write ?? 0,
      },
    }]));
  if (Object.keys(models).length === 0) {
    throw new Error(`OpenCode discovery returned no models for ${providerId}`);
  }
  return models;
}
