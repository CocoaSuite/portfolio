import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
const source=await readFile('portfolio.js','utf8');
const data=JSON.parse(source.slice(11,source.indexOf(';\n')));
const previews={};
for (const p of data.projects) for(const file of p.images){
  const optimized=execFileSync('magick',[file,'-auto-orient','-resize','800x800>','-strip','-quality','78','webp:-'],{maxBuffer:1024*1024});
  previews[file]='data:image/webp;base64,'+optimized.toString('base64');
}
let html=await readFile('index.html','utf8');
const css=await readFile('mobile.css','utf8');
html=html.replace(/<link rel="stylesheet" href="mobile.css">|<style id="mobile-inline">[\s\S]*?<\/style>/,()=>'<style id="mobile-inline">'+css+'</style>');
html=html.replace(/<div class="slide-stage">[\s\S]*?<\/div>/,'<div class="slide-stage" id="slideStage"></div>');
html=html.replace(/<script src="portfolio.js" defer><\/script>|<script id="portfolio-inline">[\s\S]*?<\/script>/,()=>'<script id="portfolio-inline">const inlinePreviews='+JSON.stringify(previews)+';\n'+source.replace(/<\/script/gi,'<\\/script')+'</script>');
await writeFile('index.html',html);
console.log('Bundled',Object.keys(previews).length,'images;',Buffer.byteLength(html),'bytes');
