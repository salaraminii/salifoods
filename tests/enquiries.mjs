import {accessSettings,tokenFor,certificateFetch} from './access-fixture.mjs';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
const sqlite=new DatabaseSync(':memory:');sqlite.exec(readFileSync('migrations/0001_initial.sql','utf8'));
let failWrites=false;let staleReads=0;
const db={
 prepare(sql){
  const bound=args=>({
   async first(){if(staleReads>0&&sql.startsWith('SELECT * FROM enquiries')){staleReads--;return null;}return sqlite.prepare(sql).get(...args)||null;},
   async all(){return {results:sqlite.prepare(sql).all(...args)};},
   async run(){if(failWrites&&sql.startsWith('INSERT INTO enquiries'))throw new Error('Database unavailable');const info=sqlite.prepare(sql).run(...args);return {success:true,meta:{changes:info.changes}};}
  });
  return {...bound([]),bind(...args){return bound(args);}};
 }
};
globalThis.__TEST_ENV__={DB:db,OWNER_EMAIL:'owner@example.invalid',...accessSettings};globalThis.fetch=certificateFetch;
const {POST,updateStatus,exportEnquiries,backupEnquiries,products}=await import('../.sites-runtime/test-bundle.mjs');
const valid=()=>({id:crypto.randomUUID(),name:'Test Buyer',email:'BUYER@example.invalid',company:'Test Food AB',country:'Sweden',destination:'Örebro 70210',packaging:'1 kg bags',notes:'TEST DATA',sample:false,consent:true,website:'',language:'en',items:[{id:'dried-mango',quantity:200,unit:'kg'}]});
let checks=0;
const submit=(data,headers={})=>POST(new Request('https://salar-foods.salar-7.chatgpt.site/api/enquiries',{method:'POST',headers:{'content-type':'application/json','origin':'https://salar-foods.salar-7.chatgpt.site','cf-connecting-ip':'192.0.2.1',...headers},body:typeof data==='string'?data:JSON.stringify(data)}));
const a=valid();let response=await submit(a);assert.equal(response.status,201);assert.equal((await response.json()).reference,a.id);assert.equal(sqlite.prepare('SELECT count(*) AS n FROM enquiries').get().n,1);checks++;
response=await submit(a);assert.equal(response.status,201);assert.equal(sqlite.prepare('SELECT count(*) AS n FROM enquiries').get().n,1);checks++;
const saved=sqlite.prepare('SELECT * FROM enquiries').get();assert.equal(saved.email,'buyer@example.invalid');assert.equal(JSON.parse(saved.items)[0].quantity,200);checks++;
for(const patch of [{consent:false},{email:'bad'},{company:''},{items:[]},{items:[{id:'unknown',quantity:1,unit:'kg'}]},{items:[{id:'dried-mango',quantity:-1,unit:'kg'}]},{items:[{id:'dried-mango',quantity:Infinity,unit:'kg'}]},{items:[{id:'dried-mango',quantity:1,unit:'lb'}]},{items:[{id:'dried-mango',quantity:1,unit:'kg'},{id:'dried-mango',quantity:1,unit:'kg'}]},{website:'bot'}]){assert.equal((await submit({...valid(),...patch})).status,400);checks++;}
for(const id of ['apple-concentrate','orange-concentrate','sour-cherry-concentrate','pomegranate-concentrate','carrot-concentrate','plum-concentrate','grape-concentrate','apple-puree','apricot-puree','peach-puree','black-plum-puree','tomato-puree']){assert.equal((await submit({...valid(),items:[{id,quantity:1,unit:'kg'}]})).status,400);checks++;}
assert.equal((await submit(valid(),{origin:'https://attacker.invalid'})).status,403);checks++;
assert.equal((await submit(valid(),{'content-type':'text/plain'})).status,415);checks++;
assert.equal((await submit('{invalid')).status,400);checks++;
assert.equal((await submit('x'.repeat(20001))).status,413);checks++;
assert.equal((await submit({...a,email:'another@example.invalid'})).status,409);checks++;
assert.equal((await submit({...a,items:[{id:'dried-mango',quantity:500,unit:'kg'}]})).status,409);checks++;
staleReads=1;assert.equal((await submit({...a,notes:'Changed after retry'},{'cf-connecting-ip':'192.0.2.4'})).status,409);assert.equal(sqlite.prepare('SELECT notes FROM enquiries WHERE id=?').get(a.id).notes,'TEST DATA');checks++;
for(let i=0;i<4;i++){assert.equal((await submit(valid())).status,201);checks++;}assert.equal((await submit(valid())).status,429);checks++;
const fullCatalogue={...valid(),items:products.map(p=>({id:p.id,quantity:1,unit:'kg'}))};assert.equal((await submit(fullCatalogue,{'cf-connecting-ip':'192.0.2.10'})).status,201);assert.equal(JSON.parse(sqlite.prepare('SELECT items FROM enquiries WHERE id=?').get(fullCatalogue.id).items).length,products.length);checks++;
const ownerHeaders={'cf-access-jwt-assertion':await tokenFor()};
const changeStatus=(id,status,origin='https://salar-foods.salar-7.chatgpt.site')=>updateStatus(new Request(`https://salar-foods.salar-7.chatgpt.site/api/admin/enquiries/${id}`,{method:'PATCH',headers:{'content-type':'application/json',origin},body:JSON.stringify({status})}),{params:Promise.resolve({id})});
globalThis.__TEST_HEADERS__={};assert.equal((await changeStatus(a.id,'reviewed')).status,401);assert.equal((await exportEnquiries()).status,401);assert.equal((await backupEnquiries()).status,401);checks++;
globalThis.__TEST_HEADERS__={'cf-access-jwt-assertion':await tokenFor('visitor@example.invalid')};assert.equal((await changeStatus(a.id,'reviewed')).status,403);assert.equal((await exportEnquiries()).status,403);assert.equal((await backupEnquiries()).status,403);checks++;
globalThis.__TEST_HEADERS__=ownerHeaders;assert.equal((await changeStatus(a.id,'reviewed','https://attacker.invalid')).status,403);checks++;
assert.equal((await changeStatus(a.id,'not-a-status')).status,400);checks++;
assert.equal((await changeStatus('bad-reference','reviewed')).status,400);checks++;
assert.equal((await changeStatus(crypto.randomUUID(),'reviewed')).status,404);checks++;
assert.equal((await changeStatus(a.id,'reviewed')).status,200);assert.equal(sqlite.prepare('SELECT status FROM enquiries WHERE id=?').get(a.id).status,'reviewed');checks++;
assert.equal((await changeStatus(a.id,'archived')).status,200);assert.equal(sqlite.prepare('SELECT status FROM enquiries WHERE id=?').get(a.id).status,'archived');checks++;
sqlite.prepare('UPDATE enquiries SET notes=? WHERE id=?').run('=1+1',a.id);
const csv=await exportEnquiries();assert.equal(csv.status,200);assert.match(csv.headers.get('content-disposition'),/attachment/);const document=await csv.text();assert.ok(document.includes("\"'=1+1\""));assert.ok(document.includes('Test Food AB'));assert.ok(document.includes('archived'));checks++;
const legacyId=crypto.randomUUID();sqlite.prepare('INSERT INTO enquiries SELECT ?,created_at,name,email,company,country,destination,packaging,?,notes,sample,language,status FROM enquiries WHERE id=?').run(legacyId,JSON.stringify([{id:'apple-concentrate',quantity:10,unit:'kg'}]),a.id);assert.equal((await changeStatus(legacyId,'reviewed')).status,200);assert.equal(JSON.parse(sqlite.prepare('SELECT items FROM enquiries WHERE id=?').get(legacyId).items)[0].id,'apple-concentrate');assert.ok((await (await exportEnquiries()).text()).includes('apple-concentrate'),'Historical enquiries retain their original item IDs');checks++;
failWrites=true;response=await submit(valid(),{'cf-connecting-ip':'192.0.2.2'});assert.equal(response.status,503);assert.ok(!(await response.json()).success);checks++;
// More than one page, equal timestamps, and retired products must round-trip intact.
for(let i=0;i<205;i++)sqlite.prepare('INSERT INTO enquiries SELECT ?,created_at,name,email,company,country,destination,packaging,items,notes,sample,language,status FROM enquiries WHERE id=?').run(crypto.randomUUID(),a.id);
const backup=await backupEnquiries();assert.equal(backup.status,200);assert.equal(backup.headers.get('cache-control'),'private, no-store');assert.match(backup.headers.get('x-robots-tag'),/noindex/);assert.match(backup.headers.get('content-disposition'),/salifoods-enquiries-backup/);checks++;
const savedBackup=await backup.json();const expectedRows=sqlite.prepare('SELECT * FROM enquiries ORDER BY created_at DESC, id DESC').all();assert.equal(savedBackup.schemaVersion,1);assert.equal(savedBackup.brand,'Sali Foods');assert.equal(savedBackup.count,expectedRows.length);assert.deepEqual(savedBackup.enquiries,expectedRows.map(row=>({...row})));assert.equal(new Set(savedBackup.enquiries.map(row=>row.id)).size,expectedRows.length);checks++;
assert.equal(JSON.parse(savedBackup.enquiries.find(row=>row.id===legacyId).items)[0].id,'apple-concentrate');checks++;
globalThis.__TEST_ENV__.DB={prepare(){return {bind(){return {async all(){return {results:[]};}};}};}};const empty=await (await backupEnquiries()).json();assert.deepEqual(empty.enquiries,[]);assert.equal(empty.count,0);checks++;
globalThis.__TEST_ENV__.DB={prepare(){throw Error('Database unavailable');}};assert.equal((await backupEnquiries()).status,503);checks++;
let reads=0;globalThis.__TEST_ENV__.DB={prepare(sql){const statement=db.prepare(sql);return {bind(...args){const bound=statement.bind(...args);return {async all(){if(++reads>1)throw Error('Interrupted');return bound.all();}};}};}};const interrupted=await backupEnquiries();await assert.rejects(interrupted.text(),/backup was interrupted/);checks++;
globalThis.__TEST_ENV__.DB=db;
{failWrites=false;staleReads=0;globalThis.__TEST_ENV__.DB=db;const sent=[];globalThis.__TEST_ENV__.NOTIFY={async send(m){sent.push(m);}};globalThis.__TEST_WAIT__=[];
const data={...valid(),name:'Åsa Ünicode',company:'Nordic Bakery AB',notes:'Line one\nLine two',items:[{id:'dried-mango',quantity:200,unit:'kg'}]};
const first=await submit(data,{'cf-connecting-ip':'192.0.2.50'});assert.equal(first.status,201);await Promise.all(globalThis.__TEST_WAIT__);
assert.equal(sent.length,1);assert.equal(sent[0].from,'enquiries@salifoods.com');assert.equal(sent[0].to,'salaramini1993@gmail.com');
const raw=sent[0].raw;assert.match(raw,/^Reply-To: =\?UTF-8\?B\?[A-Za-z0-9+/=]+\?= <buyer@example\.invalid>\r?$/mi);assert.match(raw,/^Message-ID: <[0-9a-f-]+@salifoods\.com>\r?$/m);assert.ok(!/\r?\n\r?\nLine two/.test(raw.split('\r\n\r\n')[0]));
const body=Buffer.from(raw.split('\r\n\r\n')[1].replace(/\s/g,''),'base64').toString('utf8');assert.match(body,/Åsa Ünicode/);assert.match(body,/Nordic Bakery AB/);assert.match(body,/200 kg/);assert.match(body,new RegExp(data.id));checks++;
const retry=await submit(data,{'cf-connecting-ip':'192.0.2.50'});assert.equal(retry.status,201);await Promise.all(globalThis.__TEST_WAIT__);assert.equal(sent.length,1,'retries must not send a second email');checks++;
const header={...valid(),name:'Evil\r\nBcc: x@example.invalid'};const bad=await submit(header,{'cf-connecting-ip':'192.0.2.51'});if(bad.status===201){await Promise.all(globalThis.__TEST_WAIT__);assert.ok(!/^Bcc:/m.test(sent.at(-1).raw));}checks++;
globalThis.__TEST_ENV__.NOTIFY={async send(){throw Error('Email Routing not enabled');}};const origError=console.error;console.error=()=>{};const failing=await submit(valid(),{'cf-connecting-ip':'192.0.2.52'});await Promise.all(globalThis.__TEST_WAIT__);console.error=origError;assert.equal(failing.status,201,'mail failure must not block an enquiry');checks++;
globalThis.__TEST_ENV__.NOTIFY=undefined;assert.equal((await submit(valid(),{'cf-connecting-ip':'192.0.2.53'})).status,201);checks++;}
globalThis.__TEST_ENV__.DB=undefined;assert.equal((await submit(valid(),{'cf-connecting-ip':'192.0.2.3'})).status,503);assert.equal((await backupEnquiries()).status,503);checks++;
console.log(`${checks} enquiry checks passed: persistence, validation, retry handling, rate limits, request bounds, failure reporting, owner authorization, inbox updates, CSV export and complete paginated backup, owner email notifications.`);
sqlite.close();
