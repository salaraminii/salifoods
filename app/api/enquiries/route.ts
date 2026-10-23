import {env,waitUntil} from 'cloudflare:workers';
import {EmailMessage} from 'cloudflare:email';
import {EnquiryError,saveEnquiry} from '../../lib/enquiries';
import {notifyOwner} from '../../lib/notify';
export const dynamic='force-dynamic';
export async function POST(request:Request){
 const response=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
 if(!request.headers.get('content-type')?.includes('application/json'))return response({error:'Unsupported content type.'},415);
 const source=request.headers.get('origin');if(source&&source!==new URL(request.url).origin)return response({error:'Invalid request origin.'},403);
 if(Number(request.headers.get('content-length')||0)>20000)return response({error:'Enquiry is too large.'},413);
 try{
  const reader=request.body?.getReader();const chunks:Uint8Array[]=[];let bytes=0;if(reader){for(;;){const next=await reader.read();if(next.done)break;bytes+=next.value.byteLength;if(bytes>20000){await reader.cancel();return response({error:'Enquiry is too large.'},413);}chunks.push(next.value);}}const joined=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){joined.set(chunk,offset);offset+=chunk.byteLength;}const text=new TextDecoder().decode(joined);
  if(!env.DB)return response({error:'Enquiry service is temporarily unavailable.'},503);
  const result=await saveEnquiry(env.DB,JSON.parse(text),request.headers.get('cf-connecting-ip')||'unknown');
  if(result.created)waitUntil(notifyOwner(env.NOTIFY,EmailMessage,result.data,result.id));
  return response({success:true,reference:result.id},201);
 }catch(error){if(error instanceof EnquiryError)return response({error:error.message},error.status);if(error instanceof SyntaxError)return response({error:'Invalid enquiry format.'},400);return response({error:'Your enquiry could not be saved. Please try again.'},503);}
}
