/**
 * Webin10 Dynamic Landing Page CMS Hydrator
 * Fetches real-time CMS content published by Super Admin and updates DOM elements smoothly.
 */
(function () {
  function getApiEndpoint() {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return 'http://localhost:4000/api/v1/public/cms/landing';
    }
    // Production multi-tenant api domain
    var parts = window.location.hostname.split('.');
    if (parts.length >= 2) {
      var root = parts.slice(-2).join('.');
      return window.location.protocol + '//api.' + root + '/api/v1/public/cms/landing';
    }
    return '/api/v1/public/cms/landing';
  }

  function applyCmsData(cms) {
    if (!cms) return;

    // 1. TOP ANNOUNCEMENT BANNER
    if (cms.hero && cms.hero.noticeBannerText) {
      var bannerEl = document.getElementById('cms-top-announcement');
      if (!bannerEl) {
        bannerEl = document.createElement('div');
        bannerEl.id = 'cms-top-announcement';
        bannerEl.style.cssText =
          'background: linear-gradient(90deg, #0f172a 0%, #1e293b 100%); color: #38bdf8; text-align: center; font-size: 13px; font-weight: 600; padding: 8px 16px; border-bottom: 1px solid rgba(56, 189, 248, 0.2); position: relative; z-index: 9999; display: flex; align-items: center; justify-content: center; gap: 8px;';
        document.body.insertBefore(bannerEl, document.body.firstChild);
      }
      bannerEl.innerHTML =
        '<span>' +
        cms.hero.noticeBannerText +
        '</span> <a href="' +
        (cms.hero.primaryCtaLink || '/register') +
        '" style="color: #ffffff; text-decoration: underline; margin-left: 6px; font-weight: 700;">Claim Offer &rarr;</a>';
    }

    // 2. HERO SECTION
    if (cms.hero) {
      var hBadge = document.getElementById('cms-hero-badge');
      if (hBadge && cms.hero.badge) hBadge.textContent = cms.hero.badge;

      var hGrad = document.getElementById('cms-hero-gradient');
      if (hGrad && cms.hero.gradientText) {
        // preserve thumb shape inside gradient text if exists
        var thumb = hGrad.querySelector('.thumb');
        hGrad.childNodes[0].nodeValue = cms.hero.gradientText + ' ';
      }

      var hOs = document.getElementById('cms-hero-oslabel');
      if (hOs && cms.hero.osLabel) hOs.textContent = cms.hero.osLabel;

      var hDesc = document.getElementById('cms-hero-desc');
      if (hDesc && cms.hero.description) hDesc.textContent = cms.hero.description;

      var hBtn = document.getElementById('cms-hero-btn');
      if (hBtn && cms.hero.primaryCtaText) {
        hBtn.innerHTML = '<i class="fas fa-bolt"></i> ' + cms.hero.primaryCtaText;
      }
      var hForm = document.getElementById('cms-hero-form');
      if (hForm && cms.hero.primaryCtaLink) {
        hForm.action = cms.hero.primaryCtaLink;
      }
    }

    // 3. METRICS BAR
    if (cms.metrics && cms.metrics.length >= 3) {
      for (var m = 0; m < cms.metrics.length; m++) {
        var valEl = document.getElementById('cms-metric-val-' + m);
        var lblEl = document.getElementById('cms-metric-lbl-' + m);
        if (valEl) valEl.textContent = cms.metrics[m].value;
        if (lblEl) lblEl.textContent = cms.metrics[m].label;
      }
    }

    // 4. CORE FEATURES
    if (cms.features) {
      var fSub = document.getElementById('cms-features-sub');
      if (fSub && cms.features.subTitle) fSub.textContent = cms.features.subTitle;
      var fTitle = document.getElementById('cms-features-title');
      if (fTitle && cms.features.title) fTitle.textContent = cms.features.title;

      if (cms.features.items && cms.features.items.length) {
        for (var f = 0; f < cms.features.items.length; f++) {
          var fItem = cms.features.items[f];
          var fItemTitle = document.getElementById('cms-feat-title-' + f);
          var fItemDesc = document.getElementById('cms-feat-desc-' + f);
          if (fItemTitle && fItem.title) fItemTitle.textContent = fItem.title;
          if (fItemDesc && fItem.description) fItemDesc.textContent = fItem.description;
        }
      }
    }

    // 5. SERVICES / CAPABILITIES
    if (cms.services && cms.services.items) {
      for (var s = 0; s < cms.services.items.length; s++) {
        var sItem = cms.services.items[s];
        var sTitle = document.getElementById('cms-service-title-' + s);
        var sDesc = document.getElementById('cms-service-desc-' + s);
        var sList = document.getElementById('cms-service-list-' + s);
        if (sTitle && sItem.title) sTitle.textContent = sItem.title;
        if (sDesc && sItem.description) sDesc.textContent = sItem.description;
        if (sList && sItem.bulletPoints && sItem.bulletPoints.length) {
          sList.innerHTML = sItem.bulletPoints
            .map(function (b) {
              return '<li>' + b + '</li>';
            })
            .join('');
        }
      }
    }

    // 6. WHY CHOOSE US
    if (cms.whyChoose) {
      var wcDesc = document.getElementById('cms-whychoose-desc');
      if (wcDesc && cms.whyChoose.description) wcDesc.textContent = cms.whyChoose.description;

      if (cms.whyChoose.stats && cms.whyChoose.stats.length >= 3) {
        for (var w = 0; w < cms.whyChoose.stats.length; w++) {
          var wcVal = document.getElementById('cms-whychoose-val-' + w);
          var wcLbl = document.getElementById('cms-whychoose-lbl-' + w);
          if (wcVal) wcVal.textContent = cms.whyChoose.stats[w].value;
          if (wcLbl) wcLbl.textContent = cms.whyChoose.stats[w].label;
        }
      }
    }

    // 7. TESTIMONIALS
    if (cms.testimonials && cms.testimonials.items && cms.testimonials.items.length >= 2) {
      for (var t = 0; t < cms.testimonials.items.length; t++) {
        var tItem = cms.testimonials.items[t];
        var tName = document.getElementById('cms-test-name-' + t);
        var tRole = document.getElementById('cms-test-role-' + t);
        var tQuote = document.getElementById('cms-test-quote-' + t);
        if (tName && tItem.name) tName.textContent = tItem.name;
        if (tRole && tItem.role) tRole.textContent = tItem.role;
        if (tQuote && tItem.quote) tQuote.textContent = tItem.quote;
      }
    }

    // 8. PRICING PLANS
    if (cms.pricing && cms.pricing.plans) {
      for (var p = 0; p < cms.pricing.plans.length; p++) {
        var plan = cms.pricing.plans[p];
        var pPrice = document.getElementById('cms-price-val-' + p);
        var pPeriod = document.getElementById('cms-price-period-' + p);
        var pDesc = document.getElementById('cms-price-desc-' + p);
        var pList = document.getElementById('cms-price-features-' + p);
        var pBtn = document.getElementById('cms-price-btn-' + p);

        if (pPrice && plan.price) pPrice.textContent = plan.price;
        if (pPeriod && plan.period) pPeriod.textContent = plan.period;
        if (pDesc && plan.description) pDesc.textContent = plan.description;
        if (pBtn && plan.ctaLink) pBtn.href = plan.ctaLink;
        if (pList && plan.features) {
          pList.innerHTML = plan.features
            .map(function (feat) {
              return (
                '<li class="mb-2"><i class="fas fa-check-circle text-success me-2"></i> ' +
                feat +
                '</li>'
              );
            })
            .join('');
        }
      }
    }

    // 9. FOOTER
    if (cms.footer) {
      var ftAddr = document.getElementById('cms-footer-address');
      if (ftAddr && cms.footer.address) ftAddr.textContent = cms.footer.address;

      var ftPhone = document.getElementById('cms-footer-phone');
      if (ftPhone && cms.footer.phone) {
        ftPhone.textContent = cms.footer.phone;
        ftPhone.href = 'tel:' + cms.footer.phone.replace(/\s+/g, '');
      }

      var ftEmail = document.getElementById('cms-footer-email');
      if (ftEmail && cms.footer.email) {
        ftEmail.textContent = cms.footer.email;
        ftEmail.href = 'mailto:' + cms.footer.email;
      }

      var ftCopy = document.getElementById('cms-footer-copyright');
      if (ftCopy && cms.footer.copyright) ftCopy.textContent = cms.footer.copyright;
    }
  }

  // Fetch from public API
  var endpoint = getApiEndpoint();
  fetch(endpoint)
    .then(function (res) {
      if (!res.ok) throw new Error('CMS API response not OK');
      return res.json();
    })
    .then(function (json) {
      if (json && json.data && json.data.content) {
        applyCmsData(json.data.content);
      }
    })
    .catch(function (err) {
      // Graceful fallback to static HTML
      console.info('CMS live hydrator: fallback to built-in static content.', err);
    });
})();
