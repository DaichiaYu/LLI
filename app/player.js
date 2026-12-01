'use strict';
const $=x=>document.getElementById(x), KEY='lli.session.v1';
const blank=()=>({marks:{},flags:{},missed:[],recall:''});
let s={videoId:'0yCJMt9Mx9c',range:{start:9,end:88},cues:[],rounds:[blank()],round:0,hints:{}};
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.cues&&x.rounds&&x.rounds[x.round])s=x}catch{}
let player,ready=false,active=-1,selected=-1,segment=null,loop=false,follow=true,filter=false,showHints=true,lastSeek=0,seekTarget=null;
const R=()=>s.rounds[s.round], status=t=>$('status').textContent=t;
function importStatus(t){const el=$('importStatus');if(el)el.textContent=t;status(t)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch{status('儲存失敗，請匯出備份。')}}
function fmt(t){t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function sec(x){return x.replace(',','.').split(':').reduce((a,b)=>a*60+Number(b),0)}
function parse(raw){
 const out=[];let cue=null;
 function flush(){if(cue&&cue.text.trim()){cue.text=cue.text.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();if(cue.text)out.push(cue)}cue=null}
 for(const line of raw.replace(/^\uFEFF/,'').replace(/\r/g,'').split('\n')){
 const t=line.match(/^\s*((?:\d+:)?\d{1,2}:\d{2}(?:[.,]\d+)?)\s*-->\s*((?:\d+:)?\d{1,2}:\d{2}(?:[.,]\d+)?)/);
 if(t){flush();cue={start:sec(t[1]),end:sec(t[2]),text:''};continue}
 const m=line.match(/^\s*((?:\d+:)?\d{1,2}:\d{2}(?:[.,]\d+)?)(?:\s+(.*))?\s*$/);
 if(m){flush();cue={start:sec(m[1]),end:null,text:m[2]||''};continue}
 if(!line.trim()){if(cue&&cue.end!==null)flush();continue}
 if(cue){if(cue.end!==null&&/^\d+$/.test(line.trim()))continue;cue.text+=' '+line.trim()}
 }
 flush();out.sort((a,b)=>a.start-b.start);
 return out.filter(c=>Number.isFinite(c.start)&&c.start>=0).map((c,i,a)=>({id:'c'+i,start:c.start,end:c.end>c.start?c.end:(a[i+1]?.start>c.start?a[i+1].start:c.start+5),text:c.text}));
}
function idFrom(x){x=x.trim();if(/^[\w-]{11}$/.test(x))return x;try{const u=new URL(x),h=u.hostname.replace(/^www\./,'');const id=h==='youtu.be'?u.pathname.split('/')[1]:['youtube.com','m.youtube.com','music.youtube.com'].includes(h)?u.searchParams.get('v')||u.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{11})/)?.[1]:null;return /^[\w-]{11}$/.test(id||'')?id:null}catch{return null}}
function within(c){return c.end>s.range.start&&(s.range.end===null||c.start<s.range.end)}
function indices(){return s.cues.map((c,i)=>within(c)?i:-1).filter(i=>i>=0)}
function has(i){const id=s.cues[i].id;return R().flags[id]||Object.keys(R().marks).some(k=>k.startsWith(id+':'))}
function counts(){$('counts').textContent=Object.keys(R().marks).length+' 個字 · '+Object.keys(R().flags).length+' 段 · '+R().missed.length+' 時間點';$('roundTitle').textContent='第 '+(s.round+1)+' 輪 · 理解紀錄'}
function pressed(id,v){$(id).setAttribute('aria-pressed',String(v))}
function button(txt,cls,handler,on){const b=document.createElement('button');b.textContent=txt;b.className=cls;b.onclick=handler;if(on!==undefined)b.setAttribute('aria-pressed',String(!!on));return b}
function paint(){
 const root=$('transcript'),top=root.scrollTop;root.replaceChildren();
 for(const i of indices()){
 const c=s.cues[i];if(filter&&!has(i))continue;
 const el=document.createElement('div');el.className='cue'+(active===i?' active':'')+(selected===i?' selected':'');el.dataset.i=i;
 const jump=button(fmt(c.start),'jump',()=>playCue(i));jump.setAttribute('aria-label','重播 '+fmt(c.start));el.append(jump);
 const body=document.createElement('div');c.text.split(/\s+/).forEach((w,j)=>{if(j)body.append(' ');const key=c.id+':'+j;const b=button(w,'word',()=>{if(R().marks[key])delete R().marks[key];else R().marks[key]={cueId:c.id,tokenIndex:j,text:w};b.setAttribute('aria-pressed',String(!!R().marks[key]));save();counts();if(filter&&!has(i))paint()},R().marks[key]);body.append(b)});
 if(s.round>0&&showHints&&s.hints[c.id]){const h=document.createElement('div');h.className='hint';h.textContent=s.hints[c.id];body.append(h)}
 el.append(body);const flag=button('⚑','flag',()=>{if(R().flags[c.id])delete R().flags[c.id];else R().flags[c.id]=true;save();paint()},R().flags[c.id]);flag.setAttribute('aria-label','標記整段 '+fmt(c.start));el.append(flag);root.append(el)
 }
 if(!root.children.length){const p=document.createElement('p');p.className='empty';p.textContent=filter?'還沒有標記。':'請先匯入學習範圍內的英文字幕。';root.append(p)}
 root.scrollTop=top;counts();
}
function setFollow(v){follow=v;pressed('follow',v)}
function scrollCurrent(){const el=$('transcript').querySelector('[data-i="'+active+'"]');if(el){const root=$('transcript');root.scrollTop+=el.getBoundingClientRect().top-root.getBoundingClientRect().top-60}}
function updateActive(i){if(i===active)return;active=i;for(const e of $('transcript').querySelectorAll('.cue'))e.classList.toggle('active',Number(e.dataset.i)===i);if(follow&&!filter)scrollCurrent()}
function time(){return ready?Number(player.getCurrentTime())||0:s.range.start}
function seek(t){if(!ready)return false;lastSeek=Date.now();seekTarget=t;player.seekTo(t,true);return true}
function playCue(i){const c=s.cues[i];if(!c||!within(c))return;selected=i;paint();if(!ready){status('影片尚未就緒。');return}
 segment={start:Math.max(c.start-.12,s.range.start),end:Math.min(c.end+.12,s.range.end??Infinity)};seek(segment.start);player.playVideo();status('重播 '+fmt(c.start)+' – '+fmt(c.end)+(loop?' · 循環':' · 播完暫停'))}
