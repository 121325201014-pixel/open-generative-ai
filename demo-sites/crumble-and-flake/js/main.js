/* ============================================================
   Crumble & Flake — main.js
   Vanilla JS, no dependencies, no build step.
   ============================================================ */

(function(){
  "use strict";

  /* -----------------------------------------------------------
     Menu data — sourced directly from the Crumble & Flake menu PDF
  ----------------------------------------------------------- */
  var MENU = [
    {
      id: "brownies",
      label: "Brownies",
      note: "All brownies are made with egg. Pre-order 1 day prior · Delivery fee is additional.",
      items: [
        { name: "Classic Chocolate Chunk", desc: "Fudgy chocolate brownies with chunks of dark chocolate.", prices: [["4pcs","400"],["6pcs","600"]] },
        { name: "Walnut Fudge", desc: "A classic chocolate brownie with a layer of rich walnut fudge & crushed walnuts.", prices: [["4pcs","520"],["6pcs","780"]] },
        { name: "Nutella", desc: "Chocolate chunks, a layer of nutella spread & ferrero rochers.", prices: [["4pcs","520"],["6pcs","780"]] },
        { name: "Biscoff", desc: "Baked with a layer of biscoff biscuits & biscoff spread.", prices: [["4pcs","520"],["6pcs","780"]] },
        { name: "Oreo", desc: "Fudgy brownie with a layer of oreo cookies, topped with creamy oreo filling.", prices: [["4pcs","520"],["6pcs","780"]] },
        { name: "Hazelnut / Ferrero", desc: "Our fudgy chocolate brownie with chunks of dark chocolate.", prices: [["4pcs","520"],["6pcs","780"]] },
        { name: "Brownie Bites", desc: "Decadent bite-sized brownies with a fudgy centre — perfect for snacking.", prices: [["box","550"]] },
        { name: "Mix & Match", desc: "A box of assorted brownies with a mix of toppings.", prices: [["9pcs","800"]] }
      ]
    },
    {
      id: "cookies",
      label: "Cookies",
      note: "Available egg & eggless. Pre-order 1 day prior · Delivery fee is additional.",
      items: [
        { name: "Chocolate Chunk", prices: [["6pcs","240"],["9pcs","540"]] },
        { name: "Double Chocolate", prices: [["6pcs","270"],["9pcs","410"]] },
        { name: "Funfetti", prices: [["6pcs","150"],["9pcs","225"]] },
        { name: "Biscoff", prices: [["6pcs","270"],["9pcs","410"]] },
        { name: "Peanut Butter", prices: [["6pcs","240"],["9pcs","540"]] },
        { name: "Rocky Road", prices: [["6pcs","300"],["9pcs","450"]] },
        { name: "Brownie Cookie", prices: [["6pcs","300"],["9pcs","450"]] },
        { name: "Red Velvet", prices: [["6pcs","240"],["9pcs","540"]] },
        { name: "Lemon Butter", prices: [["6pcs","240"],["9pcs","540"]] },
        { name: "Butter", prices: [["6pcs","140"],["9pcs","220"]] }
      ]
    },
    {
      id: "celebration-cakes",
      label: "Celebration Cakes",
      note: "1kg base price shown — customisable from 1.5–2kg. Egg & eggless. Pre-order 2 days prior.",
      items: [
        { name: "Belgian Chocolate", prices: [["1kg","2000"]] },
        { name: "Chocolate Hazelnut", prices: [["1kg","2200"]] },
        { name: "Chocolate Vanilla", prices: [["1kg","2100"]] },
        { name: "Chocolate Ferrero", prices: [["1kg","2300"]] },
        { name: "Classic Vanilla", prices: [["1kg","2200"]] },
        { name: "Red Velvet", prices: [["1kg","1800"]] },
        { name: "Chocolate Coffee", prices: [["1kg","1600"]] },
        { name: "Vanilla Butterscotch", prices: [["1kg","1800"]] },
        { name: "Strawberry & Cream", prices: [["1kg","1800"]] },
        { name: "Lotus Biscoff", prices: [["1kg","2200"]] },
        { name: "Blueberry", prices: [["1kg","1800"]] }
      ]
    },
    {
      id: "mini-cakes",
      label: "Mini Cakes",
      note: "350–400g, perfect for 2–3 people. Egg & eggless. Pre-order 1 day prior.",
      items: [
        { name: "Belgian Chocolate", prices: [["mini","1000"]] },
        { name: "Chocolate Vanilla", prices: [["mini","950"]] },
        { name: "Chocolate Coffee", prices: [["mini","950"]] },
        { name: "Chocolate Ferrero", prices: [["mini","1050"]] },
        { name: "Lotus Biscoff", prices: [["mini","1050"]] },
        { name: "Classic Vanilla", prices: [["mini","850"]] },
        { name: "Chocolate Hazelnut", prices: [["mini","800"]] },
        { name: "Vanilla Butterscotch", prices: [["mini","950"]] },
        { name: "Red Velvet", prices: [["mini","850"]] }
      ]
    },
    {
      id: "tea-cakes",
      label: "Tea Cakes",
      note: "Available in 250g and 1kg. Perfect for an afternoon snack. Pre-order 1 day prior.",
      items: [
        { name: "Classic Vanilla", prices: [["250g from","250"]] },
        { name: "Lemon", prices: [["250g from","300"]] },
        { name: "Vanilla & Orange", prices: [["250g from","300"]] },
        { name: "Banana", prices: [["250g from","400"]] },
        { name: "Coffee", prices: [["250g from","400"]] },
        { name: "Marble", prices: [["250g from","400"]] }
      ]
    },
    {
      id: "cupcakes",
      label: "Cupcakes",
      note: "Sold as a box of 6 or 12 — prices below for a box of 6. Pre-order 1 day prior.",
      items: [
        { name: "Vanilla", prices: [["box of 6","500"]] },
        { name: "Oreo", prices: [["box of 6","700"]] },
        { name: "Red Velvet", prices: [["box of 6","700"]] },
        { name: "Lotus Biscoff", prices: [["box of 6","800"]] },
        { name: "Nutella", prices: [["box of 6","950"]] },
        { name: "Lemon Blueberry", prices: [["box of 6","850"]] },
        { name: "Classic Chocolate", prices: [["box of 6","950"]] }
      ]
    },
    {
      id: "cheesecakes",
      label: "Baked Cheesecake",
      note: "1kg, signature designs, serves 8–10 — not customisable. Egg & eggless. Pre-order 2–3 days prior.",
      items: [
        { name: "Classic New York", prices: [["1kg","2200"]] },
        { name: "Blueberry", prices: [["1kg","2700"]] },
        { name: "Oreo", prices: [["1kg","2500"]] },
        { name: "Lotus Biscoff", prices: [["1kg","3000"]] },
        { name: "Nutella", prices: [["1kg","3100"]] },
        { name: "Hazelnut", prices: [["1kg","3100"]] }
      ]
    }
  ];

  /* -----------------------------------------------------------
     Preloader
  ----------------------------------------------------------- */
  window.addEventListener("load", function(){
    var pre = document.getElementById("preloader");
    setTimeout(function(){
      if (pre) pre.classList.add("done");
      document.querySelector(".hero").classList.add("loaded");
    }, 600);
  });

  /* -----------------------------------------------------------
     Sticky header: shrink + hide on scroll down / show on scroll up
  ----------------------------------------------------------- */
  var header = document.getElementById("siteHeader");
  var lastY = window.scrollY;
  window.addEventListener("scroll", function(){
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    if (y > lastY && y > 200){ header.classList.add("hide"); }
    else { header.classList.remove("hide"); }
    lastY = y;

    var backTop = document.getElementById("backTop");
    backTop.classList.toggle("show", y > 700);
  }, { passive:true });

  /* -----------------------------------------------------------
     Mobile nav
  ----------------------------------------------------------- */
  var navToggle = document.getElementById("navToggle");
  var mobileNav = document.getElementById("mobileNav");
  navToggle.addEventListener("click", function(){
    var open = mobileNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  });
  document.querySelectorAll("#mobileNav a[data-nav]").forEach(function(a){
    a.addEventListener("click", function(){
      mobileNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* -----------------------------------------------------------
     Back to top
  ----------------------------------------------------------- */
  document.getElementById("backTop").addEventListener("click", function(){
    window.scrollTo({ top:0, behavior:"smooth" });
  });

  /* -----------------------------------------------------------
     Scroll reveal
  ----------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal-up");
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting){
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold:.15, rootMargin:"0px 0px -60px 0px" });
  revealEls.forEach(function(el){ io.observe(el); });

  /* -----------------------------------------------------------
     Count-up stats
  ----------------------------------------------------------- */
  var statEls = document.querySelectorAll(".stat-num");
  var statsIo = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (!entry.isIntersecting) return;
      statsIo.unobserve(entry.target);
      var el = entry.target;
      var target = parseInt(el.getAttribute("data-count"), 10);
      var suffix = el.getAttribute("data-suffix") || "";
      var start = 0;
      var duration = 1200;
      var startTime = null;
      function step(ts){
        if (!startTime) startTime = ts;
        var progress = Math.min((ts - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }, { threshold:.5 });
  statEls.forEach(function(el){ statsIo.observe(el); });

  /* -----------------------------------------------------------
     Menu: render tabs + cards
  ----------------------------------------------------------- */
  var tabsWrap = document.getElementById("menuTabs");
  var grid = document.getElementById("menuGrid");
  var noteEl = document.getElementById("menuNote");

  MENU.forEach(function(cat, i){
    var btn = document.createElement("button");
    btn.className = "menu-tab" + (i === 0 ? " active" : "");
    btn.textContent = cat.label;
    btn.setAttribute("data-cat", cat.id);
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", function(){
      document.querySelectorAll(".menu-tab").forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      renderCategory(cat.id);
    });
    tabsWrap.appendChild(btn);
  });

  function renderCategory(id){
    var cat = MENU.find(function(c){ return c.id === id; });
    if (!cat) return;
    noteEl.textContent = cat.note;
    grid.innerHTML = "";
    cat.items.forEach(function(item, idx){
      var card = document.createElement("div");
      card.className = "menu-card";
      card.style.animationDelay = (idx * 0.05) + "s";

      var head = document.createElement("div");
      head.className = "menu-card-head";
      var h3 = document.createElement("h3");
      h3.textContent = item.name;
      head.appendChild(h3);
      card.appendChild(head);

      if (item.desc){
        var desc = document.createElement("p");
        desc.className = "menu-card-desc";
        desc.textContent = item.desc;
        card.appendChild(desc);
      }

      var priceRow = document.createElement("div");
      priceRow.className = "menu-card-prices";
      item.prices.forEach(function(p){
        var pill = document.createElement("span");
        pill.className = "price-pill";
        pill.textContent = p[0] + " · ₹" + p[1];
        priceRow.appendChild(pill);
      });
      card.appendChild(priceRow);

      grid.appendChild(card);
    });
  }
  renderCategory(MENU[0].id);

  /* -----------------------------------------------------------
     FAQ accordion
  ----------------------------------------------------------- */
  document.querySelectorAll(".faq-item").forEach(function(item){
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    q.addEventListener("click", function(){
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function(other){
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen){
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* -----------------------------------------------------------
     Testimonials slider
  ----------------------------------------------------------- */
  var track = document.getElementById("tTrack");
  var dotsWrap = document.getElementById("tDots");
  var slides = track.children;
  var current = 0;
  var slideTimer;

  for (var i = 0; i < slides.length; i++){
    (function(idx){
      var dot = document.createElement("button");
      if (idx === 0) dot.classList.add("active");
      dot.addEventListener("click", function(){ goTo(idx); resetTimer(); });
      dotsWrap.appendChild(dot);
    })(i);
  }

  function goTo(idx){
    current = idx;
    track.style.transform = "translateX(-" + (idx * 100) + "%)";
    Array.prototype.forEach.call(dotsWrap.children, function(d, i){
      d.classList.toggle("active", i === idx);
    });
  }
  function next(){ goTo((current + 1) % slides.length); }
  function resetTimer(){
    clearInterval(slideTimer);
    slideTimer = setInterval(next, 5500);
  }
  resetTimer();

  /* -----------------------------------------------------------
     Newsletter demo form
  ----------------------------------------------------------- */
  var form = document.getElementById("newsletterForm");
  form.addEventListener("submit", function(e){
    e.preventDefault();
    form.classList.add("sent");
  });

  /* -----------------------------------------------------------
     Footer year
  ----------------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();

})();
