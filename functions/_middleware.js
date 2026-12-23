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
  return context.next();
}
