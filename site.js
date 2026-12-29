(function () {
  const S = window.SITE || {}, $ = id => document.getElementById(id);

  // Meta Pixel: counts visits, and bookings that came from an ad.
  if (/^\d+$/.test(S.PIXEL_ID)) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', S.PIXEL_ID);
    fbq('track', 'PageView');
  }

  // Contact form: opens the visitor's own email app, so nothing is lost or pretended.
  const form = $('signup');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const text = 'Name: ' + $('name').value + '\nEmail: ' + $('email').value + '\nPhone: ' + $('phone').value +
      '\nText messages: ' + ($('sms_consent').checked ? 'Yes, I agree to receive text messages from MADREYA (' + new Date().toLocaleString() + ')' : 'No') + '\n\nMessage: ';
    location.href = 'mailto:tirthesh@madreya.com?subject=' + encodeURIComponent('Website inquiry') + '&body=' + encodeURIComponent(text);
    $('thanks').hidden = false;
  });

  // Client results: shown only once real ones are in settings.js
  const list = $('results-list');
  if (list && S.RESULTS && S.RESULTS.length) {
    for (const r of S.RESULTS) {
      const card = list.appendChild(document.createElement('div'));
      card.className = 'card';
      for (const [cls, text] of [['big', r.number], ['', r.text], ['note', r.client]]) {
        const el = card.appendChild(document.createElement(cls === 'big' ? 'div' : 'p'));
        el.className = cls;
        el.textContent = text || '';
      }
    }
    $('results').hidden = false;
  }

  // Calendar
  const box = $('cal');
  if (!box || window.PREVIEW) return;
  if (!S.CAL_LINK) {
    box.innerHTML = '<div class="calmsg"><h2>Let’s find a time</h2><p>Email <a href="mailto:tirthesh@madreya.com">tirthesh@madreya.com</a> or call <a href="tel:+12535183070">+1 (253) 518-3070</a> and we will set up your call.</p></div>';
    return;
  }
  (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
  Cal("init", "call", { origin: "https://app.cal.com" });
  Cal.config = Cal.config || {};
  Cal.config.forwardQueryParams = true; // keeps the ad's name (utm tags) with the booking
  Cal.ns.call("inline", { elementOrSelector: "#cal", calLink: S.CAL_LINK, config: { layout: "month_view", theme: "light" } });
  Cal.ns.call("ui", { theme: "light", hideEventTypeDetails: true, layout: "month_view", cssVarsPerTheme: { light: { "cal-brand": "#0a0a0a" } } });
  let done = false;
  Cal.ns.call("on", { action: "bookingSuccessfulV2", callback: function () {
    if (done) return;
    done = true;
    if (window.fbq) fbq('track', 'Schedule');
    box.hidden = true;
    $('booked').hidden = false;
    $('booked').focus();
  } });
})();
