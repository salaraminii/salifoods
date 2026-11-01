import type {MetadataRoute} from 'next';
export const revalidate=3600;
import {categories,origin,products,productImagePath,siteUpdated} from './lib/content';
import {articles} from './lib/articles';
const imageFor=(path:string)=>{const p=products.find(x=>path===`/products/${x.id}`);return p?[`${origin}${productImagePath(p,960)}`]:undefined;};
export default function sitemap():MetadataRoute.Sitemap{const paths=['','/catalogue','/about','/contact','/sourcing','/guide','/quote','/catalogue/dried-fruit','/articles',...articles.map(a=>`/articles/${a.slug}`),...categories.map(x=>`/catalogue/${x.id}`),...products.map(x=>`/products/${x.id}`)];return ['en','sv'].flatMap(lang=>paths.map(path=>({url:`${origin}/${lang}${path}`,lastModified:siteUpdated,changeFrequency:'monthly' as const,priority:path===''?1:path.startsWith('/products')?0.7:0.8,images:imageFor(path),alternates:{languages:{en:`${origin}/en${path}`,sv:`${origin}/sv${path}`,'x-default':`${origin}/en${path}`}}})));}
