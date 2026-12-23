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
  const form=html.match(/<form [^>]*data-jobtread-web-form[^>]*>[\s\S]*?<\/form>/g)
  assert.equal(form?.length,1,page+' needs one embedded inquiry')
  assert(form[0].includes('data-key="22TUrdzsnr2mhUWjWGyJkhmW3yuScxiu8t"'))
  assert(form[0].includes('data-success-url="/thank-you/"') && form[0].includes('data-submit-button'))
  assert.equal((form[0].match(/\srequired\b/g)||[]).length,5)
  for(const field of ['contact.name','contact.custom.22NxEnHf4GV4','contact.custom.22NxEnHSJNg7','location.address','job.description','account.files','account.custom.22Pc8Uzs9KQ6']){
    assert(form[0].includes('name="'+field+'"'),page+' missing JobTread field '+field)
  }
  assert(!html.includes('Open Project Form'))
  assert(html.match(/<footer>[\s\S]*?class="warranty"[\s\S]*?<\/footer>/))
  assert(!/\b(cheap|inexpensive|affordable|free|low cost|great value)\b/i.test(html.split('<body')[1]))
}
const home=content.get('/')
const hero=home.match(/<section class="hero"[\s\S]*?<\/section>/)[0]
assert.deepEqual([...hero.matchAll(/<img src="\/images\/(.+?)\.webp"/g)].map(m=>m[1]),['coastal','cali','bath','exterior'])
assert.match(hero,/<\/h1>\s*<p>[^<]+<\/p>/)
assert.equal((home.match(/class="service-back" href="#residential"/g)||[]).length,6)
assert.equal((home.split('<body')[1].match(/CGC1540165/g)||[]).length,1)
assert.equal([...content.get('/projects/the-madison/').matchAll(/data-open-photo=/g)].length,32)
assert(content.get('/thank-you/').includes('noindex'))
console.log('Verified '+pages.length+' routes and '+files.size+' local assets.')