function move(d){const a=indices();if(!a.length)return;const from=a.indexOf(selected>=0?selected:active);playCue(a[Math.max(0,Math.min(a.length-1,from<0?0:from+d))])}
function resetLesson(id,cues){s={videoId:id,range:{start:0,end:null},cues,rounds:[blank()],round:0,hints:{}};selected=-1;active=-1;segment=null;filter=false;pressed('filter',false);$('recall').value='';$('start').value=0;$('end').value='';save();paint()}
function canReplace(){return !s.cues.length||confirm('將取代目前教材及所有輪次紀錄。請先備份。繼續？')}
$('videoLoad').onclick=()=>{const id=idFrom($('url').value);if(!id){status('無效 YouTube 網址。');return}if(id===s.videoId){status('目前已選此影片。');return}if(!canReplace())return;resetLesson(id,[]);$('raw').value='';if(ready)player.cueVideoById(id);status('已切換影片，請匯入對應字幕。')};
function readBytes(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(new Uint8Array(reader.result));reader.onerror=()=>reject(new Error('瀏覽器無法讀取此檔案，請先儲存至「我的 iPhone」或下載項目'));reader.onabort=()=>reject(new Error('讀取已取消'));reader.readAsArrayBuffer(file)})}
function importCaptions(raw){
 const id=idFrom($('url').value);if(!id){importStatus('請先輸入有效 YouTube 網址。');return false}
 const cues=parse(raw);if(!cues.length){importStatus('找不到時間戳記字幕，原紀錄未變更。');return false}
 if(!canReplace()){importStatus('已取消，保留原紀錄。');return false}
 const old=s.videoId,range={...s.range};resetLesson(id,cues);if(id===old)s.range=range;else if(ready)player.cueVideoById(id);
 $('start').value=s.range.start;$('end').value=s.range.end??'';save();paint();$('setup').open=false;
 const chinese=cues.filter(c=>/[\u3400-\u9fff]/.test(c.text)).length>cues.length/2;
 importStatus('已匯入 '+cues.length+' 段字幕。'+(chinese?'（偵測到中文字幕，可測試播放器，但學英文請使用英文字幕。）':''));
 return true;
}
$('file').onchange=async e=>{
 const f=e.target.files?.[0];if(!f)return;
 importStatus('正在讀取 '+f.name+'（'+f.size+' bytes）…');
 try{
  if(f.size>10*1024*1024)throw new Error('字幕檔超過 10 MB');
  const bytes=await readBytes(f);
  const encoding=bytes[0]===255&&bytes[1]===254?'utf-16le':bytes[0]===254&&bytes[1]===255?'utf-16be':'utf-8';
  const raw=new TextDecoder(encoding).decode(bytes);
  const cues=parse(raw);if(!cues.length)throw new Error('找不到有效的時間戳記');
  $('raw').value=raw;
  importCaptions(raw);
 }catch(err){importStatus('讀取失敗：'+(err.message||'請重新選擇字幕檔')+'。也可以直接貼上字幕文字。')}
 finally{e.target.value=''}
};
$('import').onclick=()=>importCaptions($('raw').value);
$('range').onclick=()=>{const a=Number($('start').value),b=$('end').value===''?null:Number($('end').value);if(!Number.isFinite(a)||a<0||(b!==null&&(!Number.isFinite(b)||b<=a))){status('學習範圍無效。');return}s.range={start:a,end:b};segment=null;selected=-1;save();paint();if(ready){player.pauseVideo();seek(a)}status('已套用範圍。')};
$('play').onclick=()=>{if(!ready){status('影片尚未就緒。');return}if(player.getPlayerState()===1){player.pauseVideo();return}segment=null;if(time()<s.range.start||s.range.end!==null&&time()>=s.range.end-.1)seek(s.range.start);player.playVideo();status('連續播放')};
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('replay').onclick=()=>{const i=selected>=0?selected:active>=0?active:indices()[0];if(i!==undefined)playCue(i)};
$('loop').onclick=()=>{loop=!loop;pressed('loop',loop);if(loop&&!segment)$('replay').click()};
$('rate').onchange=()=>{if(ready){const v=Number($('rate').value);player.setPlaybackRate(v);setTimeout(()=>{if(ready)$('rate').value=String(player.getPlaybackRate())},300)}};
$('missed').onclick=()=>{const t=time();R().missed.push({start:Math.max(s.range.start,t-4),end:t});save();counts();status('已記錄 '+fmt(Math.max(s.range.start,t-4))+' – '+fmt(t))};
$('follow').onclick=()=>{setFollow(!follow);if(follow)scrollCurrent()};$('return').onclick=()=>{filter=false;pressed('filter',false);paint();setFollow(true);scrollCurrent()};$('filter').onclick=()=>{filter=!filter;pressed('filter',filter);if(filter)setFollow(false);paint()};
for(const e of ['wheel','touchmove'])$('transcript').addEventListener(e,()=>setFollow(false),{passive:true});
$('transcript').addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key))setFollow(false)});
$('recall').oninput=()=>{R().recall=$('recall').value;save()};
$('newRound').onclick=()=>{if(!confirm('保留本輪紀錄並開始下一輪？'))return;if(ready)player.pauseVideo();s.rounds.push(blank());s.round=s.rounds.length-1;$('recall').value='';segment=null;selected=-1;save();paint();status('已開始第 '+(s.round+1)+' 輪。')};
$('hints').onclick=()=>{showHints=!showHints;pressed('hints',showHints);paint()};
$('hintFile').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;const x=JSON.parse(await f.text());if(x.schema!=='lli.hints.v1'||x.videoId!==s.videoId||!x.hints||typeof x.hints!=='object')throw Error();s.hints=Object.fromEntries(s.cues.filter(c=>typeof x.hints[c.id]==='string').map(c=>[c.id,x.hints[c.id]]));save();paint();status('提示已匯入，第一輪仍隱藏。')}catch{status('提示格式錯誤或影片不符。')}finally{e.target.value=''}};
function payload(){return JSON.stringify({schema:'lli.session.v1',...s},null,2)}
$('export').onclick=()=>{const u=URL.createObjectURL(new Blob([payload()],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='lli-'+s.videoId+'-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('copy').onclick=async()=>{const msg='請比對範圍內字幕與我的自由描述及標記，診斷理解缺口；必要時追問，不要直接翻譯全文。提供針對性提示，依 schemas/handoff.md 的 lli.hints.v1 格式輸出。\n'+payload();try{await navigator.clipboard.writeText(msg);status('已複製，請貼到 AI 對話。')}catch{status('無法存取剪貼簿，請下載 JSON。')}};
window.onYouTubeIframeAPIReady=()=>{player=new YT.Player('yt',{videoId:s.videoId,playerVars:{playsinline:1,rel:0},events:{onReady:()=>{ready=true;status(s.cues.length?'影片已就緒。':'影片已就緒，請匯入字幕。')},onStateChange:e=>{$('play').textContent=e.data===1?'暫停':'播放';if(e.data===0)segment=null},onError:e=>status('YouTube 影片無法播放（'+e.data+'），請確認允許嵌入。')}})};
setInterval(()=>{if(!ready)return;const t=time();$('clock').textContent=fmt(t);if(seekTarget!==null){if(Math.abs(t-seekTarget)<.8||Date.now()-lastSeek>2500)seekTarget=null;else return}
 const i=s.cues.findIndex(c=>within(c)&&c.start<=t&&c.end>t);updateActive(i);
 if(player.getPlayerState()!==1)return;
 if(segment&&t>=segment.end-.04){if(loop)seek(segment.start);else{player.pauseVideo();segment=null;status('重播完成，已暫停。')}return}
 if(s.range.end!==null&&t>=s.range.end){player.pauseVideo();segment=null;status('學習範圍結束。')}
},100);
$('url').value='https://www.youtube.com/watch?v='+s.videoId;$('start').value=s.range.start;$('end').value=s.range.end??'';$('recall').value=R().recall;paint();if(s.cues.length)$('setup').open=false;
