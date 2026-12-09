(function () {
  if (document.getElementById("fjx-how-it-works")) return;

  var css = [
    "#fjx-how-it-works{box-sizing:border-box;width:100%;padding:clamp(46px,6vw,76px) 0;background:#f4fcef;color:#171717;font-family:Inter,Arial,sans-serif}",
    "#fjx-how-it-works *{box-sizing:border-box}",
    "#fjx-how-it-works .fjx-how-inner{width:min(1120px,calc(100% - 40px));margin:0 auto}",
    "#fjx-how-it-works .fjx-how-kicker{margin:0 0 10px;color:#5c8e2b;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}",
    "#fjx-how-it-works h2{margin:0;color:#171717;font-size:clamp(27px,4vw,38px);line-height:1.2;letter-spacing:-.03em}",
    "#fjx-how-it-works .fjx-how-intro{max-width:760px;margin:12px 0 26px;color:#525a50;font-size:15px;line-height:1.7}",
    "#fjx-how-it-works .fjx-how-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}",
    "#fjx-how-it-works .fjx-how-card{padding:22px;border:1px solid #e1ead9;border-radius:16px;background:#fff;box-shadow:0 7px 22px rgba(23,23,23,.035)}",
    "#fjx-how-it-works .fjx-how-number{display:grid;width:42px;height:42px;place-items:center;margin-bottom:16px;border-radius:12px;background:#b7e43b;color:#17210f;font-size:14px;font-weight:850}",
    "#fjx-how-it-works h3{margin:0 0 8px;color:#171717;font-size:18px;font-weight:800}",
    "#fjx-how-it-works .fjx-how-card p{margin:0;color:#596158;font-size:14px;line-height:1.7}",
    "#fjx-how-it-works .fjx-how-cta{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:22px;padding:24px;border-radius:16px;background:#202326;color:#fff}",
    "#fjx-how-it-works .fjx-how-cta h3{margin:0 0 6px;color:#fff;font-size:19px}",
    "#fjx-how-it-works .fjx-how-cta p{margin:0;color:#e1e5dc;font-size:14px;line-height:1.6}",
    "#fjx-how-it-works .fjx-how-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap}",
    "#fjx-how-it-works .fjx-how-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:12px 18px;border-radius:11px;background:#b7e43b;color:#17210f;text-decoration:none;font-size:14px;font-weight:800}",
    "#fjx-how-it-works .fjx-how-actions a:last-child{background:transparent;color:#fff;text-decoration:underline;text-underline-offset:4px}",
    "@media(max-width:900px){#fjx-how-it-works .fjx-how-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
    "@media(max-width:600px){#fjx-how-it-works .fjx-how-inner{width:calc(100% - 30px)}#fjx-how-it-works .fjx-how-grid{grid-template-columns:1fr}#fjx-how-it-works .fjx-how-card{padding:19px}#fjx-how-it-works .fjx-how-cta{align-items:flex-start;flex-direction:column;padding:20px}#fjx-how-it-works .fjx-how-actions{align-items:flex-start;flex-direction:column;gap:13px}}"
  ].join("");
  var style = document.createElement("style");
  style.id = "fjx-how-it-works-style";
  style.textContent = css;
  document.head.appendChild(style);

  var section = document.createElement("section");
  section.id = "fjx-how-it-works";
  section.setAttribute("aria-labelledby", "fjx-how-it-works-title");
  section.innerHTML =
    '<div class="fjx-how-inner"><p class="fjx-how-kicker">A straightforward process</p>' +
    '<h2 id="fjx-how-it-works-title">How It Works</h2>' +
    '<p class="fjx-how-intro">From the first conversation to dependable day-to-day support, we make getting started with FJX Studio clear and simple.</p>' +
    '<div class="fjx-how-grid">' +
    '<article class="fjx-how-card"><span class="fjx-how-number">01</span><h3>Discover</h3><p>Tell us about your business, your goals and the support you need. We learn about your workflow, platforms and priorities.</p></article>' +
    '<article class="fjx-how-card"><span class="fjx-how-number">02</span><h3>Plan</h3><p>We discuss the scope, agree on the tasks and outline a practical approach that fits your requirements.</p></article>' +
    '<article class="fjx-how-card"><span class="fjx-how-number">03</span><h3>Get to Work</h3><p>Our team carries out the agreed eCommerce, online store or virtual assistant tasks with clear communication along the way.</p></article>' +
    '<article class="fjx-how-card"><span class="fjx-how-number">04</span><h3>Review &amp; Support</h3><p>We review completed work with you, make agreed refinements and provide ongoing support according to your project arrangement.</p></article>' +
    '</div><div class="fjx-how-cta"><div><h3>Ready to talk about your project?</h3><p>Share what you need and we’ll help you plan the next step.</p></div>' +
    '<div class="fjx-how-actions"><a href="/contact/">Get in Touch</a><a href="https://calendar.app.google/S23mhjJCcXo7M2HE7" target="_blank" rel="noopener noreferrer">Book a Consultation</a></div></div></div>';

  function placeSection() {
    if (document.getElementById("fjx-how-it-works")) return true;
    var footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(section, footer);
      return true;
    }
    var main = document.querySelector("#root main, main");
    if (main && main.parentNode) {
      main.insertAdjacentElement("afterend", section);
      return true;
    }
    return false;
  }

  if (placeSection()) return;
  var observer = new MutationObserver(function () {
    if (placeSection()) observer.disconnect();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", placeSection, { once: true });
  }
})();