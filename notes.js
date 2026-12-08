for(const b of document.querySelectorAll('button'))b.onclick=()=>{
 const p=b.nextElementSibling
 p.hidden=!p.hidden
 b.setAttribute('aria-expanded',String(!p.hidden))
 b.textContent=p.hidden?'Показать заметки':'Скрыть заметки'
}
