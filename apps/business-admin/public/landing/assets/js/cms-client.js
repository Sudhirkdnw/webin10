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

    // 0. BRANDING (Logos & Favicon)
    if (cms.branding) {
      if (cms.branding.logoUrl) {
        var navImg = document.getElementById('cms-nav-logo-img');
        var navFallback = document.getElementById('cms-nav-logo-fallback');
        if (navImg) {
          navImg.src = cms.branding.logoUrl;
          navImg.style.display = 'inline-block';
          if (navFallback) navFallback.style.display = 'none';
        }
      }
      if (cms.branding.footerLogoUrl) {
        var ftImg = document.getElementById('cms-footer-logo-img');
        var ftFallback = document.getElementById('cms-footer-logo-fallback');
        if (ftImg) {
          ftImg.src = cms.branding.footerLogoUrl;
          ftImg.style.display = 'inline-block';
          if (ftFallback) ftFallback.style.display = 'none';
        }
      }
      if (cms.branding.faviconUrl) {
        var fav = document.querySelector('link[rel="shortcut icon"], link[rel="icon"]');
        if (fav) fav.href = cms.branding.faviconUrl;
      }
    }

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

    // 5. ABOUT WEBIN10
    if (cms.about) {
      var abSub = document.getElementById('cms-about-sub');
      if (abSub && cms.about.subTitle) abSub.textContent = cms.about.subTitle;

      var abTitle = document.getElementById('cms-about-title');
      if (abTitle && cms.about.title) {
        if (cms.about.title.indexOf('Webin10 OS') !== -1) {
          abTitle.innerHTML = cms.about.title.replace('Webin10 OS', '<span>Webin10 OS</span>');
        } else {
          abTitle.textContent = cms.about.title;
        }
      }

      var abDesc = document.getElementById('cms-about-desc');
      if (abDesc && cms.about.description) abDesc.textContent = cms.about.description;

      var abB1 = document.getElementById('cms-about-bullet-1');
      if (abB1 && cms.about.bullet1) abB1.textContent = cms.about.bullet1;

      var abB2 = document.getElementById('cms-about-bullet-2');
      if (abB2 && cms.about.bullet2) abB2.textContent = cms.about.bullet2;

      var abBtn = document.getElementById('cms-about-btn');
      if (abBtn) {
        if (cms.about.ctaText) abBtn.textContent = cms.about.ctaText;
        if (cms.about.ctaLink) abBtn.href = cms.about.ctaLink;
      }

      if (cms.about.image) {
        var abImg = document.getElementById('cms-about-img');
        if (abImg) abImg.src = cms.about.image;
      }
    }

    // 6. SERVICES / CAPABILITIES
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

    // 7. WHY CHOOSE US
    if (cms.whyChoose) {
      var wcSub = document.getElementById('cms-whychoose-sub');
      if (wcSub && cms.whyChoose.subTitle) wcSub.textContent = cms.whyChoose.subTitle;

      var wcTitle = document.getElementById('cms-whychoose-title');
      if (wcTitle && cms.whyChoose.title) wcTitle.textContent = cms.whyChoose.title;

      var wcDesc = document.getElementById('cms-whychoose-desc');
      if (wcDesc && cms.whyChoose.description) wcDesc.textContent = cms.whyChoose.description;

      if (cms.whyChoose.image) {
        var wcImg = document.getElementById('cms-whychoose-img');
        if (wcImg) wcImg.src = cms.whyChoose.image;
      }

      if (cms.whyChoose.stats && cms.whyChoose.stats.length >= 3) {
        for (var w = 0; w < cms.whyChoose.stats.length; w++) {
          var wcVal = document.getElementById('cms-whychoose-val-' + w);
          var wcLbl = document.getElementById('cms-whychoose-lbl-' + w);
          if (wcVal) wcVal.textContent = cms.whyChoose.stats[w].value;
          if (wcLbl) wcLbl.textContent = cms.whyChoose.stats[w].label;
        }
      }
    }

    // 7.5. TEAM MEMBERS (Unlimited Dynamic CMS items)
    if (cms.team) {
      var tmSub = document.getElementById('cms-team-sub');
      if (tmSub && cms.team.subTitle) tmSub.textContent = cms.team.subTitle;

      var tmTitle = document.getElementById('cms-team-title');
      if (tmTitle && cms.team.title) tmTitle.textContent = cms.team.title;

      var tmContainer = document.getElementById('cms-team-container');
      if (tmContainer && cms.team.members && cms.team.members.length) {
        tmContainer.innerHTML = cms.team.members
          .map(function (m, idx) {
            var delay = (idx % 3) * 200;
            var photoUrl = m.photo || 'assets/img/team/' + ((idx % 5) + 6) + '.jpg';
            var socialHtml = m.socialLink
              ? '<li><a href="' + m.socialLink + '" target="_blank"><i class="fa-brands fa-linkedin-in"></i></a></li>'
              : '';

            return (
              '<div class="col-lg-4 col-md-6 mb-30">' +
              '  <div class="team-style-one-item wow fadeInUp" data-wow-delay="' + delay + 'ms">' +
              '    <div class="thumb">' +
              '      <img src="' + photoUrl + '" alt="' + (m.name || 'Team') + '" style="height: 320px; width: 100%; object-fit: cover; border-radius: 20px;">' +
              '      <div class="shape"><img src="assets/img/shape/19.png" alt="shape"></div>' +
              '    </div>' +
              '    <div class="info">' +
              '      <h3><a href="#about">' + (m.name || '') + '</a></h3>' +
              '      <span>' + (m.role || '') + '</span>' +
              (m.bio ? '      <p style="font-size: 13px; color: #64748b; margin-top: 6px;">' + m.bio + '</p>' : '') +
              (socialHtml ? '      <ul class="social" style="margin-top: 10px;">' + socialHtml + '</ul>' : '') +
              '    </div>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    // 8. TESTIMONIALS (Unlimited Dynamic CMS items with Avatars)
    if (cms.testimonials) {
      var tsSub = document.getElementById('cms-test-sub');
      if (tsSub && cms.testimonials.subTitle) tsSub.textContent = cms.testimonials.subTitle;

      var tsTitle = document.getElementById('cms-test-title');
      if (tsTitle && cms.testimonials.title) tsTitle.textContent = cms.testimonials.title;

      var tsContainer = document.getElementById('cms-testimonials-container');
      if (tsContainer && cms.testimonials.items && cms.testimonials.items.length) {
        tsContainer.innerHTML = cms.testimonials.items
          .map(function (t, idx) {
            var avatarUrl = t.avatar || 'assets/img/team/' + ((idx % 3) + 11) + '.jpg';
            var stars = Math.min(5, Math.max(1, t.rating || 5));
            var starsHtml = '';
            for (var s = 0; s < stars; s++) {
              starsHtml += '<i class="fa-solid fa-star text-warning"></i> ';
            }

            return (
              '<div class="swiper-slide">' +
              '  <div class="testimonial-style-two-item">' +
              '    <div class="testimonial-provider">' +
              '      <div class="thumb">' +
              '        <img src="' + avatarUrl + '" alt="' + (t.name || 'Customer') + '" style="width: 70px; height: 70px; border-radius: 50%; object-fit: cover;">' +
              '      </div>' +
              '      <div class="info">' +
              '        <h2>' + (t.name || '') + '</h2>' +
              '        <span class="sub-title">' + (t.role || '') + '</span>' +
              '      </div>' +
              '    </div>' +
              '    <div class="testimonial-style-two-info">' +
              '      <div class="review">' +
              '        <div class="qoute"><i class="icon-icon-1"></i></div>' +
              '        <div class="info"><div class="ratings">' + starsHtml + '</div></div>' +
              '      </div>' +
              '      <p>' + (t.quote || '') + '</p>' +
              '    </div>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('');

        // If swiper is initialized on page, update it
        try {
          var swiperEl = document.querySelector('.testimonial-style-two-carousel');
          if (swiperEl && swiperEl.swiper) {
            swiperEl.swiper.update();
          }
        } catch (e) {}
      }
    }

    // 9. PRICING PLANS (Synced live from SubscriptionPlan database model)
    if (cms.pricing) {
      var prSub = document.getElementById('cms-pricing-sub');
      if (prSub && cms.pricing.subTitle) prSub.textContent = cms.pricing.subTitle;

      var prTitle = document.getElementById('cms-pricing-title');
      if (prTitle && cms.pricing.title) prTitle.textContent = cms.pricing.title;

      var prNote = document.getElementById('cms-pricing-note');
      if (prNote && cms.pricing.note) prNote.textContent = cms.pricing.note;

      var prContainer = document.getElementById('cms-pricing-container');
      if (prContainer && cms.pricing.plans && cms.pricing.plans.length) {
        prContainer.innerHTML = cms.pricing.plans
          .map(function (p, idx) {
            var delay = idx === 0 ? '' : ' data-wow-delay="' + idx * 200 + 'ms"';
            var activeClass = p.highlighted ? ' active' : '';
            var btnStyle = p.highlighted
              ? 'btn btn-style-one circle'
              : 'btn btn-style-one circle btn-border btn-dark';
            var featuresHtml = (p.features || [])
              .map(function (f) {
                return (
                  '<li class="mb-2"><i class="fas fa-check-circle text-success me-2"></i> ' +
                  f +
                  '</li>'
                );
              })
              .join('');

            return (
              '<div class="col-xl-4 col-md-6 mb-30">' +
              '  <div class="pricing-style-one' +
              activeClass +
              ' wow fadeInUp"' +
              delay +
              '>' +
              (p.badge ? '    <span class="badge">' + p.badge + '</span>' : '') +
              '    <h2>' +
              p.name +
              '</h2>' +
              '    <p>' +
              (p.description || '') +
              '</p>' +
              '    <h3>' +
              p.price +
              ' <span style="font-size: 14px; font-weight: normal; color: #64748b;">' +
              (p.period || '/ mo + GST') +
              '</span></h3>' +
              '    <ul class="list-unstyled mt-4 mb-4">' +
              featuresHtml +
              '</ul>' +
              '    <div class="button mt-30">' +
              '      <a href="' +
              (p.ctaLink || '/register') +
              '" class="' +
              btnStyle +
              '">' +
              (p.ctaText || 'Start Free Trial') +
              ' <i class="fas fa-arrow-right"></i></a>' +
              '    </div>' +
              '  </div>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    // 10. FOOTER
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
