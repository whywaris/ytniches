import preview from '../preview-robots.txt?raw'
export function GET({site}) {
 return new Response(import.meta.env.INDEX_SITE ?
  `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap-index.xml',site)}\n` : preview,
  {headers:{'Content-Type':'text/plain'}})
}
