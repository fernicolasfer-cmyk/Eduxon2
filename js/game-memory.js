// game-memory.js - jogo da memória simples (não exige backend)
// Código organizado e sem erros
document.addEventListener('DOMContentLoaded', ()=>{
  const board = document.getElementById('memoryBoard');
  const status = document.getElementById('memoryStatus');
  if(!board) return;
  const items = ['A','A','B','B','C','C','D','D'];
  // embaralha
  for(let i = items.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [items[i],items[j]]=[items[j],items[i]]; }
  let open = [], matched = [];
  items.forEach((val,idx)=>{
    const c = document.createElement('div');
    c.className='card';
    c.dataset.val = val;
    c.textContent = '?';
    c.addEventListener('click', ()=>{
      if(open.includes(c) || matched.includes(c)) return;
      c.textContent = val;
      open.push(c);
      if(open.length===2){
        if(open[0].dataset.val === open[1].dataset.val){
          matched.push(...open);
          showNotification('Par encontrado!');
        } else {
          showNotification('Tente novamente...');
          setTimeout(()=>{ open.forEach(x=>x.textContent='?'); }, 700);
        }
        open = [];
        if(matched.length === items.length) showNotification('Você ganhou!');
      }
    });
    board.appendChild(c);
  });
});
