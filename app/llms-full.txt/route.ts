import {llmsFull} from '../lib/llms';
export const revalidate=3600;
export function GET(){return new Response(llmsFull(),{headers:{'content-type':'text/plain; charset=utf-8','cache-control':'public, max-age=3600'}});}
