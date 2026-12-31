/* MarginLab exit popup: shows once per 3 days when a visitor is about to leave. */
(function () {
  var KEY = 'ml_exit_seen', DAYS = 3;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  var last = +get(KEY) || 0;
  if (get('ml_signed') || Date.now() - last < DAYS * 864e5) return;

  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSda9q1UcrWl2pBdIUt-M2O7tOeedRsS3fUgw19omVn9hTX6JQ/';
  var OK = 'Yes, send me the free checklist and MarginLab emails. I can unsubscribe anytime.';
  var q = new URLSearchParams(location.search), raw = (q.get('src') || q.get('utm_source') || '').toLowerCase();
  var src = ({ pinterest: 'Pinterest', tiktok: 'TikTok', instagram: 'Instagram', youtube: 'YouTube', etsy: 'Etsy' })[raw] || 'Other';
  var path = location.pathname;
  var RESUME = /resume/.test(path);
  var MONEY = !RESUME && /household|monthly-budget|debt-payoff|bill-tracker|savings|net-worth|meal-planner|home-maintenance|mortgage|wedding|budget-debt|budget-calculator|debt-snowball/.test(path);
  var DEAL = RESUME
    ? { u: 'https://marginlabtemplates.etsy.com/listing/4647332821?utm_source=site&utm_medium=exit_popup&utm_campaign=rk', t: 'The ATS Resume Kit is $4.49 right now' }
    : MONEY
    ? { u: 'https://marginlabtemplates.etsy.com/listing/4647318545?utm_source=site&utm_medium=exit_popup&utm_campaign=hh', t: 'Household Money Autopilot is $4.99 right now' }
    : { u: 'https://marginlabtemplates.etsy.com/listing/4647595733?utm_source=site&utm_medium=exit_popup&utm_campaign=ea', t: 'Etsy Shop Profit Autopilot is $3.49 right now' };
  var BFORM = 'https://docs.google.com/forms/d/e/1FAIpQLSei5IwCHjwm3t9szuOrxinJkNxVeI7zuRomvXzP2zhYngg8vw/';
  var BOK = 'Yes, send me the free budget sheet and MarginLab emails. I can unsubscribe anytime.';
  if (MONEY && src === 'Other' && /facebook|fb/.test(raw)) src = 'Facebook';

  var css = '#mlx{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:#07041acc;backdrop-filter:blur(4px);opacity:0;transition:opacity .25s}' +
    '#mlx.on{opacity:1}#mlx .bx{position:relative;max-width:440px;width:100%;background:linear-gradient(160deg,#241a63,#120c3a);border:1px solid #ffd43b55;border-radius:22px;padding:28px 24px 22px;color:#f4f1ff;font:16px Inter,Arial,sans-serif;box-shadow:0 30px 80px #000a;text-align:center}' +
    '#mlx h2{margin:4px 0 8px;font-size:26px;line-height:1.15;color:#fff}#mlx p{margin:0 0 14px;color:#cfc8f5;line-height:1.45}' +
    '#mlx .gift{font-size:40px}#mlx input[type=text],#mlx input[type=email]{width:100%;min-height:48px;border-radius:12px;border:1px solid #ffffff33;background:#0b0826;color:#fff;padding:0 14px;font:16px Inter,Arial,sans-serif;margin:0 0 10px;box-sizing:border-box}' +
    '#mlx label.ck{display:flex;gap:8px;text-align:left;font-size:13px;color:#cfc8f5;margin:2px 0 12px;align-items:flex-start}' +
    '#mlx .go{width:100%;min-height:50px;border:0;border-radius:14px;background:#ffd43b;color:#1a1240;font-weight:900;font-size:17px;cursor:pointer}' +
    '#mlx .alt{display:block;margin-top:14px;color:#3ee8b5;font-weight:700;text-decoration:none}#mlx .x{position:absolute;right:10px;top:8px;background:none;border:0;color:#cfc8f5;font-size:28px;cursor:pointer;line-height:1;padding:6px 10px}' +
    '#mlx .msg{min-height:20px;font-size:14px;margin-top:8px;color:#ffd43b}';

  function show() {
    if (shown) return; shown = true; set(KEY, Date.now());
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div'); d.id = 'mlx';
    var form = '<form novalidate><input type="text" id="mlxn" placeholder="First name" autocomplete="given-name">' +
      '<input type="email" id="mlxe" placeholder="Email" autocomplete="email">' +
      '<label class="ck"><input type="checkbox" id="mlxc"> Yes, send me the free checklist and MarginLab emails. I can unsubscribe anytime.</label>' +
      '<button class="go" type="submit">Send me the free checklist</button><div class="msg" aria-live="polite"></div></form>';
    d.innerHTML = '<div class="bx" role="dialog" aria-modal="true" aria-labelledby="mlxh">' +
      '<button class="x" aria-label="Close">&times;</button><div class="gift" aria-hidden="true">&#127873;</div>' +
      (RESUME
        ? '<h2 id="mlxh">Before you go</h2><p>' + DEAL.t + ', 20% off until January 8. 3 ATS-friendly resumes, cover letters and a keyword match checker.</p>' +
          '<a class="go" style="display:block;line-height:50px;text-decoration:none" href="' + DEAL.u + '">See it on Etsy</a>' +
          '<a class="alt" href="/tools/resume-keyword-checker/">Or try our free resume keyword checker &rarr;</a></div>'
        : MONEY
        ? '<h2 id="mlxh">Wait, a free gift before you go</h2><p>A free 2027 monthly budget for Google Sheets, plus the 2027 Money Reset Checklist: 10 simple steps to a clear money plan. Sent to your inbox.</p>' +
          form.replace('the free checklist and MarginLab', 'the free budget sheet and MarginLab').replace('Send me the free checklist', 'Send me the free budget') + '<a class="alt" href="' + DEAL.u + '">Or see Household Money Autopilot on Etsy &rarr;</a></div>'
        : '<h2 id="mlxh">Wait, take a free gift</h2><p>The free Profit Leak Checklist: 12 costs that quietly eat your margin on Etsy, Amazon, eBay and Shopify. Sent to your inbox.</p>' +
          form + '<a class="alt" href="' + DEAL.u + '">Or grab ' + DEAL.t.replace(' is ', ' for ').replace(' right now', '') + ' &rarr;</a></div>');
    document.body.appendChild(d);
    requestAnimationFrame(function () { d.classList.add('on'); });
    var close = function () { d.remove(); document.removeEventListener('keydown', esc); };
    var esc = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', esc);
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    d.querySelector('.x').addEventListener('click', close);
    var fm = d.querySelector('form');
    (d.querySelector('#mlxn') || d.querySelector('.go')).focus();
    if (fm) fm.addEventListener('submit', function (e) {
      e.preventDefault();
      var m = d.querySelector('.msg'), fn = d.querySelector('#mlxn').value.trim(), em = d.querySelector('#mlxe').value.trim();
      if (!fn || !/^\S+@\S+\.\S+$/.test(em)) { m.textContent = 'Please enter your first name and a valid email.'; return; }
      if (!d.querySelector('#mlxc').checked) { m.textContent = 'Please tick the box so we can email you.'; return; }
      var data = MONEY
        ? new URLSearchParams({ 'entry.1903125516': fn, 'entry.356786174': em, 'entry.939214779': BOK, 'entry.954819291': src })
        : new URLSearchParams({ 'entry.1080674078': fn, 'entry.873552222': em, 'entry.706969077': OK, 'entry.2095920769': src });
      m.textContent = 'Sending...';
      fetch((MONEY ? BFORM : FORM) + 'formResponse', { method: 'POST', mode: 'no-cors', body: data }).then(function () {
        set('ml_signed', '1'); m.textContent = 'Done! Check your inbox in a minute.';
        try { gtag('event', 'generate_lead', { source: src, method: 'exit_popup' }); } catch (x) {}
        setTimeout(close, 2200);
      }).catch(function () { m.textContent = 'Something went wrong. Please try again.'; });
    });
    try { gtag('event', 'exit_popup_shown'); } catch (x) {}
  }

  var shown = false, start = Date.now();
  var touch = matchMedia('(hover: none)').matches;
  if (!touch) {
    document.addEventListener('mouseout', function (e) {
      if (!e.relatedTarget && e.clientY <= 0 && Date.now() - start > 6000) show();
    });
  } else {
    var maxY = 0;
    setTimeout(show, 40000);
    addEventListener('scroll', function () {
      var y = scrollY; if (y > maxY) maxY = y;
      if (maxY > innerHeight * 1.5 && maxY - y > innerHeight * 0.8) show();
    }, { passive: true });
  }
})();
