'use client';
import {useState} from 'react';
import {Check,LoaderCircle} from 'lucide-react';
export default function EnquiryStatus({id,initial}:{id:string;initial:string}){
 const [status,setStatus]=useState(initial);const [saved,setSaved]=useState(initial);const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 async function save(){setBusy(true);setError('');try{const response=await fetch(`/api/admin/enquiries/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status})});const data=await response.json() as {success?:boolean;status?:string};if(!response.ok||!data.success||!data.status)throw new Error();setSaved(data.status);setStatus(data.status);}catch{setError('Status was not saved. Please try again.');}finally{setBusy(false);}}
 return <div className="inbox-status"><label htmlFor={`status-${id}`}>Status</label><select id={`status-${id}`} disabled={busy} value={status} onChange={e=>{setStatus(e.target.value);setError('');}}><option value="new">New</option><option value="reviewed">Reviewed</option><option value="archived">Archived</option></select><button type="button" className="button outline" disabled={busy||status===saved} onClick={save}>{busy?<LoaderCircle className="spin" size={14}/>:<Check size={14}/>}Save</button>{error?<p className="form-error" role="alert">{error}</p>:<span className="small-print" role="status">{saved==='new'?'New enquiry':`Saved as ${saved}`}</span>}</div>;
}
