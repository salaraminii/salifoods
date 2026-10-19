import {NextResponse,type NextRequest} from 'next/server';
import {preview} from './app/lib/site-config';
export function proxy(request:NextRequest){
 const headers=new Headers(request.headers);headers.set('x-site-language',request.nextUrl.pathname.startsWith('/sv')?'sv':'en');
 const response=NextResponse.next({request:{headers}});response.headers.set('X-Content-Type-Options','nosniff');response.headers.set('Referrer-Policy','strict-origin-when-cross-origin');response.headers.set('Permissions-Policy','camera=(), microphone=(), geolocation=()');if(preview||/^\/(admin(?:\/|$)|api(?:\/|$))/.test(request.nextUrl.pathname))response.headers.set('X-Robots-Tag','noindex, nofollow');if(/^\/(admin(?:\/|$)|api(?:\/|$))/.test(request.nextUrl.pathname))response.headers.set('Cache-Control','private, no-store');return response;
}
export const config={matcher:['/((?!assets|favicon.svg).*)']};
