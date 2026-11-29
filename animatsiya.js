(function(){
// Raqamlarni 0 dan oxirgi songacha sanaydigan funksiya
function count(el){var to=+el.dataset.to,s=performance.now();(function f(now){var p=Math.min((now-s)/1300,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)}
// Element ekranda ko'ringanda .in klassini qo'shadi (CSS animatsiyani shunda ishga tushiradi)
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-to]').forEach(count);io.unobserve(e.target)}})},{threshold:.2});
document.querySelectorAll('.rv').forEach(function(x){io.observe(x)});
})();