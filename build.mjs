import {build} from 'esbuild'
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
const result = await build({entryPoints:['app.js'], bundle:true, minify:true, write:false})
mkdirSync('docs',{recursive:true})
writeFileSync('docs/index.html', readFileSync('head','utf8') + result.outputFiles[0].text +
  '</script><!--\n' + readFileSync('node_modules/three/LICENSE','utf8') + '--></html>\n')
