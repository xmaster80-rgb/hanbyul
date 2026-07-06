const SHEET_WEB_APP_URL = ''; // 구글 Apps Script 웹앱 URL을 여기에 붙여넣으세요.

const weddingDate = new Date('2026-08-08T11:00:00+09:00');
function updateDday(){
  const now = new Date();
  const diff = weddingDate - now;
  const box = document.getElementById('dday');
  if(!box) return;
  if(diff <= 0){ box.textContent = '오늘 결혼합니다'; return; }
  const d = Math.ceil(diff / (1000*60*60*24));
  box.textContent = `D-${d}`;
}
updateDday(); setInterval(updateDday, 1000*60*30);

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show'); });
},{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelectorAll('[data-copy]').forEach(btn=>{
  btn.addEventListener('click', async ()=>{
    await navigator.clipboard.writeText(btn.dataset.copy);
    const old = btn.textContent; btn.textContent = '완료';
    setTimeout(()=>btn.textContent = old, 1200);
  });
});

const lb = document.getElementById('lightbox');
document.querySelectorAll('.gallery img').forEach(img=>{
  img.addEventListener('click',()=>{ lb.querySelector('img').src = img.src; lb.classList.add('open'); });
});
lb.querySelector('button').onclick = ()=> lb.classList.remove('open');
lb.addEventListener('click',e=>{ if(e.target===lb) lb.classList.remove('open'); });

const form = document.getElementById('rsvpForm');
form.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  if(SHEET_WEB_APP_URL){
    await fetch(SHEET_WEB_APP_URL,{method:'POST',mode:'no-cors',body:JSON.stringify(data)});
  }
  alert('참석 여부가 전달되었습니다.'); form.reset();
});

const shareData = {title:'이희호 ♥ 강하은 결혼합니다', text:'2026년 8월 8일 오전 11시, 파로스웨딩홀', url:location.href};
document.getElementById('shareBtn').onclick = async()=>{
  if(navigator.share) await navigator.share(shareData); else alert('URL 복사를 이용해주세요.');
};
document.getElementById('copyUrl').onclick = async()=>{ await navigator.clipboard.writeText(location.href); alert('주소가 복사되었습니다.'); };

// 저작권 음악 파일 없이 은은한 피아노 느낌의 간단한 사운드
let audioCtx, playing=false, timer;
document.getElementById('musicBtn').onclick = ()=>{
  if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
  playing = !playing;
  document.getElementById('musicBtn').textContent = playing ? 'Ⅱ' : '♪';
  if(playing) playPiano(); else clearTimeout(timer);
};
function tone(freq, time, dur){
  const o=audioCtx.createOscillator(), g=audioCtx.createGain();
  o.type='sine'; o.frequency.value=freq; o.connect(g); g.connect(audioCtx.destination);
  g.gain.setValueAtTime(0.0001,time); g.gain.exponentialRampToValueAtTime(0.08,time+.04); g.gain.exponentialRampToValueAtTime(0.0001,time+dur);
  o.start(time); o.stop(time+dur+.05);
}
function playPiano(){
  if(!playing) return;
  const n=[261.63,329.63,392,523.25,392,329.63]; let t=audioCtx.currentTime;
  n.forEach((f,i)=>tone(f,t+i*.45,1.2));
  timer=setTimeout(playPiano,3200);
}

function petal(){
  const p=document.createElement('span'); p.className='petal';
  p.style.left=Math.random()*100+'vw'; p.style.setProperty('--x',(Math.random()*160-80)+'px');
  p.style.animationDuration=(6+Math.random()*6)+'s'; p.style.opacity=.25+Math.random()*.45;
  document.querySelector('.petals').appendChild(p); setTimeout(()=>p.remove(),12000);
}
setInterval(petal,650);
