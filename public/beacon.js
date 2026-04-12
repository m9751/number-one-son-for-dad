/* SmokinTerritory Engagement Beacon — Frank's Health Hub
   Adapted from canonical beacon-template.js v2 */
(function() {
  var PID = 'frank-health-hub';
  var BEACON = 'https://smokin-territory.vercel.app/api/beacon';
  var ref = new URLSearchParams(window.location.search).get('ref') || '';

  /* --- Session management --- */
  var sid = sessionStorage.getItem('st_sid');
  if (!sid) {
    sid = 'sess_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
    sessionStorage.setItem('st_sid', sid);
  }

  /* --- Return visit detection via localStorage --- */
  var storeKey = 'st_beacon_' + PID;
  var prior = null;
  try { prior = JSON.parse(localStorage.getItem(storeKey)); } catch(e) {}
  var visitNumber = 1;
  var isReturn = false;
  if (prior && prior.last_ts) {
    var hoursSince = (Date.now() - prior.last_ts) / 3600000;
    if (hoursSince > 1) {
      isReturn = true;
      visitNumber = (prior.visit_count || 1) + 1;
    }
  }
  try {
    localStorage.setItem(storeKey, JSON.stringify({
      last_session_id: sid,
      last_ts: Date.now(),
      visit_count: visitNumber
    }));
  } catch(e) {}

  /* --- Send helper --- */
  function send(eventType, fields) {
    var payload = {
      proposal_id: PID,
      session_id: sid,
      event_type: eventType,
      referrer: ref || document.referrer || null,
      slide_number: (fields && fields.slide_number) || 0,
      slide_title: (fields && fields.slide_title) || null,
      duration_seconds: (fields && fields.duration_seconds) || null,
      metadata: (fields && fields.metadata) || {}
    };
    var body = JSON.stringify(payload);
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(BEACON, new Blob([body], {type: 'application/json'}));
      } else {
        fetch(BEACON, {method:'POST', body:body, headers:{'Content-Type':'application/json'}, keepalive:true});
      }
    } catch(e) {}
  }

  /* --- 1. Return visit event --- */
  if (isReturn) {
    var daysSince = prior ? Math.round((Date.now() - prior.last_ts) / 86400000 * 10) / 10 : 0;
    send('return_visit', {metadata: {visit_number: visitNumber, days_since_last: daysSince}});
  }

  /* --- 2. Page opened --- */
  send('proposal_opened', {metadata: {
    viewport_width: window.innerWidth,
    viewport_height: window.innerHeight,
    is_return_visit: isReturn
  }});

  /* --- 3. Section tracking (IntersectionObserver) --- */
  var viewed = {};
  var slideStart = {};
  function initSectionTracking() {
    var sections = document.querySelectorAll('section[id], [data-slide]');
    if (!sections.length) return;
    var slideObs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        var el = entry.target;
        var id = el.id || el.getAttribute('data-slide') || '';
        var num = parseInt(el.getAttribute('data-slide-number') || '0') || Array.prototype.indexOf.call(sections, el) + 1;
        var title = el.getAttribute('data-slide-title') || (el.querySelector('h1,h2,h3') ? el.querySelector('h1,h2,h3').textContent.trim() : id);
        if (entry.isIntersecting) {
          slideStart[id] = Date.now();
          if (!viewed[id]) {
            viewed[id] = true;
            send('slide_viewed', {slide_number: num, slide_title: title});
          }
        } else if (slideStart[id]) {
          var secs = Math.round((Date.now() - slideStart[id]) / 1000);
          if (secs > 1) {
            send('time_on_slide', {slide_number: num, slide_title: title, duration_seconds: secs});
          }
          delete slideStart[id];
        }
      });
    }, {threshold: 0.4});
    sections.forEach(function(s) { slideObs.observe(s); });
  }

  /* Re-init on Next.js client navigation */
  var lastPath = window.location.pathname;
  function checkNavigation() {
    if (window.location.pathname !== lastPath) {
      lastPath = window.location.pathname;
      viewed = {};
      slideStart = {};
      send('slide_viewed', {slide_number: 0, slide_title: 'Tab: ' + lastPath.replace('/', '')});
      setTimeout(initSectionTracking, 500);
    }
    requestAnimationFrame(checkNavigation);
  }
  requestAnimationFrame(checkNavigation);

  /* Initial section tracking */
  if (document.readyState === 'complete') {
    initSectionTracking();
  } else {
    window.addEventListener('load', initSectionTracking);
  }

  /* --- 4. Scroll depth sentinels --- */
  var depthFired = {};
  function createSentinels() {
    [25, 50, 75, 100].forEach(function(pct) {
      var sentinel = document.createElement('div');
      sentinel.style.cssText = 'position:absolute;left:0;width:1px;height:1px;pointer-events:none;';
      sentinel.setAttribute('data-depth', pct);
      document.body.style.position = document.body.style.position || 'relative';
      document.body.appendChild(sentinel);
      function position() {
        var docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        sentinel.style.top = Math.round(docHeight * pct / 100) + 'px';
      }
      position();
      window.addEventListener('resize', position);
      var depthObs = new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting && !depthFired[pct]) {
          depthFired[pct] = true;
          send('scroll_depth', {metadata: {depth_pct: pct}});
        }
      }, {threshold: 0});
      depthObs.observe(sentinel);
    });
  }
  if (document.readyState === 'complete') createSentinels();
  else window.addEventListener('load', createSentinels);

  /* --- 5. CTA click tracking --- */
  document.addEventListener('click', function(e) {
    var cta = e.target.closest('[data-cta]');
    if (cta) {
      var ctaText = cta.getAttribute('data-cta-text') || cta.textContent.trim().slice(0, 100);
      var ctaUrl = cta.href || cta.getAttribute('data-cta-url') || '';
      var section = cta.closest('section[id], [data-slide]');
      var slideNum = 0;
      var slideTitle = '';
      if (section) {
        slideNum = parseInt(section.getAttribute('data-slide-number') || '0');
        slideTitle = section.getAttribute('data-slide-title') || '';
      }
      send('cta_clicked', {
        slide_number: slideNum,
        slide_title: slideTitle,
        metadata: {cta_text: ctaText, cta_url: ctaUrl}
      });
    }
  });

  /* --- 6. Link click tracking --- */
  document.addEventListener('click', function(e) {
    var link = e.target.closest('a[href]');
    if (link && !link.closest('[data-cta]')) {
      var isOutbound = false;
      try { isOutbound = new URL(link.href).hostname !== window.location.hostname; } catch(e) {}
      var section = link.closest('section[id], [data-slide]');
      var slideNum = 0;
      var slideTitle = '';
      if (section) {
        slideNum = parseInt(section.getAttribute('data-slide-number') || '0');
        slideTitle = section.getAttribute('data-slide-title') || '';
      }
      send('link_clicked', {
        slide_number: slideNum,
        slide_title: slideTitle,
        metadata: {link_text: link.textContent.trim().slice(0, 100), link_url: link.href, is_outbound: isOutbound}
      });
    }
  });

  /* --- 7. Flush on exit --- */
  window.addEventListener('beforeunload', function() {
    var sections = document.querySelectorAll('section[id], [data-slide]');
    Object.keys(slideStart).forEach(function(id) {
      var secs = Math.round((Date.now() - slideStart[id]) / 1000);
      if (secs > 1) {
        var el = document.getElementById(id) || document.querySelector('[data-slide="' + id + '"]');
        var num = 0;
        var title = id;
        if (el) {
          num = parseInt(el.getAttribute('data-slide-number') || '0') || Array.prototype.indexOf.call(sections, el) + 1;
          title = el.getAttribute('data-slide-title') || id;
        }
        send('time_on_slide', {slide_number: num, slide_title: title, duration_seconds: secs});
      }
    });
  });
})();
