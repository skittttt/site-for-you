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
const dateForm = document.querySelector('#december');
const day = document.querySelector('#day');
const confirmDay = dateForm.querySelector('button');
const note = document.querySelector('#date-note');
const numberLine = voucher.querySelector('.number');
const codeLine = voucher.querySelector('.cvc').lastChild;
let attempt = 0;
for (let d=1; d<=31; d++) day.add(new Option(String(d),String(d)));
day.onchange = () => {
  attempt++;
  note.textContent = '';
  confirmDay.disabled = !day.value;
};
dateForm.onsubmit = async event => {
  event.preventDefault();
  if (!day.value || dateForm.hidden || confirmDay.disabled) return;
  if (day.value !== '6') {
    note.textContent = 'Попробуй ещё раз, Принцесса ♡';
    return;
  }
  const current = ++attempt;
  confirmDay.disabled = true;
  try {
    const bytes = s => Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')), c => c.charCodeAt(0));
    const secret = bytes(location.hash.slice(1));
    if (secret.length !== 32) throw Error();
    const material = new Uint8Array([...secret, ...new TextEncoder().encode('12-'+day.value)]);
    const raw = await crypto.subtle.digest('SHA-256', material);
    const key = await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
    const {iv,data} = window.sealedGift;
    const plain = await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv)},key,bytes(data));
    if (attempt !== current || !dialog.open) return;
    const [number,cvc] = JSON.parse(new TextDecoder().decode(plain));
    numberLine.textContent = number;
    codeLine.nodeValue = cvc;
    dateForm.hidden = true;
    voucher.hidden = false;
    document.querySelector('#title').textContent = 'Для тебя ♡';
    paragraph('Выбирай, что тебе по душе, моя Принцесса ♡');
    voucher.focus({preventScroll:true});
    dialog.scrollTop = 0;
  } catch {
    if (attempt !== current) return;
    note.textContent = 'Открой сайт по личной ссылке с открытки ♡';
    confirmDay.disabled = false;
  }
};
function resetBox(item) {
  attempt++;
  dateForm.hidden = true;
  day.value = '';
  confirmDay.disabled = true;
  note.textContent = '';
  numberLine.textContent = 'XXXX XXXXX XXXXX XXXXX';
  codeLine.nodeValue = 'XXX';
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
    dateForm.hidden = false;
    document.querySelector('#title').textContent = 'Помнишь? ♡';
    dialog.scrollTop = 0;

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

window.addEventListener('pagehide', () => { if (dialog.dataset.item === 'gift') { dialog.close(); resetBox(); } });
