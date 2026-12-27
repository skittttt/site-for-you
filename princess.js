const secret=document.querySelector('dialog');
document.querySelector('.seal').onclick=document.querySelector('#secret').onclick=()=>secret.showModal();
secret.querySelector('.close').onclick=secret.querySelector('.cta').onclick=()=>secret.close();
