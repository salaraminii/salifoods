import assert from 'node:assert/strict';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {existsSync} from 'node:fs';
import {Home,homeMetadata,productMetadata,sitemap,robots,EnquiryProvider,ProductPage,CataloguePage,CategoryPage,ProductMenu,products,productImagePath,productDetailImagePath,ImageCreditsPage,origin,preview,llmsIndex,llmsFull} from '../.sites-runtime/seo-bundle.mjs';
for(const lang of ['en','sv']){
 const credits=renderToStaticMarkup(await ImageCreditsPage({params:Promise.resolve({lang})}));
 for(const text of ['Behnam N','Ivar Leidus','CC BY 4.0','CC BY-SA 4.0','creativecommons.org','commons.wikimedia.org'])assert.ok(credits.includes(text),text);
 const meta=await homeMetadata({params:Promise.resolve({lang})});assert.equal(meta.alternates.canonical,`${origin}/${lang}`);assert.ok(meta.alternates.languages.en);assert.ok(meta.alternates.languages.sv);assert.equal(meta.robots.index,!preview);
 const html=renderToStaticMarkup(React.createElement(EnquiryProvider,null,await Home({params:Promise.resolve({lang})})));
 assert.equal((html.match(/<h1>/g)||[]).length,1);assert.ok(html.includes('application/ld+json'));assert.ok(html.includes(`/${lang}/catalogue/fig-patterns`));assert.ok(html.includes('premium-hero'));assert.ok(html.includes('/assets/cutouts/'));assert.ok(html.includes('product-traits'));
 assert.ok(html.includes(lang==='en'?'Dried fruit':'Torkad frukt'));
 assert.ok(!html.includes('catalogue-cover-art'));assert.ok(html.includes('srcSet=')||html.includes('srcset='));assert.ok(html.includes('loading="lazy"'));
 assert.ok(html.includes(lang==='sv'?'bild från vår produktkatalog':'image from our product catalogue'));
 for(const match of html.matchAll(/(?:src|srcSet)="([^"]*)"/gi)){for(const image of match[1].split(',')){const path=image.trim().split(' ')[0];if(path.startsWith('/assets/'))assert.ok(existsSync('public'+path.split('?')[0]),path);}}
 const p=await productMetadata({params:Promise.resolve({lang,slug:'dried-mango'})});assert.equal(p.alternates.canonical,`${origin}/${lang}/products/dried-mango`);
}
assert.equal(sitemap().length,94);for(const rule of robots().rules){assert.equal(rule.allow,'/');assert.deepEqual(rule.disallow,['/admin','/api/']);}assert.ok(robots().rules.some(r=>Array.isArray(r.userAgent)&&r.userAgent.includes('GPTBot')),'AI crawlers allowed');
const newIds=['piarom-dates','mazafati-dates'];
assert.equal(products.length,24);
assert.equal(products.filter(p=>p.category==='fruit-concentrates').length,0);
assert.equal(products.filter(p=>p.category==='fruit-purees').length,0);
assert.equal(products.filter(p=>p.category==='dates').length,2);
for(const product of products){
 for(const width of [240,400,640,960])assert.ok(existsSync('public'+productImagePath(product,width).split('?')[0]),`${product.id}: ${width}px cut-out image exists`);
 assert.ok(existsSync('public'+productDetailImagePath(product).split('?')[0]),`${product.id}: native detail image exists`);
}
for(const lang of ['en','sv']){
 const render=element=>renderToStaticMarkup(React.createElement(EnquiryProvider,null,element));
 const home=render(await Home({params:Promise.resolve({lang})}));
 assert.ok(home.includes('products-grid'));assert.equal((home.match(/class="product-card"/g)||[]).length,12,'Home shows 12 featured products');
 for(const p of products.filter(x=>home.includes(`/${lang}/products/${x.id}"`)))for(const tr of p.traits)assert.ok(home.includes(tr[lang==='sv'?1:0].replace('&','&amp;')),`Traits shown for ${p.id}`);
 const catalogue=render(await CataloguePage({params:Promise.resolve({lang})}));
 for(const product of products){
  const page=render(await ProductPage({params:Promise.resolve({lang,slug:product.id})}));
  assert.ok(page.includes('image-viewer'));
  assert.ok(!/wooden|träskål/i.test(page),'Product presentation avoids container wording');
  assert.ok(!page.includes('concentrate-applications'),'Only dried fruit and dates are presented');
  assert.ok(page.includes(lang==='en'?'Enlarge image of':'Förstora bild av'));
  assert.ok(page.includes(productImagePath(product,960)));
  if(product.category==='dates'){assert.ok(page.includes(`/${lang}/image-credits`));assert.ok(page.includes(lang==='en'?'illustrative image':'illustrativ bild'));}
  assert.ok(!page.includes(`src="${productDetailImagePath(product)}"`),'Detail images load only when viewer opens');
 }
 const menu=render(React.createElement(ProductMenu,{lang}));
 for(const family of ['dates']){
  assert.ok(home.includes(`/${lang}/catalogue/${family}`));
  const category=render(await CategoryPage({params:Promise.resolve({lang,category:family})}));
  for(const product of products.filter(p=>p.category==='dates'))assert.ok(category.includes(productImagePath(product,640)));
 }
 for(const id of newIds){
  const product=products.find(p=>p.id===id);assert.ok(product,id);
  const metadata=await productMetadata({params:Promise.resolve({lang,slug:id})});
  assert.equal(metadata.openGraph.images[0].url,`${origin}${productImagePath(product,960)}`);
  assert.equal(metadata.alternates.canonical,`${origin}/${lang}/products/${id}`);
  const html=render(await ProductPage({params:Promise.resolve({lang,slug:id})}));
  assert.equal((html.match(/<h1>/g)||[]).length,1);assert.ok(html.includes('application/ld+json'));
  assert.ok(html.includes(productImagePath(product,960)));
  assert.ok(catalogue.includes(`/${lang}/products/${id}`));assert.ok(menu.includes(`/${lang}/products/${id}`));
  assert.ok(sitemap().some(p=>p.url===metadata.alternates.canonical));
  for(const width of [240,400,640,960])assert.ok(existsSync('public'+productImagePath(product,width).split('?')[0]));
 }
}
console.log('English/Swedish SSR, metadata, responsive image references, structured data, sitemap and public indexing checks passed.');

