// The hero tray (tray-*.avif/webp) is rasterised from FruitTray separately.
// Renders the fruit illustrations in app/components/FruitArt.tsx to static SVG files in public/assets/art.
// Run after changing the illustrations: node scripts/build-art.mjs
import {createRequire} from 'node:module';
import {mkdirSync,writeFileSync,rmSync} from 'node:fs';
const require=createRequire(import.meta.url);
const {buildSync}=createRequire(require.resolve('wrangler'))('esbuild');
const out='.sites-runtime/art-bundle.mjs';
buildSync({stdin:{contents:`import {renderToStaticMarkup} from 'react-dom/server';import {createElement as h} from 'react';import {FruitTray,FamilyArt,OriginRoute,familyIds} from './app/components/FruitArt';export function render(){const files={'origin-route.svg':renderToStaticMarkup(h(OriginRoute))};for(const id of familyIds)files['family-'+id+'.svg']=renderToStaticMarkup(h(FamilyArt,{id}));return files;}`,resolveDir:'.',loader:'tsx'},bundle:true,platform:'node',format:'esm',jsx:'automatic',outfile:out,external:['react','react-dom','react-dom/*']});
const {render}=await import('../'+out);
mkdirSync('public/assets/art',{recursive:true});
for(const [name,svg] of Object.entries(render())){
 const clean=svg.replace(/ class="[^"]*"/,'').replace(/ aria-hidden="true"| focusable="false"/g,'');
 writeFileSync(`public/assets/art/${name}`,clean+'\n');
 console.log(name,clean.length,'bytes');
}
