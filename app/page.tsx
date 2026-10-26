import {headers} from 'next/headers';
import {redirect} from 'next/navigation';
/** Send visitors to their language: Swedish browsers get /sv, everyone else /en. */
export default async function Index(){
 const first=((await headers()).get('accept-language')||'').split(',')[0].trim().toLowerCase();
 redirect(first.startsWith('sv')?'/sv':'/en');
}
