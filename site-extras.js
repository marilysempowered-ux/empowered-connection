/* Extras restored from the earlier live version: PostHog, Flodesk, mobile nav, Intimacy Artistry popup.
   Loaded with <script src="site-extras.js" defer></script> */

// PostHog analytics
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init Ge ws me Ai capture Ke calculateEventProperties Ws register register_once register_for_session unregister unregister_for_session Ts getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups setOptedIn setOptedOut hasOptedIn hasOptedOut clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init('phc_vtGetNT7JjRiHuzkcAFwy3Qr9o5wNLW9V4XzbdYPso2k', { api_host: 'https://us.i.posthog.com', person_profiles: 'identified_only' });

// Vercel analytics queue
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };

// Flodesk universal script
  (function(w, d, t, h, s, n) {
    w.FlodeskObject = n;
    var fn = function() { (w[n].q = w[n].q || []).push(arguments); };
    w[n] = w[n] || fn;
    var f = d.getElementsByTagName(t)[0];
    var v = '?v=' + Math.floor(new Date().getTime() / (120 * 1000)) * 60;
    var sm = d.createElement(t); sm.async = true; sm.type = 'module'; sm.src = h + s + '.mjs' + v;
    f.parentNode.insertBefore(sm, f);
    var sn = d.createElement(t); sn.async = true; sn.noModule = true; sn.src = h + s + '.js' + v;
    f.parentNode.insertBefore(sn, f);
  })(window, document, 'script', 'https://assets.flodesk.com', '/universal', 'fd');

