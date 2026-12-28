/* Live demo settings for dmodz.com/website-demo/ (not part of the product zip).
   Loaded after config.js and before main.js. */
(function () {
  var S = window.SITE;
  S.serverCode = "8emrl34";                 // Daly's Corner, so the live status panel is real
  S.connect = "cfx.re/join/8emrl34";
  S.discord = "https://discord.gg/4jkGEXTX3n";
  S.store = "https://dmodz-scripts.tebex.store/";
  // phones get the 960px hero (index.html preloads the same file, see site2.website_demo)
  S.heroImage = window.matchMedia("(max-width: 699px)").matches ? "assets/img/hero-sm.jpg" : "assets/img/hero.jpg";
  S.announcement = { text: "This is a live demo of the FiveM RP Server Website Template. Get it for £19", link: "https://payhip.com/b/y62HC" };
  var d = new Date(Date.now() + 12 * 864e5); d.setHours(20, 0, 0, 0);
  S.countdown = { title: "Season 2 launches in", date: d.toISOString().slice(0, 16) };
  var themes = ["neon", "police", "street", "luxe"];
  var q = (location.search.match(/[?&]theme=(\w+)/) || [])[1];
  var saved = q || (function () { try { return localStorage.getItem("demo-theme"); } catch (e) { return null; } })();
  if (themes.indexOf(saved) > -1) S.theme = saved;
  try { localStorage.setItem("demo-theme", S.theme); } catch (e) {}

  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.createElement("div");
    bar.className = "demo-switch";
    bar.innerHTML = '<span>Theme</span>' + themes.map(function (t) {
      return '<button type="button" data-t="' + t + '"' + (t === S.theme ? ' class="on"' : '') + '>' + t + '</button>';
    }).join("") + '<a href="https://payhip.com/b/y62HC">Get it · £19</a>';
    bar.addEventListener("click", function (e) {
      var t = e.target.getAttribute("data-t"); if (!t) return;
      try { localStorage.setItem("demo-theme", t); } catch (err) {}
      location.search = "?theme=" + t;
    });
    document.body.appendChild(bar);
    var st = document.createElement("style");
    st.textContent = ".demo-switch{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:6px;padding:8px 10px;border-radius:999px;background:rgba(10,10,14,.92);border:1px solid rgba(255,255,255,.15);box-shadow:0 10px 30px rgba(0,0,0,.5);font:600 13px/1 system-ui,Segoe UI,Arial,sans-serif;color:#cfd2da;max-width:calc(100vw - 20px);flex-wrap:wrap;justify-content:center}"
      + ".demo-switch span{padding:0 6px;opacity:.7}.demo-switch button{all:unset;cursor:pointer;padding:7px 11px;border-radius:999px;text-transform:capitalize;color:#fff}"
      + ".demo-switch button:hover{background:rgba(255,255,255,.1)}.demo-switch button.on{background:#fff;color:#111}"
      + ".demo-switch a{margin-left:4px;padding:7px 12px;border-radius:999px;background:#ff2e88;color:#fff;text-decoration:none}";
    document.head.appendChild(st);
  });
})();
