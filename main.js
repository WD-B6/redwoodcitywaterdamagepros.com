(function(){var b=document.querySelector('.menubtn'),h=document.getElementById('top');if(!b||!h)return;
b.addEventListener('click',function(){var o=h.classList.toggle('nav-open');b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';});})();
