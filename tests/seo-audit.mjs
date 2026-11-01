import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync} from 'node:fs';
import * as site from '../.sites-runtime/seo-bundle.mjs';
const {origin,preview,products,categories,EnquiryProvider}=site;
const render=(element,lang)=>renderToStaticMarkup(React.createElement(EnquiryProvider,null,React.createElement(site.Header,{lang}),element,React.createElement(site.Footer,{lang})));
const known=new Set(['/','/en','/sv','/admin']);
const pages=[];
for(const lang of ['en','sv']){
 const base=[['',site.Home,site.homeMetadata],['/catalogue',site.CataloguePage,site.catalogueMetadata],['/about',site.AboutPage,site.aboutMetadata],['/contact',site.ContactPage,site.contactMetadata],['/catalogue/dried-fruit',site.DriedFruitPage,site.driedMetadata],['/articles',site.ArticlesPage,site.articlesMetadata],['/sourcing',site.SourcingPage,site.sourcingMetadata],['/guide',site.GuidePage,site.guideMetadata],['/quote',site.QuotePage,site.quoteMetadata],['/privacy',site.PrivacyPage,site.privacyMetadata],['/image-credits',site.ImageCreditsPage,site.creditsMetadata]];
 for(const [path,Page,metadata]of base)pages.push({lang,path,Page,metadata,params:{lang}});
 for(const p of products)pages.push({lang,path:`/products/${p.id}`,Page:site.ProductPage,metadata:site.productMetadata,params:{lang,slug:p.id}});
 for(const ar of site.articles)pages.push({lang,path:`/articles/${ar.slug}`,Page:site.ArticlePage,metadata:site.articleMetadata,params:{lang,slug:ar.slug}});
 for(const c of categories)pages.push({lang,path:`/catalogue/${c.id}`,Page:site.CategoryPage,metadata:site.categoryMetadata,params:{lang,category:c.id}});
}
for(const page of pages)known.add(`/${page.lang}${page.path}`);
const titles=new Set();let linkCount=0,imageCount=0,jsonCount=0;
for(const page of pages){
 const input={params:Promise.resolve(page.params)},url=`${origin}/${page.lang}${page.path}`;
 const meta=await page.metadata(input);assert.ok(!/concentrat|koncentrat|purées?|puréer|puree|brix/i.test(JSON.stringify(meta)),`Retired range absent from metadata: ${url}`);assert.equal(meta.alternates.canonical,url);
 assert.ok(meta.title&&!titles.has(meta.title),`Unique title: ${url}`);titles.add(meta.title);
 assert.ok(meta.description?.length>40,`Description: ${url}`);
 assert.equal(meta.alternates.languages.en,`${origin}/en${page.path}`);assert.equal(meta.alternates.languages.sv,`${origin}/sv${page.path}`);assert.equal(meta.alternates.languages['x-default'],`${origin}/en${page.path}`);
 assert.equal(meta.robots.index,page.path==='/image-credits'?false:!preview);
 for(const image of meta.openGraph.images){const path=new URL(image.url).pathname;assert.ok(existsSync('public'+path.split('?')[0]),`OG image: ${url}`);}
 globalThis.__TEST_PATHNAME__=`/${page.lang}${page.path}`;const html=render(await page.Page(input),page.lang);assert.ok(!/concentrat|koncentrat|purées?|puréer|puree|brix/i.test(html),`Retired range absent from page: ${url}`);assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`One H1: ${url}`);
 for(const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)){
  const data=JSON.parse(match[1]);assert.equal(data['@context'],'https://schema.org');jsonCount++;
  if(data['@type']==='CollectionPage'){
   const expected=page.path==='/catalogue'?products:page.path==='/catalogue/dried-fruit'?products.filter(p=>p.category!=='dates'):products.filter(p=>p.category===page.params.category);
   assert.equal(data.mainEntity.numberOfItems,expected.length);assert.equal(data.mainEntity.itemListElement.length,expected.length);
  }
  if(data['@type']==='Product'){assert.equal(data.url,url);assert.ok(!data.offers&&!data.review&&!data.aggregateRating,'No fabricated commerce data');}
 }
 for(const match of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)){
  const href=match[1].replaceAll('&amp;','&');if(!href.startsWith('/')||href.startsWith('//'))continue;
  const path=new URL(href,origin).pathname;assert.ok(known.has(path)||path.startsWith('/api/')||existsSync('public'+path.split('?')[0]),`Broken internal href ${href} on ${url}`);linkCount++;
 }
 for(const match of html.matchAll(/<source\b[^>]*>/g)){assert.ok(/type="image\/avif"/.test(match[0]),`AVIF source type on ${url}`);for(const src of match[0].matchAll(/\bsrcSet="([^"]*)"/g))for(const candidate of src[1].split(',')){const path=candidate.trim().split(' ')[0];assert.ok(existsSync('public'+path.split('?')[0]),`Missing AVIF ${path}`);}}
 for(const match of html.matchAll(/<img\b[^>]*>/g)){
  assert.ok(/\balt="[^"]*"/.test(match[0]),`Missing alt on ${url}`);
  assert.ok(/\bwidth="\d+"/.test(match[0])&&/\bheight="\d+"/.test(match[0]),`Image dimensions on ${url}`);
  for(const src of match[0].matchAll(/\b(?:src|srcSet|srcset)="([^"]*)"/g))for(const candidate of src[1].split(',')){const path=candidate.trim().split(' ')[0];if(path.startsWith('/'))assert.ok(existsSync('public'+path.split('?')[0]),`Missing image ${path}`);}
  imageCount++;
 }
}
for(const entry of site.sitemap()){assert.ok(known.has(new URL(entry.url).pathname));assert.equal(entry.alternates.languages['x-default'],entry.alternates.languages.en);}
assert.ok(!site.sitemap().some(x=>/admin|api\/|image-credits/.test(x.url)));
console.log(`Full SEO audit passed: ${pages.length} bilingual pages, ${titles.size} unique titles, ${linkCount} internal links, ${imageCount} rendered images, ${jsonCount} JSON-LD blocks, ${site.sitemap().length} sitemap entries. Origin ${origin}; indexing ${!preview}.`);
