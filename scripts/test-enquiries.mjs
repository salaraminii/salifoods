import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const require=createRequire(import.meta.url);
const {build}=createRequire(require.resolve('wrangler'))('esbuild');
await mkdir('.sites-runtime',{recursive:true});
await build({entryPoints:['tests/test-entry.ts'],bundle:true,platform:'node',format:'esm',outfile:'.sites-runtime/test-bundle.mjs',alias:{'cloudflare:email':new URL('../tests/test-email.mjs',import.meta.url).pathname,'cloudflare:workers':new URL('../tests/test-env.mjs',import.meta.url).pathname,'next/headers':new URL('../tests/test-headers.mjs',import.meta.url).pathname,'next/navigation':new URL('../tests/test-navigation.mjs',import.meta.url).pathname}});
const result=spawnSync(process.execPath,['tests/enquiries.mjs'],{stdio:'inherit'});
process.exitCode=result.status??1;
