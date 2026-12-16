import fs from 'node:fs'
import assert from 'node:assert/strict'
const pages = ['/', '/about/', '/thank-you/', '/projects/the-madison/']
const content = new Map(pages.map(path=>[path,fs.readFileSync('dist'+path+'index.html','utf8')]))
const files = new Set()
function testAsset(asset) {
  if (!asset.startsWith('/')) return
  assert(fs.existsSync('dist'+asset),'Missing local asset '+asset)
  files.add(asset)
}
for (const [page,html] of content) {
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,page+' needs one h1')
  assert(!html.includes('\uFFFD'),page+' invalid character')
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])
  assert.equal(schema.identifier.value,'CGC1540165')
  const ids=[...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1])
  assert.equal(new Set(ids).size,ids.length,'Duplicate ID on '+page)
  for(const [,dest] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if(!/^[#/]/.test(dest))continue
    const [path,hash]=dest.split('#')
    const other=content.get(path||page)
    assert(other,page+' unknown route '+dest)
    if(hash)assert(other.includes('id="'+hash+'"'),page+' missing anchor '+dest)
  }
  for(const [,src] of html.matchAll(/(?:src|href)="(\/(?:images|_astro|fonts)\/[^"]+)"/g))testAsset(src)
  for(const [,set] of html.matchAll(/srcset="([^"]+)"/g))set.split(',').forEach(value=>testAsset(value.trim().split(' ')[0]))
  for(const [,asset] of html.matchAll(/url\(["']?(\/fonts\/[^"')]+)/g))testAsset(asset)
  assert(html.includes('22TUrdzsnr2mhUWjWGyJkhmW3yuScxiu8t') && html.includes('22TVkHTJPEPL8AxVMmPpPxFy7EJ2nBbuVK'))
  assert(!/\b(cheap|inexpensive|affordable|free|low cost|great value)\b/i.test(html.split('<body')[1]))
}
assert.equal([...content.get('/projects/the-madison/').matchAll(/data-open-photo=/g)].length,32)
assert(content.get('/thank-you/').includes('noindex'))
console.log('Verified '+pages.length+' routes and '+files.size+' local assets.')
