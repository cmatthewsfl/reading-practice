'use strict';
const letters=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const pics={
 A:[['🍎','apple'],['🐜','ant'],['✈️','airplane']], B:[['⚽','ball'],['🍌','banana']], C:[['🐈','cat'],['🚗','car']], D:[['🐕','dog'],['🦆','duck']], E:[['🥚','egg'],['🐘','elephant'],['🦅','eagle']], F:[['🐟','fish'],['🐸','frog']], G:[['🐐','goat'],['🥇','gold'],['🎸','guitar']], H:[['🎩','hat'],['🏠','house']], I:[['🦎','iguana'],['🧊','ice']], J:[['🫙','jar'],['🧃','juice']], K:[['🪁','kite'],['🔑','key']], L:[['🦁','lion'],['🍋','lemon']], M:[['🌙','moon'],['🐒','monkey']], N:[['🪺','nest'],['👃','nose']], O:[['🐙','octopus'],['🦦','otter'],['🦉','owl']], P:[['🐖','pig'],['🍕','pizza']], Q:[['👑','queen'],['❓','question']], R:[['🐇','rabbit'],['🌈','rainbow']], S:[['☀️','sun'],['🐍','snake']], T:[['🐢','turtle'],['🚂','train']], U:[['☂️','umbrella'],['⬆️','up'],['🦄','unicorn']], V:[['🚐','van'],['🎻','violin']], W:[['💧','water'],['🐋','whale']], X:[['📦','box'],['🦊','fox']], Y:[['🪀','yo-yo'],['🟨','yellow']], Z:[['🦓','zebra'],['🤐','zipper']]
};
const defaults=[
 {id:'s1',name:'Set 1',words:'a I can go in it is up'.split(' ')},
 {id:'s2',name:'Set 2',words:'and big red run not jump help look'.split(' ')},
 {id:'s3',name:'Set 3',words:'me my we see you to the said'.split(' ')},
 {id:'s4',name:'Set 4',words:'blue yellow one two three for make little'.split(' ')},
 {id:'s5',name:'Set 5',words:'away come down find funny here play where'.split(' ')}
];
const soundWords={"a":[["a","ey",1]],"I":[["I","ay"]],"can":[["c","k"],["a","ae"],["n","n"]],"go":[["g","g"],["o","ow"]],"in":[["i","ih"],["n","n"]],"it":[["i","ih"],["t","t"]],"is":[["i","ih"],["s","z",1]],"up":[["u","ah"],["p","p"]],"and":[["a","ae"],["n","n"],["d","d"]],"big":[["b","b"],["i","ih"],["g","g"]],"red":[["r","r"],["e","eh"],["d","d"]],"run":[["r","r"],["u","ah"],["n","n"]],"not":[["n","n"],["o","aa"],["t","t"]],"jump":[["j","jh"],["u","ah"],["m","m"],["p","p"]],"help":[["h","hh"],["e","eh"],["l","l"],["p","p"]],"look":[["l","l"],["oo","uh"],["k","k"]],"me":[["m","m"],["e","iy"]],"my":[["m","m"],["y","ay"]],"we":[["w","w"],["e","iy"]],"see":[["s","s"],["ee","iy"]],"you":[["y","y"],["ou","uw",1]],"to":[["t","t"],["o","uw",1]],"the":[["th","dh"],["e","ax",1]],"said":[["s","s"],["ai","eh",1],["d","d"]],"blue":[["b","b"],["l","l"],["ue","uw"]],"yellow":[["y","y"],["e","eh"],["ll","l"],["ow","ow"]],"one":[["o","w ah",1],["ne","n",1]],"two":[["tw","t",1],["o","uw",1]],"three":[["th","th"],["r","r"],["ee","iy"]],"for":[["f","f"],["or","ao r"]],"make":[["m","m"],["a","ey"],["k","k"],["e",null]],"little":[["l","l"],["i","ih"],["tt","t"],["le","ah l"]],"away":[["a","ax"],["w","w"],["ay","ey"]],"come":[["c","k"],["o","ah",1],["m","m"],["e",null]],"down":[["d","d"],["ow","aw"],["n","n"]],"find":[["f","f"],["i","ay"],["n","n"],["d","d"]],"funny":[["f","f"],["u","ah"],["nn","n"],["y","iy"]],"here":[["h","hh"],["ere","ih r"]],"play":[["p","p"],["l","l"],["ay","ey"]],"where":[["wh","w"],["ere","eh r",1]]};
const soundNotes={"a":"On its own, a can sound like its name. In a sentence it often sounds like uh.","is":"The s makes the buzzing /z/ sound here.","go":"The o says its long sound.","look":"Two o's make one sound here.","you":"The ou spells the long oo sound here.","to":"The o sounds like oo here.","the":"Th works as one sound. The e often sounds like uh.","said":"Remember the ai: here it sounds like short e.","one":"The o starts with a w sound; this is a word to remember.","two":"The w is silent; the o sounds like oo.","make":"The final e is silent and helps the a say its name.","come":"The o sounds like short u; the final e is silent.","find":"The i says its name.","where":"The ere sounds like air here.","little":"The doubled t makes one sound, and le makes the last syllable."};
function soundParts(w){return Object.prototype.hasOwnProperty.call(soundWords,w)?soundWords[w]:null}
const wordPictures={blue:'🟦',red:'🟥',yellow:'🟨',one:'●',two:'● ●',three:'● ● ●',up:'⬆️',down:'⬇️',run:'🏃',jump:'🤸',play:'🛝',look:'👀',see:'👁️',big:'🐘',little:'🐭',funny:'😂'};
const key='reading-practice-v1';
function shuffle(items,previous){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(a.length>1&&a[0]===previous)[a[0],a[1]]=[a[1],a[0]];return a}
function combine(sets,selected){return [...new Set(sets.filter(s=>selected.includes(s.id)).flatMap(s=>s.words))]}
function makeId(){return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
function mark(rows,id,kind,card,result,assisted){const next=rows.filter(r=>!(r.id===id&&r.kind===kind));const old=rows.find(r=>r.id===id&&r.kind===kind);if(!old||old.result!==result||old.assisted!==assisted)next.push({id,kind,card,result,assisted,time:new Date().toISOString()});return next}
function stats(rows,card,kind){const r=rows.filter(x=>x.card===card&&x.kind===kind);const a=r.filter(x=>!x.assisted&&!x.legacy);return {correct:a.filter(x=>x.result).length,tried:a.length,assisted:r.filter(x=>x.assisted).length,legacy:r.filter(x=>x.legacy).length}}
function reportGroups(rows,cards,kind){
 const groups={always:[],sometimes:[],never:[],untested:[]};
 for(const card of cards){const s=stats(rows,card,kind);const group=!s.tried?'untested':s.correct===s.tried?'always':s.correct===0?'never':'sometimes';const history=rows.filter(x=>x.card===card&&x.kind===kind&&!x.assisted&&!x.legacy).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time));groups[group].push({card,...s,history})}
 return groups
}
function progressByDate(rows){
 const days=new Map();
 for(const r of rows.filter(x=>!x.assisted&&!x.legacy).sort((a,b)=>Date.parse(a.time)-Date.parse(b.time))){
  const d=new Date(r.time),date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  if(!days.has(date))days.set(date,{date,name:{correct:0,tried:0,cards:new Set()},sound:{correct:0,tried:0,cards:new Set()},word:{correct:0,tried:0,cards:new Set()}});
  const bucket=days.get(date)[r.kind];bucket.tried++;bucket.correct+=Number(r.result);bucket.cards.add(r.card)
 }
 return [...days.values()].map(d=>({date:d.date,...Object.fromEntries(['name','sound','word'].map(k=>[k,{correct:d[k].correct,tried:d[k].tried,distinct:d[k].cards.size}]))}))
}
function validWord(x){return typeof x==='string'&&/^[A-Za-z][A-Za-z'-]{0,39}$/.test(x)}
function cleanWords(raw){return [...new Set(raw.split(/[\s,;]+/).filter(validWord).map(w=>w.toLowerCase()==='i'?'I':w.toLowerCase()))]}
function parseOldCSV(raw){const lines=raw.replace(/^\uFEFF/,'').trim().split(/\r?\n/);if(lines.shift()!=='Date,Letter,Name,Sound')throw Error('Choose an old alphabet CSV or a backup JSON.');let out=[];for(const line of lines){const [time,card,n,s]=line.split(',');if(!letters.includes(card)||!Number.isFinite(Date.parse(time)))continue;for(const [kind,v] of [['name',n],['sound',s]])if(v==='Correct'||v==='Not yet')out.push({id:'old-'+time+'-'+card,kind,card,result:v==='Correct',assisted:false,legacy:true,time});}return out}
function validRow(r){return r&&typeof r.id==='string'&&['name','sound','word'].includes(r.kind)&&(r.kind==='word'?validWord(r.card):letters.includes(r.card))&&typeof r.result==='boolean'&&typeof r.assisted==='boolean'&&Number.isFinite(Date.parse(r.time))}
function mergeRows(old,newRows){const m=new Map(old.map(r=>[r.id+'|'+r.kind,r]));for(const r of newRows.filter(validRow)){const k=r.id+'|'+r.kind;if(!m.has(k))m.set(k,r)}return [...m.values()].sort((a,b)=>Date.parse(a.time)-Date.parse(b.time))}
if(typeof module!=='undefined')module.exports={letters,pics,defaults,shuffle,combine,mark,stats,reportGroups,progressByDate,cleanWords,parseOldCSV,mergeRows,soundWords,soundParts};
if(typeof document!=='undefined'){
const $=id=>document.getElementById(id);
let data={records:[],custom:[],selected:['s1']};let section='letters',ld=shuffle(letters),li=0,lf=false,lround=makeId(),pictureIndex=0,letterClued=new Set(),wd=[],wi=0,wround=makeId(),mode='learn',wordClued=new Set();
function alertText(t){$('warning').textContent=t;$('warning').hidden=false}
try{const stored=JSON.parse(localStorage.getItem(key)||'null');if(stored){data={records:(stored.records||[]).filter(validRow),custom:(stored.custom||[]).filter(s=>s&&typeof s.id==='string'&&typeof s.name==='string'&&Array.isArray(s.words)&&s.words.every(validWord)),selected:Array.isArray(stored.selected)?stored.selected:['s1']}}}catch(e){alertText('Saved records could not be loaded.')}
const sets=()=>[...defaults,...data.custom];
function save(){try{localStorage.setItem(key,JSON.stringify(data))}catch(e){alertText('Browser storage unavailable; download a backup before closing.')} }
function press(el,value){el.setAttribute('aria-pressed',String(value))}
function showSection(s){section=s;$('letter-panel').hidden=s!=='letters';$('word-panel').hidden=s!=='words';press($('tab-letters'),s==='letters');press($('tab-words'),s==='words');press($('tab-report'),s==='report');if(s==='report')$('records').open=true;stopSpeech()}
let audioCtx=null, activeSound=null, soundRun=0, soundTimers=[];const soundBuffers=new Map();let activeClip=null;function stopSpeech(){soundRun++;for(const t of soundTimers)clearTimeout(t);soundTimers=[];if(activeSound){try{activeSound.stop()}catch(e){}activeSound=null}if($('sound-tiles')){for(const b of $('sound-tiles').children)b.classList.remove('sounding');$('sound-tiles').classList.remove('blended')}if($('blend-status'))$('blend-status').textContent='';if(activeClip){activeClip.pause();activeClip=null}if('speechSynthesis'in window)window.speechSynthesis.cancel()}
function speak(t){stopSpeech();if(window.WORD_AUDIO?.[t]){const clip=new Audio(window.WORD_AUDIO[t]);activeClip=clip;clip.play().catch(()=>{if(activeClip===clip){activeClip=null;speakDevice(t)}});return}speakDevice(t)}function speakDevice(t){try{if(!('speechSynthesis'in window))throw Error();stopSpeech();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.8;u.onerror=()=>alertText('Audio could not play. Check that a speech voice is enabled on your phone.');speechSynthesis.speak(u)}catch(e){alertText('Speech audio is not available in this browser.')}}

function getAudioContext(){if(!audioCtx){const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('Sound playback is unavailable.');audioCtx=new C()}return audioCtx}
async function decodeSound(uri,ctx){if(soundBuffers.has(uri))return soundBuffers.get(uri);const bytes=Uint8Array.from(atob(uri.split(',')[1]),c=>c.charCodeAt(0));const sound=await ctx.decodeAudioData(bytes.buffer);soundBuffers.set(uri,sound);return sound}
function scheduleSound(fn,delay,token){soundTimers.push(setTimeout(()=>{if(token===soundRun)fn()},Math.max(0,delay)))}
function setHighlight(i){const tiles=$('sound-tiles');tiles.classList.remove('blended');[...tiles.children].forEach((b,j)=>b.classList.toggle('sounding',i===j))}
async function playSounds(w,parts,indices,blend){
 stopSpeech();const token=soundRun;
 try{
  const ctx=getAudioContext();await ctx.resume();
  const clips=await Promise.all(indices.map(i=>{const p=parts[i][1];if(!p)return null;const uri=window.PHONEME_AUDIO?.[p];if(!uri)throw Error('Sound clip unavailable.');return decodeSound(uri,ctx)}));
  if(token!==soundRun)return;
  if(!blend&&!clips[0]){setHighlight(indices[0]);$('blend-status').textContent='Silent letter';return}
  const whole=blend&&window.WORD_AUDIO?.[w]?await decodeSound(window.WORD_AUDIO[w],ctx):null;
  if(token!==soundRun)return;
  const rate=ctx.sampleRate, timeline=[];let cursor=.04;
  for(let j=0;j<clips.length;j++){const clip=clips[j];timeline.push({i:indices[j],offset:cursor,clip});cursor+=(clip?clip.duration:.23)+(blend?.12:0)}
  if(whole){cursor+=.12;timeline.push({i:-1,offset:cursor,clip:whole});cursor+=whole.duration}else if(blend){cursor+=.15}
  const combined=ctx.createBuffer(1,Math.ceil(rate*(cursor+.05)),rate), out=combined.getChannelData(0);
  for(const t of timeline){if(!t.clip)continue;const s=t.clip.getChannelData(0),from=Math.round(rate*t.offset);out.set(s,from)}
  const source=ctx.createBufferSource();source.buffer=combined;source.connect(ctx.destination);activeSound=source;source.start();
  for(const t of timeline)scheduleSound(()=>{if(t.i<0){setHighlight(-1);$('sound-tiles').classList.add('blended');$('blend-status').textContent='Blend it: '+w}else{setHighlight(t.i);$('blend-status').textContent=t.clip?'': 'Silent letter'}},t.offset*1000,token);
  source.onended=()=>{if(token!==soundRun)return;activeSound=null;if(blend){setHighlight(-1);$('sound-tiles').classList.add('blended');$('blend-status').textContent='Now say: '+w;if(!whole)speakDevice(w)}else{setHighlight(-1);$('blend-status').textContent=''}};
 }catch(e){if(token===soundRun){$('blend-status').textContent='Sound playback unavailable. Try Hear whole word.';alertText('Letter sound audio could not play in this browser.')}}}
function paintSounds(w){
 const parts=soundParts(w);const learn=mode==='learn'&&Boolean(w);
 const tiles=$('sound-tiles');tiles.replaceChildren();tiles.classList.remove('blended');
 $('word-text').hidden=learn&&!!parts;
 tiles.hidden=!learn||!parts;
 $('blend-word').hidden=!learn||!parts;
 $('sound-note').hidden=!learn;
 $('sound-note').textContent=learn?(parts?(soundNotes[w]||'Tap the sounds, then blend them together.'): 'Whole-word audio is available. Individual sounds have not been mapped for this word yet.'):'';
 $('blend-status').textContent='';
 if(learn&&parts){
  for(let i=0;i<parts.length;i++){
   const [grapheme,phone,tricky]=parts[i], b=document.createElement('button');
   b.type='button';b.textContent=grapheme;b.classList.toggle('tricky',!!tricky||!phone);
   b.setAttribute('aria-label',phone?'Hear sound for '+grapheme:'Silent '+grapheme);
   b.onclick=()=>playSounds(w,parts,[i],false);tiles.append(b);
  }
 }
}
$('blend-word').onclick=()=>{const w=wd[wi],parts=soundParts(w);if(parts)playSounds(w,parts,parts.map((_,i)=>i),true)};

function paintButtons(kind,id){const r=data.records.find(x=>x.id===id&&x.kind===kind);press($(kind+'-yes'),r?.result===true);press($(kind+'-no'),r?.result===false)}
const lid=()=>lround+'-'+ld[li];const wid=()=>wround+'-'+wd[wi];
function paintLetter(){const l=ld[li];$('upper').textContent=l;$('lower').textContent=l.toLowerCase();$('letter-progress').textContent=(li+1)+' / '+ld.length;$('letter-front').hidden=lf;$('letter-picture').hidden=!lf;$('letter-picture').textContent=pics[l][pictureIndex][0];$('picture-actions').hidden=!lf;$('flip-label').textContent=lf?'Tap for letter':'Tap for picture';$('letter-card').setAttribute('aria-label',lf?'Picture clue; tap to show letter':'Flip '+l+' '+l.toLowerCase()+' for picture');$('letter-back').disabled=li===0;$('letter-next').textContent=li===25?'New round':'Next letter';for(const k of ['name','sound'])paintButtons(k,lid());const got=data.records.filter(r=>r.id===lid());$('letter-status').textContent=got.length?got.map(r=>(r.kind==='name'?'Name':'Sound')+': '+(r.result?'got it':'not yet')+(r.assisted?' (assisted)':'')).join(' · '):'No result marked'}
function letterMove(n){stopSpeech();if(n>=ld.length){ld=shuffle(letters,ld[li]);li=0;lround=makeId();letterClued.clear()}else li=Math.max(0,n);lf=false;pictureIndex=0;paintLetter()}
$('letter-card').onclick=()=>{lf=!lf;if(lf)letterClued.add(lid());paintLetter()};$('another-picture').onclick=()=>{pictureIndex=(pictureIndex+1)%pics[ld[li]].length;paintLetter()};$('hear-picture').onclick=()=>speak(pics[ld[li]][pictureIndex][1]);
for(const kind of ['name','sound'])for(const result of [true,false])$(kind+'-'+(result?'yes':'no')).onclick=()=>{data.records=mark(data.records,lid(),kind,ld[li],result,letterClued.has(lid()));save();paintLetter();paintRecords()};
$('letter-back').onclick=()=>letterMove(li-1);$('letter-next').onclick=()=>letterMove(li+1);$('letter-mix').onclick=()=>letterMove(ld.length);
function paintSets(){const el=$('set-list');el.replaceChildren(...sets().map(s=>{const lab=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=data.selected.includes(s.id);c.onchange=()=>{data.selected=c.checked?[...new Set([...data.selected,s.id])]:data.selected.filter(id=>id!==s.id);save();startWords();paintSets()};lab.append(c,document.createTextNode(s.name+' ('+s.words.length+')'));return lab}));$('set-count').textContent=combine(sets(),data.selected).length+' words selected. Select any combination.'}
function startWords(){stopSpeech();wd=combine(sets(),data.selected);if(mode==='test')wd=shuffle(wd);wi=0;wround=makeId();wordClued.clear();paintWord()}
function paintWord(){const w=wd[wi];let exists=Boolean(w);$('word-text').textContent=w||'Choose a set';paintSounds(w);$('word-text').classList.toggle('has-picture',!!wordPictures[w]&&mode==='learn'&&$('word-pictures').checked);$('word-picture').hidden=!exists||mode!=='learn'||!$('word-pictures').checked||!wordPictures[w];$('word-picture').textContent=wordPictures[w]||'';$('word-progress').textContent=exists?(wi+1)+' / '+wd.length:'0 / 0';$('word-learn').hidden=mode!=='learn'||!exists;$('word-test').hidden=mode!=='test'||!exists;$('picture-option').hidden=mode!=='learn';$('word-back').disabled=wi===0;$('word-next').disabled=!exists;$('word-mix').disabled=!exists;$('word-next').textContent=wi===wd.length-1?'New round':'Next word';paintButtons('word',wid());const r=data.records.find(x=>x.id===wid()&&x.kind==='word');$('word-status').textContent=mode==='learn'?'Sound it out, blend it, say it, then next.':r?(r.result?'Read it':'Not yet')+(r.assisted?' (assisted)':''):wordClued.has(wid())?'Answer played; next mark is assisted.':'No result marked'}
function wordMove(n){stopSpeech();if(n>=wd.length)startWords();else{wi=Math.max(0,n);paintWord()}}
$('all-sets').onclick=()=>{data.selected=sets().map(s=>s.id);save();paintSets();startWords()};$('clear-sets').onclick=()=>{data.selected=[];save();paintSets();startWords()};
function setMode(m){mode=m;press($('learn-mode'),m==='learn');press($('test-mode'),m==='test');startWords()}
$('learn-mode').onclick=()=>setMode('learn');$('test-mode').onclick=()=>setMode('test');$('word-pictures').onchange=paintWord;
$('hear-word').onclick=()=>speak(wd[wi]);$('word-reveal').onclick=()=>{wordClued.add(wid());speak(wd[wi]);paintWord()};
for(const result of [true,false])$('word-'+(result?'yes':'no')).onclick=()=>{if(mode!=='test'||!wd[wi])return;data.records=mark(data.records,wid(),'word',wd[wi],result,wordClued.has(wid()));save();paintWord();paintRecords()};
$('word-back').onclick=()=>wordMove(wi-1);$('word-next').onclick=()=>wordMove(wi+1);$('word-mix').onclick=()=>{if(wd.length){stopSpeech();wd=shuffle(wd,wd[wi]);wi=0;wround=makeId();wordClued.clear();paintWord()}};
$('add-set').onclick=()=>{const name=$('set-name').value.trim().slice(0,40),words=cleanWords($('set-words').value).slice(0,200);if(!name||!words.length){$('custom-status').textContent='Enter a name and at least one word.';return}const s={id:'custom-'+makeId(),name,words};data.custom.push(s);data.selected=[s.id];save();paintSets();startWords();paintRecords();$('set-name').value='';$('set-words').value='';$('custom-status').textContent='Saved '+name+' with '+words.length+' words.'};
function row(values){const tr=document.createElement('tr');for(const t of values){const td=document.createElement('td');td.textContent=t;tr.append(td)}return tr}
function statLabel(s){return [s.tried?s.correct+' / '+s.tried:'—',s.assisted?s.assisted+' assisted':'',s.legacy?s.legacy+' older marks':''].filter(Boolean).join(' · ')}
function paintReport(rows,cards,kind,target){
 const groups=reportGroups(rows,cards,kind);
 const labels={always:'Always gets it',sometimes:'Sometimes gets it',never:'Never gets it',untested:'No independent test yet'};
 const el=$(target);el.replaceChildren();
 for(const [status,list] of Object.entries(groups)){
  const panel=document.createElement('section');panel.className='report-group '+status;
  const title=document.createElement('h3');title.textContent=labels[status]+' ('+list.length+')';panel.append(title);
  const tiles=document.createElement('div');tiles.className='report-tiles';
  if(!list.length){const empty=document.createElement('p');empty.className='report-empty';empty.textContent='None';tiles.append(empty)}
  for(const item of list){
   const tile=document.createElement('div');tile.className='report-tile';
   const card=document.createElement('strong');card.textContent=kind==='word'?item.card:item.card+' '+item.card.toLowerCase();
   const count=document.createElement('span');count.textContent=item.tried?item.correct+' / '+item.tried+' correct':item.assisted?'Assisted only':item.legacy?'Older marks only':'Not tested';
   tile.append(card,count);
   if(item.history.length){const seq=document.createElement('div');seq.className='attempt-sequence';const recent=item.history.slice(-12);
    seq.setAttribute('aria-label','Most recent independent attempts, oldest to newest: '+recent.map(x=>x.result?'correct':'not yet').join(', '));
    if(item.history.length>12){const more=document.createElement('span');more.textContent='…';seq.append(more)}
    for(const r of recent){const dot=document.createElement('span');dot.className='attempt-dot '+(r.result?'correct':'miss');dot.textContent=r.result?'✓':'×';dot.title=new Date(r.time).toLocaleString()+' — '+(r.result?'Correct':'Not yet');dot.setAttribute('aria-hidden','true');seq.append(dot)}tile.append(seq)
   }
   if(item.tried===1||item.assisted||item.legacy){const extra=document.createElement('small');extra.textContent=[item.tried===1?'1 attempt only':'',item.assisted?item.assisted+' assisted':'',item.legacy?item.legacy+' older marks':''].filter(Boolean).join(' · ');tile.append(extra)}
   tiles.append(tile)
  }panel.append(tiles);el.append(panel)
 }
}
function paintProgress(rows){
 const el=$('progress-days');el.replaceChildren();const days=progressByDate(rows);
 if(!days.length){const p=document.createElement('p');p.className='report-empty';p.textContent='Independent results will appear here as Robert practices.';el.append(p);return}
 for(const d of days.slice(-14)){
  const section=document.createElement('section');section.className='day-progress';
  const date=document.createElement('h3');date.textContent=new Date(d.date+'T12:00:00').toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});section.append(date);
  for(const [k,label] of [['name','Names'],['sound','Sounds'],['word','Sight words']]){
   const b=d[k],line=document.createElement('div');line.className='day-result';
   const title=document.createElement('strong');title.textContent=label;
   const count=document.createElement('span');count.textContent=b.tried?b.correct+' / '+b.tried+' correct · '+b.distinct+' different':'Not tested';
   const meter=document.createElement('div');meter.className='result-bar';meter.setAttribute('aria-hidden','true');const fill=document.createElement('span');fill.style.width=(b.tried?100*b.correct/b.tried:0)+'%';meter.append(fill);line.append(title,count,meter);section.append(line)
  }el.append(section)
 }
}
function paintRecords(){const r=data.records;const wordList=[...new Set(sets().flatMap(s=>s.words).concat(r.filter(x=>x.kind==='word').map(x=>x.card)))];paintProgress(r);paintReport(r,letters,'name','report-names');paintReport(r,letters,'sound','report-sounds');paintReport(r,wordList,'word','report-words');$('summary').textContent=r.length+' observations saved · '+r.filter(x=>x.result&&!x.assisted&&!x.legacy).length+' unassisted correct';$('alphabet-rows').replaceChildren(...letters.map(l=>row([l+' '+l.toLowerCase(),statLabel(stats(r,l,'name')),statLabel(stats(r,l,'sound'))])));$('word-rows').replaceChildren(...wordList.map(w=>{const s=stats(r,w,'word');return row([w,s.tried?s.correct+' / '+s.tried:'—',s.assisted||'—'])}));$('recent-rows').replaceChildren(...r.slice(-30).reverse().map(x=>row([x.card+' ('+x.kind+')',(x.result?'Correct':'Not yet')+(x.legacy?' · prior record':x.assisted?' · assisted':''),new Date(x.time).toLocaleString()])))}
function download(content,name,type){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('export-csv').onclick=()=>download(['Date,Card,Skill,Result,Assistance',...data.records.map(r=>[r.time,r.card,r.kind,r.result?'Correct':'Not yet',r.legacy?'Not recorded':r.assisted?'Assisted':'Independent'].join(','))].join('\r\n'),'reading-practice-results.csv','text/csv');
$('backup').onclick=()=>download(JSON.stringify(data,null,2),'reading-practice-backup.json','application/json');
$('import-button').onclick=()=>$('import-file').click();$('import-file').onchange=async()=>{const f=$('import-file').files[0];if(!f)return;try{if(f.size>5000000)throw Error('Backup too large.');const raw=await f.text();let incoming,custom=[];if(f.name.toLowerCase().endsWith('.csv'))incoming=parseOldCSV(raw);else{const p=JSON.parse(raw);if(!Array.isArray(p.records))throw Error('Invalid backup.');incoming=p.records;custom=(p.custom||[]).filter(s=>s&&typeof s.id==='string'&&typeof s.name==='string'&&Array.isArray(s.words)&&s.words.every(validWord))}const old=data.records.length;data.records=mergeRows(data.records,incoming);for(const s of custom)if(!sets().some(x=>x.id===s.id))data.custom.push(s);save();paintRecords();paintSets();paintLetter();paintWord();$('import-status').textContent=(data.records.length-old)+' additional observations imported.'}catch(e){$('import-status').textContent=e.message}$('import-file').value=''};
$('tab-letters').onclick=()=>showSection('letters');$('tab-words').onclick=()=>showSection('words');$('tab-report').onclick=()=>showSection('report');
document.addEventListener('keydown',e=>{if(section==='report'||['INPUT','TEXTAREA','BUTTON'].includes(e.target.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();section==='letters'?letterMove(li+1):wordMove(wi+1)}else if(e.key==='ArrowLeft'){e.preventDefault();section==='letters'?letterMove(li-1):wordMove(wi-1)}});
paintLetter();paintSets();startWords();paintRecords();
}
