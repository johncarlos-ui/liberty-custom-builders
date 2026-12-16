import { defineConfig } from 'astro/config'
export default defineConfig({
  output: 'static',
  site: 'https://www.libertycustombuilders.com',
  trailingSlash: 'always',
  build: {inlineStylesheets: 'always'},
  devToolbar: {enabled:false}
})
