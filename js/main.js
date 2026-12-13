(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  /* Mobile menu: open, close and keep aria-expanded in step */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) {
      requestAnimationFrame(function () {
        var first = menu.querySelector("a");
        if (first) first.focus();
      });
    }
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* Keep keyboard focus inside the open menu: Tab from the close button goes back to the first link */
  toggle.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || e.shiftKey || !menu.classList.contains("is-open")) return;
    e.preventDefault();
    menu.querySelector("a").focus();
  });

  window.matchMedia("(min-width: 768px)").addEventListener("change", function (mq) {
    if (mq.matches) setMenu(false);
  });

  /* Navbar background after 80px of scrolling */
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 80);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Fade-up on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if (!hasIO || reduceMotion) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Trust bar count-up */
  var counters = document.querySelectorAll("[data-count]");

  function runCount(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = parseInt(el.dataset.decimals || "0", 10);
    var suffix = el.dataset.suffix || "";
    var duration = 1400;
    var start = null;
    function step(now) {
      if (start === null) start = now;
      var t = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (hasIO && !reduceMotion) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObserver.observe(el); });
  }

  /* Before/after drag slider */
  document.querySelectorAll("[data-compare]").forEach(function (box) {
    var range = box.querySelector(".compare__range");
    function update() { box.style.setProperty("--pos", range.value + "%"); }
    range.addEventListener("input", update);
    update();
  });

  /* Mobile sticky button: show after the hero, hide while the form is on screen */
  var sticky = document.getElementById("sticky-cta");
  var hero = document.querySelector(".hero");
  var contact = document.getElementById("contact");
  var heroGone = false;
  var contactShown = false;

  function updateSticky() {
    var show = heroGone && !contactShown;
    sticky.classList.toggle("is-visible", show);
    sticky.setAttribute("aria-hidden", String(!show));
    sticky.querySelector("a").tabIndex = show ? 0 : -1;
  }

  if (hasIO) {
    new IntersectionObserver(function (entries) {
      heroGone = !entries[0].isIntersecting;
      updateSticky();
    }).observe(hero);

    new IntersectionObserver(function (entries) {
      contactShown = entries[0].isIntersecting;
      updateSticky();
    }, { rootMargin: "0px 0px -15% 0px" }).observe(contact);
  }

  /* Booking form: check fields, send to Formspree, then say thanks */
  var form = document.getElementById("booking-form");
  var thanks = document.getElementById("thanks");
  var thanksText = document.getElementById("thanks-text");
  var status = document.getElementById("form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your full name."; },
    email: function (v) {
      if (!v.trim()) return "Please enter your email.";
      return emailPattern.test(v.trim()) ? "" : "Please enter a valid email.";
    },
    whatsapp: function (v) {
      if (!v.trim()) return "";
      return /^\+?[\d\s()-]{7,20}$/.test(v.trim()) ? "" : "Please enter a valid WhatsApp number, or leave it empty.";
    }
  };

  function showError(field, message) {
    var box = document.getElementById(field.id + "-error");
    field.setAttribute("aria-invalid", message ? "true" : "false");
    box.textContent = message;
  }

  function checkField(field) {
    var message = rules[field.name](field.value);
    showError(field, message);
    return !message;
  }

  Object.keys(rules).forEach(function (name) {
    var field = form.elements[name];
    field.addEventListener("blur", function () {
      if (field.value || field.getAttribute("aria-invalid") === "true") checkField(field);
    });
    field.addEventListener("input", function () {
      if (field.getAttribute("aria-invalid") === "true") checkField(field);
    });
  });

  function showThanks(name) {
    var first = name.trim().split(/\s+/)[0];
    thanksText.textContent = "Thanks, " + first + "! I'll message you within 24 hours.";
    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "";

    var firstBad = null;
    Object.keys(rules).forEach(function (name) {
      var field = form.elements[name];
      if (!checkField(field) && !firstBad) firstBad = field;
    });
    if (firstBad) { firstBad.focus(); return; }

    var name = form.elements.name.value;

    /* Until a real Formspree form ID is pasted into the form's action, show the thank-you without sending */
    if (form.action.indexOf("YOUR_FORM_ID") !== -1) {
      showThanks(name);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (res) {
        if (!res.ok) throw new Error("Request failed");
        showThanks(name);
      })
      .catch(function () {
        status.textContent = "Sorry, something went wrong. Please try again in a minute.";
      })
      .finally(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Book My Free Call";
      });
  });
})();
