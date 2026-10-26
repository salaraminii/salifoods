import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const require=createRequire(import.meta.url);
const {build}=createRequire(require.resolve('wrangler'))('esbuild');
await mkdir('.sites-runtime',{recursive:true});
await build({entryPoints:['tests/seo-entry.tsx'],bundle:true,platform:'node',format:'esm',jsx:'automatic',outfile:'.sites-runtime/seo-bundle.mjs',external:['react','react-dom','react-dom/*','lucide-react'],alias:{'next/navigation':new URL('../tests/test-navigation.mjs',import.meta.url).pathname}});
for(const script of ['tests/seo.mjs','tests/seo-audit.mjs']){const result=spawnSync(process.execPath,[script],{stdio:'inherit'});if(result.status!==0){process.exitCode=result.status??1;break;}}
