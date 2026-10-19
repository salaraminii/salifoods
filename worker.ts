import handler from 'vinext/server/fetch-handler';
import {verifyAccess} from './app/lib/access';
import {origin,preview} from './app/lib/site-config';
export default {
 async fetch(request:Request,env:Cloudflare.Env,ctx:ExecutionContext){
  const url=new URL(request.url);
  if(!preview&&url.origin!==origin){const target=new URL(origin);target.pathname=url.pathname;target.search=url.search;return new Response(null,{status:308,headers:{Location:target.href}});}
  const privatePath=/^\/(admin(?:\/|$)|api\/admin(?:\/|$))/.test(url.pathname);
  if(privatePath){
   const user=await verifyAccess(request.headers.get('cf-access-jwt-assertion'),env);
   if(!user||!env.OWNER_EMAIL||user.email.toLowerCase()!==env.OWNER_EMAIL.toLowerCase())return new Response('Owner access required. Sign in through the configured Cloudflare Access application.',{status:403,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'}});
  }
  const response=await handler.fetch(request,env,ctx);
  const result=new Response(response.body,response);
  if(preview||privatePath)result.headers.set('X-Robots-Tag','noindex, nofollow');
  if(privatePath)result.headers.set('Cache-Control','private, no-store');
  return result;
 }
};
