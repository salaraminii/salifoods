// Daily health check of the live website. Prints a Markdown report and exits 1 when a problem is found.
// Usage: node scripts/health-check.mjs [https://salifoods.com]
const origin=process.argv[2]||'https://salifoods.com';
const problems=[],notes=[];
const ua={'user-agent':'SaliFoodsHealthCheck/1.0 (+https://salifoods.com)'};
const get=async(url,opt={},retry=1)=>{const t=Date.now();try{const r=await fetch(url,{headers:ua,redirect:'manual',...opt});if(r.status>=500&&retry>0){await new Promise(x=>setTimeout(x,8000));return get(url,opt,retry-1);}if(r.status>=500){const b=(await r.text()).replace(/\s+/g,' ');const m=b.match(/<title>[^<]*|Error \d+|exceeded[^<.]*/g);return {r,ms:Date.now()-t,text:'',detail:(m||[b.slice(0,120)]).join(' | ')};}return {r,ms:Date.now()-t,text:opt.method==='HEAD'?'':await r.text()};}catch(e){return {r:null,ms:Date.now()-t,error:String(e)};}};

// 1. Sitemap pages
const sm=await get(`${origin}/sitemap.xml`);
if(!sm.r||sm.r.status!==200)problems.push(`sitemap.xml returned ${sm.r?.status??sm.error}`);
const pages=[...(sm.text||'').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const images=new Set([...(sm.text||'').matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m=>m[1]));
if(pages.length<50)problems.push(`Sitemap lists only ${pages.length} pages`);
const links=new Set(),slow=[];
for(const url of pages){
 const p=await get(url);
 if(!p.r||p.r.status!==200){problems.push(`${url} returned ${p.r?.status??p.error}${p.detail?` (${p.detail})`:''}`);continue;}
 if(p.ms>2500)slow.push(`${url} (${p.ms} ms)`);
 const h=p.text;
 if(!/<title>[^<]{10,}<\/title>/.test(h))problems.push(`${url}: missing title`);
 if(!h.includes(`<link rel="canonical" href="${url}"`))problems.push(`${url}: canonical missing or wrong`);
 if(!/<meta name="description" content="[^"]{40,}"/.test(h))problems.push(`${url}: missing meta description`);
 if((h.match(/<h1[\s>]/g)||[]).length!==1)problems.push(`${url}: must have exactly one H1`);
 if(/\biran(ian)?\b|iranska/i.test(h.replace(/<script[\s\S]*?<\/script>/g,'')))problems.push(`${url}: contains the word Iran`);
 if(/<script[^>]+src="https?:\/\/(?!salifoods\.com)/.test(h))problems.push(`${url}: loads a script from another domain`);
 for(const m of h.matchAll(/(?:href|src)="(\/[^"#?]*)/g))links.add(m[1]);
 for(const m of h.matchAll(/srcSet="([^"]+)"/gi))for(const c of m[1].split(','))links.add(c.trim().split(' ')[0]);
}
// 2. Internal links, images and files
for(const path of [...links].filter(x=>x.startsWith('/')&&!x.startsWith('//')&&!x.startsWith('/api/')&&!x.startsWith('/admin'))){
 const p=await get(origin+path,{method:'HEAD'});
 if(!p.r||![200,301,307,308].includes(p.r.status))problems.push(`Broken link or file: ${path} (${p.r?.status??p.error})`);
}
for(const img of images){const p=await get(img,{method:'HEAD'});if(!p.r||p.r.status!==200)problems.push(`Sitemap image missing: ${img}`);}
// 3. Files that must not be public
for(const path of ['/.env','/.git/config','/wp-login.php','/wrangler.json','/package.json','/.dev.vars','/backup.zip','/admin.php']){
 const p=await get(origin+path,{method:'HEAD'});
 if(p.r&&p.r.status===200)problems.push(`Unexpected public file: ${path}`);
}
// 4. Search engines and AI assistants
for(const path of ['/robots.txt','/llms.txt','/llms-full.txt']){const p=await get(origin+path);if(!p.r||p.r.status!==200)problems.push(`${path} returned ${p.r?.status??p.error}`);else if(path==='/robots.txt'&&/Disallow:\s*\/\s*$/m.test(p.text))problems.push('robots.txt blocks the whole site');}
for(const bot of ['Googlebot/2.1','bingbot/2.0','GPTBot/1.2','OAI-SearchBot/1.0','ClaudeBot/1.0','PerplexityBot/1.0']){
 const p=await get(`${origin}/en`,{headers:{'user-agent':`Mozilla/5.0 (compatible; ${bot})`}});
 if(!p.r||p.r.status!==200)problems.push(`${bot} cannot open the site (${p.r?.status??p.error})`);
}
// 5. HTTPS, redirects, security headers
const http=await get(origin.replace('https:','http:')+'/en');
if(!http.r||![301,302,307,308].includes(http.r.status))problems.push('HTTP does not redirect to HTTPS');
const www=await get(origin.replace('://','://www.')+'/en');
if(!www.r||![301,302,307,308].includes(www.r.status))notes.push(`www.salifoods.com returned ${www.r?.status??www.error}`);
const home=await get(`${origin}/en`);
if(home.r){for(const h of ['strict-transport-security','x-content-type-options'])if(!home.r.headers.get(h))notes.push(`Missing security header: ${h}`);}
// 6. Enquiry form API must accept only POST
const api=await get(`${origin}/api/enquiries`);
if(api.r&&api.r.status===200)problems.push('/api/enquiries answers GET with 200');

const report=[`# Sali Foods daily health check`,`Date: ${new Date().toISOString().slice(0,16).replace('T',' ')} UTC`,`Pages checked: ${pages.length}. Links and files checked: ${links.size}. Sitemap images: ${images.size}.`,'',
 problems.length?`## Problems (${problems.length})\n${problems.map(x=>`- ${x}`).join('\n')}`:'## Problems\nNone.',
 slow.length?`\n## Slow pages (> 2.5 s)\n${slow.map(x=>`- ${x}`).join('\n')}`:'',
 notes.length?`\n## Notes\n${notes.map(x=>`- ${x}`).join('\n')}`:''].join('\n');
console.log(report);
if(process.env.GITHUB_STEP_SUMMARY)(await import('node:fs')).appendFileSync(process.env.GITHUB_STEP_SUMMARY,report+'\n');
(await import('node:fs')).writeFileSync('health-report.md',report+'\n');
if(problems.length)process.exitCode=1;
