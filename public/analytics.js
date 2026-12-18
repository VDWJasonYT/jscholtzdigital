/* JScholtz Digital: Google Analytics 4 (G-1T6VV9TQPG) with a simple cookie notice.
 * Consent Mode: analytics cookies stay off until the visitor presses Accept.
 * The choice is kept in localStorage under "jsd-cookie-consent". */
(function () {
  var GA_ID = "G-1T6VV9TQPG";
  var KEY = "jsd-cookie-consent";

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ } }

  var saved = read();
  gtag("consent", "default", {
    analytics_storage: saved === "granted" ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });
  gtag("js", new Date());
  gtag("config", GA_ID, { allow_google_signals: false });

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  function setConsent(value) {
    write(value);
    gtag("consent", "update", { analytics_storage: value === "granted" ? "granted" : "denied" });
    var b = document.getElementById("jsd-consent");
    if (b && b.parentNode) b.parentNode.removeChild(b);
  }

  function showBanner() {
    if (document.getElementById("jsd-consent")) return;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "/consent.css";
    document.head.appendChild(l);

    var box = document.createElement("div");
    box.id = "jsd-consent";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Cookie notice");

    var p = document.createElement("p");
    p.appendChild(document.createTextNode("I use Google Analytics cookies to see which pages help people, so I can improve this site. They stay off unless you accept. "));
    var a = document.createElement("a");
    a.href = "/cookies/";
    a.textContent = "Read the cookie notice";
    p.appendChild(a);
    p.appendChild(document.createTextNode("."));

    var row = document.createElement("div");
    var no = document.createElement("button");
    no.type = "button";
    no.className = "jsd-no";
    no.textContent = "Decline";
    no.addEventListener("click", function () { setConsent("denied"); });
    var yes = document.createElement("button");
    yes.type = "button";
    yes.className = "jsd-yes";
    yes.textContent = "Accept";
    yes.addEventListener("click", function () { setConsent("granted"); });
    row.appendChild(no);
    row.appendChild(yes);

    box.appendChild(p);
    box.appendChild(row);
    document.body.appendChild(box);
  }

  function init() {
    if (read() === null) showBanner();
    var resets = document.querySelectorAll("[data-cookie-settings]");
    for (var i = 0; i < resets.length; i++) {
      resets[i].addEventListener("click", function (e) {
        e.preventDefault();
        try { localStorage.removeItem(KEY); } catch (err) { /* ignore */ }
        showBanner();
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
