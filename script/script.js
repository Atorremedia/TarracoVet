

const logopic = document.querySelector(".logodiv");
const navside = document.querySelector(".navside");
const burguer = document.querySelector(".burguer");
const menubar = document.querySelector(".menu");
const menuOver = document.getElementById("menuover");
const menu = document.querySelectorAll(".menuli");
let isMenuDisplayed = false;

//burguer

function displayMenu(){
    if (isMenuDisplayed == false){
        menuOver.style.display = "flex";
    } else {
        menuOver.style.display = "none";
    }
    isMenuDisplayed = !isMenuDisplayed;
}

function menuOff(){
    menubar.style.display = "none";
    isMenuDisplayed = false;
}
burguer.addEventListener('click', displayMenu);
menubar.addEventListener('click', menuOff);


//carroussel

const big = document.querySelector(".big");
const dots = document.querySelectorAll(".dot");
dots.forEach(( dot, i )=>{
    dots[i].addEventListener('click', ()=>{
        let position = i;
        let operation = position * -33.33;
        big.style.transform = `translateX(${operation}%)`;

        dots.forEach (( dot, i) =>{
            dots[i].classList.remove('active');
        });
        dots[i].classList.add('active');

    });
});

//scroll
let body = document.body,
    html = document.documentElement;
    let height = Math.max(body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight);
window.addEventListener('scroll', ()=>{

    const scroll = window.pageYOffset;
    if (scroll > 20){
        logopic.classList.add('logodown');
        navside.classList.add('teldown');
        burguer.classList.add('burguerdown');
        for (let i = 0; i < menu.length; i++){
            menu[i].classList.add('menudown');
            }
    } else {
        logopic.classList.remove('logodown');
        navside.classList.remove('teldown');
        burguer.classList.remove('burguerdown');
        for (let i = 0; i < menu.length; i++){
            menu[i].classList.remove('menudown');
        }
    }
})

// Map over

    const sidetab = document.querySelectorAll(".sidetab");
    const over = document.querySelector(".over");
    document.getElementById("over").style.visibility = "hidden";
    sidetab[0].addEventListener('click',()=>{
        if (document.getElementById("over").style.visibility === "hidden"){
            document.getElementById("over").style.visibility = "visible";
        } else {
            document.getElementById("over").style.visibility = "hidden";
        }
    })
    over.addEventListener('click',()=>{
        document.getElementById("over").style.visibility = "hidden";
    })
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var track = document.querySelector('.carrousel .big');
    var slides = document.querySelectorAll('.carrousel .small');
    var dots = document.querySelectorAll('.carrousel .dot');
    if (!track || !slides.length) return;

    var index = 0;
    var total = slides.length;
    var AUTO_MS = 5000;
    var RESUME_DELAY = 8000;      // pause after user interaction
    var timer = null;
    var resumeTimer = null;

    function goTo(i, animate) {
      // wrap around
      index = (i + total) % total;
      track.style.transition = animate ? 'transform 0.6s ease' : 'none';
      track.style.transform = 'translateX(-' + (index * (100 / total)) + '%)';
      dots.forEach(function (d, k) {
        d.classList.toggle('active', k === index);
      });
    }

    function next() { goTo(index + 1, true); }
    function prev() { goTo(index - 1, true); }

    function startAuto() {
      stopAuto();
      timer = setInterval(next, AUTO_MS);
    }
    function stopAuto() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function pauseThenResume() {
      stopAuto();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(startAuto, RESUME_DELAY);
    }

    /* ---- Dots ---- */
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goTo(i, true);
        pauseThenResume();
      });
    });

    /* ---- Touch swipe ---- */
    var startX = 0, startY = 0, dragging = false;

    track.addEventListener('touchstart', function (e) {
      var t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      dragging = true;
      stopAuto();
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
      if (!dragging) return;
      dragging = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - startX;
      var dy = t.clientY - startY;
      // horizontal intent only
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        dx < 0 ? next() : prev();
      }
      pauseThenResume();
    }, { passive: true });

    /* ---- Mouse drag (desktop) ---- */
    var mouseDown = false, mouseStartX = 0;
    track.addEventListener('mousedown', function (e) {
      mouseDown = true;
      mouseStartX = e.clientX;
      stopAuto();
      e.preventDefault();
    });
    document.addEventListener('mouseup', function (e) {
      if (!mouseDown) return;
      mouseDown = false;
      var dx = e.clientX - mouseStartX;
      if (Math.abs(dx) > 60) {
        dx < 0 ? next() : prev();
      }
      pauseThenResume();
    });

    /* ---- Pause when tab hidden ---- */
    document.addEventListener('visibilitychange', function () {
      document.hidden ? stopAuto() : startAuto();
    });

    /* ---- Respect reduced motion ---- */
    var prefersReduced = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      // no auto-advance for users who prefer reduced motion
      dots.forEach(function (dot, i) {
        dot.addEventListener('click', function () { goTo(i, false); });
      });
    } else {
      goTo(0, false);   // initialize position
      startAuto();
    }
  });
})();
