function toggleMenu(){const menu=document.getElementById('navLinks');if(menu)menu.classList.toggle('open');}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
function revealSurprise(){
  const title=document.getElementById('surpriseTitle');
  const message=document.getElementById('surpriseMessage');
  const button=document.getElementById('revealBtn');
  title.textContent='You are truly special! 💗';
  message.textContent='Never forget how amazing you are. Keep smiling, keep dreaming, and make this year your most beautiful chapter yet. Happy Birthday!';
  button.textContent='Surprise opened ♥';
  button.disabled=true;
}