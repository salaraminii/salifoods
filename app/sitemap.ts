import type {MetadataRoute} from 'next';
export const revalidate=3600;
import {categories,origin,products,siteUpdated} from './lib/content';
export default function sitemap():MetadataRoute.Sitemap{const paths=['','/catalogue','/about','/contact','/sourcing','/guide','/quote','/catalogue/dried-fruit',...categories.map(x=>`/catalogue/${x.id}`),...products.map(x=>`/products/${x.id}`)];return ['en','sv'].flatMap(lang=>paths.map(path=>({url:`${origin}/${lang}${path}`,lastModified:siteUpdated,changeFrequency:'monthly' as const,priority:path===''?1:path.startsWith('/products')?0.7:0.8,alternates:{languages:{en:`${origin}/en${path}`,sv:`${origin}/sv${path}`,'x-default':`${origin}/en${path}`}}})));}
