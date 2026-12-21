(function () {
  function init() {
    var footer = document.querySelector('.ap-footer');
    if (footer && !footer.querySelector('.ap-social')) {
      var s = document.createElement('div');
      s.className = 'ap-social';
      s.innerHTML = '<a href="https://www.instagram.com/aestheticpros_/" target="_blank" rel="noopener" aria-label="Instagram">INSTAGRAM</a><a href="mailto:arjunaesthetic.official@gmail.com" aria-label="Email">EMAIL</a>';
      footer.appendChild(s);
    }
    if (document.querySelector('.ap-music-btn')) return;
    var b = document.createElement('button');
    b.className = 'ap-music-btn';
    b.type = 'button';
    b.setAttribute('aria-label', 'Toggle music');
    b.title = 'Music';
    b.textContent = '\u266a';
    var v = document.createElement('input');
    v.type = 'range';
    v.value = 30;
    v.setAttribute('aria-label', 'Music volume');
    v.style.cssText = 'position:fixed;left:76px;bottom:34px;width:84px;display:none;z-index:1003;accent-color:#d4af37';
    var h;
    function show() {
      v.style.display = 'block';
      clearTimeout(h);
      h = setTimeout(function () { v.style.display = 'none'; }, 3000);
    }
    var au = null, on = false;
    v.oninput = function () { if (au) au.volume = v.value / 100; show(); };
    b.addEventListener('click', function () {
      if (!au) {
        au = new Audio('https://cdn.jsdelivr.net/gh/mkrarjun/aestheticpros@main/music/browser-download-20261221T111101.508279669Z-0-mixkit-lounging-by-moonlight-40.mp3');
        au.loop = true;
        au.volume = 0.3;
        window.apAudio = au;
      }
      on = !on;
      show();
      if (on) { au.play(); b.textContent = '\u266b'; }
      else { au.pause(); b.textContent = '\u266a'; }
    });
    document.body.appendChild(v);
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
