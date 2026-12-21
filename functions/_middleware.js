// Car Bhaiya: www.carbhaiya.in ko main domain carbhaiya.in par 301 redirect karo.
// Cloudflare Pages ka _redirects domain-level redirect support nahi karta,
// isliye ye Pages Function middleware hai. Path aur query string dono bache rehte hain.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === "www.carbhaiya.in") {
    url.hostname = "carbhaiya.in";
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
}
