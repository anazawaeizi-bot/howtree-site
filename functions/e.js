// pages.py が作る。手で直さない。来た人の動きを数える(2027-01-02)。
export async function onRequest({ request, env }) {
  const u = new URL(request.url);
  const t = u.searchParams.get("t") || "";
  if (/^(view|start|finish|aff|vs|share)$/.test(t) && env.EVENTS) {
    const clip = (v) => (v || "").slice(0, 200);
    env.EVENTS.writeDataPoint({ blobs: [t, clip(u.searchParams.get("p")), clip(u.searchParams.get("r"))], indexes: [t] });
  }
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
