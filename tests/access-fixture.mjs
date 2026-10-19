// Synthetic credentials only; never used against production.
export const accessSettings={ACCESS_TEAM_DOMAIN:'https://test-team.cloudflareaccess.com',ACCESS_AUD:'a'.repeat(64)};
const pair=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
const jwk={...await crypto.subtle.exportKey('jwk',pair.publicKey),kid:'test-key',alg:'RS256',use:'sig'};
const encode=value=>Buffer.from(typeof value==='string'?value:JSON.stringify(value)).toString('base64url');
export async function tokenFor(email='owner@example.invalid',patch={},header={}){
 const now=Math.floor(Date.now()/1000);
 const payload={iss:accessSettings.ACCESS_TEAM_DOMAIN,aud:[accessSettings.ACCESS_AUD],iat:now-1,exp:now+300,sub:'test-subject',email,...patch};
 const message=encode({alg:'RS256',kid:'test-key',...header})+'.'+encode(payload);
 return message+'.'+Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',pair.privateKey,new TextEncoder().encode(message))).toString('base64url');
}
export const certificateFetch=async url=>{if(url!==`${accessSettings.ACCESS_TEAM_DOMAIN}/cdn-cgi/access/certs`)throw Error('Unexpected certificate endpoint');return Response.json({keys:[jwk]});};
