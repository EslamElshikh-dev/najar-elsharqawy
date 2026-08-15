(function () {
  "use strict";

  var PHONE_LOCAL = "0578206843";
  var WHATSAPP_NUMBER = "966578206843";

  function query(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function queryAll(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function setCurrentYear() {
    queryAll("[data-current-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });
  }

  function setupHeader() {
    var header = query(".site-header");
    var toggle = query(".nav-toggle");
    var nav = query(".site-nav");

    function updateHeader() {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      }
    }

    function closeNav(restoreFocus) {
      if (!toggle || !nav) return;
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
      if (restoreFocus) toggle.focus();
    }

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var willOpen = toggle.getAttribute("aria-expanded") !== "true";
        nav.classList.toggle("is-open", willOpen);
        toggle.setAttribute("aria-expanded", String(willOpen));
        document.body.classList.toggle("nav-open", willOpen);
      });

      queryAll("a", nav).forEach(function (link) {
        link.addEventListener("click", function () {
          closeNav(false);
        });
      });

      window.addEventListener("resize", function () {
        if (window.innerWidth >= 960) closeNav(false);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("is-open")) {
          closeNav(true);
        }
      });
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  function setupFaqs() {
    queryAll(".faq-question").forEach(function (button, index) {
      var answer = button.nextElementSibling;
      if (!answer || !answer.classList.contains("faq-answer")) return;

      if (!answer.id) answer.id = "faq-answer-" + index;
      button.setAttribute("aria-controls", answer.id);
      if (!button.hasAttribute("aria-expanded")) {
        button.setAttribute("aria-expanded", "false");
      }

      button.addEventListener("click", function () {
        var expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
      });
    });
  }

  function setupReveal() {
    var items = queryAll(".reveal");
    if (!items.length) return;

    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  function highlightCurrentNavigation() {
    var path = window.location.pathname.replace(/\/$/, "") || "/index.html";
    queryAll("[data-nav-link]").forEach(function (link) {
      var href = link.getAttribute("href");
      if (!href || href.charAt(0) === "#") return;
      try {
        var linkPath = new URL(href, window.location.href).pathname.replace(/\/$/, "");
        var isCurrent = linkPath === path;
        if (path.indexOf("/services/") !== -1 && linkPath.indexOf("/services/") !== -1) isCurrent = true;
        if (path.indexOf("/blog/") !== -1 && linkPath.indexOf("/blog/") !== -1) isCurrent = true;
        if (isCurrent) link.setAttribute("aria-current", "page");
      } catch (_error) {
        // Ignore malformed links instead of interrupting other page behaviour.
      }
    });
  }

  function robotSvg() {
    return (
      '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="aiRobotFace" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#e8d4b8"/></linearGradient>' +
      '<linearGradient id="aiRobotSide" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#d3a36b"/><stop offset="1" stop-color="#8b542e"/></linearGradient></defs>' +
      '<path d="M32 7v7" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="32" cy="6" r="3" fill="#f5c46d"/>' +
      '<path d="M17 19 10 25v22l7 7h30l7-7V25l-7-6H17Z" fill="url(#aiRobotSide)"/>' +
      '<rect x="15" y="16" width="34" height="33" rx="12" fill="url(#aiRobotFace)"/>' +
      '<circle cx="25" cy="31" r="4" fill="#3a2417"/><circle cx="39" cy="31" r="4" fill="#3a2417"/>' +
      '<circle cx="24" cy="30" r="1.2" fill="#fff"/><circle cx="38" cy="30" r="1.2" fill="#fff"/>' +
      '<path d="M24 40c4 3 12 3 16 0" fill="none" stroke="#7d4c2a" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M12 30H7v10h5M52 30h5v10h-5" fill="none" stroke="#f0c98d" stroke-width="4" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function whatsappSvg() {
    return (
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path fill="currentColor" d="M12 2a9.8 9.8 0 0 0-8.45 14.77L2.2 21.7l5.04-1.32A9.98 9.98 0 1 0 12 2Zm0 17.98a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-2.99.79.8-2.91-.2-.3A7.98 7.98 0 1 1 12 19.98Zm4.38-5.99c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.19a7.2 7.2 0 0 1-1.33-1.65c-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/>' +
      '</svg>'
    );
  }

  function buildAssistant() {
    if (query(".ai-assistant-root")) return;

    var replies = [
      {
        question: "ما الخدمات المتاحة؟",
        answer: "نقدم تفصيل الخزائن والدواليب وغرف الملابس وغرف النوم وغرف الأطفال والتسريحات وركن القهوة، إضافة إلى صيانة وتصليح الأثاث المنزلي في الرياض."
      },
      {
        question: "كيف أعرف السعر؟",
        answer: "يتحدد السعر بعد معرفة المقاسات والتصميم ونوع الخامة وحالة الموقع. أرسل وصف طلبك وصور المساحة عبر واتساب لتحصل على تقييم أولي مناسب."
      },
      {
        question: "هل تخدمون كل الرياض؟",
        answer: "نعم، نطاق الخدمة مدينة الرياض، والموقع الفعلي للنشاط في حي الندى، الرياض 13317."
      },
      {
        question: "ما ساعات العمل؟",
        answer: "السبت والأحد إلى الأربعاء من 8:30 ص إلى 11:00 م، الخميس حتى 10:30 م، والجمعة من 1:00 م إلى 11:00 م."
      },
      {
        question: "هل تصلحون الأثاث؟",
        answer: "نعم، نوفر فحص وصيانة وتصليح الأثاث المنزلي، مع معالجة الأعطال الممكن إصلاحها وفك القطع وتركيبها حسب حالتها."
      },
      {
        question: "كيف أحجز موعدًا؟",
        answer: "يمكنك الحجز مباشرة عبر واتساب على الرقم 0578206843. اكتب نوع الخدمة والحي والموعد المناسب وسنتابع معك التفاصيل."
      }
    ];

    var root = document.createElement("div");
    root.className = "ai-assistant-root";
    root.innerHTML =
      '<section class="ai-assistant-window" id="ai-assistant-dialog" role="dialog" aria-modal="false" aria-labelledby="ai-assistant-title" aria-describedby="ai-assistant-welcome" hidden>' +
        '<header class="ai-assistant-header">' +
          '<div class="ai-assistant-heading">' +
            '<span class="ai-assistant-avatar">' + robotSvg() + '</span>' +
            '<strong class="ai-assistant-title" id="ai-assistant-title">مساعد نجارة ودهانات الشرقاوى<span class="ai-assistant-status">متاح لمساعدتك الآن</span></strong>' +
          '</div>' +
          '<button class="ai-assistant-close" type="button" aria-label="إغلاق نافذة المساعد">✕</button>' +
        '</header>' +
        '<div class="ai-assistant-body">' +
          '<p class="ai-assistant-welcome" id="ai-assistant-welcome">أهلًا بك! اختر سؤالًا سريعًا أو اكتب تفاصيل طلبك وسنجهزها لك لإرسالها عبر واتساب.</p>' +
          '<span class="ai-assistant-quick-title">أسئلة سريعة</span>' +
          '<div class="ai-assistant-quick-list" role="group" aria-label="الأسئلة السريعة"></div>' +
          '<div class="ai-assistant-answer" aria-live="polite">اختر أحد الأسئلة لعرض الإجابة هنا.</div>' +
          '<label class="ai-assistant-field-label" for="ai-assistant-message">اكتب طلبك</label>' +
          '<textarea class="ai-assistant-textarea" id="ai-assistant-message" maxlength="800" placeholder="مثال: أحتاج تفصيل دولاب في حي النرجس، المقاس التقريبي..."></textarea>' +
          '<button class="ai-assistant-send" type="button">' + whatsappSvg() + '<span>إرسال عبر واتساب</span></button>' +
          '<p class="ai-assistant-error" role="alert" aria-live="assertive"></p>' +
        '</div>' +
      '</section>' +
      '<div class="ai-assistant-launch-wrap">' +
        '<span class="ai-assistant-label" aria-hidden="true">محتاج مساعدة</span>' +
        '<button class="ai-assistant-launch" type="button" aria-label="فتح مساعد نجارة ودهانات الشرقاوى" aria-expanded="false" aria-controls="ai-assistant-dialog">' + robotSvg() + '</button>' +
      '</div>';

    document.body.appendChild(root);

    var launch = query(".ai-assistant-launch", root);
    var windowPanel = query(".ai-assistant-window", root);
    var close = query(".ai-assistant-close", root);
    var quickList = query(".ai-assistant-quick-list", root);
    var answer = query(".ai-assistant-answer", root);
    var textarea = query(".ai-assistant-textarea", root);
    var send = query(".ai-assistant-send", root);
    var error = query(".ai-assistant-error", root);

    replies.forEach(function (reply, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "ai-assistant-quick-button";
      button.textContent = reply.question;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", function () {
        queryAll(".ai-assistant-quick-button", quickList).forEach(function (item) {
          item.setAttribute("aria-pressed", "false");
        });
        button.setAttribute("aria-pressed", "true");
        answer.textContent = reply.answer;
        if (index === 1 && textarea && !textarea.value.trim()) {
          textarea.value = "السلام عليكم، أريد معرفة تكلفة ";
        }
      });
      quickList.appendChild(button);
    });

    function setOpen(open) {
      launch.setAttribute("aria-expanded", String(open));
      if (open) {
        windowPanel.hidden = false;
        window.requestAnimationFrame(function () {
          windowPanel.classList.add("is-open");
          close.focus();
        });
      } else {
        windowPanel.classList.remove("is-open");
        window.setTimeout(function () {
          windowPanel.hidden = true;
        }, 190);
        launch.focus();
      }
    }

    launch.addEventListener("click", function () {
      setOpen(launch.getAttribute("aria-expanded") !== "true");
    });

    close.addEventListener("click", function () {
      setOpen(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && launch.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });

    send.addEventListener("click", function () {
      var message = textarea.value.trim();
      error.textContent = "";
      if (!message) {
        error.textContent = "اكتب تفاصيل طلبك أولًا قبل الإرسال.";
        textarea.focus();
        return;
      }

      var fullMessage = "السلام عليكم نجارة ودهانات الشرقاوى، لدي طلب:\n" + message;
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(fullMessage);
      var opened = window.open(url, "_blank", "noopener,noreferrer");
      if (opened) opened.opener = null;
    });

    textarea.addEventListener("input", function () {
      if (textarea.value.trim()) error.textContent = "";
    });
  }

  function setupPhoneLinks() {
    queryAll("[data-phone-link]").forEach(function (link) {
      if (!link.getAttribute("href")) link.setAttribute("href", "tel:" + PHONE_LOCAL);
    });
  }

  function init() {
    setCurrentYear();
    setupHeader();
    setupFaqs();
    setupReveal();
    highlightCurrentNavigation();
    setupPhoneLinks();
    buildAssistant();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
