const bar=document.querySelector('.filter');
bar.hidden=false;
bar.addEventListener('click',event=>{
 const selected=event.target.closest('button');
 if(!selected)return;
 for(const button of bar.children)button.setAttribute('aria-pressed',button===selected);
 for(const card of document.querySelectorAll('article'))card.hidden=selected!==bar.firstElementChild && selected.textContent!==card.dataset.category;
});
