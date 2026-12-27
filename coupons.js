const offers=[
 [
  "01",
  "Поход в кино",
  2,
  "Фильм выбираешь ты. Билеты и попкорн с меня."
 ],
 [
  "02",
  "Вечер по твоим правилам",
  3,
  "Куда идём, что едим и что смотрим — сегодня решаешь ты."
 ],
 [
  "03",
  "Исполнение маленького желания",
  2,
  "Загадывай! Обсудим детали вместе ♡"
 ],
 [
  "04",
  "Свидание-сюрприз",
  2,
  "Назови свободный вечер. Всё остальное придумаю я."
 ],
 [
  "05",
  "Совместный мастер-класс",
  1,
  "Глина, краски или кулинария? Выберем занятие, которое хочется попробовать вместе."
 ],
 [
  "06",
  "Поездка в другой город",
  1,
  "Выберем город и на день станем туристами. Маршрут с меня."
 ],
 [
  "07",
  "Парк аттракционов",
  1,
  "Сладкая вата и колесо обозрения. А на самые страшные горки я согласен только с тобой."
 ],
 [
  "08",
  "Поход в SPA",
  1,
  "Выбирай удобный день, а я организую нам отдых."
 ],
 [
  "09",
  "Романтический ужин",
  2,
  "Закажу столик на двоих и заберу тебя к ужину."
 ],
 [
  "10",
  "День без слова «нет»",
  1,
  "День твоих идей в разумных пределах. Конечно, выбираем только то, что нравится нам обоим."
 ],
 [
  "11",
  "Летний пикник",
  1,
  "Я соберу корзину и найду место, где нам захочется задержаться до заката."
 ],
 [
  "12",
  "Свидание на крыше",
  1,
  "Найду для нас террасу на крыше с видом на город. Давай посмотрим, как зажигаются первые огни ♡"
 ],
 [
  "13",
  "Готовим любимое блюдо вместе",
  2,
  "Выбирай блюдо, а я куплю продукты. Готовим вдвоём, посуду мою я."
 ],
 [
  "14",
  "Встреча рассвета вдвоём",
  1,
  "Я найду место с красивым видом, возьму плед и горячие напитки. А ты обещай не выключать будильник ♡"
 ],
 [
  "15",
  "Ужин, приготовленный лично мной",
  2,
  "Сегодня я и шеф-повар, и официант. Тебе остаётся выбрать музыку и сказать, как тебе ужин."
 ],
 [
  "16",
  "Воплощение одной твоей детской мечты",
  1,
  "Расскажи, о чём ты мечтала маленькой. Выберем одну мечту, а я придумаю, как её исполнить ♡"
 ]
];
const tickets=document.querySelector('#tickets'),modal=document.querySelector('dialog'),use=document.querySelector('#use'),msg=document.querySelector('#message'),logButton=document.querySelector('#history');
function message(title,text){
 document.querySelector('#ticketTitle').textContent=title;
 msg.replaceChildren();
 const p=document.createElement('p');p.textContent=text;msg.append(p);
 if(!modal.open)modal.showModal();
 msg.scrollTop=0;
}
function resetDialog(){
 use.hidden=true;use.onclick=null;
 modal.querySelector('.cancel').textContent='Закрыть';
}
function selectOffer([id,title,limit,detail],left,version){
 resetDialog();
 message(title,left?detail:'Все купоны этой серии уже использованы ♡');
 if(!left)return;
 use.hidden=false;use.textContent='Использовать';
 use.onclick=()=>{
  message(title,'Подтверждаем вместе? После списания останется '+(left-1)+' из '+limit+'.');
  modal.querySelector('.cancel').textContent='Отмена';
  if(!demo){
   const code=id+'-'+(limit-left+1);
   message(title,'Покажи мне код '+code+'. Я подтвержу его на своём телефоне. После этого нажми «Проверить остаток».');
   use.textContent='Проверить остаток';
   use.onclick=()=>{modal.close();requestState('read')};
   return;
  }
  use.textContent='Да, списать один купон';
  use.onclick=()=>{
   use.disabled=true;modal.close();requestState('use',id,version);
  };
 };
}
function render(data){
 const rows=offers.map(o=>[o,o[2]-(data.used[o[0]]||0)]);
 const total=offers.reduce((n,o)=>n+o[2],0);
 document.querySelector('#total').textContent='Осталось '+rows.reduce((n,r)=>n+r[1],0)+' из '+total;
 tickets.replaceChildren();
 use.disabled=false;
 rows.forEach(([offer,left],i)=>{
  const ticket=document.createElement('button');
  ticket.className='ticket'+(left?'':' done');
  ticket.innerHTML='<span class="info"><small>✦ &nbsp; Серия '+offer[0]+'</small>'+offer[1]+'</span><span class="count">'+left+'<small>из '+offer[2]+'</small></span>';
  ticket.onclick=()=>selectOffer(offer,left,data.version);
  tickets.append(ticket);
 });
 logButton.hidden=!data.log?.length;
 logButton.onclick=()=>{
  resetDialog();message('История','');msg.replaceChildren();
  for(const entry of [...data.log].reverse()){
   const p=document.createElement('p');p.className='log';
   p.textContent=new Date(entry.time).toLocaleDateString('ru-RU')+' · '+offers.find(o=>o[0]===entry.id)[1];msg.append(p);
  }
 };
 if(data.notice){resetDialog();message(data.notice,data.detail)}
}
modal.querySelector('.cancel').onclick=modal.querySelector('.close').onclick=()=>modal.close();
requestState('read');


