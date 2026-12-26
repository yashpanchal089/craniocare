/**
 * CRANIOCAREBYJALPA - SMART NFC & DIGITAL PROFILE ENGINE
 * Gentle. Effective. Holistic Healing for All Ages.
 * Practitioner: Jalpa Gohel
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Profile Data Configuration
  const profile = {
    clinicName: "CranioCareByJalpa",
    practitionerName: "Jalpa Gohel",
    specialty: "CranioSacral Therapy",
    motto: "Gentle. Effective. Holistic Healing for All Ages.",
    phone: "+91 84519 65740",
    phoneClean: "918451965740",
    address: "Thakur Village, Kandivali East, Mumbai",
    googleMapUrl: "https://www.google.com/maps/search/?api=1&query=Thakur+Village+Kandivali+East+Mumbai",
    instagramUrl: "https://www.instagram.com/craniocarebyjalpa",
    threadsUrl: "https://www.threads.net/@craniocarebyjalpa",
    facebookUrl: "https://www.facebook.com/search/top?q=Jalpa%20Gohel",
    cardUrl: window.location.href.split('#')[0].split('?')[0],

    // Therapies Catalog (Ordered 1 to 4)
    treatments: [
      {
        id: "craniosacral-therapy",
        num: 1,
        name: "CranioSacral Therapy",
        icon: "ri-hand-heart-line",
        image: "assets/therapy-cranio.jpg",
        paragraphs: [
          "A gentle, hands-on therapy using precise, light-touch movements over muscles, tendons and soft tissue. CranioSacral Therapy works with the body's nervous system, encouraging relaxation, releasing tension and supporting the body's natural healing processes.",
          "It can help support people experiencing pain, restricted movement, stress and tension, helping the body return towards a more comfortable state of balance.",
          "A gentle approach, working with your body rather than against it."
        ]
      },
      {
        id: "visceral-massage-therapy",
        num: 2,
        name: "Visceral Massage Therapy",
        icon: "ri-drop-line",
        image: "assets/therapy-visceral.jpg",
        paragraphs: [
          "A gentle, specialised treatment designed to support the body's natural lymphatic drainage, encourage fluid movement and reduce feelings of puffiness and heaviness.",
          "May also help support circulation, immune function and tissue recovery.",
          "Helping you feel lighter, more comfortable and relaxed."
        ]
      },
      {
        id: "breath-work-therapy",
        num: 3,
        name: "Breath Work Therapy",
        icon: "ri-windy-line",
        image: "assets/therapy-breathwork.jpg",
        paragraphs: [
          "Personalised breathwork sessions designed to help you manage stress, reduce anxiety, improve sleep and regulate your nervous system.",
          "Learn simple, effective breathing techniques to support emotional wellbeing, build resilience and feel more balanced in everyday life.",
          "Breathe better. Feel better. Live better."
        ]
      },
      {
        id: "guided-meditation-therapy",
        num: 4,
        name: "Guided Meditation Therapy",
        icon: "ri-moon-clear-line",
        image: "assets/therapy-meditation.jpg",
        paragraphs: [
          "Calm, soothing guided meditation sessions designed to quiet a busy mind, release emotional tension and bring deep inner stillness.",
          "Whether you are new to meditation or looking to deepen your practice, each session gently guides you toward mental clarity, restful sleep and everyday peace."
        ]
      }
    ],

    // Symptoms & Conditions Helped
    ailments: [
      { name: "Headaches & Migraines", icon: "ri-thunderstorms-line" },
      { name: "Stress, Anxiety & Overwhelm", icon: "ri-mental-health-line" },
      { name: "Sleep Disorders & Insomnia", icon: "ri-moon-clear-line" },
      { name: "Neck Pain & Stiffness", icon: "ri-body-scan-line" },
      { name: "Dizziness & Vertigo", icon: "ri-refresh-line" },
      { name: "Concussion & Post-Trauma", icon: "ri-brain-line" },
      { name: "TMJ Disorders & Jaw Pain", icon: "ri-emotion-unhappy-line" },
      { name: "Chronic Pain Conditions", icon: "ri-heart-pulse-line" },
      { name: "Sinus Congestion & Allergies", icon: "ri-windy-line" },
      { name: "Digestive Issues (IBS, Bloating, Constipation)", icon: "ri-leaf-line" },
      { name: "Fatigue & Burnout", icon: "ri-battery-low-line" },
      { name: "Postural Imbalances", icon: "ri-walk-line" },
      { name: "ADHD & Learning Challenges", icon: "ri-lightbulb-line" },
      { name: "Emotional Release & Trauma Recovery", icon: "ri-hand-heart-line" },
      { name: "Menstrual Pain, PMS & Hormonal Imbalances", icon: "ri-women-line" },
      { name: "Overall Well-Being & Relaxation", icon: "ri-sparkling-line" }
    ],

    // Patient Testimonials ("What People Say")
    testimonials: [
      {
        author: "Verified Client",
        treatment: "Neck, Shoulder & Lower Back Pain",
        text: "\"I had severe neck, shoulder and lower back pain and stiffness. After just a few sessions of CranioSacral Therapy with Jalpa, I felt a remarkable difference. My body feels lighter, my sleep has improved and I have much more energy throughout the day. She is extremely knowledgeable, compassionate and truly cares. I highly recommend CranioCareByJalpa to anyone looking for natural healing and overall well-being.\"",
        rating: 5
      }
    ]
  };

  // 1.1 Multi-Language Support Engine
  const translations = window.CRANIOCARE_TRANSLATIONS || {};
  let currentLang = localStorage.getItem('craniocare_lang') || 'en';
  if (!translations[currentLang]) currentLang = 'en';

  function getT() {
    return translations[currentLang] || translations.en || {};
  }

  function applyLanguage(lang) {
    if (!translations[lang]) lang = 'en';
    currentLang = lang;
    localStorage.setItem('craniocare_lang', lang);
    document.documentElement.lang = lang;

    const t = getT();

    // Update static text nodes
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) {
        el.innerText = t[key];
      }
    });

    // Update rich HTML nodes
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (t[key] !== undefined) {
        el.innerHTML = t[key];
      }
    });

    // Update input placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key] !== undefined) {
        el.setAttribute('placeholder', t[key]);
      }
    });

    // Update dynamic lists
    if (Array.isArray(t.therapies)) {
      profile.treatments = t.therapies;
    }
    if (Array.isArray(t.ailments)) {
      profile.ailments = t.ailments;
    }

    renderTreatments();
    const searchInput = document.getElementById('ailmentSearchInput');
    renderAilments(searchInput ? searchInput.value : '');
    renderTestimonials();
  }

  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    languageSelect.value = currentLang;
    languageSelect.addEventListener('change', (e) => {
      applyLanguage(e.target.value);
    });
  }

  // 2. Load Any Saved User Testimonials from localStorage
  let userTestimonials = [];
  const savedTestimonials = localStorage.getItem('craniocare_patient_reviews');
  if (savedTestimonials) {
    try {
      const parsed = JSON.parse(savedTestimonials);
      if (Array.isArray(parsed) && parsed.length > 0) {
        userTestimonials = parsed;
      }
    } catch (e) {
      console.warn("Could not load stored reviews", e);
    }
  }

  // 3. Dynamic QR Code Generator Engine with Brand Logo
  const qrCanvasContainer = document.getElementById('qrCanvasContainer');
  let generatedQrCanvas = null;

  function generateQRCode() {
    if (!qrCanvasContainer) return;
    qrCanvasContainer.innerHTML = '';

    const currentUrl = profile.cardUrl;

    if (window.QRCode && QRCode.toCanvas) {
      const canvas = document.createElement('canvas');
      QRCode.toCanvas(canvas, currentUrl, {
        width: 360,
        margin: 4,
        color: {
          dark: '#353c2c',  // Deep olive sage
          light: '#ffffff'  // Pure crisp white
        },
        errorCorrectionLevel: 'H' // High error correction (~30%) enables center logo embedding
      }, function (error) {
        if (error) {
          console.error("QR Code Error: ", error);
          qrCanvasContainer.innerHTML = `<img src="assets/logo.png" alt="CranioCareByJalpa Logo" class="qr-display-img">`;
        } else {
          // Embed brand logo into center of canvas
          const logoImg = new Image();
          logoImg.crossOrigin = 'anonymous';

          const drawCenterLogo = () => {
            const ctx = canvas.getContext('2d');
            const qrSize = canvas.width;

            const badgeSize = Math.round(qrSize * 0.21);
            const badgeX = Math.round((qrSize - badgeSize) / 2);
            const badgeY = Math.round((qrSize - badgeSize) / 2);
            const padding = 4;

            ctx.save();
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(badgeX, badgeY, badgeSize, badgeSize);
            ctx.restore();

            ctx.save();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = '#4a533e';
            ctx.strokeRect(badgeX, badgeY, badgeSize, badgeSize);
            ctx.restore();

            const innerSize = badgeSize - (padding * 2);
            const innerX = badgeX + padding;
            const innerY = badgeY + padding;

            let drawW = innerSize;
            let drawH = innerSize;
            let drawX = innerX;
            let drawY = innerY;

            if (logoImg.naturalWidth && logoImg.naturalHeight) {
              const aspect = logoImg.naturalWidth / logoImg.naturalHeight;
              if (aspect > 1) {
                drawH = innerSize / aspect;
                drawY = innerY + (innerSize - drawH) / 2;
              } else if (aspect < 1) {
                drawW = innerSize * aspect;
                drawX = innerX + (innerSize - drawW) / 2;
              }
            }

            ctx.drawImage(logoImg, drawX, drawY, drawW, drawH);
          };

          logoImg.onload = drawCenterLogo;
          logoImg.src = 'assets/logo.png';
          if (logoImg.complete) {
            drawCenterLogo();
          }

          generatedQrCanvas = canvas;
          canvas.id = 'generatedQrCanvas';
          qrCanvasContainer.appendChild(canvas);
        }
      });
    } else {
      // Fallback if external script fails to load
      const fallbackWrap = document.createElement('div');
      fallbackWrap.className = 'qr-fallback-wrap';

      const fallbackImg = document.createElement('img');
      fallbackImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=353c2c&data=${encodeURIComponent(currentUrl)}`;
      fallbackImg.alt = "CranioCareByJalpa QR Code";
      fallbackImg.className = "qr-display-img";

      const fallbackLogo = document.createElement('img');
      fallbackLogo.src = 'assets/logo.png';
      fallbackLogo.alt = 'CranioCareByJalpa Logo';
      fallbackLogo.className = 'qr-center-fallback-logo';

      fallbackWrap.appendChild(fallbackImg);
      fallbackWrap.appendChild(fallbackLogo);
      qrCanvasContainer.appendChild(fallbackWrap);
    }
  }
  generateQRCode();

  // Download QR Code Action
  const btnDownloadQr = document.getElementById('btnDownloadQr');
  if (btnDownloadQr) {
    btnDownloadQr.addEventListener('click', () => {
      if (generatedQrCanvas) {
        try {
          const dataUrl = generatedQrCanvas.toDataURL('image/png');
          const a = document.createElement('a');
          a.href = dataUrl;
          a.download = "CranioCareByJalpa_NFC_QR.png";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          showToast("QR Code downloaded with CranioCareByJalpa logo!");
          return;
        } catch (err) {
          console.warn("Canvas export failed, using fallback", err);
        }
      }
      showToast("QR Code is ready to scan above.");
    });
  }

  // 4. Tab Navigation Logic
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      tabPanels.forEach(panel => {
        if (panel.id === `tab-${targetTab}`) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });

      const tabsNav = document.getElementById('cardTabs');
      if (tabsNav) {
        const rect = tabsNav.getBoundingClientRect();
        if (rect.top < 0) {
          tabsNav.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // 5. Render Therapies Dropdown Accordion
  const treatmentsContainer = document.getElementById('treatmentsList');
  function renderTreatments() {
    if (!treatmentsContainer) return;

    treatmentsContainer.innerHTML = profile.treatments.map(t => `
      <div class="therapy-accordion-card" id="therapy-${t.id}">
        <button type="button" class="therapy-accordion-head" aria-expanded="false">
          <div class="therapy-head-left">
            <span class="therapy-num-badge">${t.num}</span>
            <div class="treatment-icon-wrap">
              <i class="${t.icon}"></i>
            </div>
            <h4 class="treatment-name">${t.name}</h4>
          </div>
          <i class="ri-arrow-down-s-line therapy-chevron"></i>
        </button>
        <div class="therapy-accordion-body">
          <img src="${t.image}" alt="${t.name}" class="therapy-dropdown-img" loading="lazy">
          <div class="therapy-dropdown-content">
            ${t.paragraphs.map(p => `<p class="treatment-desc">${p}</p>`).join('')}
            <a href="https://wa.me/${profile.phoneClean}?text=Hello%20Jalpa%20ji,%20I%20am%20interested%20in%20*${encodeURIComponent(t.name)}*." target="_blank" class="treatment-inquire-link">
              <span>${getT().btnInquireWa || 'Inquire on WhatsApp'}</span>
              <i class="ri-arrow-right-line"></i>
            </a>
          </div>
        </div>
      </div>
    `).join('');

    // Accordion toggle click handler
    const accordionHeads = treatmentsContainer.querySelectorAll('.therapy-accordion-head');
    accordionHeads.forEach(head => {
      head.addEventListener('click', () => {
        const card = head.closest('.therapy-accordion-card');
        const isOpen = card.classList.contains('open');

        // Close all cards
        treatmentsContainer.querySelectorAll('.therapy-accordion-card').forEach(c => {
          c.classList.remove('open');
          const btn = c.querySelector('.therapy-accordion-head');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });

        // Open clicked card if it wasn't already open
        if (!isOpen) {
          card.classList.add('open');
          head.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
  renderTreatments();

  // 6. Render Conditions Grid
  const ailmentsContainer = document.getElementById('ailmentsGrid');
  function renderAilments(searchTerm = '') {
    if (!ailmentsContainer) return;

    const term = searchTerm.trim().toLowerCase();
    const filtered = profile.ailments.filter(a => {
      return !term || a.name.toLowerCase().includes(term);
    });

    if (filtered.length === 0) {
      ailmentsContainer.innerHTML = `
        <div style="grid-column: span 2; text-align:center; padding: 20px; color: #565e4c; font-size: 13px;">
          ${getT().conditionsEmpty || 'No conditions matched your search. Please reach out on WhatsApp to discuss how CranioSacral Therapy can help.'}
        </div>
      `;
      return;
    }

    ailmentsContainer.innerHTML = filtered.map(a => `
      <div class="ailment-tag" title="${a.name}">
        <i class="${a.icon}"></i>
        <span>${a.name}</span>
      </div>
    `).join('');
  }
  renderAilments();

  // Conditions Search Input
  const ailmentSearchInput = document.getElementById('ailmentSearchInput');
  if (ailmentSearchInput) {
    ailmentSearchInput.addEventListener('input', (e) => {
      renderAilments(e.target.value);
    });
  }

  // 7. Render Testimonials List
  const testimonialsContainer = document.getElementById('testimonialsList');
  function renderTestimonials() {
    if (!testimonialsContainer) return;
    const t = getT();
    const defaultReview = {
      author: t.defaultReviewAuthor || profile.testimonials[0].author,
      treatment: t.defaultReviewTreat || profile.testimonials[0].treatment,
      text: t.defaultReviewText || profile.testimonials[0].text,
      rating: 5
    };
    const allReviews = [...userTestimonials, defaultReview];

    testimonialsContainer.innerHTML = allReviews.map(item => `
      <div class="review-card">
        <div class="review-card-head">
          <div>
            <h4 class="reviewer-name">${item.author}</h4>
            <span class="reviewer-treatment"><i class="ri-hand-heart-line"></i> ${item.treatment}</span>
          </div>
          <div class="stars">
            ${Array(item.rating).fill('<i class="ri-star-fill"></i>').join('')}
          </div>
        </div>
        <p class="review-card-body">${item.text}</p>
      </div>
    `).join('');
  }
  applyLanguage(currentLang);

  // 8. Download VCF (vCard Contact File)
  function downloadVCard() {
    const vCardData = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Gohel;Jalpa;;;',
      `FN:Jalpa Gohel - CranioCareByJalpa`,
      `ORG:${profile.clinicName}`,
      `TITLE:CranioSacral Therapy Practitioner`,
      `TEL;TYPE=CELL,VOICE,PREF:${profile.phone}`,
      `URL;TYPE=WORK:${profile.cardUrl}`,
      `ADR;TYPE=WORK:;;${profile.address};;;;`,
      `NOTE:CranioCareByJalpa - CranioSacral Therapy. Gentle. Effective. Holistic Healing for All Ages. Instagram/Threads: @CranioCareByJalpa | Facebook: Jalpa Gohel`,
      'END:VCARD'
    ].join('\r\n');

    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Jalpa_Gohel_CranioCareByJalpa.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast('Contact card downloaded! Tap to save in your phonebook.');
  }

  const btnDownloadVcard = document.getElementById('btnDownloadVcard');
  const bottomSaveBtn = document.getElementById('bottomSaveBtn');
  if (btnDownloadVcard) btnDownloadVcard.addEventListener('click', downloadVCard);
  if (bottomSaveBtn) bottomSaveBtn.addEventListener('click', downloadVCard);

  // 9. Copy Card Link
  const btnCopyCardLink = document.getElementById('btnCopyCardLink');
  function copyCardLink() {
    const shareUrl = profile.cardUrl || window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast('Digital Card link copied to clipboard!');
      }).catch(() => fallbackCopy(shareUrl));
    } else {
      fallbackCopy(shareUrl);
    }
  }

  function fallbackCopy(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast('Digital Card link copied to clipboard!');
  }

  if (btnCopyCardLink) btnCopyCardLink.addEventListener('click', copyCardLink);

  // 10. Native Share Integration
  function triggerShare() {
    const shareUrl = profile.cardUrl || window.location.href;
    const shareData = {
      title: `${profile.clinicName} | ${profile.specialty}`,
      text: `Connect with Jalpa Gohel at CranioCareByJalpa (${profile.motto}). Tap to view therapies and save contact:`,
      url: shareUrl
    };

    if (navigator.share) {
      navigator.share(shareData).catch((err) => {
        if (err.name !== 'AbortError') {
          copyCardLink();
        }
      });
    } else {
      copyCardLink();
    }
  }

  const headerShareBtn = document.getElementById('headerShareBtn');
  const bottomShareBtn = document.getElementById('bottomShareBtn');
  if (headerShareBtn) headerShareBtn.addEventListener('click', triggerShare);
  if (bottomShareBtn) bottomShareBtn.addEventListener('click', triggerShare);

  // 11. WhatsApp Direct Number Sender
  const whatsappShareForm = document.getElementById('whatsappShareForm');
  if (whatsappShareForm) {
    whatsappShareForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const numInput = document.getElementById('targetWhatsAppNumber');
      const cleanNum = numInput.value.replace(/[^0-9]/g, '');

      if (cleanNum.length === 10) {
        const targetNumber = '91' + cleanNum;
        const msg = encodeURIComponent(
          `*🌿 CranioCareByJalpa - Digital Business Card*\n` +
          `*CranioSacral Therapy | Jalpa Gohel*\n` +
          `_Gentle. Effective. Holistic Healing for All Ages._\n\n` +
          `✨ *Effective For:*\n` +
          `• Back, Neck, Shoulder Pain & Sciatica\n` +
          `• Migraines, Stress & Chronic Fatigue\n` +
          `• Pregnancy, Gynae & Infant Colic Care\n` +
          `• Sports Injuries, Arthritis & Digestive Balance\n\n` +
          `📍 *Location:* Thakur Village, Kandivali East, Mumbai\n` +
          `📞 *Contact:* ${profile.phone}\n\n` +
          `👉 *Tap link to view full card & save contact:*\n` +
          `${profile.cardUrl}`
        );
        window.open(`https://wa.me/${targetNumber}?text=${msg}`, '_blank');
        numInput.value = '';
      } else {
        alert('Please enter a valid 10-digit mobile number.');
      }
    });
  }

  // 12. Review Modal & Submission with Persistence
  const reviewModal = document.getElementById('reviewModal');
  const btnOpenReviewModal = document.getElementById('btnOpenReviewModal');
  const closeReviewModal = document.getElementById('closeReviewModal');
  const reviewForm = document.getElementById('reviewForm');
  let selectedRating = 5;

  if (btnOpenReviewModal && reviewModal) {
    btnOpenReviewModal.addEventListener('click', () => {
      reviewModal.classList.add('open');
    });
  }

  if (closeReviewModal && reviewModal) {
    closeReviewModal.addEventListener('click', () => {
      reviewModal.classList.remove('open');
    });
  }

  if (reviewModal) {
    reviewModal.addEventListener('click', (e) => {
      if (e.target === reviewModal) {
        reviewModal.classList.remove('open');
      }
    });
  }

  // Star Rating Interaction
  const starIcons = document.querySelectorAll('#starRatingSelect i');
  starIcons.forEach(star => {
    star.addEventListener('click', () => {
      selectedRating = parseInt(star.getAttribute('data-rating'), 10);
      starIcons.forEach(s => {
        const r = parseInt(s.getAttribute('data-rating'), 10);
        if (r <= selectedRating) {
          s.classList.add('active');
        } else {
          s.classList.remove('active');
        }
      });
    });
  });

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reviewName').value.trim();
      const treatment = document.getElementById('reviewTreatment').value.trim();
      const feedback = document.getElementById('reviewFeedback').value.trim();

      if (name && feedback) {
        const newReview = {
          author: name,
          treatment: treatment || "CranioSacral Therapy",
          text: feedback,
          rating: selectedRating
        };

        userTestimonials.unshift(newReview);
        renderTestimonials();

        try {
          const currentStored = JSON.parse(localStorage.getItem('craniocare_patient_reviews') || '[]');
          currentStored.unshift(newReview);
          localStorage.setItem('craniocare_patient_reviews', JSON.stringify(currentStored));
        } catch (e) {
          console.warn("Could not save to localStorage", e);
        }

        reviewForm.reset();
        reviewModal.classList.remove('open');
        showToast(getT().toastReview || 'Thank you! Your feedback has been posted.');
      }
    });
  }

  // 13. Toast Notification Helper
  function showToast(message) {
    const toast = document.getElementById('toastNotice');
    const toastMsg = document.getElementById('toastMessage');
    if (toast && toastMsg) {
      toastMsg.innerText = message;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3500);
    }
  }
});
