const wishes = [
 [180,82,'Смелости','Пусть в 2027 году у тебя получится то, к чему ты давно хотела подступиться. А если перед первым шагом станет страшно, я подам тебе руку.'],
 [121,36,'Маленьких радостей','Желаю тебе побольше утр, когда можно переставить будильник, укутаться в одеяло и никуда не спешить.'],
 [59,50,'Открытий','Пусть в твоём телефоне появятся фотографии из мест, которые ты пока только сохраняешь в закладки.'],
 [31,105,'Лёгкости','Желаю, чтобы в конце даже самого занятого дня у тебя оставались силы на то, что ты любишь.'],
 [55,168,'Смеха','Пусть у тебя почаще болят щёки от смеха. Обещаю внести свой вклад, даже если придётся рассказать все мои самые глупые шутки.'],
 [113,224,'Уверенности','Желаю тебе почаще ловить себя на мысли «А я ведь правда молодец». Надеюсь, ты будешь замечать свои победы, даже самые маленькие.'],
 [180,280,'Тепла','Пусть рядом всегда будут люди, которым можно позвонить без повода и сказать «Я просто хотела услышать твой голос».'],
 [247,224,'Времени для себя','Желаю тебе вечеров с любимой музыкой, вкусным ужином и совершенно пустым списком дел.'],
 [305,168,'Вдохновения','Пусть в этом году у тебя появится новое увлечение, за которым ты однажды совершенно случайно просидишь до трёх утра.'],
 [329,105,'Здоровья','Желаю тебе просыпаться отдохнувшей, легко справляться с долгими днями и оставлять в календаре место для отдыха.'],
 [301,50,'Сюрпризов','Пусть цветы у тебя дома появляются чаще, чем поводы для них. Кое-что для этого я могу сделать сам.'],
 [239,36,'Мечты','Пусть сбудется то самое желание, которое ты загадаешь под бой курантов. Даже если ты никому о нём не расскажешь.']
];
const sky=document.querySelector('#sky'), dialog=document.querySelector('dialog'), finale=document.querySelector('.finale');
const seen=new Set();
try{for(const n of JSON.parse(localStorage.getItem('sky27')||'[]'))if(wishes[n])seen.add(n)}catch{}
const lines=wishes.map(([x,y],i)=>{
 const [a,b]=wishes[(i+1)%wishes.length];
 const line=document.createElementNS('http://www.w3.org/2000/svg','line');
 for(const [k,v] of Object.entries({x1:x,y1:y,x2:a,y2:b}))line.setAttribute(k,v);
 sky.querySelector('svg').append(line);
 return line;
});
function show(title,text){
 document.querySelector('#wishTitle').textContent=title;
 document.querySelector('#wish').textContent=text;
 dialog.showModal();
}
const buttons=wishes.map(([x,y,title,text],i)=>{
 const btn=document.createElement('button');
 btn.style.left=x/3.6+'%'; btn.style.top=y/3.1+'%';
 btn.style.animationDelay=-i*.34+'s'; btn.textContent='✦';
 btn.onclick=()=>{
  seen.add(i);
  try{localStorage.setItem('sky27',JSON.stringify([...seen]))}catch{}
  paint(); show(title,text);
 };
 sky.append(btn);return btn;
});
function paint(){
 buttons.forEach((b,i)=>{
  b.classList.toggle('read',seen.has(i));
  b.setAttribute('aria-label','Звезда '+(i+1)+(seen.has(i)?', открыта':''));
  lines[i].classList.toggle('lit',seen.has(i)&&seen.has((i+1)%buttons.length));
 });
 const complete=seen.size===buttons.length;
 document.querySelector('.meter').textContent=complete?'Ты зажгла наше созвездие!':'Открыто звёзд  ·  '+seen.size+' из '+buttons.length;
 finale.hidden=!complete;
}
paint();
finale.onclick=()=>show('Принцесса,','А себе на 2027 год я хочу пожелать побольше вечеров, когда мы с тобой вот так смотрим на звёзды. Только уже за руку и под настоящим небом ♡');
document.querySelector('.close').onclick=document.querySelector('#return').onclick=()=>dialog.close();
dialog.onclose=()=>{if(!finale.hidden)finale.scrollIntoView({block:'nearest'})};
