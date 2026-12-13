const menuButton=document.getElementById('menu');
const primary=document.getElementById('primary');
function toggleMenu(open){
  menuButton.setAttribute('aria-expanded',String(open));
  primary.classList.toggle('open',open);
}
menuButton.onclick=()=>toggleMenu(!primary.classList.contains('open'));
primary.addEventListener('click',()=>toggleMenu(false));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&primary.classList.contains('open')){toggleMenu(false);menuButton.focus()}
});
document.querySelectorAll('.awards details').forEach(group=>group.addEventListener('toggle',()=>{
 if(group.open)document.querySelectorAll('.awards details[open]').forEach(other=>{if(group!==other)other.open=false});
}));
