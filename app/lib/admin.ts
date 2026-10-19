import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../chatgpt-auth';
export async function authorizedOwner(){const user=await getChatGPTUser();const owner=env.OWNER_EMAIL;return user&&owner&&user.email.toLowerCase()===owner.toLowerCase()?user:null;}
