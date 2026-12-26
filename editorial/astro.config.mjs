import sitemap from '@astrojs/sitemap'
import {readFileSync,readdirSync} from 'node:fs'

const live = process.env.VERCEL_ENV === 'production'
if (live) {
  if (process.env.YTNICHES_PUBLISH !== 'approved') throw Error('Publication requires approval')
  for (const file of readdirSync('src/guides').filter(f=>f.endsWith('.md'))) {
    const header=readFileSync('src/guides/'+file,'utf8').split('---')[1] || ''
    if (!/^draft: false\s*$/m.test(header)) throw Error('Unreviewed guide: '+file)
  }
}
export default {
 site:'https://ytniches.com', trailingSlash:'always',
 integrations:[sitemap()],
 vite:{define:{'import.meta.env.INDEX_SITE':JSON.stringify(live)}}
}
