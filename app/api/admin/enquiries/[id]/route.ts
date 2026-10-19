import {env} from 'cloudflare:workers';
import {z} from 'zod';
import {authorizedOwner} from '../../../../lib/admin';
import {getChatGPTUser} from '../../../../chatgpt-auth';
export const dynamic='force-dynamic';
const schema=z.object({status:z.enum(['new','reviewed','archived'])}).strict();
export async function PATCH(request:Request,{params}:{params:Promise<{id:string}>}){
 const respond=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}});
 if(!await getChatGPTUser())return respond({error:'Sign in is required.'},401);
 if(!await authorizedOwner())return respond({error:'Owner access is required.'},403);
 if(request.headers.get('origin')!==new URL(request.url).origin)return respond({error:'Invalid request origin.'},403);
 if(!request.headers.get('content-type')?.includes('application/json'))return respond({error:'Unsupported content type.'},415);
 const {id}=await params;if(!z.string().uuid().safeParse(id).success)return respond({error:'Invalid enquiry reference.'},400);
 if(!env.DB)return respond({error:'Inbox is temporarily unavailable.'},503);
 try{
  const reader=request.body?.getReader();let text='';let bytes=0;const decoder=new TextDecoder();
  if(reader)for(;;){const chunk=await reader.read();if(chunk.done)break;bytes+=chunk.value.byteLength;if(bytes>1024){await reader.cancel();return respond({error:'Request is too large.'},413);}text+=decoder.decode(chunk.value,{stream:true});}text+=decoder.decode();
  const parsed=schema.safeParse(JSON.parse(text));if(!parsed.success)return respond({error:'Choose a valid enquiry status.'},400);
  const row=await env.DB.prepare('UPDATE enquiries SET status = ? WHERE id = ? RETURNING id,status').bind(parsed.data.status,id).first<{id:string;status:string}>();
  if(!row)return respond({error:'Enquiry not found.'},404);
  return respond({success:true,status:row.status});
 }catch(error){return error instanceof SyntaxError?respond({error:'Invalid request format.'},400):respond({error:'The status could not be saved. Please try again.'},503);}
}
