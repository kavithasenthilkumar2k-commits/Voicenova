import {categories,pictures,genericIcon} from './catalog.ts';
import type {Picture} from './catalog.ts';
export type Contact={id:string;name:string;phone:string};
export type Explanation={original:string;simple:string;steps:string[];icons:string[];source:'local'|'server'|'ai'};
export type Routine={id:string;name:string;steps:string[];done:number[]};
export type Reminder={id:string;title:string;at:string;done:boolean;notificationId?:string;icon:string};
export type AudioEntry={id:string;uri:string;title:string;created:string};
export type Profile={complete:boolean;role:'caregiver'|'self';answers:Record<string,string>;typed:string;voice:string;phraseNotes:string;routineNotes:string;summary:string;language:string;preferences:{large:boolean;contrast:boolean;pictureFirst:boolean;slow:boolean;reduceMotion:boolean};privacy:{cloud:boolean;retainAudio:boolean};favorites:Record<string,string[]>;favoritePhrases:Record<string,string[]>;personalPictures:Picture[];phrases:string[];routines:Routine[];contacts:Contact[];reminders:Reminder[];saved:Explanation[];audio:AudioEntry[];caregiverPinSet:boolean;caregiverEnabled:boolean};
export const defaultProfile=():Profile=>({complete:false,role:'self',answers:{},typed:'',voice:'',phraseNotes:'',routineNotes:'',summary:'',language:'en-IN',preferences:{large:false,contrast:false,pictureFirst:true,slow:false,reduceMotion:true},privacy:{cloud:false,retainAudio:false},favorites:{},favoritePhrases:{},personalPictures:[],phrases:[],routines:[{id:'morning',name:'Morning routine',steps:['Wake up','Brush teeth','Wash face','Get dressed','Eat breakfast'],done:[]},{id:'evening',name:'Evening routine',steps:['Put things away','Eat dinner','Brush teeth','Get ready for bed'],done:[]}],contacts:[],reminders:[],saved:[],audio:[],caregiverPinSet:false,caregiverEnabled:true});
export const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
export const splitItems=(s:string)=>s.split(/[\n;]+/).map(x=>x.trim()).filter(Boolean);
export const sentence=(s:string)=>{let t=s.trim().replace(/\s+/g,' ');return t?t[0].toUpperCase()+t.slice(1).replace(/[.!?]+$/,'')+(t.endsWith('?')?'?':'.'):''};
export function profileSummary(p:Pick<Profile,'answers'|'typed'|'voice'|'phraseNotes'|'routineNotes'>):string {
 return [...Object.entries(p.answers).filter(([,v])=>v.trim()).map(([k,v])=>k+': '+v),p.typed.trim()&&'Typed details: '+p.typed.trim(),p.voice.trim()&&'Spoken details: '+p.voice.trim(),p.phraseNotes.trim()&&'Frequent phrases: '+p.phraseNotes.trim(),p.routineNotes.trim()&&'Routine: '+p.routineNotes.trim()].filter(Boolean).join('\n');
}
export function applyProfile(p:Profile):Profile{
 const answers={...p.answers};const notes=[p.typed,p.voice].join('\n');
 // Explicit labels can be processed without guessing. Keep all original source text.
 const tagged:Record<string,string[]>={};
 for(const line of notes.split(/[\n;]+/)){
  const m=line.match(/^\s*(preferred name|name|favourite people|favorite people|interests|frequent phrases|phrases|daily routine|routine|communication|sensory preferences)\s*:\s*(.+)$/i);
  if(m){const key=({'preferred name':'name','favourite people':'people','favorite people':'people','frequent phrases':'phrases','daily routine':'routine','sensory preferences':'sensory'} as Record<string,string>)[m[1].toLowerCase()]||m[1].toLowerCase();(tagged[key]??=[]).push(m[2].trim())}
 }
 for(const [key,values] of Object.entries(tagged))if(!answers[key]?.trim()&&values.length===1)answers[key]=values[0];
 const phrases=[...new Set([...p.phrases,...splitItems(answers.phrases||''),...splitItems(p.phraseNotes),...(tagged.phrases??[])].map(sentence).filter(Boolean))];
 const steps=[...new Set([...splitItems(answers.routine||''),...splitItems(p.routineNotes),...(tagged.routine??[])])];
 const previous=p.routines.find(r=>r.id==='personal');
 const done=steps.flatMap((step,i)=>previous?.done.some(old=>previous.steps[old]===step)?[i]:[]);
 const routines=steps.length?[...p.routines.filter(r=>r.id!=='personal'),{id:'personal',name:'My routine',steps,done}]:p.routines;
 const merged={...p,answers,phrases,routines};return {...merged,summary:profileSummary(merged)};
}
export function clarify(selected:Picture[],words:string,voice:string):string[]{
 const raw=[...selected.map(x=>x.label),words,voice].filter(x=>x.trim()).join(' ').trim();const s=raw.toLowerCase();
 if(!s)return [];
 if(/\bhome\b/.test(s))return ['I want to go home.','I want something from home.','I want to call someone at home.'];
 if(/\bwater\b/.test(s))return ['I want water.','I need my water bottle.','I want to get water.'];
 if(/\bmusic\b/.test(s))return ['I want to listen to music.','I want to play music.','I want to talk about music.'];
 if(/\b(toilet|bathroom)\b/.test(s))return ['I need the toilet.','Where is the bathroom?','Please help me get to the toilet.'];
 if(/\b(pain|hurt|sick)\b/.test(s))return ['I am in pain.','I feel sick.','I need help now.'];
 if(/^(i |please |can |where |what |could |may |do |is )/i.test(raw)&&selected.length===0)return [sentence(raw),'Please help me explain what I mean.'];
 return [sentence('I want '+raw),sentence('I need help with '+raw),sentence('I want to talk about '+raw)];
}
const replacements:Record<string,string>={'utilize':'use','commence':'start','terminate':'stop','subsequently':'then','approximately':'about','purchase':'buy','proceed':'go','ensure':'make sure','prior to':'before','following':'after','individuals':'people','assistance':'help','immediately':'now','mandatory':'required','consume':'eat','sufficient':'enough','ascertain':'check','retrieve':'get','instruction':'direction','thereafter':'then'};
export function visualWords(s:string):string[]{const low=s.toLowerCase();const items=pictures.filter(p=>p.label.length>2&&new RegExp('\\b'+p.label.toLowerCase().replace(/[.*+?^\${}()|[\]\\]/g,'\\$&')+'\\b').test(low));return [...new Set(items.map(x=>x.icon))].slice(0,6).concat(items.length?[]:[genericIcon(s)])}
export function explain(input:string):Explanation{
 let text=input.trim();for(const [a,b] of Object.entries(replacements))text=text.replace(new RegExp('\\b'+a+'\\b','gi'),b);
 const steps=text.split(/(?:[.!?]+|;|\bthen\b|\bafter that\b|\bnext\b)/i).map(x=>x.trim().replace(/^,\s*/,'')).filter(Boolean).map(sentence);
 return {original:input,simple:steps.join(' '),steps,icons:visualWords(text),source:'local'};
}
export const filterContacts=(contacts:Contact[],q:string)=>{const s=q.trim().toLowerCase(),n=s.replace(/\D/g,'');return contacts.filter(c=>!s||c.name.toLowerCase().includes(s)||(n.length>0&&c.phone.replace(/\D/g,'').includes(n)))};
export function orderedPictures(category:string,profile:Profile):Picture[]{const all=[...(categories.find(c=>c.id===category)?.items??[]),...profile.personalPictures.filter(p=>p.category===category)];const f=profile.favorites[category]??[];return [...all].sort((a,b)=>Number(f.includes(b.id))-Number(f.includes(a.id)))}
export function toggleFavorite(map:Record<string,string[]>,category:string,id:string){const old=map[category]??[];return {...map,[category]:old.includes(id)?old.filter(x=>x!==id):[...old,id]}}
export function pictureSentence(text:string,provided:Picture[]=[]):{icon:string;label:string;uri?:string}[]{
 if(provided.length)return provided.map(x=>({icon:x.icon,label:x.label,uri:x.uri}));
 const grammar:Record<string,string>={'i':'🙋','me':'🙋','my':'🙋','you':'👤','want':'💭','need':'🙏','go':'➡️','call':'☎️','something':'📦','from':'⬅️','to':'➡️','at':'📍','eat':'🍽️','drink':'🥤','get':'🤲','listen':'👂','play':'🎮','talk':'💬','help':'🤝','please':'🙏','no':'❎','yes':'✅','before':'⏮️','after':'⏭️','not':'❎','stop':'🛑','start':'▶️','finish':'✅','wait':'⏳','take':'🤲','bring':'🤲','put':'📥','wash':'🧼','brush':'🪥','read':'📖','write':'✍️','open':'📂','close':'🚪','repeat':'🔁','then':'➡️','first':'1️⃣','next':'➡️','today':'📅','tomorrow':'🗓️','there':'📍','here':'📍'};
 const tokens=text.trim().split(/\s+/).map(t=>t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'')).filter(Boolean);
 const all=[...pictures].sort((a,b)=>b.label.split(' ').length-a.label.split(' ').length);
 const result:{icon:string;label:string;uri?:string}[]=[];
 for(let i=0;i<tokens.length;){
   const remaining=tokens.slice(i).join(' ').toLowerCase();
   const pic=all.find(p=>remaining===p.label.toLowerCase()||remaining.startsWith(p.label.toLowerCase()+' '));
   if(pic){result.push({icon:pic.icon,label:tokens.slice(i,i+pic.label.split(' ').length).join(' ')});i+=pic.label.split(' ').length;continue}
   const label=tokens[i++];const icon=grammar[label.toLowerCase()];
   if(icon)result.push({icon,label});else if(!['a','an','the','is','am','are','be','of','and','it'].includes(label.toLowerCase()))result.push({icon:'💬',label});
 }
 return result.length?result:[{icon:'💬',label:text||'Message'}];
}