// Popup HTML (injected at the end of <body>)
var IA_POPUP_HTML = `
<div class="ff-6ac014abe49098309b4024e9" id="iaRoot" data-ff-el="root" data-ff-version="3" data-ff-type="popup" data-ff-name="popupNoImage" data-ff-stage="default" data-section="ia_invite_popup">
  <div data-ff-el="config" data-ff-config="eyJ0cmlnZ2VyIjp7Im1vZGUiOiJpbW1lZGlhdGVseSIsInZhbHVlIjowfSwib25TdWNjZXNzIjp7Im1vZGUiOiJtZXNzYWdlIiwibWVzc2FnZSI6IiIsInJlZGlyZWN0VXJsIjoiIn0sImNvaSI6dHJ1ZSwic2hvd0ZvclJldHVyblZpc2l0b3JzIjp0cnVlLCJub3RpZmljYXRpb24iOnRydWUsImdkcHIiOnsiYWNjZXB0c01hcmtldGluZyI6ZmFsc2UsInByaXZhY3lQb2xpY3kiOnsiZW5hYmxlZCI6ZmFsc2UsIm1hbmRhdG9yeSI6ZmFsc2V9fSwidHJhY2tpbmdDb25maWciOnsibWV0YVBpeGVsSWQiOiIiLCJjb29raWVCYW5uZXJFbmFibGVkIjpmYWxzZSwiZ29vZ2xlQW5hbHl0aWNzSWQiOiIifX0=" style="display: none"></div>
  <div class="ff-6ac014abe49098309b4024e9__modal fd-modal" data-ff-el="modal" id="iaModal" role="dialog" aria-modal="true" aria-label="Intimacy Artistry invitation">
    <div class="ff-6ac014abe49098309b4024e9__modal-dialog fd-modal__dialog" data-ff-el="modal-dialog">
      <div class="ff-6ac014abe49098309b4024e9__modal-content fd-modal__content" data-ff-el="modal-content">
        <div class="ff-6ac014abe49098309b4024e9__modal-body fd-modal__body" data-ff-el="modal-body">
          <div class="ff-6ac014abe49098309b4024e9__wrapper">
            <form class="ff-6ac014abe49098309b4024e9__form" action="https://form.flodesk.com/forms/6ac014abe49098309b4024e9/submit" method="post" data-ff-el="form">
              <div class="ff-6ac014abe49098309b4024e9__title">
                <div style="word-break:break-word">
                  <div style="line-height:0.5;" data-paragraph="true"><span style="font-size:30px;">Be invited first to our</span></div>
                  <div data-paragraph="true"><span style="font-size:30px;">signature group offering</span></div>
                  <div style="line-height:1.8;" data-paragraph="true"><span style="font-family:Brittany-Signature;font-size:61px;"><strong>Intimacy Artistry</strong></span></div>
                </div>
              </div>
              <div class="ff-6ac014abe49098309b4024e9__subtitle">
                <div style="word-break:break-word">
                  <div data-paragraph="true">A comprehensive experience - with<strong> </strong>programs such as Closer through Conflicts, Erotic Life and Orgasmic Intimacy - designed for couples and individuals ready to reclaim and cocreate the connection &amp; intimacy they desire, and who want to do it alongside community.</div>
                </div>
              </div>
              <div class="ff-6ac014abe49098309b4024e9__content fd-form-content" data-ff-el="content">
                <div class="ff-6ac014abe49098309b4024e9__fields" data-ff-el="fields">

                  <div class="ff-6ac014abe49098309b4024e9__field fd-form-group">
                    <input id="ff-6ac014abe49098309b4024e9-firstName" class="ff-6ac014abe49098309b4024e9__control fd-form-control" type="text" maxlength="255" name="firstName" placeholder="First name" data-ff-tab="firstName::lastName" />
                    <label for="ff-6ac014abe49098309b4024e9-firstName" class="ff-6ac014abe49098309b4024e9__label fd-form-label">
                      <div>
                        <div>First name</div>
                      </div>
                    </label>
                  </div>

                  <div class="ff-6ac014abe49098309b4024e9__field fd-form-group">
                    <input id="ff-6ac014abe49098309b4024e9-lastName" class="ff-6ac014abe49098309b4024e9__control fd-form-control" type="text" maxlength="255" name="lastName" placeholder="Last name" data-ff-tab="lastName:firstName:email" />
                    <label for="ff-6ac014abe49098309b4024e9-lastName" class="ff-6ac014abe49098309b4024e9__label fd-form-label">
                      <div>
                        <div>Last name</div>
                      </div>
                    </label>
                  </div>

                  <div class="ff-6ac014abe49098309b4024e9__field fd-form-group">
                    <input id="ff-6ac014abe49098309b4024e9-email" class="ff-6ac014abe49098309b4024e9__control fd-form-control" type="text" maxlength="255" name="email" placeholder="Email address" data-ff-tab="email:lastName:submit" required />
                    <label for="ff-6ac014abe49098309b4024e9-email" class="ff-6ac014abe49098309b4024e9__label fd-form-label">
                      <div>
                        <div>Email address</div>
                      </div>
                    </label>
                  </div>

                  <input type="text" maxlength="255" name="confirm_email_address" style="display: none" />
                </div>

                <div class="ff-6ac014abe49098309b4024e9__footer" data-ff-el="footer">
                  <button type="submit" class="ff-6ac014abe49098309b4024e9__button fd-btn" data-ff-el="submit" data-ff-tab="submit">
                    <div><span data-draw-element="editable">I am an Intimacy Artist. &nbsp;Ready to co-create a masterpiece! &nbsp;🎨 👩‍🎨 💖 &nbsp;→</span></div>
                  </button>
                </div>

              </div>
              <div class="ff-6ac014abe49098309b4024e9__success fd-form-success" data-ff-el="success">
                <div class="ff-6ac014abe49098309b4024e9__success-message">
                  <div>
                    <div>
                      <div data-paragraph="true">&nbsp;</div>
                      <div data-paragraph="true"><span style="font-family:Libre-Baskerville;font-size:25px;font-weight:400;"><strong>Welcome to the&nbsp;</strong></span></div>
                      <div data-paragraph="true"><span style="font-family:Libre-Baskerville;font-size:25px;font-weight:400;"><strong>Intimacy Artist Community!</strong></span></div>
                      <div data-paragraph="true">&nbsp;</div>
                      <div data-paragraph="true"><span style="font-family:Libre-Baskerville;font-size:19px;font-weight:400;">IMPORTANT:</span><br><span style="font-family:Poppins, sans-serif;font-size:20px;font-weight:400;"><strong>Check your emails to confirm</strong></span></div>
                      <div data-paragraph="true"><span style="font-family:Poppins, sans-serif;font-size:20px;font-weight:400;"><strong>&nbsp;you want to receive our emails!</strong></span></div>
                      <div data-paragraph="true"><span style="font-family:Poppins, sans-serif;font-size:18px;font-weight:400;">→ Once confirmed, you'll be at the top of our list to receive exclusive invitations as soon as they open.</span></div>
                      <div data-paragraph="true">&nbsp;</div>
                      <div data-paragraph="true"><span style="font-family:Libre-Baskerville;font-size:21px;font-weight:400;"><i><strong>See you inside the&nbsp;</strong></i></span></div>
                      <div data-paragraph="true"><span style="font-family:Libre-Baskerville;font-size:21px;font-weight:400;"><i><strong>Intimacy Artist Community! ✨</strong></i></span></div>
                      <div data-paragraph="true">&nbsp;</div>
                      <div data-paragraph="true"><span style="font-family:Poppins, sans-serif;font-size:16px;font-weight:400;"><i>*Note: &nbsp;it may take up to 1h to receive the welcome email.</i></span><br><span style="font-family:Poppins, sans-serif;font-size:16px;font-weight:400;"><i>To make sure it lands in your inbox,&nbsp;</i></span><br><span style="font-family:Poppins, sans-serif;font-size:14px;font-weight:400;"><i><strong>→ add &nbsp;marilys@empowered-connection.com to your contacts&nbsp;</strong></i></span></div>
                      <div data-paragraph="true"><br><span style="font-family:Poppins, sans-serif;font-size:17px;font-weight:400;">For more support, email us ❤</span></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="ff-6ac014abe49098309b4024e9__error fd-form-error" data-ff-el="error"></div>
            </form>
          </div>
        </div>
        <button class="ff-6ac014abe49098309b4024e9__modal-close fd-modal__close" data-ff-el="modal-close" id="iaClose" aria-label="Close">
          <svg style="width: 1em" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14.51 14.51" aria-hidden="true" focusable="false">
            <line x1="1" y1="1" x2="13.51" y2="13.51" fill="none" stroke="currentColor" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" />
            <line x1="13.51" y1="1" x2="1" y2="13.51" fill="none" stroke="currentColor" stroke-linecap="round" stroke-miterlimit="10" stroke-width="2" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</div>
`;

