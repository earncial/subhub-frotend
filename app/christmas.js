
(() => {
  'use strict';

  const STORAGE_KEY = 'subhub_christmas_popup';
  const IMAGES = ['/app/christmas.jpg', '/app/christmasb.jpg'];
  const SLIDE_INTERVAL = 4500;
  const CELEBRATION_INTERVAL = 2000;
  const CELEBRATION_DURATION = 1850;

  if (localStorage.getItem(STORAGE_KEY)) return;

  function init() {
    if (localStorage.getItem(STORAGE_KEY)) return;

    const style = document.createElement('style');
    style.textContent = `
      #sh-xmas-overlay {
        position:fixed;
        inset:0;
        z-index:999999;
        display:flex;
        align-items:center;
        justify-content:center;
        padding:16px;
        background:rgba(0,0,0,.72);
        backdrop-filter:blur(5px);
        -webkit-backdrop-filter:blur(5px);
        animation:shFadeIn .35s ease;
      }

      #sh-xmas-popup {
        position:relative;
        width:min(92vw,500px);
        aspect-ratio:1/1;
        max-height:90vh;
        border:0;
        padding:0;
        margin:0;
        background:transparent;
        border-radius:18px;
        overflow:hidden;
        box-shadow:0 15px 60px rgba(0,0,0,.4);
        animation:shPopupIn .5s cubic-bezier(.2,.8,.2,1);
      }

      #sh-xmas-slider {
        position:absolute;
        inset:0;
        width:100%;
        height:100%;
      }

      #sh-xmas-slider img {
        position:absolute;
        inset:0;
        width:100%;
        height:100%;
        display:block;
        object-fit:contain;
        border:0;
        outline:0;
        opacity:0;
        transition:opacity .8s ease;
      }

      #sh-xmas-slider img.active {
        opacity:1;
      }

      #sh-xmas-close {
        position:absolute;
        z-index:5;
        top:10px;
        right:10px;
        width:38px;
        height:38px;
        border:0;
        border-radius:50%;
        background:rgba(0,0,0,.65);
        color:#fff;
        display:flex;
        align-items:center;
        justify-content:center;
        font-size:27px;
        line-height:1;
        cursor:pointer;
        padding:0;
        -webkit-tap-highlight-color:transparent;
      }

      #sh-xmas-celebration {
        position:fixed;
        inset:0;
        z-index:1000000;
        overflow:hidden;
        pointer-events:none;
      }

      .sh-xballoon {
        position:absolute;
        bottom:-130px;
        width:var(--size);
        height:calc(var(--size) * 1.25);
        border-radius:50% 50% 45% 45%;
        background:var(--color);
        box-shadow:inset -7px -8px 12px rgba(0,0,0,.15),
                   inset 5px 5px 10px rgba(255,255,255,.35),
                   0 5px 15px rgba(0,0,0,.12);
        animation:shBalloonRise var(--duration) linear forwards;
        animation-delay:var(--delay);
      }

      .sh-xballoon::before {
        content:"";
        position:absolute;
        bottom:-7px;
        left:50%;
        transform:translateX(-50%);
        border-left:6px solid transparent;
        border-right:6px solid transparent;
        border-top:9px solid var(--color);
      }

      .sh-xballoon::after {
        content:"";
        position:absolute;
        top:100%;
        left:50%;
        width:1px;
        height:65px;
        background:rgba(255,255,255,.65);
      }

      .sh-xconfetti {
        position:absolute;
        top:-25px;
        left:var(--left);
        width:var(--width);
        height:var(--height);
        background:var(--color);
        opacity:.95;
        animation:shConfettiFall var(--duration) linear forwards;
        animation-delay:var(--delay);
      }

      .sh-xsnow {
        position:absolute;
        top:-20px;
        left:var(--left);
        width:var(--size);
        height:var(--size);
        border-radius:50%;
        background:#fff;
        box-shadow:0 0 9px rgba(255,255,255,.8);
        animation:shSnowFall var(--duration) linear forwards;
        animation-delay:var(--delay);
      }

      .sh-xfirework {
        position:absolute;
        left:var(--left);
        top:var(--top);
        width:7px;
        height:7px;
        border-radius:50%;
        background:transparent;
        box-shadow:
          0 -45px var(--color),
          0 45px var(--color),
          45px 0 var(--color),
          -45px 0 var(--color),
          32px 32px var(--color),
          -32px -32px var(--color),
          32px -32px var(--color),
          -32px 32px var(--color),
          0 -25px #fff,
          0 25px #fff,
          25px 0 #fff,
          -25px 0 #fff;
        animation:shFirework .9s ease-out forwards;
        animation-delay:var(--delay);
      }

      .sh-xgreeting {
        position:absolute;
        top:38%;
        left:50%;
        transform:translate(-50%,-50%) scale(.5);
        width:100%;
        text-align:center;
        color:#fff;
        font-size:clamp(30px,8vw,68px);
        font-weight:900;
        line-height:1.1;
        letter-spacing:2px;
        text-shadow:
          0 0 10px #ffcf33,
          0 0 25px #ff3333,
          0 5px 15px rgba(0,0,0,.7);
        animation:shGreeting 1.5s ease forwards;
        white-space:nowrap;
      }

      @keyframes shFadeIn {
        from { opacity:0; }
        to { opacity:1; }
      }

      @keyframes shPopupIn {
        from { opacity:0; transform:scale(.75); }
        to { opacity:1; transform:scale(1); }
      }

      @keyframes shBalloonRise {
        0% { transform:translate3d(0,0,0) rotate(-8deg); }
        50% { transform:translate3d(var(--sway),-55vh,0) rotate(8deg); }
        100% { transform:translate3d(calc(var(--sway) * -1),-125vh,0) rotate(-8deg); }
      }

      @keyframes shConfettiFall {
        0% { transform:translateY(0) rotate(0deg); }
        100% { transform:translateY(115vh) rotate(900deg); }
      }

      @keyframes shSnowFall {
        0% { transform:translate3d(0,0,0); }
        100% { transform:translate3d(var(--sway),115vh,0); }
      }

      @keyframes shFirework {
        0% { opacity:1; transform:scale(.1) rotate(0deg); }
        70% { opacity:1; transform:scale(1.8) rotate(45deg); }
        100% { opacity:0; transform:scale(2.5) rotate(90deg); }
      }

      @keyframes shGreeting {
        0% { opacity:0; transform:translate(-50%,-50%) scale(.3); }
        35% { opacity:1; transform:translate(-50%,-50%) scale(1.1); }
        55% { transform:translate(-50%,-50%) scale(1); }
        85% { opacity:1; }
        100% { opacity:0; transform:translate(-50%,-50%) scale(.8); }
      }

      @media(max-width:480px) {
        #sh-xmas-popup {
          width:min(92vw,420px);
        }
      }

      @media(prefers-reduced-motion:reduce) {
        #sh-xmas-overlay,
        #sh-xmas-popup {
          animation:none;
        }
      }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'sh-xmas-overlay';

    const popup = document.createElement('div');
    popup.id = 'sh-xmas-popup';

    const slider = document.createElement('div');
    slider.id = 'sh-xmas-slider';

    IMAGES.forEach((src, index) => {
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.draggable = false;
      if (index === 0) img.classList.add('active');
      slider.appendChild(img);
    });

    const close = document.createElement('button');
    close.id = 'sh-xmas-close';
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.innerHTML = '&times;';

    popup.appendChild(slider);
    popup.appendChild(close);
    overlay.appendChild(popup);
    document.body.appendChild(overlay);

    let closed = false;
    let slideIndex = 0;
    let slideTimer = null;
    let celebrationInterval = null;
    let celebrationCount = 0;

    const images = slider.querySelectorAll('img');

    if (images.length > 1) {
      slideTimer = setInterval(() => {
        if (closed) return;
        images[slideIndex].classList.remove('active');
        slideIndex = (slideIndex + 1) % images.length;
        images[slideIndex].classList.add('active');
      }, SLIDE_INTERVAL);
    }

    function closePopup() {
      if (closed) return;
      closed = true;

      localStorage.setItem(STORAGE_KEY, '1');

      clearInterval(slideTimer);
      clearInterval(celebrationInterval);

      document.querySelectorAll('#sh-xmas-celebration').forEach(el => el.remove());
      overlay.remove();
    }

    close.addEventListener('click', closePopup);

    popup.addEventListener('click', event => {
      event.stopPropagation();
    });

    overlay.addEventListener('click', event => {
      if (event.target === overlay) closePopup();
    });

    function startCelebrationEffect() {
      if (closed) return;

      const layer = document.createElement('div');
      layer.id = 'sh-xmas-celebration';

      const colors = [
        '#ff1744', '#00e676', '#2979ff', '#ffea00',
        '#e040fb', '#ff9100', '#ffffff', '#00e5ff'
      ];

      // Balloons
      for (let i = 0; i < 110; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'sh-xballoon';

        balloon.style.setProperty('--size', `${25 + Math.random() * 42}px`);
        balloon.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        balloon.style.setProperty('--duration', `${1.5 + Math.random() * .6}s`);
        balloon.style.setProperty('--delay', `${Math.random() * .35}s`);
        balloon.style.setProperty('--sway', `${-100 + Math.random() * 200}px`);
        balloon.style.left = `${Math.random() * 100}%`;

        layer.appendChild(balloon);
      }

      // Confetti
      for (let i = 0; i < 180; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'sh-xconfetti';

        confetti.style.setProperty('--left', `${Math.random() * 100}%`);
        confetti.style.setProperty('--width', `${5 + Math.random() * 9}px`);
        confetti.style.setProperty('--height', `${8 + Math.random() * 13}px`);
        confetti.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        confetti.style.setProperty('--duration', `${1.3 + Math.random() * .6}s`);
        confetti.style.setProperty('--delay', `${Math.random() * .3}s`);

        layer.appendChild(confetti);
      }

      // Snow
      for (let i = 0; i < 65; i++) {
        const snow = document.createElement('div');
        snow.className = 'sh-xsnow';

        snow.style.setProperty('--left', `${Math.random() * 100}%`);
        snow.style.setProperty('--size', `${3 + Math.random() * 7}px`);
        snow.style.setProperty('--duration', `${1.5 + Math.random() * .5}s`);
        snow.style.setProperty('--delay', `${Math.random() * .3}s`);
        snow.style.setProperty('--sway', `${-80 + Math.random() * 160}px`);

        layer.appendChild(snow);
      }

      // Fireworks
      for (let i = 0; i < 18; i++) {
        const firework = document.createElement('div');
        firework.className = 'sh-xfirework';

        firework.style.setProperty('--left', `${8 + Math.random() * 84}%`);
        firework.style.setProperty('--top', `${8 + Math.random() * 65}%`);
        firework.style.setProperty('--color', colors[Math.floor(Math.random() * colors.length)]);
        firework.style.setProperty('--delay', `${Math.random() * .7}s`);

        layer.appendChild(firework);
      }

      const greeting = document.createElement('div');
      greeting.className = 'sh-xgreeting';
      greeting.textContent = 'Happy Christmas!';
      layer.appendChild(greeting);

      document.body.appendChild(layer);

      setTimeout(() => layer.remove(), CELEBRATION_DURATION);
    }

    function launchCelebration() {
      if (closed || celebrationCount >= 5) {
        clearInterval(celebrationInterval);
        return;
      }

      celebrationCount++;
      startCelebrationEffect();

      if (celebrationCount >= 5) {
        clearInterval(celebrationInterval);
      }
    }

    // First celebration immediately, then every 2 seconds, 5 times total.
    launchCelebration();
    celebrationInterval = setInterval(launchCelebration, CELEBRATION_INTERVAL);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
