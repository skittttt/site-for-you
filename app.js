const letter = [
  'Я безумно рад тому, что однажды наши пути пересеклись и в моей жизни появилась ты. Мне очень приятно осознавать, что теперь я могу быть рядом с тобой, заботиться о тебе, оберегать тебя и дарить тебе улыбку.',
  'Я каждый раз с нетерпением жду нашей встречи и ценю каждую минуту, проведённую вместе. И, если честно, сколько бы времени мы ни проводили вдвоём, мне всегда хочется ещё немного.',
  'Спасибо тебе за твою нежность, за твою улыбку, за те эмоции, которые ты мне даришь, и просто за то, что ты есть. Даже не представляю, что бы я без тебя делал.',
  'В новом году я хочу пожелать тебе оставаться такой же невероятной, красивой, искренней и немного вредной девочкой, которую я так люблю видеть улыбающейся. Пусть у тебя исполняются даже самые маленькие желания, а поводов для грусти становится как можно меньше. И я постараюсь этому поспособствовать.',
  'Я очень хочу, чтобы наш 2027 год был наполнен совместными приключениями, спонтанными поездками, тёплыми вечерами, объятиями, смехом и моментами, которые мы ещё долго будем вспоминать с улыбкой. И я сделаю всё, что в моих силах, чтобы этот год стал для нас обоих особенным.',
  'Знаешь, этот декабрь подарил мне кое-что гораздо ценнее любого новогоднего подарка.'
];
const notes = [
  'Рядом с тобой мне настолько хорошо и спокойно, что иногда хочется просто остановить время.',
  'Если бы ты могла посмотреть на себя моими глазами, ты бы поняла, насколько ты прекрасна.',
  'Я хочу быть одной из причин, по которым ты улыбаешься в течение дня.',
  'Мне нравится слушать тебя, даже когда ты рассказываешь о самых обычных мелочах своего дня.',
  'Я очень ценю моменты, когда ты доверяешь мне свои мысли и переживания.',
  'Мне нравится, что с тобой можно разговаривать обо всём на свете, а можно просто молчать и чувствовать себя прекрасно.',
  'И даже если ты прочитаешь все комплименты на этом сайте, я всё равно найду ещё тысячу причин сказать тебе что-нибудь приятное.'
];
const dialog = document.querySelector('dialog');
const copy = document.querySelector('#copy');
const next = document.querySelector('#next');
const card = document.querySelector('#card');
let index = 0;
function paragraph(text, style = '') {
  const p = document.createElement('p');
  p.className = style;
  p.textContent = text;
  copy.append(p);
}
function showNote() {
  if (index === 0) {
    // Последний комплимент всегда завершает подборку.
    for (let i = notes.length - 2; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [notes[i], notes[j]] = [notes[j], notes[i]];
    }
  }
  copy.replaceChildren();
  paragraph(notes[index]);
  index = (index + 1) % notes.length;
  next.textContent = index ? 'Ещё один ♡' : 'Прочитать сначала';
}
async function reveal() {
  paragraph('Выбирай, что тебе по душе, моя Принцесса ♡');
  if (!window.sealedGift || !location.hash) return;
  try {
    const bytes = s => Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')), c => c.charCodeAt(0));
    const key = await crypto.subtle.importKey('raw',bytes(location.hash.slice(1)),'AES-GCM',false,['decrypt']);
    const {iv,data} = window.sealedGift;
    const url = new URL(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv)},key,bytes(data))));
    if (url.protocol !== 'https:') throw Error();
    card.href = url.href;
    if (dialog.dataset.item === 'gift') card.hidden = false;
  } catch {
    if (dialog.dataset.item === 'gift') paragraph('Ссылка не открылась. Напиши мне, я пришлю сертификат лично ♡');
  }
}
document.querySelectorAll('.choices button').forEach(button => {
  button.onclick = () => {
    const item = button.dataset.item;
    resetBox(item);
    dialog.dataset.item = item;
    document.querySelector('#title').textContent = {letter:'Принцесса,',heart:'Знаешь…',gift:'Это тебе!'}[item];
    copy.replaceChildren();
    next.hidden = item !== 'heart';
    card.hidden = true;
    if (item === 'letter') {
      letter.forEach(line => paragraph(line));
      paragraph('Тебя.','signature');
      paragraph('С Новым годом, моя Принцесса! ❤️','greeting');
      paragraph('Крепко обнимаю и целую.','signature');
    } else if (item === 'heart') showNote();
    dialog.showModal();
    dialog.scrollTop = 0;
    copy.scrollTop = 0;
  };
});
next.onclick = showNote;
document.querySelector('.close').onclick = () => dialog.close();
dialog.onclick = e => {
  const rect = dialog.getBoundingClientRect();
  if (e.target === dialog && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) dialog.close();
};
