// CityGlow 点击探针 — Cloudflare Worker + D1
// 非记名、只存聚合：不存 IP / UA / Cookie / 任何个人痕迹。
// 全量保留：总累计表 + 每日聚合表，不截断、不设窗口。
//
// 部署形态：Cloudflare Pages 托管静态站 + Pages Functions/Worker 同域，
// 前端同源调用 /api/hit，免 CORS。唯一主站 cityglow-minsk.pages.dev，旧 GitHub Pages 址已下线。
// 接口：
//   POST /api/hit   { "id": "min-0001" }        计数 +1（只收地点 id）
//   GET  /api/stats  Header: Authorization: Bearer <STATS_KEY>
//                返回全量热度榜 JSON（总榜 + 每日聚合）
//   GET  /       健康检查
//
// 绑定：D1 数据库 binding 名 DB；密钥环境变量 STATS_KEY（wrangler secret）。

const ALLOWED_ORIGIN = "https://cityglow-minsk.pages.dev";
const ID_RE = /^min-\d{4}$/;

// 服务端简单限速：同一 isolate 内滑动窗口，防脚本刷量。
// 注意：不记录来源身份，只数请求总量；超限直接丢弃（仍回 204，不给反馈）。
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 600; // 每分钟全站上限，正常量级远低于此
let rateHits = [];

function corsHeaders(origin) {
  const ok = origin === ALLOWED_ORIGIN;
  return {
    "Access-Control-Allow-Origin": ok ? origin : ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(origin) },
  });
}

// 明斯克日期（UTC+3，无夏令时），每日聚合按本地日切分
function minskDate(now = new Date()) {
  return new Date(now.getTime() + 3 * 3600_000).toISOString().slice(0, 10);
}

async function handleHit(request, env, origin) {
  // 来源校验：只接受同域（唯一主站 Pages 域名）请求。
  // 无 Origin 的请求（脚本直刷）直接丢弃。
  const host = new URL(request.url).host;
  const sameOrigin = origin === "https://" + host;
  if (!sameOrigin && origin !== ALLOWED_ORIGIN) return new Response(null, { status: 204, headers: corsHeaders(origin) });

  const now = Date.now();
  rateHits = rateHits.filter((t) => now - t < RATE_WINDOW_MS);
  if (rateHits.length >= RATE_MAX) return new Response(null, { status: 204, headers: corsHeaders(origin) });
  rateHits.push(now);

  let id = null;
  try {
    const body = await request.json();
    id = body && body.id;
  } catch {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }
  if (typeof id !== "string" || !ID_RE.test(id)) {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }

  const day = minskDate();
  // 两张表一次 batch：总累计 + 每日聚合，全量保留
  await env.DB.batch([
    env.DB.prepare(
      "INSERT INTO totals (id, hits) VALUES (?1, 1) " +
      "ON CONFLICT(id) DO UPDATE SET hits = hits + 1"
    ).bind(id),
    env.DB.prepare(
      "INSERT INTO daily (day, id, hits) VALUES (?1, ?2, 1) " +
      "ON CONFLICT(day, id) DO UPDATE SET hits = hits + 1"
    ).bind(day, id),
  ]);
  return new Response(null, { status: 204, headers: corsHeaders(origin) });
}

async function handleStats(request, env, origin) {
  const auth = request.headers.get("Authorization") || "";
  const key = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!env.STATS_KEY || key !== env.STATS_KEY) {
    return json({ error: "unauthorized" }, 401, origin);
  }
  const [totals, daily, meta] = await env.DB.batch([
    env.DB.prepare("SELECT id, hits FROM totals ORDER BY hits DESC"),
    env.DB.prepare("SELECT day, id, hits FROM daily ORDER BY day ASC, hits DESC"),
    env.DB.prepare(
      "SELECT (SELECT COALESCE(SUM(hits),0) FROM totals) AS total_hits, " +
      "(SELECT COUNT(*) FROM totals) AS places_hit, " +
      "(SELECT MIN(day) FROM daily) AS first_day, " +
      "(SELECT MAX(day) FROM daily) AS last_day"
    ),
  ]);
  return json({
    generated_at: new Date().toISOString(),
    meta: meta.results[0] || {},
    totals: totals.results,   // 全量总榜：[{id, hits}, ...]
    daily: daily.results,     // 全量每日聚合：[{day, id, hits}, ...]
  }, 200, origin);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if ((url.pathname === "/api/hit" || url.pathname === "/hit") && request.method === "POST") return handleHit(request, env, origin);
    if ((url.pathname === "/api/stats" || url.pathname === "/stats") && request.method === "GET") return handleStats(request, env, origin);
    if (url.pathname === "/" && request.method === "GET") return json({ ok: true, service: "cityglow-probe" }, 200, origin);
    return json({ error: "not found" }, 404, origin);
  },
};
