import {z} from 'zod';
import {products} from './content';
const known=products.map(p=>p.id);
export const enquirySchema=z.object({
 id:z.string().uuid(),name:z.string().trim().min(2).max(100),email:z.string().trim().email().max(254),company:z.string().trim().min(2).max(160),country:z.string().trim().min(2).max(100),destination:z.string().trim().min(2).max(220),packaging:z.string().trim().max(200).default(''),notes:z.string().trim().max(3000).default(''),sample:z.boolean(),language:z.enum(['en','sv']),consent:z.literal(true),website:z.string().max(0),
 items:z.array(z.object({id:z.string().refine(id=>known.includes(id)),quantity:z.number().finite().positive().max(100000),unit:z.enum(['kg','tonnes'])})).min(1).max(products.length).refine(items=>new Set(items.map(x=>x.id)).size===items.length)
}).strict();
export type Enquiry=z.infer<typeof enquirySchema>;
export class EnquiryError extends Error{constructor(public status:number,message:string){super(message);}}
/** Writes only after validation; client UUID makes retries idempotent. */
export async function saveEnquiry(db:D1Database,input:unknown,clientKey:string,now=Date.now()){
 const parsed=enquirySchema.safeParse(input);
 if(!parsed.success)throw new EnquiryError(400,'Please check your enquiry details.');
 const data=parsed.data;
 const record={name:data.name,email:data.email.toLowerCase(),company:data.company,country:data.country,destination:data.destination,packaging:data.packaging,items:JSON.stringify(data.items),notes:data.notes,sample:data.sample?1:0,language:data.language};
 const matches=(row:Record<string,unknown>)=>Object.entries(record).every(([key,value])=>row[key]===value);
 const existing=await db.prepare('SELECT * FROM enquiries WHERE id = ?').bind(data.id).first<Record<string,unknown>>();
 if(existing){if(!matches(existing))throw new EnquiryError(409,'These details changed. Please start a new enquiry.');return {id:data.id,created:false,data};}
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${clientKey}|${Math.floor(now/3600000)}`));
 const hash=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
 await db.prepare('DELETE FROM rate_limits WHERE expires_at < ?').bind(now).run();
 const allowance=await db.prepare('INSERT INTO rate_limits (key,count,expires_at) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET count=count+1 WHERE count < 5 RETURNING count').bind(hash,now+3600000).first<{count:number}>();
 if(!allowance)throw new EnquiryError(429,'Too many enquiries. Please try again later.');
 const result=await db.prepare('INSERT INTO enquiries (id,created_at,name,email,company,country,destination,packaging,items,notes,sample,language,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(data.id,now,data.name,data.email.toLowerCase(),data.company,data.country,data.destination,data.packaging,JSON.stringify(data.items),data.notes,data.sample?1:0,data.language,'new').run();
 if(!result.success)throw new EnquiryError(503,'Your enquiry could not be saved. Please try again.');
 const saved=await db.prepare('SELECT * FROM enquiries WHERE id = ?').bind(data.id).first<Record<string,unknown>>();
 if(!saved)throw new EnquiryError(503,'Your enquiry could not be saved. Please try again.');
 if(!matches(saved))throw new EnquiryError(409,'These details changed. Please start a new enquiry.');
 return {id:data.id,created:(result.meta?.changes??0)>0,data};
}
