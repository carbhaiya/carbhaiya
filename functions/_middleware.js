// Car Bhaiya redirects (Cloudflare Pages Function middleware):
// 1) www.carbhaiya.in ko main domain carbhaiya.in par 301 redirect karo.
//    Cloudflare Pages ka _redirects domain-level redirect support nahi karta,
//    isliye ye middleware hai. Path aur query string dono bache rehte hain.
// 2) /sitemap.xml ko asal sitemap /sitemap-index.xml par 301 redirect karo,
//    taaki purana aam address kholne par bhi sahi sitemap mile.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  let changed = false;
  if (url.hostname === "www.carbhaiya.in") {
    url.hostname = "carbhaiya.in";
    changed = true;
  }
  if (url.pathname === "/sitemap.xml") {
    url.pathname = "/sitemap-index.xml";
    changed = true;
  }
  if (changed) {
    return Response.redirect(url.toString(), 301);
  }
  const response = await context.next();
  // HTML ko Cloudflare edge par 2 minute cache karo taaki TTFB gire
  // (PageSpeed, 23 Dec 2026). Browser hamesha revalidate karega
  // (max-age=0), isliye nayi post zyada se zyada 2 minute der se
  // dikhegi; stale-while-revalidate se purana page turant milta hai
  // jab peeche fresh copy banti hai. API/admin par cache nahi.
  const isHtmlPage =
    (url.pathname.endsWith("/") || url.pathname.endsWith(".html")) &&
    !url.pathname.startsWith("/api/") &&
    !url.pathname.startsWith("/admin/");
  if (isHtmlPage && response.status === 200 && context.request.method === "GET") {
    const cached = new Response(response.body, response);
    cached.headers.set(
      "Cache-Control",
      "public, max-age=0, s-maxage=120, stale-while-revalidate=600"
    );
    return cached;
  }
  return response;
}
