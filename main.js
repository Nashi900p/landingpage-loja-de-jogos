function toggleMenu(){
  const el = document.getElementById('menu');
  const isOpen = getComputedStyle(el).display !== 'none';
  el.style.display = isOpen ? 'none' : 'flex';
  if(!isOpen){ el.style.flexDirection = 'column'; el.style.gap = '1rem'; }
}
