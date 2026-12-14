const box = document.querySelector('#box');
const unwrap = document.querySelector('#unwrap');
const voucher = document.querySelector('#voucher');
function flipVoucher(back) {
  voucher.setAttribute('aria-pressed', String(back));
  voucher.setAttribute('aria-describedby', back ? 'back' : 'front');
  voucher.querySelector('#back').setAttribute('aria-hidden', String(!back));
  voucher.querySelector('#front').setAttribute('aria-hidden', String(back));
}
voucher.onclick = () => flipVoucher(voucher.getAttribute('aria-pressed') !== 'true');
const sparks = document.querySelector('#sparks');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let start, timer;
function releaseBow() {
  start = null;
  box.style.removeProperty('--x');
  box.style.removeProperty('--y');
  box.classList.remove('drag');
}
function resetBox(item) {
  clearTimeout(timer);
  releaseBow();
  box.classList.remove('opening');
  unwrap.hidden = item !== 'gift';
  voucher.hidden = true;
  flipVoucher(false);
  sparks.replaceChildren();
}
dialog.addEventListener('close', () => { if (!dialog.open) resetBox(); });
function unpack() {
  if (box.classList.contains('opening') || unwrap.hidden) return;
  start = null;
  box.classList.add('opening');
  timer = setTimeout(() => {
    unwrap.hidden = true;
    voucher.hidden = false;
    document.querySelector('#title').textContent = 'Для тебя ♡';
    dialog.scrollTop = 0;
    reveal();
    if (reduced.matches) return;
    for (let n=0; n<36; n++) {
      const spark = document.createElement('span');
      spark.textContent = n%3 ? '✦' : '•';
      spark.style.setProperty('--dx', (Math.random()*110-55)+'%');
      spark.style.setProperty('--dy', -(40+Math.random()*55)+'%');
      spark.style.animationDelay = Math.random()*.23+'s';
      spark.style.fontSize = (12+Math.random()*20)+'px';
      sparks.append(spark);
    }
  }, reduced.matches ? 0 : 880);
}
box.onpointerdown = e => {
  if (e.button !== 0 || !e.isPrimary || box.classList.contains('opening')) return;
  start = {id:e.pointerId,x:e.clientX,y:e.clientY};
  box.setPointerCapture(e.pointerId);
  box.classList.add('drag');
};
box.onpointermove = e => {
  if (start?.id !== e.pointerId) return;
  const x = e.clientX-start.x, y = e.clientY-start.y;
  box.style.setProperty('--x',x+'px');
  box.style.setProperty('--y',y+'px');
  if (Math.hypot(x,y)>38) unpack();
};
box.onpointerup = e => { if(start?.id===e.pointerId) unpack(); };
box.onlostpointercapture = e => { if(start?.id===e.pointerId) releaseBow(); };
box.onclick = unpack;
