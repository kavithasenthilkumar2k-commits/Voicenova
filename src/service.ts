import type {Explanation, Profile} from './domain.ts';
import {clarify,explain,profileSummary} from './domain.ts';
import type {Picture} from './catalog.ts';
const base=(process.env.EXPO_PUBLIC_API_URL||'').replace(/\/$/,'');
const token=process.env.EXPO_PUBLIC_DEV_TOKEN||'';
export const backendConfigured=Boolean(base);
async function post<T>(path:string,body:unknown):Promise<T>{
 if(!base)throw new Error('Backend is not configured.');
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
 try{const res=await fetch(base+path,{method:'POST',headers:{'Content-Type':'application/json',...(token?{'X-Dev-Token':token}:{})},body:JSON.stringify(body),signal:controller.signal});if(!res.ok)throw new Error('Backend request failed.');return await res.json() as T;}finally{clearTimeout(timeout)}
}
export async function processProfile(p:Profile){if(p.privacy.cloud&&base)try{return (await post<{summary:string}>('/v1/profile',{answers:p.answers,typed:p.typed,voice:p.voice,phraseNotes:p.phraseNotes,routineNotes:p.routineNotes})).summary}catch{}return profileSummary(p)}
export async function interpret(p:Profile,selected:Picture[],words:string,voice:string){if(p.privacy.cloud&&base)try{return (await post<{options:string[];source:string}>('/v1/clarify',{pictures:selected.map(x=>x.label),words,voice})).options}catch{}return clarify(selected,words,voice)}
export async function simplify(p:Profile,text:string,kind='explanation'):Promise<Explanation>{
 if(p.privacy.cloud&&base)try{const data=await post<Explanation>('/v1/explain',{text,kind});return {...data,original:text}}catch{}
 return explain(text);
}
export async function scan(p:Profile,image:string,mime:string):Promise<string>{if(!p.privacy.cloud)throw new Error('Enable external processing in Privacy before sending an image, or type the text manually.');return (await post<{text:string}>('/v1/scan',{image,mime})).text}
