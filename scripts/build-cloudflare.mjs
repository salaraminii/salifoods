import {spawnSync} from 'node:child_process';
import {copyFile} from 'node:fs/promises';
const result=spawnSync(process.execPath,['node_modules/vinext/dist/cli.js','build'],{stdio:'inherit',env:{...process.env,CLOUDFLARE_CF_FETCH_ENABLED:'false',WRANGLER_SEND_METRICS:'false'}});
if(result.status!==0)process.exit(result.status??1);
await copyFile('app/lib/site-config.ts','dist/site-config.snapshot');
await copyFile('wrangler.json','dist/wrangler.snapshot.json');
