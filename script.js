let moon=document.getElementById('moon');
let cityLeft=document.getElementById('cityLeft');
let cityRight=document.getElementById('cityRight');
let City = document.getElementById('City');

window.addEventListener('scroll', ()=>{
      let scrollValue =window.scrollY;
      moon.style.top= scrollValue * 0.8 + "px";
      cityLeft.style.right = scrollValue * 1.2 + "px";
      cityRight.style.left= scrollValue *1.2+ "px";
})