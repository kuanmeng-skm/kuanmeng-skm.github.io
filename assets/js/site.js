/* ==========================================================================
   SKM Studios — site behaviour
   Vanilla JS, no dependencies. Everything degrades gracefully.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var doc = document;

  /* ---------------------------------------------------------------- icons */
  var icons = {
    play: '<svg viewBox="30 336.7 120.9 129.2" aria-hidden="true"><path fill="#5778c5" d="M99.1 401.1l-64.3-64.3c-2.6.6-4.8 2.9-4.8 7.6v113.8c0 4.3 1.7 7.4 4.9 7.7L99.1 401.1z"/><path fill="#3bad49" d="M99.1 401.1l20.1-20.2-79.1-43.1c-1.7-1-3.6-1.3-5.3-1L99.1 401.1z"/><path fill="#f6b60b" d="M119.2 421.2c15.3-8.4 27-14.8 28-15.3 3.2-1.7 6.5-6.2 0-9.7-2.1-1.1-13.4-7.3-28-15.3l-20.1 20.2 20.1 20.1z"/><path fill="#eb3131" d="M99.1 401.1l-64.2 64.7c1.5.2 3.2-.2 5.2-1.3 4.2-2.3 48.8-26.7 79.1-43.3l-20.1-20.1z"/></svg>',
    apple:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" fill="currentColor"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowDown:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowUpRight:
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  /* ---------------------------------------------------------------- data */
  var products = window.SKM_PRODUCTS || [];
  var grid = doc.querySelector("[data-product-grid]");

  function el(tag, className, html) {
    var node = doc.createElement(tag);
    if (className) node.className = className;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function playButton(href, label, small) {
    var a = doc.createElement("a");
    a.className = "btn btn-play" + (small ? " btn-sm" : "");
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<span class="btn-play-icon">' +
      icons.play +
      "</span>" +
      '<span class="btn-play-text"><small>Get it on</small><strong>' +
      (label || "Google Play") +
      "</strong></span>";
    return a;
  }

  function appleButton(href) {
    var a = doc.createElement("a");
    a.className = "btn btn-store";
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML =
      '<span class="btn-store-icon">' +
      icons.apple +
      "</span>" +
      '<span class="btn-play-text"><small>Download on the</small><strong>App Store</strong></span>';
    return a;
  }

  /* ------------------------------------------------------------ artwork */
  function motifSVG(motif) {
    if (motif === "contour") {
      return (
        '<svg viewBox="0 0 420 320" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' +
        '<g stroke="currentColor" stroke-width="1" opacity=".9">' +
        '<path d="M-40 268c70-46 118 14 190-26s86 18 168-14 78 6 146-10"/>' +
        '<path d="M-40 240c70-46 118 14 190-26s86 18 168-14 78 6 146-10"/>' +
        '<path d="M-40 212c70-46 118 14 190-26s86 18 168-14 78 6 146-10"/>' +
        '<path d="M-40 184c70-46 118 14 190-26s86 18 168-14 78 6 146-10"/>' +
        '<path d="M-40 156c70-46 118 14 190-26s86 18 168-14 78 6 146-10"/>' +
        '<path d="M-40 128c70-46 118 14 190-26s86 18 168-14 78 6 146-10"/>' +
        "</g>" +
        '<circle cx="318" cy="96" r="42" stroke="currentColor" stroke-width="1" opacity=".5"/>' +
        '<circle cx="318" cy="96" r="3" fill="currentColor"/>' +
        "</svg>"
      );
    }
    if (motif === "moon") {
      return (
        '<svg viewBox="0 0 420 320" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' +
        "<defs>" +
        '<radialGradient id="moon-g" cx="34%" cy="28%" r="78%">' +
        '<stop offset="0" stop-color="#fbefd6"/><stop offset=".52" stop-color="#e8c48e"/><stop offset="1" stop-color="#a9763f"/>' +
        "</radialGradient>" +
        '<mask id="moon-cut"><rect width="420" height="320" fill="#fff"/><circle cx="294" cy="104" r="62" fill="#000"/></mask>' +
        "</defs>" +
        '<circle cx="246" cy="134" r="64" fill="url(#moon-g)" mask="url(#moon-cut)"/>' +
        '<circle cx="246" cy="134" r="80" stroke="currentColor" stroke-width="1" stroke-opacity=".35" stroke-dasharray="2 7"/>' +
        '<path d="M120 232c40-18 78 20 120 2s78-24 118-6" stroke="currentColor" stroke-width="1" stroke-opacity=".45"/>' +
        '<path d="M120 254c40-18 78 20 120 2s78-24 118-6" stroke="currentColor" stroke-width="1" stroke-opacity=".22"/>' +
        '<g fill="currentColor">' +
        '<circle cx="112" cy="98" r="2.4" opacity=".8"/>' +
        '<circle cx="150" cy="64" r="1.6" opacity=".55"/>' +
        '<circle cx="352" cy="176" r="2" opacity=".6"/>' +
        "</g>" +
        "</svg>"
      );
    }
    if (motif === "grid") {
      return (
        '<svg viewBox="0 0 420 320" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' +
        '<g stroke="currentColor" stroke-width="1" opacity=".4">' +
        '<path d="M60 40v240M140 40v240M220 40v240M300 40v240M380 40v240"/>' +
        '<path d="M40 80h340M40 150h340M40 220h340"/>' +
        "</g>" +
        '<circle cx="220" cy="150" r="56" stroke="currentColor" stroke-width="1"/>' +
        '<circle cx="220" cy="150" r="6" fill="currentColor"/>' +
        '<path d="M220 150 300 80" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5"/>' +
        "</svg>"
      );
    }
    return (
      '<svg viewBox="0 0 420 320" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">' +
      '<g stroke="currentColor" stroke-width="1.2" opacity=".75">' +
      '<path d="M-20 210c50-60 90 10 140-34s84 14 134-26 80 20 146-18"/>' +
      '<path d="M-20 246c50-60 90 10 140-34s84 14 134-26 80 20 146-18" opacity=".55"/>' +
      '<path d="M-20 282c50-60 90 10 140-34s84 14 134-26 80 20 146-18" opacity=".3"/>' +
      "</g>" +
      '<circle cx="312" cy="86" r="46" fill="currentColor" opacity=".16"/>' +
      '<circle cx="312" cy="86" r="46" stroke="currentColor" stroke-width="1" opacity=".6"/>' +
      "</svg>"
    );
  }

  /* -------------------------------------------------------- product cards */
  function featuredCard(p) {
    var card = el("article", "product product--featured reveal");
    card.id = "product-" + p.id;

    var copy = el("div", "product-featured-copy");
    copy.innerHTML =
      '<p class="product-status"><span class="status-dot"></span>' +
      p.statusLabel +
      (p.category ? '<span class="status-sep">/</span>' + p.category : "") +
      "</p>" +
      '<div class="product-heading">' +
      (p.icon ? '<img class="product-icon" src="' + p.icon + '" alt="" width="64" height="64" loading="lazy">' : "") +
      "<div>" +
      "<h3>" +
      p.name +
      "</h3>" +
      (p.suffix ? '<p class="product-suffix">' + p.suffix + "</p>" : "") +
      "</div></div>" +
      '<p class="product-desc">' +
      p.description +
      "</p>";

    if (p.meta && p.meta.length) {
      var meta = el("ul", "product-meta");
      p.meta.forEach(function (m) {
        meta.appendChild(el("li", null, m));
      });
      copy.appendChild(meta);
    }

    var actions = el("div", "product-actions");
    if (p.links && p.links.primary) {
      actions.appendChild(playButton(p.links.primary));
    }
    if (p.links && p.links.appStore) {
      actions.appendChild(appleButton(p.links.appStore));
    }
    var more = doc.createElement("a");
    more.className = "text-link";
    more.href = p.page || "#screens";
    more.innerHTML = p.page
      ? "Explore " + p.name + " " + icons.arrow
      : "See the screens " + icons.arrowDown;
    actions.appendChild(more);
    copy.appendChild(actions);

    if (p.version) {
      copy.appendChild(el("p", "product-version", p.version));
    }

    var visual = el("div", "product-featured-visual");
    if (p.image) {
      var img = doc.createElement("img");
      img.src = p.image;
      img.alt = p.name + " app shown on a phone";
      img.loading = "lazy";
      img.width = 914;
      img.height = 1390;
      visual.appendChild(img);
    }
    visual.appendChild(el("span", "product-visual-glow"));

    card.appendChild(copy);
    card.appendChild(visual);
    return card;
  }

  function soonCard(p) {
    var card = el(
      "article",
      "product product--soon reveal" + (p.type === "note" ? " product--note" : "")
    );
    card.id = "product-" + p.id;

    var art = el("div", "product-art art--" + (p.motif || "contour"), motifSVG(p.motif));
    art.appendChild(el("span", "product-art-wash"));
    card.appendChild(art);

    var body = el("div", "product-body");
    body.innerHTML =
      '<p class="product-status"><span class="status-dot status-dot--dim"></span>' +
      p.statusLabel +
      "</p>" +
      '<p class="product-kicker">' +
      p.category +
      "</p>" +
      "<h3>" +
      p.name +
      "</h3>" +
      '<p class="product-desc">' +
      p.description +
      "</p>";

    if (p.links && p.links.primary) {
      var link = doc.createElement("a");
      link.className = "text-link";
      link.href = p.links.primary;
      link.innerHTML =
        (p.type === "note" ? "Get the first note" : "Hear when it lands") +
        icons.arrowUpRight;
      body.appendChild(link);
    }

    card.appendChild(body);
    return card;
  }

  function renderProducts() {
    if (!grid || !products.length) return;
    var featured = products.filter(function (p) {
      return p.featured && p.status === "live";
    })[0];
    var rest = products.filter(function (p) {
      return p !== featured;
    });

    if (featured) grid.appendChild(featuredCard(featured));

    var sub = el("div", "product-grid");
    rest.forEach(function (p, i) {
      var card = soonCard(p);
      card.style.setProperty("--d", i * 70 + "ms");
      sub.appendChild(card);
    });
    grid.appendChild(sub);

    var featuredHeader = doc.querySelector("[data-product-count]");
    var live = products.filter(function (p) {
      return p.status === "live";
    }).length;
    var soon = products.filter(function (p) {
      return p.status === "soon" && p.type !== "note";
    }).length;
    if (featuredHeader) {
      featuredHeader.textContent =
        live + " shipping · " + soon + " in the workshop";
    }
    var pad = function (n) {
      return String(n).padStart(2, "0");
    };
    doc.querySelectorAll("[data-count-live]").forEach(function (node) {
      node.textContent = pad(live);
    });
    doc.querySelectorAll("[data-count-soon]").forEach(function (node) {
      node.textContent = pad(soon);
    });
  }

  /* --------------------------------------------------------------- header */
  var header = doc.querySelector("[data-header]");
  var nav = doc.querySelector("[data-nav]");
  var navToggle = doc.querySelector("[data-nav-toggle]");
  var lastY = window.scrollY;

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
    lastY = window.scrollY;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (navToggle && nav) {
    var closeNav = function () {
      header.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    };
    navToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
    doc.addEventListener("click", function (e) {
      if (!header.classList.contains("nav-open")) return;
      if (e.target.closest(".site-header")) return;
      closeNav();
    });
  }

  /* active section in nav */
  var navLinks = Array.prototype.slice.call(
    doc.querySelectorAll("[data-nav] a[href^='#']")
  );
  var sections = navLinks
    .map(function (a) {
      return doc.querySelector(a.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var activeSection = null;
    var visibleSections = new Set();
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visibleSections.add(entry.target.id);
          else visibleSections.delete(entry.target.id);
        });
        var next = null;
        sections.forEach(function (s) {
          if (visibleSections.has(s.id)) next = s.id;
        });
        if (next !== activeSection) {
          activeSection = next;
          navLinks.forEach(function (a) {
            var isActive = !!next && a.getAttribute("href") === "#" + next;
            a.classList.toggle("is-active", isActive);
            if (isActive) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach(function (s) {
      sectionObserver.observe(s);
    });
  }

  /* --------------------------------------------------------------- reveal */
  var revealItems = function () {
    return Array.prototype.slice.call(doc.querySelectorAll(".reveal"));
  };
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    var observeReveals = function () {
      revealItems().forEach(function (node) {
        if (!node.classList.contains("is-visible")) revealObserver.observe(node);
      });
    };
    observeReveals();
    doc.addEventListener("products:ready", observeReveals);
  } else {
    revealItems().forEach(function (node) {
      node.classList.add("is-visible");
    });
  }

  /* -------------------------------------------------------------- carousel */
  var carousel = doc.querySelector("[data-carousel]");
  if (carousel) {
    var track = carousel.querySelector("[data-carousel-track]");
    var prev = carousel.querySelector("[data-carousel-prev]");
    var next = carousel.querySelector("[data-carousel-next]");
    var counter = carousel.querySelector("[data-carousel-count]");
    var bar = carousel.querySelector("[data-carousel-bar]");
    var cards = Array.prototype.slice.call(track.children);

    function step() {
      if (!cards.length) return 320;
      var rect = cards[0].getBoundingClientRect();
      var gap = parseFloat(getComputedStyle(track).columnGap || "20") || 20;
      return rect.width + gap;
    }

    function update() {
      var max = track.scrollWidth - track.clientWidth;
      var progress = max > 0 ? track.scrollLeft / max : 0;
      if (bar) bar.style.transform = "scaleX(" + Math.max(0.04, progress) + ")";
      if (prev) prev.disabled = track.scrollLeft < 8;
      if (next) next.disabled = track.scrollLeft > max - 8;
      if (counter) {
        var first = Math.round(track.scrollLeft / step());
        var visible = Math.max(1, Math.round(track.clientWidth / step()));
        var index = Math.min(cards.length, first + 1);
        var end = Math.min(cards.length, first + visible);
        counter.textContent =
          String(index).padStart(2, "0") +
          "–" +
          String(end).padStart(2, "0") +
          " / " +
          String(cards.length).padStart(2, "0");
      }
    }

    var ticking = false;
    track.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          update();
          ticking = false;
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", update);

    if (prev)
      prev.addEventListener("click", function () {
        track.scrollBy({ left: -step(), behavior: reduceMotion.matches ? "auto" : "smooth" });
      });
    if (next)
      next.addEventListener("click", function () {
        track.scrollBy({ left: step(), behavior: reduceMotion.matches ? "auto" : "smooth" });
      });

    update();
  }

  /* ----------------------------------------------------------- hero drift */
  var hero = doc.querySelector("[data-hero]");
  var heroVisual = doc.querySelector("[data-hero-visual]");
  if (hero && heroVisual && !reduceMotion.matches) {
    var raf = null;
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var rect = hero.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        heroVisual.style.setProperty("--px", (x * 10).toFixed(2) + "px");
        heroVisual.style.setProperty("--py", (y * 10).toFixed(2) + "px");
        raf = null;
      });
    });
    hero.addEventListener("pointerleave", function () {
      heroVisual.style.setProperty("--px", "0px");
      heroVisual.style.setProperty("--py", "0px");
    });
  }

  /* ---------------------------------------------------------------- misc */
  var year = doc.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  renderProducts();
  doc.dispatchEvent(new CustomEvent("products:ready"));
})();
