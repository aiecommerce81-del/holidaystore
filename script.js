// Basic enhancements: countdown, current year, smooth scroll, niche setter
(function(){
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

  // Set current year in footer
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth scroll for in-page anchors
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const el = $(id);
      if (el){
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Countdown to Dec 20, 2025 11:59pm (visitor's local time)
  const cd = $('#countdown');
  if (cd){
    const end = new Date(cd.dataset.deadline || '2025-12-20T23:59:00');
    const pad = (n) => String(n).padStart(2,'0');
    const tick = () => {
      const now = new Date();
      const diff = Math.max(0, end - now);
      const d = Math.floor(diff / (1000*60*60*24));
      const h = Math.floor(diff / (1000*60*60)) % 24;
      const m = Math.floor(diff / (1000*60)) % 60;
      const s = Math.floor(diff / 1000) % 60;
      if (diff <= 0) {
        cd.textContent = 'Offer ended — watch for last‑minute deals!';
        return;
      }
      cd.textContent = `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s left`;
      requestAnimationFrame(() => setTimeout(tick, 1000));
    };
    tick();
  }

  // OPTIONAL: Set your niche text (affects hero headline & subtitle)
  // Replace the value below (e.g., "pet owners", "home gym lovers", etc.)
  const NICHE = '{your niche here}';
  const nicheEl = document.getElementById('niche-text');
  if (nicheEl && NICHE && NICHE !== '{your niche here}') nicheEl.textContent = NICHE;

  // Meta & TikTok Pixels (paste your IDs and uncomment)
  // -------- Meta / Facebook Pixel --------
  // ! IMPORTANT: Ensure you disclose cookies/trackers per your region's laws.
  /*
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'YOUR_META_PIXEL_ID'); 
  fbq('track', 'PageView');
  */

  // -------- TikTok Pixel --------
  /*
  !function (w, d, t) {
    w.TiktokAnalyticsObject=t;var tt=w[t]=w[t]||[];tt.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'],
    tt.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
    for(var i=0;i<tt.methods.length;i++)tt.setAndDefer(tt,tt.methods[i]);tt.instance=function(t){var e=tt._i[t]||[];return function(){tt.push([t].concat(Array.prototype.slice.call(arguments,0)))}},
    tt.load=function(t,e){var i='https://analytics.tiktok.com/i18n/pixel/events.js';tt._i=tt._i||{},tt._i[t]=[];tt._i[t]._u=i;tt._t=tt._t||{};tt._t[t]=+new Date;var n=d.createElement('script');n.type='text/javascript',n.async=!0,n.src=i+'?sdkid='+t+'&lib='+t;var a=d.getElementsByTagName('script')[0];a.parentNode.insertBefore(n,a)};
    tt.load('YOUR_TIKTOK_PIXEL_ID'); tt.page();
  }(window, document, 'ttq');
  */

})();