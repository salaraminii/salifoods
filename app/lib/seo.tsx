import type {Metadata} from 'next';
import {brand,origin,preview,type Lang} from './content';
import {googleSiteVerification} from './site-config';
export function seo(lang:Lang,path:string,title:string,description:string):Metadata {
 const url=`${origin}/${lang}${path}`;
 return {verification:googleSiteVerification?{google:googleSiteVerification}:undefined,title:`${title} | ${brand}`,description,metadataBase:new URL(origin),alternates:{canonical:url,languages:{en:`${origin}/en${path}`,sv:`${origin}/sv${path}`,'x-default':`${origin}/en${path}`}},robots:{index:!preview,follow:!preview},openGraph:{type:'website',title,description,url,siteName:brand,locale:lang==='sv'?'sv_SE':'en_GB',alternateLocale:[lang==='sv'?'en_GB':'sv_SE'],images:[{url:`${origin}/assets/home/fruit-border-1672.webp`,width:1672,height:940,alt:lang==='sv'?'Torkad frukt på skogsgrön bakgrund, inspirerad av Sali Foods katalog':'Dried-fruit border on a forest-green surface inspired by the Sali Foods catalogue'}]},twitter:{card:'summary_large_image',title,description,images:[`${origin}/assets/home/fruit-border-1672.webp`]}};
}
export function JsonLd({data}:{data:unknown}) {return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>;}
export function breadcrumb(lang:Lang,items:{name:string;path:string}[]) {return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,item:`${origin}/${lang}${x.path}`}))};}

export function collectionSchema(lang:Lang,path:string,name:string,items:{id:string;name:readonly [string,string]}[]) {
 const url=`${origin}/${lang}${path}`;
 return {'@context':'https://schema.org','@type':'CollectionPage','@id':`${url}#webpage`,url,name,inLanguage:lang==='sv'?'sv-SE':'en',isPartOf:{'@id':`${origin}/#website`},publisher:{'@id':`${origin}/#organization`},mainEntity:{'@type':'ItemList',numberOfItems:items.length,itemListElement:items.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name[lang==='sv'?1:0],url:`${origin}/${lang}/products/${p.id}`}))}};
}
