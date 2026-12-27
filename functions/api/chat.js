// Disabled 2026-12-27 (JAIOS Phase 0 security audit).
//
// This endpoint previously proxied unauthenticated POSTs to Gemini with
// env.GEMINI_API_KEY in the URL query string and no rate limiting.
// Do not re-enable without: authentication, per-client rate limiting,
// payload validation/size caps, the API key sent in a header (never the
// URL), and a currently supported model.

export async function onRequestPost() {
  return new Response(
    JSON.stringify({
      error: "FEATURE_DISABLED",
      reply: "SYSTEM OFFLINE: The chat endpoint is disabled pending a security review.",
    }),
    {
      status: 503,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    },
  );
}
