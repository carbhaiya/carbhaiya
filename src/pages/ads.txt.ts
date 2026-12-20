import settings from '../data/site-settings.json';

export function GET() {
  const publisherId = settings.adsensePublisherId.trim().replace(/^ca-/, '');
  const body = publisherId
    ? `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`
    : '# Add the AdSense Publisher ID in the admin panel to generate the ads.txt line.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
