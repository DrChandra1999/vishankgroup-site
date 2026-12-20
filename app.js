(function () {
  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Living register: a new enquiry is written in and stamped every few seconds.
  var rows = document.getElementById('reg-rows');
  var count = document.getElementById('reg-count');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = document.documentElement.lang || 'en';
  if (rows && !reduce && lang === 'en') {
    var feed = [
      ['Google Maps', '#34a853', 'Directions from Palsana', 'ANSWERED', ''],
      ['WhatsApp', '#1f9d55', 'Gynaecologist on Saturday?', 'BOOKED', ''],
      ['Website', '#2340a8', 'Physiotherapy fees', 'ANSWERED', ''],
      ['YouTube video', '#d93025', 'Thyroid test timing', 'BOOKED', ''],
      ['Phone call', '#e8731a', 'Dressing change today', 'CALL 4 PM', 'wait'],
      ['Facebook', '#1877f2', 'Sonography slot', 'BOOKED', ''],
      ['Google ad', '#fbbc04', 'Fever clinic hours', 'BOOKED', ''],
      ['Referral', '#6b4fbb', 'Ortho second opinion', 'BOOKED', '']
    ];
    var i = 0, total = rows.children.length, minute = 21 * 60 + 30;
    var tick = function () {
      if (document.hidden) return;
      var f = feed[i % feed.length]; i++;
      minute += 7 + (i * 13) % 19;
      var h = Math.floor(minute / 60) % 12 || 12, m = minute % 60;
      var li = document.createElement('li');
      li.className = 'enter';
      li.innerHTML = '<span class="t">' + h + ':' + (m < 10 ? '0' : '') + m + '</span>' +
        '<span class="src"><i style="background:' + f[1] + '"></i>' + f[0] + '</span>' +
        '<span class="q">' + f[2] + '</span><span class="stamp ' + f[4] + '">' + f[3] + '</span>';
      rows.removeChild(rows.firstElementChild);
      rows.appendChild(li);
      total++;
      if (count) count.textContent = total + ' enquiries · 0 missed';
    };
    setTimeout(function () { tick(); setInterval(tick, 3200); }, 1800);
  }

  var d = document.getElementById('reg-date');
  var lang = document.documentElement.lang || 'en';
  if (d) {
    try { d.textContent = new Date().toLocaleDateString(lang === 'hi' ? 'hi-IN' : lang === 'gu' ? 'gu-IN' : 'en-IN', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {}
  }

  // Free check form opens a WhatsApp draft.
  var form = document.getElementById('check-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var h = form.hospital.value.trim(), a = form.area.value.trim(), p = form.phone.value.trim();
      var err = document.getElementById('check-err');
      if (!h || !a || p.replace(/\D/g, '').length < 10) {
        err.textContent = !h ? 'Enter your hospital name.' : !a ? 'Enter your area or city.' : 'Enter a 10-digit WhatsApp number.';
        (!h ? form.hospital : !a ? form.area : form.phone).focus();
        return;
      }
      err.textContent = '';
      var text = 'Hello ViShank, I would like a free hospital check.\nHospital: ' + h + '\nArea: ' + a + '\nWhatsApp: ' + p;
      window.open('https://wa.me/919265390166?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
