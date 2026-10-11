const v=document.getElementById('film');const cfg=window.TRAINING_VIDEO||{};
const attach=src=>{if(!/\.m3u8($|\?)/.test(src)||v.canPlayType('application/vnd.apple.mpegurl')){v.src=src;return;}
const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/hls.js@1.5.20/dist/hls.min.js';s.onerror=()=>{v.src=src;};s.onload=()=>{if(window.Hls&&Hls.isSupported()){const h=new Hls({capLevelToPlayerSize:true});h.loadSource(src);h.attachMedia(v);h.on(Hls.Events.ERROR,(e,d)=>{if(d.fatal)fail();});}else v.src=src;};document.head.appendChild(s);};
const pending=document.getElementById('pending');const fail=()=>{pending.hidden=false;};
// 휴대폰에서는 영상에 들어간 자막이 작아서, 플레이어 자막(VTT)을 기본으로 켭니다.
const small=matchMedia('(max-width: 900px), (pointer: coarse)').matches;
if(cfg.src){attach(cfg.src);if(cfg.poster)v.poster=cfg.poster;if(cfg.captions){const t=document.createElement('track');Object.assign(t,{kind:'subtitles',srclang:'ko',label:'한국어',src:cfg.captions,default:small});v.appendChild(t);if(small)v.addEventListener('loadedmetadata',()=>{for(const tt of v.textTracks)tt.mode='showing';},{once:true});}v.addEventListener('error',fail);}else{v.hidden=true;fail();}
const seek=t=>{if(!cfg.src)return;v.currentTime=Number(t);v.play();document.getElementById('watch').scrollIntoView({behavior:'smooth'});};
document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>seek(b.dataset.t)));
const chaps=[...document.querySelectorAll('.chap')];v.addEventListener('timeupdate',()=>{let on=null;for(const c of chaps)if(v.currentTime>=Number(c.dataset.t))on=c;chaps.forEach(c=>c.classList.toggle('on',c===on));});
document.querySelectorAll('.opts button').forEach(b=>b.addEventListener('click',()=>{const a=document.getElementById('ans');a.hidden=false;a.innerHTML=b.dataset.a==='no'?'<b>맞아요.</b> 이름을 지워도 학년·반, 날짜, 상황을 함께 보면 누구 이야기인지 알 수 있습니다. 실제 기록 대신 필요한 질문만 새로 써 주세요.':'<b>다시 생각해 보세요.</b> 이름 말고도 학년·반, 상담 날짜, 특별한 상황으로 학생을 알아볼 수 있습니다.';}));
const boxes=[...document.querySelectorAll('.check input')];const KEY='infosec-check-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const update=()=>{const n=boxes.filter(b=>b.checked).length;document.getElementById('bar').style.width=n/boxes.length*100+'%';document.getElementById('score').textContent=`${boxes.length}개 중 ${n}개 실천 중`+(n===boxes.length?' — 완벽해요!':'');try{localStorage.setItem(KEY,JSON.stringify(Object.fromEntries(boxes.map(b=>[b.dataset.k,b.checked]))))}catch(e){}};
boxes.forEach(b=>{b.checked=!!saved[b.dataset.k];b.addEventListener('change',update)});update();
