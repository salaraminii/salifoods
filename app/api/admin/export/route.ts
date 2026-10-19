import {env} from 'cloudflare:workers';
import {authorizedOwner} from '../../../lib/admin';
import {getChatGPTUser} from '../../../chatgpt-auth';
import {csvDocument} from '../../../lib/csv';
import {products} from '../../../lib/content';
export const dynamic='force-dynamic';
export async function GET(){
 const error=(message:string,status:number)=>Response.json({error:message},{status,headers:{'Cache-Control':'private, no-store'}});
 if(!await getChatGPTUser())return error('Sign in is required.',401);
 if(!await authorizedOwner())return error('Owner access is required.',403);
 if(!env.DB)return error('Inbox is temporarily unavailable.',503);
 try{
  const result=await env.DB.prepare('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 100').all<Record<string,unknown>>();
  const rows:unknown[][]=[['Reference','Date (UTC)','Status','Name','Email','Company','Country','Delivery destination','Packaging','Products','Sample requested','Language','Notes']];
  for(const row of result.results){const items=JSON.parse(String(row.items)) as {id:string;quantity:number;unit:string}[];rows.push([row.id,new Date(Number(row.created_at)).toISOString(),row.status,row.name,row.email,row.company,row.country,row.destination,row.packaging,items.map(x=>`${products.find(p=>p.id===x.id)?.name[0]||x.id}: ${x.quantity} ${x.unit}`).join('; '),row.sample?'Yes':'No',row.language,row.notes]);}
  return new Response(csvDocument(rows),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="salifoods-enquiries.csv"','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
 }catch{return error('The export could not be prepared. Please try again.',503);}
}
