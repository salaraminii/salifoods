// Tell Bing, Yandex, Seznam and Naver (IndexNow) that site pages changed.
// Usage: node scripts/indexnow.mjs   (run after a deploy)
const key='9f084f86c6c40116853416f0fd229fbe';
const host='salifoods.com';
const keyCheck=await fetch(`https://${host}/${key}.txt`,{headers:{'user-agent':'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)'}});
console.log(`::notice::Key file HTTP ${keyCheck.status} ${keyCheck.headers.get('content-type')} body=${(await keyCheck.text()).slice(0,60)}`);
const sitemap=await fetch(`https://${host}/sitemap.xml`).then(r=>r.text());
const urlList=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const res=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'content-type':'application/json; charset=utf-8'},body:JSON.stringify({host,key,keyLocation:`https://${host}/${key}.txt`,urlList})});
console.log(`IndexNow: ${urlList.length} URLs, HTTP ${res.status}`);
if(urlList.length<10||![200,202].includes(res.status)){console.log(`::error::IndexNow HTTP ${res.status} for ${urlList.length} URLs: ${(await res.text()).slice(0,300)}`);process.exitCode=1;}
