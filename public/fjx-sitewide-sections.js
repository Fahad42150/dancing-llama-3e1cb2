(function () {
  if (window.__fjxSitewideSectionsLoaded) return;
  window.__fjxSitewideSectionsLoaded = true;

  var style = document.createElement("style");
  style.id = "fjx-sitewide-reviews-portfolio-style";
  style.textContent = [
    ".fjx-shared-section{width:100%;padding:clamp(42px,6vw,76px) 0;font-family:Inter,Arial,sans-serif;box-sizing:border-box}",
    ".fjx-shared-section *{box-sizing:border-box}.fjx-shared-inner{width:min(1120px,calc(100% - 40px));margin:0 auto}",
    ".fjx-shared-kicker{margin:0 0 10px;color:#9fe870;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}",
    ".fjx-shared-title{margin:0;color:inherit;font-size:clamp(27px,4vw,38px);line-height:1.2;letter-spacing:-.03em}",
    ".fjx-shared-intro{max-width:760px;margin:12px 0 26px;color:inherit;opacity:.76;font-size:15px;line-height:1.7}",
    ".fjx-shared-controls{display:flex;justify-content:flex-end;gap:10px;margin:0 0 16px}",
    ".fjx-shared-controls button{display:inline-flex;width:42px;height:42px;align-items:center;justify-content:center;border:1px solid currentColor;border-radius:50%;background:transparent;color:inherit;font-size:22px;line-height:1;cursor:pointer}",
    ".fjx-shared-controls button:hover{background:#9fe870;color:#17210f;border-color:#9fe870}",
    ".fjx-shared-track{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding:0 0 12px;scrollbar-width:none}",
    ".fjx-shared-track::-webkit-scrollbar{display:none}.fjx-shared-review-item,.fjx-shared-project-item{flex:0 0 calc(33.333% - 16px);min-width:0;scroll-snap-align:start}",
    ".fjx-shared-review-card{height:100%;min-height:250px;padding:26px;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:#292e30;color:#f0f2ef;display:flex;flex-direction:column}",
    ".fjx-shared-quote{margin:0 0 12px;color:#9fe870;font-size:32px;line-height:1}.fjx-shared-stars{margin:0 0 12px;color:#9fe870;letter-spacing:2px;font-size:17px}",
    ".fjx-shared-review-text{flex:1;margin:0;color:#e3e8e3;font-size:14px;line-height:1.7;overflow-wrap:anywhere}",
    ".fjx-shared-review-by{display:flex;flex-direction:column;gap:3px;margin-top:18px;padding-top:14px;border-top:1px solid #454a4b}",
    ".fjx-shared-review-by strong{color:#fff;font-size:13px}.fjx-shared-review-by span{color:#aab4ac;font-size:12px;overflow-wrap:anywhere}",
    ".fjx-shared-review-more,.fjx-shared-portfolio-more{display:flex;justify-content:center;margin-top:28px}",
    ".fjx-shared-review-more a{display:inline-flex;padding:12px 22px;border:1px solid #9fe870;border-radius:11px;color:#c8f4aa;text-decoration:none;font-size:14px;font-weight:750}",
    ".fjx-shared-review-more a:hover{background:#9fe870;color:#17210f}.fjx-shared-fiverr-link{display:inline-block;margin-left:12px;color:#a9e77d;text-decoration:underline;text-underline-offset:3px;font-size:12px;font-weight:650}.fjx-shared-portfolio{background:#fff;color:#202326}",
    ".fjx-shared-portfolio .fjx-shared-inner{width:min(1280px,calc(100% - 48px))}.fjx-shared-portfolio .fjx-shared-header{max-width:672px;margin:0 0 32px}.fjx-shared-portfolio .fjx-shared-kicker{display:inline-flex;align-items:center;gap:8px;margin:0 0 16px;padding:8px 16px;border-radius:999px;background:#f4fcef;color:#478c24;font-size:14px;letter-spacing:0;text-transform:none}.fjx-shared-portfolio .fjx-shared-title{color:#171717;font-size:clamp(30px,4vw,38px);font-weight:850}.fjx-shared-portfolio .fjx-shared-intro{margin-top:16px;color:#525252;opacity:1;font-size:18px;line-height:1.65}.fjx-shared-portfolio .fjx-shared-controls{gap:12px;margin-bottom:20px}.fjx-shared-portfolio .fjx-shared-controls button{width:44px;height:44px;border-color:#d1d1d1;color:#2e2e2e;font-size:23px}.fjx-shared-portfolio .fjx-shared-track{gap:32px;padding-bottom:16px}.fjx-shared-portfolio .fjx-shared-project-item{flex-basis:calc(33.333% - 21.34px)}",
    ".fjx-shared-project-card{height:100%;overflow:hidden;display:flex;flex-direction:column;border:1px solid #e8e8e8;border-radius:16px;background:#fff;box-shadow:0 2px 20px rgba(23,23,23,.06);transition:transform .5s,box-shadow .5s}.fjx-shared-project-card:hover{transform:translateY(-4px);box-shadow:0 12px 50px rgba(23,23,23,.14)}",
    ".fjx-shared-project-image{display:block;width:100%;height:224px;object-fit:cover;object-position:top;background:#f2f5ef;transition:transform .7s}.fjx-shared-project-card:hover .fjx-shared-project-image{transform:scale(1.05)}",
    ".fjx-shared-project-body{display:flex;flex:1;flex-direction:column;padding:24px}",
    ".fjx-shared-project-category{margin:0 0 7px;color:#638d2c;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.06em}",
    ".fjx-shared-project-name{margin:0;color:#171717;font-size:20px;font-weight:800;line-height:1.3}",
    ".fjx-shared-project-description{flex:1;margin:8px 0 0;color:#525252;font-size:14px;line-height:1.65}",
    ".fjx-shared-project-link{display:inline-flex;align-items:center;justify-content:center;align-self:stretch;margin-top:20px;padding:12px 18px;border-radius:12px;background:#171717;color:#fff;text-decoration:none;font-size:14px;font-weight:700;transition:background .2s,color .2s}",
    ".fjx-shared-project-link:hover{background:#9fe870;color:#171717}",
    ".fjx-shared-portfolio-more a{display:inline-flex;align-items:center;gap:8px;padding:16px 28px;border-radius:12px;background:#9fe870;color:#171717;text-decoration:none;font-size:14px;font-weight:800;box-shadow:0 8px 30px rgba(159,232,112,.3);transition:transform .2s,background .2s}.fjx-shared-portfolio-more a:hover{transform:translateY(-2px);background:#7bd44a}",
    ".fjx-shared-how{background:#f4fcef;color:#171717;padding:clamp(46px,6vw,76px) 0;font-family:Inter,Arial,sans-serif}",
    ".fjx-shared-how-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:26px}",
    ".fjx-shared-how-card{padding:22px;border:1px solid #e1ead9;border-radius:16px;background:#fff;box-shadow:0 7px 22px rgba(23,23,23,.035)}",
    ".fjx-shared-how-number{display:grid;width:42px;height:42px;place-items:center;margin-bottom:16px;border-radius:12px;background:#b7e43b;color:#17210f;font-size:14px;font-weight:850}",
    ".fjx-shared-how-card h3{margin:0 0 8px;color:#171717;font-size:18px;font-weight:800}",
    ".fjx-shared-how-card p{margin:0;color:#596158;font-size:14px;line-height:1.7}",
    ".fjx-shared-how-cta{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:22px;padding:24px;border-radius:16px;background:#202326;color:#fff}",
    ".fjx-shared-how-cta h3{margin:0 0 6px;color:#fff;font-size:19px;font-weight:800}.fjx-shared-how-cta p{margin:0;color:#e1e5dc;font-size:14px;line-height:1.6}",
    ".fjx-shared-how-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap}",
    ".fjx-shared-how-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:12px 18px;border-radius:11px;background:#b7e43b;color:#17210f!important;font-size:14px;font-weight:800;text-decoration:none}",
    ".fjx-shared-how-actions a:last-child{background:transparent;color:#fff!important;text-decoration:underline;text-underline-offset:4px}",
    "@media(max-width:900px){.fjx-shared-how-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media(max-width:600px){.fjx-shared-how-grid{grid-template-columns:1fr}.fjx-shared-how-card{padding:19px}.fjx-shared-how-cta{align-items:flex-start;flex-direction:column;padding:20px}.fjx-shared-how-actions{align-items:flex-start;flex-direction:column;gap:13px}}",
    ".fjx-shared-pricing{background:#f2fbe9;color:#202326;padding:clamp(56px,7vw,88px) 0;font-family:Inter,Arial,sans-serif}",
    ".fjx-shared-pricing-grid{width:min(1120px,calc(100% - 40px));margin:0 auto;display:grid;grid-template-columns:1.35fr .8fr;gap:40px;align-items:center}",
    ".fjx-shared-pricing-kicker{display:inline-flex;margin:0 0 16px;padding:9px 16px;border-radius:999px;background:#fff;color:#527d25;font-size:14px;font-weight:700}",
    ".fjx-shared-pricing-title{margin:0;color:#202326;font-size:clamp(30px,4vw,42px);font-weight:850;line-height:1.15;letter-spacing:-.03em}",
    ".fjx-shared-pricing-intro{max-width:650px;margin:16px 0 0;color:#626b70;font-size:17px;line-height:1.7}",
    ".fjx-shared-pricing-card{padding:32px;border:1px solid #cfe8b8;border-radius:24px;background:#fff;box-shadow:0 8px 26px rgba(32,35,38,.06)}",
    ".fjx-shared-pricing-label{margin:0;color:#626b70;font-size:14px;font-weight:700}",
    ".fjx-shared-pricing-rate{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;margin:8px 0 0;color:#202326}",
    ".fjx-shared-pricing-rate strong{font-size:clamp(42px,5vw,56px);font-weight:850;letter-spacing:-.04em;line-height:1.1}",
    ".fjx-shared-pricing-rate span{color:#626b70;font-size:14px;font-weight:700}",
    ".fjx-shared-pricing-note{margin:14px 0 0;color:#626b70;font-size:13px;line-height:1.65}",
    ".fjx-shared-pricing-actions{display:flex;flex-direction:column;align-items:flex-start;gap:12px;margin-top:24px}",
    ".fjx-shared-pricing-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:12px 18px;border:0;border-radius:12px;background:#9fe870;color:#17210f;text-decoration:none;font-size:14px;font-weight:750}",
    ".fjx-shared-pricing-primary{background:#9fe870;color:#17210f}",
    ".fjx-shared-pricing-primary:hover{background:#8bd65e}",
    ".fjx-shared-pricing-secondary{background:#9fe870;color:#17210f}",
    ".fjx-shared-pricing-secondary:hover{background:#8bd65e}",
    "@media(max-width:760px){.fjx-shared-pricing-grid{width:calc(100% - 30px);grid-template-columns:minmax(0,1fr);gap:26px}.fjx-shared-pricing-card{padding:25px}.fjx-shared-pricing-intro{font-size:16px}}",
    "@media(max-width:900px){.fjx-shared-review-item,.fjx-shared-project-item{flex-basis:calc(50% - 12px)}}",
    "@media(max-width:600px){.fjx-shared-inner{width:calc(100% - 30px)}.fjx-shared-section{padding:42px 0}.fjx-shared-track{gap:16px}.fjx-shared-review-item,.fjx-shared-project-item{flex-basis:100%}.fjx-shared-review-card{min-height:220px}.fjx-shared-project-image{height:220px}}",
    "@media(max-width:900px){.fjx-shared-portfolio .fjx-shared-project-item{flex-basis:calc(50% - 16px)}}",
    "@media(max-width:600px){.fjx-shared-portfolio .fjx-shared-project-item{flex-basis:100%}}",
    "@media(prefers-reduced-motion:reduce){.fjx-shared-track{scroll-behavior:auto}}"
  ].join("");
  document.head.appendChild(style);
  var teamStyle = document.createElement("style");
  teamStyle.id = "fjx-shared-team-style";
  teamStyle.textContent = [
    ".fjx-shared-team{background:rgba(242,251,233,.72);color:#202326;padding:clamp(64px,8vw,104px) 0;font-family:Inter,Arial,sans-serif}",
    ".fjx-shared-team .fjx-shared-inner{width:min(1120px,calc(100% - 40px));margin:0 auto}",
    ".fjx-shared-team-header{max-width:680px;margin:0 auto 48px;text-align:center}",
    ".fjx-shared-team-kicker{display:inline-flex;align-items:center;margin:0 0 16px;padding:9px 16px;border-radius:999px;background:#fff;color:#527d25;font-size:14px;font-weight:700;box-shadow:0 2px 12px rgba(23,23,23,.05)}",
    ".fjx-shared-team-title{margin:0;color:#202326;font-size:clamp(30px,4vw,42px);font-weight:850;line-height:1.15;letter-spacing:-.03em}",
    ".fjx-shared-team-intro{margin:16px auto 0;color:#626b70;font-size:17px;line-height:1.7}",
    ".fjx-shared-team-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;width:min(860px,100%);margin:0 auto}",
    ".fjx-shared-team-card{overflow:hidden;padding:26px;border:1px solid #e4e9df;border-radius:24px;background:#fff;box-shadow:0 8px 28px rgba(23,23,23,.055);transition:transform .25s,box-shadow .25s}",
    ".fjx-shared-team-card:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(23,23,23,.1)}",
    ".fjx-shared-team-photo{display:flex;height:256px;align-items:center;justify-content:center;overflow:hidden;margin:0 0 24px;border-radius:18px;background:linear-gradient(135deg,#f8fbf5,#e3f2dc)}",
    ".fjx-shared-team-photo img{display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom}",
    ".fjx-shared-team-card:nth-child(2) .fjx-shared-team-photo img{object-fit:cover;object-position:center}",
    ".fjx-shared-team-role{display:inline-flex;margin:0 0 12px;padding:7px 12px;border-radius:999px;background:#f4fcef;color:#527d25;font-size:12px;font-weight:750}",
    ".fjx-shared-team-name{margin:0;color:#202326;font-size:25px;font-weight:800;line-height:1.25}",
    ".fjx-shared-team-description{margin:12px 0 0;color:#626b70;font-size:14px;line-height:1.85}",
    "@media(max-width:650px){.fjx-shared-team{padding:52px 0}.fjx-shared-team .fjx-shared-inner{width:calc(100% - 30px)}.fjx-shared-team-header{margin-bottom:30px}.fjx-shared-team-grid{grid-template-columns:1fr;gap:18px}.fjx-shared-team-card{padding:20px}.fjx-shared-team-photo{height:240px}.fjx-shared-team-intro{font-size:15px}}",
    "@media(prefers-reduced-motion:reduce){.fjx-shared-team-card{transition:none}}"
  ].join("");
  document.head.appendChild(teamStyle);

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c];
    });
  }
  function controls(kind) {
    return '<div class="fjx-shared-controls"><button type="button" data-fjx-shared-scroll="' + kind + '" data-direction="-1" aria-label="Previous ' + kind + '">‹</button><button type="button" data-fjx-shared-scroll="' + kind + '" data-direction="1" aria-label="Next ' + kind + '">›</button></div>';
  }
  function attachControls() {
    document.querySelectorAll("[data-fjx-shared-scroll]").forEach(function (button) {
      button.addEventListener("click", function () {
        var kind = button.getAttribute("data-fjx-shared-scroll");
        var track = document.querySelector('[data-fjx-shared-track="' + kind + '"]');
        if (!track) return;
        var card = track.querySelector(".fjx-shared-review-item,.fjx-shared-project-item");
        var trackGap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
        track.scrollBy({ left: (Number(button.getAttribute("data-direction")) || 1) * (card ? card.getBoundingClientRect().width + trackGap : track.clientWidth), behavior: "smooth" });
      });
    });
  }

  fetch("/fjx-sitewide-sections-data.json", { cache: "force-cache" })
    .then(function (response) {
      if (!response.ok) throw new Error("Shared FJX section data unavailable");
      return response.json();
    })
    .then(function (data) {
      var pagePath = window.location.pathname.replace(/\/+$/, "") || "/";
      var isPortfolioPage = pagePath === "/portfolio";
      var isReviewsPage = pagePath === "/reviews" || pagePath.indexOf("/reviews/page/") === 0;
      document.querySelectorAll("section.reviews,section.fjx-reviews-section,#fjx-global-reviews").forEach(function (node) { node.remove(); });
      if (!isPortfolioPage) { document.querySelectorAll("section#portfolio.fjx-global-section,section#portfolio").forEach(function (node) { node.remove(); }); }

      var reviews = Array.isArray(data.reviews) ? data.reviews : [];
      var reviewSection = document.createElement("section");
      reviewSection.id = "testimonials";
      reviewSection.className = "fjx-shared-section";
      reviewSection.style.background = "#202326";
      reviewSection.style.color = "#fff";
      reviewSection.setAttribute("aria-label", "FJX Studio client reviews");
      reviewSection.innerHTML =
        '<div class="fjx-shared-inner"><p class="fjx-shared-kicker">Client Feedback</p><h2 class="fjx-shared-title">What Clients Say About FJX Studio</h2><p class="fjx-shared-intro">Read feedback from clients who have worked with FJX Studio on eCommerce store management, product uploads, catalog organization and ongoing support.</p>' +
        controls("reviews") + '<div class="fjx-shared-track" data-fjx-shared-track="reviews" aria-label="Client review carousel">' +
        reviews.map(function (review) {
          var rating = Math.max(1, Math.min(5, Number(review.rating) || 5));
          var stars = "★".repeat(rating);
          return '<div class="fjx-shared-review-item"><article class="fjx-shared-review-card"><div class="fjx-shared-quote" aria-hidden="true">“</div><div class="fjx-shared-stars" role="img" aria-label="' + rating + ' out of 5 stars">' + stars + '</div><p class="fjx-shared-review-text">' + esc(review.text) + '</p><div class="fjx-shared-review-by"><strong>' + esc(review.displayName || review.name) + '</strong>' +
            (review.role ? '<span>' + esc(review.role) + '</span>' : '') +
            (review.location ? '<span>' + esc(review.location) + '</span>' : '') +
            '</div></article></div>';
        }).join("") + '</div><div class="fjx-shared-review-more"><a href="/reviews/">Show More Reviews</a></div></div>';

      var portfolioSection = null;
      {
        var projects = Array.isArray(data.projects) ? data.projects : [];
        portfolioSection = document.createElement("section");
        portfolioSection.id = "fjx-homepage-portfolio";
        portfolioSection.className = "fjx-shared-section fjx-shared-portfolio";
        portfolioSection.setAttribute("aria-label", "FJX Studio portfolio");
        portfolioSection.innerHTML =
          '<div class="fjx-shared-inner"><div class="fjx-shared-header"><p class="fjx-shared-kicker"><span aria-hidden="true">▣</span> Our Portfolio</p><h2 class="fjx-shared-title">InkSoft Stores We\'ve Worked On</h2><p class="fjx-shared-intro">A selection of InkSoft store projects involving product uploads, catalog organization, storefront setup and product customization. Open each example to view the customer-facing store; project scope varies by client.</p></div>' +
          controls("portfolio") + '<div class="fjx-shared-track" data-fjx-shared-track="portfolio" aria-label="Portfolio project carousel">' +
          projects.map(function (project) {
            return '<div class="fjx-shared-project-item"><article class="fjx-shared-project-card"><img class="fjx-shared-project-image" src="' + esc(project.image) + '" alt="' + esc(project.imageAlt || project.name) + '" loading="lazy" decoding="async"><div class="fjx-shared-project-body"><p class="fjx-shared-project-category">' + esc(project.category) + '</p><h3 class="fjx-shared-project-name">' + esc(project.name) + '</h3><p class="fjx-shared-project-description">' + esc(project.description) + '</p>' +
              (project.liveUrl ? '<a class="fjx-shared-project-link" href="' + esc(project.liveUrl) + '" target="_blank" rel="noopener noreferrer">View Live Store ↗</a>' : '') +
              '</div></article></div>';
          }).join("") + '</div><div class="fjx-shared-portfolio-more"><a href="/portfolio/">View More Projects</a></div></div>';
      }

      var howSection = document.createElement("section");
      howSection.id = "fjx-how-it-works";
      howSection.className = "fjx-shared-section fjx-shared-how";
      howSection.setAttribute("aria-label", "How FJX Studio works");
      howSection.innerHTML =
        '<div class="fjx-shared-inner"><p class="fjx-shared-kicker" style="color:#5c8e2b">A straightforward process</p><h2 class="fjx-shared-title">How It Works</h2><p class="fjx-shared-intro" style="color:#525a50;opacity:1">From the first conversation to dependable day-to-day support, we make getting started with FJX Studio clear and simple.</p>' +
        '<div class="fjx-shared-how-grid">' +
        '<article class="fjx-shared-how-card"><span class="fjx-shared-how-number">01</span><h3>Discover</h3><p>Tell us about your business, your goals and the support you need. We learn about your workflow, platforms and priorities.</p></article>' +
        '<article class="fjx-shared-how-card"><span class="fjx-shared-how-number">02</span><h3>Plan</h3><p>We discuss the scope, agree on the tasks and outline a practical approach that fits your requirements.</p></article>' +
        '<article class="fjx-shared-how-card"><span class="fjx-shared-how-number">03</span><h3>Get to Work</h3><p>Our team carries out the agreed eCommerce, online store or virtual assistant tasks with clear communication along the way.</p></article>' +
        '<article class="fjx-shared-how-card"><span class="fjx-shared-how-number">04</span><h3>Review &amp; Support</h3><p>We review completed work with you, make agreed refinements and provide ongoing support according to your project arrangement.</p></article>' +
        '</div><div class="fjx-shared-how-cta"><div><h3>Ready to talk about your project?</h3><p>Share what you need and we’ll help you plan the next step.</p></div><div class="fjx-shared-how-actions"><a href="/contact/">Get in Touch</a><a href="https://calendar.app.google/S23mhjJCcXo7M2HE7" target="_blank" rel="noopener noreferrer">Book a Consultation</a></div></div></div>';

      // Replace legacy per-page pricing blocks with one shared homepage-style section.
      var pagePath = window.location.pathname.replace(/\/+$/, "") || "/";
      if (pagePath !== "/packages") {
        document.querySelectorAll("section").forEach(function (node) { if (node.id === "pricing" || node.classList.contains("fjx-price-section") || node.querySelector(".fjx-price-wrap,[data-fjx-pricing-section]")) node.remove(); });
        document.querySelectorAll("section,div").forEach(function (node) {
          if (node.closest("footer") || node.id === "fjx-global-pricing" || node.querySelector("section,div")) return;
          var text = (node.textContent || "").toLowerCase();
          if (text.includes("starting at") && (text.includes("$30") || text.includes("30.00")) && (text.includes("per hour") || text.includes("/ hour") || text.includes("/hour"))) {
            var parentSection = node.closest("section");
            if (parentSection) parentSection.remove();
          }
        });
        var pricingSection = document.createElement("section");
        pricingSection.id = "pricing";
        pricingSection.className = "fjx-shared-pricing";
        pricingSection.setAttribute("aria-label", "FJX Studio hourly pricing");
        pricingSection.setAttribute("data-fjx-pricing-section", "true");
        pricingSection.innerHTML =
          '<div class="fjx-shared-pricing-grid"><div><p class="fjx-shared-pricing-kicker">Straightforward hourly support</p><h2 class="fjx-shared-pricing-title">Clear Pricing for Reliable Store Support</h2><p class="fjx-shared-pricing-intro">Get flexible eCommerce and virtual assistant support with a clear hourly starting rate. We confirm the project scope, workload and required access before work begins.</p></div>' +
          '<div class="fjx-shared-pricing-card"><p class="fjx-shared-pricing-label">Starting at</p><div class="fjx-shared-pricing-rate"><strong>$20.00</strong><span>/ hour</span></div><p class="fjx-shared-pricing-note">Approximate local-currency equivalent. Base rate: US$20/hour. Final proposals and invoices are quoted in USD.</p><div class="fjx-shared-pricing-actions"><a class="fjx-shared-pricing-primary" href="/#contact">Discuss Your Requirements</a><a class="fjx-shared-pricing-secondary" href="/packages/">View Pricing Packages</a></div></div></div>';
      }

      var teamSection = null;
      var teamExcludedPaths = ["/", "/reviews", "/portfolio", "/packages", "/privacy-policy", "/contact", "/about-us"];
      var isServicePageForTeam = pagePath !== "/" && !teamExcludedPaths.some(function (excluded) {
        return pagePath === excluded || pagePath.indexOf(excluded + "/") === 0;
      }) && !/^\/(articles|blog)(\/|$)/.test(pagePath);
      if (isServicePageForTeam) {
        document.querySelectorAll("section#team,section[data-fjx-team-section]").forEach(function (node) { node.remove(); });
        document.querySelectorAll("section").forEach(function (node) {
          var heading = node.querySelector("h2");
          var headingText = heading ? (heading.textContent || "").trim().toLowerCase() : "";
          if (headingText === "our team" || headingText === "meet the people behind fjx") node.remove();
        });
        teamSection = document.createElement("section");
        teamSection.id = "team";
        teamSection.className = "fjx-shared-team";
        teamSection.setAttribute("data-fjx-team-section", "true");
        teamSection.setAttribute("aria-label", "Meet the FJX Studio team");
        teamSection.innerHTML =
          '<div class="fjx-shared-inner"><div class="fjx-shared-team-header"><p class="fjx-shared-team-kicker">Meet the People Behind FJX</p><h2 class="fjx-shared-team-title">Our Team</h2><p class="fjx-shared-team-intro">A dedicated team focused on practical eCommerce support, clear communication and lasting client relationships.</p></div>' +
          '<div class="fjx-shared-team-grid">' +
          '<article class="fjx-shared-team-card"><div class="fjx-shared-team-photo"><img src="/fahad-team-portrait.webp" alt="Fahad, Owner at FJX Studio" loading="lazy" decoding="async"></div><span class="fjx-shared-team-role">Owner</span><h3 class="fjx-shared-team-name">Fahad</h3><p class="fjx-shared-team-description">Fahad leads FJX Studio, guiding its day-to-day direction and commitment to dependable eCommerce store support. He works to build practical solutions, strong client relationships and a consistently high standard of service.</p></article>' +
          '<article class="fjx-shared-team-card"><div class="fjx-shared-team-photo"><img src="/jill-miles-portrait.webp" alt="Jill Miles, USA Consultant at FJX Studio" loading="lazy" decoding="async"></div><span class="fjx-shared-team-role">USA Consultant</span><h3 class="fjx-shared-team-name">Jill Miles</h3><p class="fjx-shared-team-description">Jill Miles supports FJX Studio as a USA-based consultant, bringing local market perspective and professional guidance to client communication and project coordination.</p></article>' +
          '</div></div>';
      }

      var hasExistingHowItWorks = Array.prototype.some.call(document.querySelectorAll("h1,h2,h3"), function (heading) {
        return (heading.textContent || "").trim().toLowerCase() === "how it works";
      });
      var footer = document.querySelector("footer");
      if (footer && footer.parentNode) {
        if (portfolioSection && !isPortfolioPage && !document.getElementById("fjx-homepage-portfolio")) footer.parentNode.insertBefore(portfolioSection, footer);
        if (pricingSection) footer.parentNode.insertBefore(pricingSection, footer);
        if (!hasExistingHowItWorks) footer.parentNode.insertBefore(howSection, footer);
        if (!isReviewsPage) footer.parentNode.insertBefore(reviewSection, footer);
        if (teamSection) footer.parentNode.insertBefore(teamSection, footer);
      } else {
        if (!isReviewsPage) document.body.appendChild(reviewSection);
        if (teamSection) document.body.appendChild(teamSection);
        if (portfolioSection && !isPortfolioPage && !document.getElementById("fjx-homepage-portfolio")) document.body.appendChild(portfolioSection);
        if (pricingSection) document.body.appendChild(pricingSection);
        if (!hasExistingHowItWorks) document.body.appendChild(howSection);
      }
      attachControls();
      document.querySelectorAll('a[href="#portfolio"],a[href="#pricing"],a[href="#testimonials"],a[href="/portfolio/"],a[href="/reviews/"],a[href="/#pricing"],a[href="/#testimonials"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
          var raw = link.getAttribute("href") || "";
          var targetId = raw.indexOf("portfolio") >= 0 ? "portfolio" : (raw.indexOf("pricing") >= 0 ? "pricing" : "testimonials");
          var target = document.getElementById(targetId);
          if (!target) return;
          event.preventDefault();
          history.replaceState(null, "", "#" + targetId);
          target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        });
      });
      if (window.location.hash) {
        var initialTarget = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (initialTarget) initialTarget.scrollIntoView({ block: "start" });
      }
      window.dispatchEvent(new Event("fjx:sitewide-sections-ready"));
    })
    .catch(function (error) { console.error("[FJX sitewide sections]", error); });
})();