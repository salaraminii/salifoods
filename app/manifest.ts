import type {MetadataRoute} from 'next';
import {brand} from './lib/content';
export default function manifest():MetadataRoute.Manifest{
 return {name:`${brand} – Wholesale dried fruit & Iranian dates`,short_name:brand,start_url:'/en',display:'browser',background_color:'#0c3023',theme_color:'#0c3023',icons:[{src:'/icon-192.png',sizes:'192x192',type:'image/png'},{src:'/icon-512.png',sizes:'512x512',type:'image/png'}]};
}