document.addEventListener('DOMContentLoaded', function () {
  document.body.insertAdjacentHTML('beforeend', IA_POPUP_HTML);

  // Flodesk form handler
  if (window.fd) {
    window.fd('form:handle', { formId: '6ac014abe49098309b4024e9', rootEl: '.ff-6ac014abe49098309b4024e9' });
  } else {
    window.addEventListener('load', function () {
      if (window.fd) window.fd('form:handle', { formId: '6ac014abe49098309b4024e9', rootEl: '.ff-6ac014abe49098309b4024e9' });
    });
  }

  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  document.querySelectorAll('.nav-dropdown-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      if (window.innerWidth <= 960) { e.preventDefault(); toggle.parentElement.classList.toggle('open'); }
    });
  });

  // Intimacy Artistry invitation popup
  var iaModal = document.getElementById('iaModal');
  function openIA(source) {
    iaModal.classList.add('fd-is-open');
    document.body.style.overflow = 'hidden';
    if (navLinks) navLinks.classList.remove('open');
    if (navToggle) { navToggle.classList.remove('open'); navToggle.setAttribute('aria-expanded', false); }
    if (window.posthog) posthog.capture('ia_invite_popup_opened', { source: source || 'button' });
  }
  function closeIA() {
    iaModal.classList.remove('fd-is-open');
    document.body.style.overflow = '';
    if (location.hash === '#invitation') history.replaceState(null, '', location.pathname + location.search);
  }
  document.querySelectorAll('[data-ia-open]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); openIA(el.getAttribute('data-ia-source') || 'nav'); });
  });
  document.getElementById('iaClose').addEventListener('click', function (e) { e.preventDefault(); closeIA(); });
  iaModal.addEventListener('click', function (e) { if (!e.target.closest('.fd-modal__content')) closeIA(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && iaModal.classList.contains('fd-is-open')) closeIA(); });
  if (location.hash === '#invitation') openIA('direct_link');
});
