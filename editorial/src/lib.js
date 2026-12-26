import posts from './data.json'
export {posts}
export const topics=[...new Set(posts.map(p=>p.cat))]
export const slug=t=>t.toLowerCase().replaceAll(' ','-')
