'use strict';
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

function units(cues,range){const out=[];let group=[];const flush=()=>{if(!group.length)return;out.push({id:"u-"+group[0].id+"-"+group.at(-1).id,cueIds:group.map(c=>c.id),start:group[0].start,end:group.at(-1).end,text:group.map(c=>c.text).join(" ")});group=[]};for(const c of cues){if(c.end<=range.start||range.end!==null&&c.start>=range.end){flush();continue}group.push(c);if(/[.!?。！？]["'”’)]*$/.test(c.text)||group.length>=6)flush()}flush();return out}
function blank(mode="read"){return {id:"a-"+crypto.randomUUID(),mode,createdAt:new Date().toISOString(),marks:{},notes:{},meanings:{},recall:"",replays:{},missed:[],hintViews:[],answers:{}}}
function migrate(v){return {schema:"lli.session.v2",lessonId:"l-"+crypto.randomUUID(),videoId:v.videoId,range:v.range,cues:v.cues,units:units(v.cues,v.range),attempts:v.rounds.map((r,i)=>({...blank("combined"),marks:Object.fromEntries(Object.entries(r.marks||{}).map(([k,x])=>[k,{...x,kind:"unspecified"}])),recall:r.recall||"",flags:r.flags||{},missed:r.missed||[],legacy:true,hintCondition:"unknown"})),current:v.round,inlineHints:[],legacyHints:v.hints||{},quizzes:[],diagnoses:[],requests:[]}}
function validResponse(x,request){if(!x||x.schema!=="lli.response.v2"||x.requestId!==request.id||x.lessonId!==request.lessonId||x.videoId!==request.videoId)throw Error("AI 結果與目前任務不符");const source=request.session;const cueMap=new Map(source.cues.map(c=>[c.id,c]));const active=new Set(source.units.flatMap(u=>u.cueIds));for(const h of x.hints||[]){const c=cueMap.get(h.cueId);if(!c||!active.has(h.cueId)||!Number.isInteger(h.from)||!Number.isInteger(h.to)||h.from<0||h.to<h.from||h.to>=c.text.split(/\s+/).length||typeof h.gloss!=="string"||!h.gloss.trim()||h.gloss.length>80||h.detail!==undefined&&typeof h.detail!=="string")throw Error("提示位置或內容無效")}const ids=new Set();for(const q of x.quizzes||[]){if(typeof q.id!=="string"||!/^[a-zA-Z0-9_-]+$/.test(q.id)||ids.has(q.id)||!["choice","text","span"].includes(q.type)||typeof q.prompt!=="string"||!q.prompt.trim())throw Error("測驗格式無效");ids.add(q.id);if(q.type==="choice"&&(!Array.isArray(q.options)||q.options.length<2||q.options.some(o=>typeof o!=="string")))throw Error("選項格式無效");if(q.type==="span"&&typeof q.passage!=="string")throw Error("選取題缺少原文")}if(x.diagnosis!==undefined&&typeof x.diagnosis!=="string")throw Error("診斷須為文字");return x}
