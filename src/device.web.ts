// Browser-only preview adapters. Do not import native modules here.
import {useEffect,useRef} from 'react';
type Handler=(event:any)=>void;
const listeners=new Map<string,Set<Handler>>();
const emit=(name:string,event:any={})=>listeners.get(name)?.forEach(fn=>fn(event));
export function useSpeechRecognitionEvent(name:string,handler:Handler){
 const latest=useRef(handler);latest.current=handler;
 useEffect(()=>{const fn=(e:any)=>latest.current(e);const set=listeners.get(name)??new Set();set.add(fn);listeners.set(name,set);return()=>{set.delete(fn)}},[name]);
}
const recognitionClass=()=>typeof window!=='undefined'?((window as any).SpeechRecognition||(window as any).webkitSpeechRecognition):undefined;
let recognition:any=null;
export const ExpoSpeechRecognitionModule={
 async requestPermissionsAsync(){return {granted:!!recognitionClass()}},
 start(options:any){const R=recognitionClass();if(!R){emit('error',{message:'This browser does not support speech recognition.'});return}try{
  const r=new R();recognition=r;r.lang=options.lang;r.interimResults=options.interimResults;r.continuous=options.continuous;r.maxAlternatives=options.maxAlternatives||1;
  r.onstart=()=>emit('start');r.onend=()=>{if(recognition===r)recognition=null;emit('end')};
  r.onerror=(e:any)=>emit('error',{message:e.error||'Browser speech recognition unavailable.'});
  r.onresult=(e:any)=>{for(let i=e.resultIndex;i<e.results.length;i++){const result=e.results[i];emit('result',{isFinal:result.isFinal,results:Array.from(result).map((x:any)=>({transcript:x.transcript,confidence:x.confidence}))})}};
  r.start();
 }catch(e){emit('error',{message:String(e)})}},
 stop(){recognition?.stop()},abort(){recognition?.abort()}
};
export const Speech={async stop(){if(typeof window!=='undefined')window.speechSynthesis?.cancel()},speak(text:string,options:any){try{if(!window.speechSynthesis)return options.onError?.();const msg=new SpeechSynthesisUtterance(text);msg.lang=options.language||'en-IN';msg.rate=options.rate??1;msg.onerror=options.onError;window.speechSynthesis.speak(msg)}catch{options.onError?.()}}};
export const Alert={alert(title:string,message?:string,buttons?:{text?:string;style?:string;onPress?:()=>void}[]){
 const text=[title,message].filter(Boolean).join('\n\n');const accept=buttons?.find(x=>x.style!=='cancel');if(accept){if(window.confirm(text+'\n\n'+(accept.text||'Continue')+'?'))accept.onPress?.()}else window.alert(text)
}};
const fileToData=(blob:Blob)=>new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(blob)});
export const Contacts={
 Fields:{PhoneNumbers:'phoneNumbers'},
 async requestPermissionsAsync(){return {status:typeof navigator!=='undefined'&&(navigator as any).contacts?.select?'granted':'denied'}},
 async getContactsAsync(){const selected=await (navigator as any).contacts.select(['name','tel'],{multiple:true});return {data:selected.map((c:any,i:number)=>({id:String(i),name:c.name?.[0]||'Contact',phoneNumbers:(c.tel||[]).map((number:string)=>({number}))}))}}
};
const picker=(capture:boolean,options:any)=>new Promise<any>((resolve,reject)=>{const input=document.createElement('input');input.type='file';input.accept='image/*';if(capture)input.setAttribute('capture','environment');input.style.display='none';document.body.appendChild(input);
 const finish=(value:any)=>{input.remove();resolve(value)};
 input.addEventListener('cancel',()=>finish({canceled:true,assets:[]}));
 input.addEventListener('change',async()=>{const file=input.files?.[0];if(!file)return finish({canceled:true,assets:[]});try{if(file.size>5_000_000)throw Error('Choose an image smaller than 5 MB for browser preview.');const uri=await fileToData(file);finish({canceled:false,assets:[{uri,mimeType:file.type||'image/jpeg',base64:options.base64?uri.split(',')[1]:undefined}]})}catch(e){input.remove();reject(e)}});
 input.click();
});
export const ImagePicker={async requestCameraPermissionsAsync(){return {granted:true}},launchCameraAsync:(options:any)=>picker(true,options),launchImageLibraryAsync:(options:any)=>picker(false,options)};
// Browser preview stores data URLs within the local profile instead of native files.
export const FS={documentDirectory:undefined,cacheDirectory:undefined,async copyAsync(){throw Error('Native filesystem unavailable on web')},async deleteAsync(){}};
export const SecureStore={async getItemAsync(key:string){return localStorage.getItem('preview:'+key)},async setItemAsync(key:string,value:string){localStorage.setItem('preview:'+key,value)},async deleteItemAsync(key:string){localStorage.removeItem('preview:'+key)}};
export const RecordingPresets={HIGH_QUALITY:{}};
export const AudioModule={async requestRecordingPermissionsAsync(){return {granted:!!navigator.mediaDevices?.getUserMedia}}};
export async function setAudioModeAsync(_:any){}
export function useAudioRecorder(_:any){
 const state=useRef<{media?:MediaRecorder;stream?:MediaStream;uri:string|null;chunks:Blob[]}>({uri:null,chunks:[]});
 return {get uri(){return state.current.uri},async prepareToRecordAsync(){const stream=await navigator.mediaDevices.getUserMedia({audio:true});state.current.stream=stream;try{const media=new MediaRecorder(stream);state.current.media=media;state.current.uri=null;state.current.chunks=[];media.ondataavailable=e=>{if(e.data.size)state.current.chunks.push(e.data)}}catch(e){stream.getTracks().forEach(t=>t.stop());throw e}},
 record(){state.current.media?.start()},async stop(){const r=state.current.media;if(!r||r.state==='inactive'){state.current.stream?.getTracks().forEach(t=>t.stop());return}await new Promise<void>((resolve,reject)=>{r.onstop=async()=>{try{state.current.uri=await fileToData(new Blob(state.current.chunks,{type:r.mimeType||'audio/webm'}));resolve()}catch(e){reject(e)}finally{state.current.stream?.getTracks().forEach(t=>t.stop())}};r.onerror=e=>{state.current.stream?.getTracks().forEach(t=>t.stop());reject(e)};r.stop()})}};
}
export function useAudioPlayer(_:any){
 const player=useRef<HTMLAudioElement|null>(null);
 useEffect(()=>()=>{player.current?.pause()},[]);
 return {replace(uri:string){player.current?.pause();player.current=new Audio(uri)},play(){void player.current?.play().catch(()=>{})}}
}
// Browser notifications are session-only and never promise background delivery.
const timers=new Map<string,ReturnType<typeof setTimeout>>();
export const Notifications={
 AndroidImportance:{DEFAULT:3},SchedulableTriggerInputTypes:{DATE:'date'},
 setNotificationHandler(_:any){},async setNotificationChannelAsync(..._:any[]){},
 async requestPermissionsAsync(){return {granted:typeof Notification!=='undefined'&&(Notification.permission==='granted'||await Notification.requestPermission()==='granted')}},
 async scheduleNotificationAsync(_:any){throw Error('Native background scheduling is not available in a browser. Reminder is saved locally.')},
 async cancelScheduledNotificationAsync(id:string){clearTimeout(timers.get(id));timers.delete(id)},async cancelAllScheduledNotificationsAsync(){timers.forEach(t=>clearTimeout(t));timers.clear()}
};
