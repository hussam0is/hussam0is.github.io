(function () {
  "use strict";

  var S = window.SITE || {};
  var C = S.contact || {};

  function $(id) { return document.getElementById(id); }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function igUrl(handle) { return "https://www.instagram.com/" + encodeURIComponent(handle) + "/"; }

  // Name everywhere it appears
  if (S.name) {
    document.title = S.name;
    $("brand").textContent = S.name;
    $("foot-name").textContent = S.name;
  }
  $("year").textContent = new Date().getFullYear();

  // Caption: one span per word so the highlight can step through them
  var caption = $("caption");
  var words = [];
  if (S.caption && S.caption.length) {
    caption.textContent = "";
    S.caption.forEach(function (line) {
      var l = el("span", "line");
      line.split(/\s+/).filter(Boolean).forEach(function (word, i) {
        if (i) l.appendChild(document.createTextNode(" "));
        var w = el("span", "w", word);
        l.appendChild(w);
        words.push(w);
      });
      caption.appendChild(l);
    });
  }

  $("intro").textContent = S.intro || "";
  if (S.proof) { $("proof").textContent = S.proof; $("proof").hidden = false; }

  // Clips
  var reels = $("reels");
  var clips = (S.clips || []).filter(function (c) { return c && (c.url || c.thumb || c.line); });

  if (clips.length) {
    clips.forEach(function (c) {
      var li = el("li");
      var card = el(c.url ? "a" : "div", "reel");
      if (c.url) {
        card.href = c.url;
        card.target = "_blank";
        card.rel = "noopener";
      }
      if (c.thumb) {
        var img = el("img");
        img.src = c.thumb;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        card.appendChild(img);
      }
      if (c.line) card.appendChild(el("span", "reel-line", c.line));
      var meta = el("span", "reel-meta");
      meta.appendChild(el("span", "reel-source", c.source || ""));
      if (c.views) {
        var v = el("span", "reel-views");
        v.innerHTML = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1l7 4-7 4z"/></svg>';
        v.appendChild(document.createTextNode(c.views));
        v.appendChild(el("span", "sr", " views"));
        meta.appendChild(v);
      }
      card.appendChild(meta);
      li.appendChild(card);
      reels.appendChild(li);
    });
  } else {
    var first = el("li");
    var slot = el("div", "reel-slot");
    slot.appendChild(el("p", null, "First clips go up here soon."));
    if (C.instagram) {
      var follow = el("a", null, "Follow @" + C.instagram);
      follow.href = igUrl(C.instagram);
      follow.target = "_blank";
      follow.rel = "noopener";
      slot.appendChild(follow);
    }
    first.appendChild(slot);
    reels.appendChild(first);
    for (var g = 0; g < 2; g++) {
      var ghost = el("li", "ghost");
      ghost.setAttribute("aria-hidden", "true");
      ghost.appendChild(el("div", "reel-slot"));
      reels.appendChild(ghost);
    }
  }

  // What I clip
  var niches = $("niche-list");
  (S.niches || []).forEach(function (n) {
    var li = el("li");
    li.appendChild(el("span", "niche-name", n.name));
    if (n.line) li.appendChild(el("span", "niche-line", n.line));
    niches.appendChild(li);
  });
  if (!(S.niches || []).length) {
    $("niches").hidden = true;
    document.querySelector('#segments a[data-section="niches"]').parentNode.hidden = true;
  }

  // Steps
  var steps = $("steps");
  (S.steps || []).forEach(function (s) {
    var li = el("li");
    li.appendChild(el("h3", "step-title", s.title));
    li.appendChild(el("p", "step-text", (s.text || "").replace("{turnaround}", S.turnaround || "a day")));
    steps.appendChild(li);
  });
  $("rules").textContent = S.rules || "";
  if (!S.rules) $("rules").hidden = true;

  // Contact
  if (S.contactLine) $("contact-line").textContent = S.contactLine;
  var links = $("links");

  function row(label, value, href) {
    var li = el("li");
    var r = el(href ? "a" : "div", "link-row");
    if (href) {
      r.href = href;
      if (/^https?:/.test(href)) { r.target = "_blank"; r.rel = "noopener"; }
    }
    r.appendChild(el("span", "link-label", label));
    var v = el("span", "link-value", value);
    r.appendChild(v);
    li.appendChild(r);
    links.appendChild(li);
    return v;
  }

  if (C.instagram) row("Instagram", "DM @" + C.instagram, "https://ig.me/m/" + encodeURIComponent(C.instagram));
  if (C.email) row("Email", C.email, "mailto:" + C.email + "?subject=" + encodeURIComponent("Clipping campaign"));
  if (C.whop) row("Whop", "See my profile", C.whop);
  if (C.discord) {
    var dv = row("Discord", C.discord, null);
    if (navigator.clipboard) {
      var btn = el("button", "copy", "Copy");
      btn.type = "button";
      btn.setAttribute("aria-label", "Copy Discord username");
      btn.addEventListener("click", function () {
        navigator.clipboard.writeText(C.discord).then(function () {
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy"; }, 1800);
        });
      });
      dv.appendChild(btn);
    }
  }

  var footIg = $("foot-ig");
  if (C.instagram) { footIg.href = igUrl(C.instagram); footIg.textContent = "@" + C.instagram; }
  else footIg.hidden = true;

  // Caption highlight: steps word by word like a Reel's burned-in subtitles
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timer = null, idx = -1, heroVisible = true;

  function tick() {
    if (idx >= 0 && words[idx]) words[idx].classList.remove("on");
    idx++;
    if (idx < words.length) {
      words[idx].classList.add("on");
      timer = setTimeout(tick, 420);
    } else {
      idx = -1;
      timer = setTimeout(tick, 2200); // the clip loops
    }
  }
  function play() {
    if (timer || reduce.matches || !words.length || !heroVisible || document.hidden) return;
    timer = setTimeout(tick, 500);
  }
  function stop() {
    clearTimeout(timer);
    timer = null;
    words.forEach(function (w) { w.classList.remove("on"); });
    idx = -1;
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      heroVisible ? play() : stop();
    }).observe(caption);
  }
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : play(); });
  if (reduce.addEventListener) reduce.addEventListener("change", function () { reduce.matches ? stop() : play(); });
  play();

  // Timeline: highlights the section you're in and moves the playhead through it
  var segLinks = Array.prototype.slice.call(document.querySelectorAll("#segments a"));
  var sections = segLinks.map(function (a) { return document.getElementById(a.dataset.section); });
  var playhead = $("playhead");
  var track = $("segments");
  var header = document.querySelector(".top");
  var queued = false;

  function update() {
    queued = false;
    var visible = sections.filter(function (s) { return s && !s.hidden; });
    var head = header.offsetHeight;
    var y = window.scrollY + head + (window.innerHeight - head) * 0.3;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var i = 0, p = 0;

    for (var k = 0; k < visible.length; k++) {
      var top = visible[k].offsetTop;
      var end = k + 1 < visible.length ? visible[k + 1].offsetTop : document.documentElement.scrollHeight;
      if (y >= top) { i = k; p = Math.min(1, (y - top) / Math.max(1, end - top)); }
    }
    if (window.scrollY >= maxScroll - 2) { i = visible.length - 1; p = 1; }

    var active = visible[i];
    segLinks.forEach(function (a) {
      var on = active && a.dataset.section === active.id;
      if (on) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });

    // map onto the segment that belongs to the active section
    var link = segLinks.filter(function (a) { return a.dataset.section === (active && active.id); })[0];
    if (link) {
      var li = link.parentNode;
      var x = li.offsetLeft - track.offsetLeft + li.offsetWidth * p;
      playhead.style.transform = "translateX(" + Math.max(0, x - 1) + "px)";
    }
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  window.addEventListener("load", queue);
  update();
})();
