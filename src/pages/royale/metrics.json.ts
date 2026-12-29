import metrics from "../../data/royale/metrics.json";

export const GET = () => new Response(JSON.stringify(metrics), {
  headers: { "Content-Type": "application/json" },
});
