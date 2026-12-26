// Keep Astro's existing index and shards working for previously submitted URLs.
import {readFile,copyFile} from 'node:fs/promises'
const index = 'dist/sitemap-index.xml'
const xml = await readFile(index,'utf8')
const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
if (!entries.length) throw new Error('Empty sitemap index')
const source = entries.length === 1 && new URL(entries[0][1]).pathname === '/sitemap-0.xml'
  ? 'dist/sitemap-0.xml' : index
await copyFile(source,'dist/sitemap.xml')
