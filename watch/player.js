'use strict';
const v=document.querySelector('video'),go=document.getElementById('start'),wide=document.getElementById('wide'),statusText=document.getElementById('msg');
let hls=null,loading=false,wants=false,started=false,recovery=0;
function setMsg(t){statusText.textContent=t}
function ready(){
 if(started)return;
 go.hidden=false;setMsg('');
}
function play(){
 wants=true;
 v.controls=true;
 go.hidden=true;
 const r=v.play();
 if(r) r.catch(e=>{if(e.name==='NotAllowedError'){wants=false;go.hidden=false;setMsg('');}});
}
go.addEventListener('click',play);
v.addEventListener('playing',()=>{started=true;go.hidden=true;v.controls=true;setMsg('')});
v.addEventListener('waiting',()=>{if(wants)setMsg('正在加载 / Loading…')});
v.addEventListener('canplay',()=>{if(!loading)setMsg('')});
v.addEventListener('ended',()=>{v.controls=false;go.hidden=false;wants=false;started=false});
function failed(){setMsg('网络连接中断 / Tap to retry');go.hidden=false;go.onclick=()=>location.reload()}
async function fetchPart(url){
 for(let i=0;i<3;i++){
  try{const r=await fetch(url);if(r.ok)return await r.arrayBuffer()}catch{}
  await new Promise(r=>setTimeout(r,400*(i+1)));
 }
 throw Error('network');
}
async function fallback(){
 if(loading)return;
 loading=true;
 const pos=v.currentTime||0;
 if(hls){hls.destroy();hls=null}
 v.removeAttribute('src');v.load();go.hidden=true;
 try{
  const list=new TextDecoder().decode(await fetchPart('film.m3u8'));
  const urls=['init.mp4',...list.split(/\r?\n/).filter(s=>/^clip\d+\.m4s$/.test(s))];
  if(urls.length!==21)throw Error('playlist');
  let next=0,done=0;const items=[];
  setMsg('正在加载 / Loading…');
  async function get(){while(next<urls.length){const i=next++;items[i]=await fetchPart(urls[i]);setMsg('正在加载 / Loading '+Math.round(100*(++done)/urls.length)+'%')}}
  await Promise.all([get(),get(),get()]);
  v.src=URL.createObjectURL(new Blob(items,{type:'video/mp4'}));
  if(pos>0)v.currentTime=pos;
  v.controls=started;
  setMsg('');
  if(wants)play();else ready();
 }catch{failed()}
}
wide.addEventListener('click',()=>{
 if(!loading&&v.paused)play();
 try{
  if(v.webkitEnterFullscreen){v.webkitEnterFullscreen();return}
  const fn=v.requestFullscreen||v.webkitRequestFullscreen;
  if(fn){const p=fn.call(v);if(p)p.catch(()=>setMsg('请横屏观看 / Rotate your phone'))}
  else setMsg('请横屏观看 / Rotate your phone')
 }catch{setMsg('请横屏观看 / Rotate your phone')}
});
v.addEventListener('error',()=>{if(!hls&&!loading) fallback()});
if(v.canPlayType('application/vnd.apple.mpegurl')){
 v.src='film.m3u8';v.controls=false;ready();
}else if(window.Hls&&Hls.isSupported()){
 hls=new Hls({maxBufferLength:18,maxMaxBufferLength:28,enableWorker:true,startFragPrefetch:true,backBufferLength:15});
 hls.on(Hls.Events.ERROR,(_,data)=>{
  if(!data.fatal||!hls)return;
  if(data.type===Hls.ErrorTypes.MEDIA_ERROR&&recovery++<1)hls.recoverMediaError();
  else fallback();
 });
 hls.on(Hls.Events.MANIFEST_PARSED,()=>{if(!wants)ready()});
 hls.loadSource('film.m3u8');hls.attachMedia(v);
 v.controls=false;ready()
}else fallback();