const retiredProducts=['apple-concentrate','orange-concentrate','sour-cherry-concentrate','pomegranate-concentrate','carrot-concentrate','plum-concentrate','grape-concentrate','apple-puree','apricot-puree','peach-puree','black-plum-puree','tomato-puree'];
for(const lang of ['en','sv']){
 for(const slug of retiredProducts){
  await assert.rejects(ProductPage({params:Promise.resolve({lang,slug})}),/NOT_FOUND/);
  assert.deepEqual(await productMetadata({params:Promise.resolve({lang,slug})}),{});
  assert.ok(!sitemap().some(x=>x.url===`${origin}/${lang}/products/${slug}`));
 }
 for(const category of ['fruit-concentrates','fruit-purees'])await assert.rejects(CategoryPage({params:Promise.resolve({lang,category})}),/NOT_FOUND/);
}
console.log('Retired product/category routes reject access and are absent from public metadata and sitemap.');

{const idx=llmsIndex(),full=llmsFull();for(const p of products)assert.ok(idx.includes(`/en/products/${p.id}`),`llms.txt lists ${p.id}`);assert.ok(/Freeze-dried/.test(full)&&/Sun-dried/.test(full),'llms-full has drying methods');assert.ok(!/iran/i.test(idx+full),'No Iran mention');console.log(`llms.txt ${idx.length} chars, llms-full.txt ${full.length} chars.`);}

{const {articles}=await import('../.sites-runtime/seo-bundle.mjs');for(const a of articles){for(const id of [a.image,...a.products])assert.ok(products.some(p=>p.id===id),`Article ${a.slug} product ${id}`);const all=JSON.stringify(a);assert.ok(!/iran/i.test(all),`No Iran in ${a.slug}`);for(const sec of a.sections)for(const [en] of sec.paragraphs)for(const sentence of en.split(/(?<=[.?!])\s+/))assert.ok(sentence.split(/\s+/).length<=30,`Long sentence in ${a.slug}: ${sentence}`);}console.log(`${articles.length} articles checked.`);}
