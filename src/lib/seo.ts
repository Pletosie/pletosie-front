import type { Metadata } from 'next';
export const SITE_URL = (process.env.SITE_URL || 'https://pletosie.vercel.app').replace(/\/$/,'');
export const absoluteUrl = (path: string) => new URL(path,SITE_URL).href;
export function pageMetadata(title:string,description:string,path:string): Metadata {
 return {title,description,alternates:{canonical:absoluteUrl(path)},openGraph:{type:'website',siteName:'Pletosie',locale:'fr_BJ',title,description,url:absoluteUrl(path)},twitter:{card:'summary',title,description}};
}
export const jsonLd = (value:unknown)=>JSON.stringify(value).replace(/</g,'\\u003c');
