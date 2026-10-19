// Compatibility interface for the existing inbox; identity now comes from Access.
import {headers} from 'next/headers';
import {env} from 'cloudflare:workers';
import {verifyAccess} from './lib/access';
export async function getChatGPTUser(){return verifyAccess((await headers()).get('cf-access-jwt-assertion'),env);}
