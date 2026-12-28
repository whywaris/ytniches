// Local comparison of two sets of expressions. Run with node review-test.mjs
const item={episode:'Paper-014',version:'v3',reviewer:'Sam',rights:'checked',captions:'checked',master:'Paper-014-v3.mp4'}
function accepts(row, strict){
  return ['episode','version','reviewer'].every(k=>
    (!strict || typeof row[k]==='string') && String(row[k]??'').trim()!==''
  ) && row.rights==='checked' && row.captions==='checked' &&
    row.master===row.episode+'-'+row.version+'.mp4'
}
for(const patch of [{},{reviewer:' '},{reviewer:false},{reviewer:123},{reviewer:{}},{rights:'almost checked'},{captions:null},{version:'v4'}]){
 const row={...item,...patch}
 console.log(JSON.stringify(patch),accepts(row,false),accepts(row,true))
}
