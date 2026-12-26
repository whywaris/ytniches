import sitemap from '@astrojs/sitemap'
import {readFileSync,readdirSync} from 'node:fs'

const live = process.env.VERCEL_ENV === 'production'
if (live) {
  for (const file of readdirSync('src/guides').filter(f=>f.endsWith('.md'))) {
    const header=readFileSync('src/guides/'+file,'utf8').split('---')[1] || ''
    if (!/^draft: false\s*$/m.test(header)) throw Error('Draft guide: '+file)
  }
}
export default {
 site:'https://ytniches.com', trailingSlash:'always',
 integrations:[sitemap()],
 vite:{define:{'import.meta.env.INDEX_SITE':JSON.stringify(live)}}
}
