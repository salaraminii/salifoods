/** Validate Cloudflare Access's signed application token at the origin. */
type Settings={ACCESS_TEAM_DOMAIN?:string;ACCESS_AUD?:string};
type Identity={userId:string;displayName:string;email:string;fullName:null};
const cache=new Map<string,{until:number;keys:JsonWebKey[]}>();
function decode(part:string){return Uint8Array.from(atob(part.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));}
export async function verifyAccess(token:string|null,settings:Settings,fetcher:typeof fetch=fetch):Promise<Identity|null>{
 try{
  const team=settings.ACCESS_TEAM_DOMAIN,aud=settings.ACCESS_AUD;
  if(!team||!aud||!/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(team)||!token||token.length>16384)return null;
  const parts=token.split('.');if(parts.length!==3)return null;
  const header=JSON.parse(new TextDecoder().decode(decode(parts[0])));
  const claims=JSON.parse(new TextDecoder().decode(decode(parts[1])));
  const now=Math.floor(Date.now()/1000);
  if(header.alg!=='RS256'||typeof header.kid!=='string'||claims.iss!==team||!Number.isFinite(claims.exp)||claims.exp<=now||!Number.isFinite(claims.iat)||claims.iat>now+30||('nbf' in claims&&(!Number.isFinite(claims.nbf)||claims.nbf>now+30))||!(typeof claims.aud==='string'?claims.aud===aud:Array.isArray(claims.aud)&&claims.aud.includes(aud))||typeof claims.email!=='string'||!claims.email.includes('@')||typeof claims.sub!=='string'||!claims.sub)return null;
  let entry=cache.get(team);
  if(!entry||entry.until<=Date.now()||!entry.keys.some(k=>(k as JsonWebKey&{kid?:string}).kid===header.kid)){
   const response=await fetcher(`${team}/cdn-cgi/access/certs`,{signal:AbortSignal.timeout(5000),redirect:'error'});
   if(!response.ok)return null;
   const body=await response.json() as {keys?:JsonWebKey[]};if(!Array.isArray(body.keys)||body.keys.length>20)return null;
   entry={keys:body.keys,until:Date.now()+300000};cache.set(team,entry);
  }
  const jwk=entry.keys.find(k=>(k as JsonWebKey&{kid?:string}).kid===header.kid&&k.kty==='RSA');if(!jwk)return null;
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(parts[2]),new TextEncoder().encode(`${parts[0]}.${parts[1]}`)))return null;
  return {userId:claims.sub,displayName:claims.email,email:claims.email,fullName:null};
 }catch{return null;}
}
