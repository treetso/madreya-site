(function () {
  const S = window.SITE || {}, $ = id => document.getElementById(id);

  // Meta Pixel: counts visits, and clicks on the calendar.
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
  if (!/^https:\/\/calendar\.google\.com\/calendar\/(u\/\d+\/)?appointments\/schedules\/[\w-]+/.test(S.CAL_URL)) {
    box.innerHTML = '<div class="calmsg"><h2>Let’s find a time</h2><p>Email <a href="mailto:tirthesh@madreya.com">tirthesh@madreya.com</a> or call <a href="tel:+12535183070">+1 (253) 518-3070</a> and we will set up your call.</p></div>';
    return;
  }
  const frame = document.createElement('iframe');
  frame.src = S.CAL_URL.split('?')[0] + '?gv=true';
  frame.title = 'Pick a time for your call';
  frame.className = 'gcal';
  box.appendChild(frame);
  $('caltab').href = S.CAL_URL.split('?')[0];
  $('calextra').hidden = false;

  // Google does not tell this page when a booking is finished, so the pixel
  // counts the first click into the calendar instead.
  let clicked = false;
  addEventListener('blur', () => setTimeout(() => {
    if (clicked || document.activeElement !== frame) return;
    clicked = true;
    if (window.fbq) fbq('trackCustom', 'CalendarClick');
  }));
})();
