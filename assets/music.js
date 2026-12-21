(function () {
  function clean() {
    document.querySelectorAll('input[placeholder]').forEach(function (i) {
      if (i.placeholder.indexOf('Ultra') > -1) i.placeholder = i.placeholder.split(' Ultra').join('');
    });
    document.querySelectorAll('a').forEach(function (a) {
      var t = a.textContent.trim();
      if (/original Skin Architect/i.test(t)) {
        var p = a.closest('p');
        if (p) p.style.display = 'none'; else a.style.display = 'none';
      }
      if (/telegram|t\.me/i.test(a.href + ' ' + t)) a.href = 'https://t.me/ARJUN_MKR';
      if (/arjun\.mkr_/i.test(a.href)) a.href = 'https://www.instagram.com/aestheticpros_/';
    });
    document.querySelectorAll('section,div').forEach(function (el) {
      var tx = el.textContent || '';
      if (tx.length < 5000 && /(ORIGINAL ABOUT|ORIGINAL CONTACT|Earlier original)/.test(tx)) {
        var heads = el.querySelectorAll('h2,h3,h4');
        var dup = false;
        heads.forEach(function (hd) { if (/original|Earlier original/i.test(hd.textContent) || /Contact AestheticPros|About Arjun/.test(hd.textContent)) dup = true; });
        if (dup && el.querySelectorAll('section,div').length < 40) el.style.display = 'none';
      }
    });
    document.querySelectorAll('img[src*="arjun-doctor-about"]').forEach(function (img) {
      img.style.display = 'block';
      img.style.maxWidth = '100%';
      img.style.height = 'auto';
      img.style.margin = '0 auto';
      img.style.borderRadius = '16px';
      if (img.parentElement) img.parentElement.style.display = 'block';
    });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = w.nextNode())) {
      var v = n.nodeValue, o = v;
      var map = {'Chest':'Chest acne','Comedonal':'Comedonal acne','Hormonal-pattern':'Hormonal-pattern acne','Inflammatory':'Inflammatory acne','Nodulocystic':'Nodulocystic acne','Routine \u2014 hair, curly/':'Routine \u2014 hair, curly/dry','Routine \u2014 scalp,':'Routine \u2014 scalp, dandruff/oily','Scrubbing harder clears':'Scrubbing harder clears acne','Drinking extra water alone clears':'Drinking extra water alone clears acne','Makeup is the cause of all':'Makeup is the cause of all acne'};       if (map[v.trim()]) v = map[v.trim()];       if (v.trim() === 'Ultra') v = '';
      v = v.split('Ultra tools').join('Tools');
      v = v.split('Ultra library').join('library');
      v = v.split(' Ultra').join('');
      v = v.split('creator tools').join('tools');
      v = v.split('Creator Studio').join('Coach');
      v = v.split('PRIME, ').join('');
      v = v.split('@arjun_mkr').join('@ARJUN_MKR');
      v = v.split('@arjun.mkr_').join('@aestheticpros_');
      v = v.split(' Proven Results.').join('');
      if (v !== o) n.nodeValue = v;
    }
  }
  function init() {
    var footer = document.querySelector('.ap-footer');
    if (footer && !footer.querySelector('.ap-social')) {
      var s = document.createElement('div');
      s.className = 'ap-social';
      s.innerHTML = '<a href="https://www.instagram.com/aestheticpros_/" target="_blank" rel="noopener" aria-label="Instagram">INSTAGRAM</a><a href="mailto:arjunaesthetic.official@gmail.com" aria-label="Email">EMAIL</a>';
      footer.appendChild(s);
    }
    clean();
    setInterval(clean, 800);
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
