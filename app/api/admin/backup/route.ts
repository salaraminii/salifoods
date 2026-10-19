import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../../chatgpt-auth';
import {authorizedOwner} from '../../../lib/admin';
import {brand} from '../../../lib/content';
export const dynamic='force-dynamic';
const privateHeaders={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'};
/** Complete, read-only, paginated backup. Raw database values are preserved for migration. */
export async function GET(){
 const error=(message:string,status:number)=>Response.json({error:message},{status,headers:privateHeaders});
 if(!await getChatGPTUser())return error('Sign in is required.',401);
 if(!await authorizedOwner())return error('Owner access is required.',403);
 const db=env.DB;if(!db)return error('Inbox is temporarily unavailable.',503);
 const cutoff=Date.now(),size=100;
 type Row=Record<string,unknown>;
 type Cursor={created:number;id:string};
 const readPage=async(cursor:Cursor|null)=>{
  const statement=cursor
   ?db.prepare('SELECT * FROM enquiries WHERE created_at <= ? AND (created_at < ? OR (created_at = ? AND id < ?)) ORDER BY created_at DESC, id DESC LIMIT 100').bind(cutoff,cursor.created,cursor.created,cursor.id)
   :db.prepare('SELECT * FROM enquiries WHERE created_at <= ? ORDER BY created_at DESC, id DESC LIMIT 100').bind(cutoff);
  return (await statement.all<Row>()).results;
 };
 let page:Row[]|null;
 try{page=await readPage(null);}catch{return error('The backup could not be prepared. Please try again.',503);}
 const encoder=new TextEncoder();let cursor:Cursor|null=null,count=0,opened=false,cancelled=false;
 const exportedAt=new Date(cutoff).toISOString();
 const stream=new ReadableStream<Uint8Array>({
  async pull(controller){
   if(cancelled)return;
   try{
    if(!opened){opened=true;controller.enqueue(encoder.encode(JSON.stringify({schemaVersion:1,brand,exportedAt}).slice(0,-1)+',"enquiries":['));return;}
    if(page===null)page=await readPage(cursor);
    if(cancelled)return;
    if(page.length){
     controller.enqueue(encoder.encode((count?',':'')+page.map(row=>JSON.stringify(row)).join(',')));
     count+=page.length;const last=page[page.length-1];cursor={created:Number(last.created_at),id:String(last.id)};
    }
    if(page.length<size){controller.enqueue(encoder.encode(`],"count":${count}}\n`));controller.close();cancelled=true;}
    page=null;
   }catch{cancelled=true;controller.error(new Error('The backup was interrupted. Please retry the download.'));}
  },
  cancel(){cancelled=true;}
 });
 return new Response(stream,{headers:{...privateHeaders,'Content-Type':'application/json; charset=utf-8','Content-Disposition':`attachment; filename="salifoods-enquiries-backup-${exportedAt.slice(0,10)}.json"`}});
}
