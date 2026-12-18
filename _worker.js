export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/kev") {
      const feed = "https://" + "www.cisa" + ".gov/sites/default/files/feeds/known_exploited_vulnerabilities.json";
      const res = await fetch(feed, { cf: { cacheTtl: 3600 } });
      const data = await res.json();
      const recent = (data.vulnerabilities || []).slice(-5).reverse();
      return new Response(JSON.stringify({ count: data.count, items: recent }), {
        headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
