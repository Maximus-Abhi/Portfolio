
/* Main behaviour: scene parallax, loader, Work timelines,
   Process, Profile, Contact.
   Depends on assets.js and projects.js (loaded first). */

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
  R = document.documentElement,
  rm = matchMedia("(prefers-reduced-motion:reduce)").matches;

const hy = (r = document) =>
  r.querySelectorAll("img[data-a]").forEach((i) => {
    if (!i.dataset.h) {
      i.src = A[i.dataset.a];
      i.dataset.h = 1;
    }
  });

const im = (n, c = "") =>
  '<img data-a="' + n + '" class="' + c + '" alt="">';

/* =========================================
   PROJECT LOADING
========================================= */

const list = $("#list");

list.innerHTML = P.map(
  () =>
    '<div style="padding:2rem 0;border-top:1px solid var(--rule);max-width:30rem;margin-left:auto"><span class="s" style="height:12rem"></span><span class="s" style="width:60%"></span><span class="s" style="height:30px;width:70%"></span><span class="s"></span></div>'
).join("");

const IC = [
  '<svg viewBox="0 0 16 16" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 1.5h7l3 3v10H3z"/><path d="M10 1.5v3h3M5.5 8h5M5.5 11h5"/></svg>',

  '<svg viewBox="0 0 16 16" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 6h12l-1.5 8h-9zM5 6l2-4M11 6L9 2"/></svg>',

  '<svg viewBox="0 0 16 16" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2.5 6v4M4.5 4.5v7M11.5 4.5v7M13.5 6v4M4.5 8h7"/></svg>',
];

const T = {
    a: [
      [93.4, 32.1],
      [61.1, 22.9],
      [30.2, 13.7],
      [37, 74.7],
    ],

    b: [
      [38.1, 19.6],
      [60.7, 13.4],
      [98.6, 17.9],
      [61.5, 75.6],
    ],

    c: [
      [94.8, 41.1],
      [60.5, 29.2],
      [41.8, 16.7],
      [88.4, 92.9],
    ],
  },

  O = [
    [0, 0, -20],
    [-1.2, 0.7, 15],
    [1.1, 1, 35],
  ];

P[1].bird = [55, 37.8];
P[2].bird = [57, 50];

P[0].mo = [[62, 72, "moss-1"]];
P[1].mo = [[88, 47, "moss-3"]];
P[2].mo = [[40, 56, "moss-2"]];

/* =========================================
   BUILD PROJECT CARDS
========================================= */

function build() {
  list.innerHTML = P.map((p, i) => {
    let e = "";

    T[p.k].forEach((tp, ti) => {
      if (ti < 3)
        e +=
          '<div class="sprig" data-x="' +
          tp[0] +
          '" style="left:' +
          tp[0] +
          "%;top:" +
          tp[1] +
          '%;width:3.6%">' +
          im("cluster-" + ((ti % 2) + 1)) +
          "</div>";

      O.forEach(
        (o) =>
          (e +=
            '<div class="bloom" data-x="' +
            (tp[0] + o[0]) +
            '" data-r="' +
            o[2] +
            '" style="left:' +
            (tp[0] + o[0]) +
            "%;top:" +
            (tp[1] + o[1] * 2.4) +
            '%;width:1.7%">' +
            im("blossom-bud") +
            im("blossom-half") +
            im("blossom-open") +
            "</div>")
      );
    });

    if (p.bird)
      e +=
        '<div class="perch" data-x="' +
        p.bird[0] +
        '" style="left:' +
        p.bird[0] +
        "%;top:" +
        p.bird[1] +
        '%;width:4.2%">' +
        im("perch-1") +
        im("perch-2") +
        im("perch-twig") +
        "</div>";

    (p.mo || []).forEach(
      (m) =>
        (e +=
          '<div class="moss" data-x="' +
          m[0] +
          '" style="left:' +
          m[0] +
          "%;top:" +
          m[1] +
          '%;width:1.7%">' +
          im(m[2]) +
          "</div>")
    );

    return (
      '<div class="passage' +
      (i % 2 ? " passage--l" : "") +
      '" data-i="' +
      i +
      '"><div class="passage__stage">' +

      (i == 0 ? im("twig", "tw1") : "") +

      '<div class="trunk">' +

      im("trunk-wide-" + p.k, "trunk__img") +

      e +

      '</div><div class="work-card">' +
      '<i class="rule rt"></i>' +
      '<i class="rule rm"></i>' +
      '<i class="rule rb"></i>' +
      '<i class="rule rl"></i>' +
      '<i class="rule rr"></i>' +

      '<div class="wmedia"><div class="wi2">' +

      im(p.b + "-mock-back", "b") +

      '<div class="lb"></div>' +

      (p.sh
        ? '<div class="lp sc">' +
          p.sh
            .map(
              (s, k) =>
                '<img data-a="' +
                s +
                '" alt="' +
                p.n +
                " screenshot " +
                (k + 1) +
                " of " +
                p.sh.length +
                '"' +
                (k ? ' style="opacity:0"' : "") +
                ">"
            )
            .join("") +
          "</div>"

        : '<div class="lp' +
          (p.st ? " stg" : "") +
          '"><h3>' +
          p.n +
          "</h3>" +

          (p.st
            ? "<ol>" +
              p.st.map((s) => "<li>" + s + "</li>").join("") +
              "</ol>"

            : "<p>" + p.f + "</p>") +

          "</div>") +

      im(p.b + "-mock-front", "f") +

      '</div></div><div class="work-info">' +

      '<div class="wih"><span class="ic">' +

      IC[i] +

      '</span><span class="lbl">' +

      p.c +

      '</span></div><h3 class="wt2">' +

      p.n
        .split(" ")
        .map((w) => '<span class="w2"><i>' + w + "</i></span>")
        .join("") +

      '</h3><p class="wd">' +

      p.t +

      '</p><ul class="wtg">' +

      p.g.map((x) => "<li>" + x + "</li>").join("") +

      "</ul></div>" +

      (p.u
        ? '<a class="work-card__cta" href="' +
          p.u +
          '"><span>Open ' +
          p.n +
          "</span><span>↗</span></a>"

        : '<a class="work-card__cta" href="#contact"><span>Private repository · ask for a walkthrough</span><span>↗</span></a>') +

      '</div><div class="passage__air"></div></div></div>'
    );
  }).join("");

  hy(list);
}

/* =========================================
   ANIMATION EASING
========================================= */

const bz = (a, b, c, d) => {
  const f = (t, p, q) =>
    3 * p * (1 - t) * (1 - t) * t +
    3 * q * (1 - t) * t * t +
    t * t * t;

  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;

    let lo = 0,
      hi = 1,
      m = 0;

    for (let i = 0; i < 18; i++) {
      m = (lo + hi) / 2;

      f(m, a, c) < x ? (lo = m) : (hi = m);
    }

    return f(m, b, d);
  };
};

const EZ = {
    melt: bz(0.3, 0.2, 0.35, 1),
    rev: bz(0.16, 1, 0.3, 1),
    si: (x) => -(Math.cos(Math.PI * cl(x)) - 1) / 2,

    pi: (x) =>
      (x = cl(x)) < 0.5
        ? 2 * x * x
        : 1 - Math.pow(-2 * x + 2, 2) / 2,
  },

  RP = (T, s, d) => cl((T - s) / d),

  DUR = 3.1;

/* =========================================
   BIRD AND BUTTERFLY ARTWORK
========================================= */

const SW =
    '<svg viewBox="0 0 84 40"><path d="M2 14C20 4 34 12 42 22C50 12 64 4 82 14C64 14 52 20 44 30L42 36L40 30C32 20 20 14 2 14Z" fill="#1E1E1E"/></svg>',

  BF =
    '<svg viewBox="0 0 64 48"><path class="l" d="M32 24C22 2 3 6 6 22C8 35 22 36 32 26Z" fill="#8a8a88"/><path class="r" d="M32 24C42 2 61 6 58 22C56 35 42 36 32 26Z" fill="#8a8a88"/><rect x="31" y="14" width="2" height="22" fill="#1E1E1E"/></svg>';

/* =========================================
   PROJECT SCROLL ANIMATIONS
========================================= */

function updPs(ps, dt, t, idx) {
  const r = ps.getBoundingClientRect(),
    vh = innerHeight,
    L = ps.classList.contains("passage--l"),
    want = r.top <= vh * (idx == 0 ? 0.7 : 0.5);

  if (!rm && (r.bottom < -vh * 1.2 || r.top > vh * 2.2)) {
    ps._T = want ? DUR : 0;
    return;
  }

  ps._T = rm
    ? DUR
    : cl((ps._T || 0) + (want ? dt : -dt * 2), 0, DUR);

  const T = ps._T,
    tr = ps.querySelector(".trunk"),
    card = ps.querySelector(".work-card"),
    air = ps.querySelector(".passage__air");

  const pp = cl((vh - r.top) / (vh + r.height));

  tr.style.translate = "0 " + (0.12 - 0.24 * pp) * vh + "px";

  const m = EZ.melt(T / 2.24),
    s = 116 * m - 16,
    d = s / 100 + 0.1;

  tr.style.webkitMaskImage = tr.style.maskImage =
    m >= 1
      ? "none"
      : "linear-gradient(to " +
        (L ? "left" : "right") +
        ",#000 " +
        s +
        "%,transparent " +
        (s + 16) +
        "%)";

  const gate = (e) => {
    const x = +e.dataset.x / 100,
      de = L ? 1 - x : x;

    return cl((d - de) / Math.min(0.12, 1.1 - de));
  };

  const bs = tr.querySelectorAll(".bloom"),
    n = bs.length;

  bs.forEach((b, l) => {
    const st = 1.4 + (l / n) * 0.98,
      c = b.children;

    b.style.opacity = gate(b);

    b.style.transform =
      "translate(-50%,-50%) scale(" +
      (0.7 + 0.3 * EZ.melt(RP(T, st, 1.4))) +
      ") rotate(" +
      b.dataset.r +
      "deg)";

    c[0].style.opacity = 1 - RP(T, st + 0.49, 0.105);

    c[1].style.opacity =
      RP(T, st + 0.42, 0.105) *
      (1 - RP(T, st + 0.91, 0.105));

    c[2].style.opacity = RP(T, st + 0.84, 0.105);
  });

  tr.querySelectorAll(".sprig").forEach((e, l) => {
    const u = EZ.melt(RP(T, 1.4 + l * 0.28, 1.26));

    e.style.opacity = gate(e) * u;

    e.style.transform =
      "translate(-50%,-85%) scale(" +
      (0.4 + 0.6 * u) +
      ") rotate(" +
      Math.sin(t * 0.9 + l) * 2.5 +
      "deg)";
  });

  tr.querySelectorAll(".moss").forEach((e, l) => {
    e.style.opacity = gate(e);

    e.style.transform =
      "translate(-50%,-6%) rotate(" +
      Math.sin(t * 0.8 + l * 2) * 3 +
      "deg)";
  });

  tr.querySelectorAll(".perch").forEach((e) => {
    const k = t % 4,
      up = k < 0.16 ? Math.sin((k / 0.16) * Math.PI) * 0.08 : 0,
      im = e.querySelectorAll("img"),
      sw = Math.floor(t / 4) % 2;

    e.style.opacity = gate(e);

    e.style.transform =
      "translate(-50%," + (-88 - up * 100) + "%)";

    im[0].style.opacity = sw ? 0 : 1;
    im[1].style.opacity = sw ? 1 : 0;
  });

  card
    .querySelectorAll(".lp.sc img")
    .forEach(
      (e, k, all) =>
        (e.style.opacity =
          Math.floor(t / 3.4) % all.length == k ? 1 : 0)
    );

  const md = card.querySelector(".wmedia");

  md.style.setProperty("--inkp", EZ.si((T - 1.4) / 1.26));
  md.style.setProperty("--inkc", EZ.si((T - 1.82) / 1.12));

  card.querySelectorAll(".rt,.rm,.rb").forEach((e, i) => {
    e.style.transformOrigin = L ? "100% 50%" : "0% 50%";

    e.style.transform =
      "scaleX(" + EZ.si((T - 1.05 - i * 0.175) / 0.98) + ")";
  });

  card.querySelectorAll(".rl,.rr").forEach((e, i) => {
    e.style.transformOrigin = "50% 0%";

    e.style.transform =
      "scaleY(" + EZ.si((T - 1.19 - i * 0.175) / 0.98) + ")";
  });

  card.style.backgroundColor =
    "rgba(244,244,243," + EZ.si((T - 1.33) / 1.12) + ")";

  card.querySelector(".work-card__cta").style.opacity =
    EZ.si((T - 2.38) / 0.7);

  const sh = want && T >= 2.59;

  ps._tt = rm
    ? 3
    : sh
      ? (ps._tt || 0) + dt
      : Math.max(0, (ps._tt || 0) - dt * 2.5);

  const tt = ps._tt;

  card.querySelectorAll(".wt2 .w2").forEach((w, k) => {
    const a = EZ.pi(RP(tt, k * 0.1, 1.2));

    w.firstChild.style.transform =
      "translateY(" + (1 - a) * 105 + "%)";

    w.classList.toggle("dn", a >= 1);
  });

  [
    card.querySelector(".wih"),
    ...card.querySelectorAll(".wtg li"),
  ].forEach((e, k) => {
    const a = EZ.rev(RP(tt, k * 0.06, 0.9));

    e.style.opacity = a;

    e.style.transform =
      "translateY(" + (1 - a) * 24 + "px)";
  });

  const wd = card.querySelector(".wd"),
    ad = EZ.rev(RP(tt, 0.3, 0.9));

  wd.style.opacity = ad;

  wd.style.transform =
    "translateY(" + (1 - ad) * 16 + "px)";

  if (r.top < vh && r.bottom > 0 && !rm) {
    const W = air.clientWidth,
      H = air.clientHeight;

    ps._P = ps._P || [];

    if (t > (ps._pn || 0) && ps._P.length < 9) {
      ps._pn = t + 0.35 + Math.random() * 0.55;

      const i = document.createElement("img"),
        sz = 9 + Math.random() * 11;

      i.src = A[pet[Math.floor(Math.random() * 4)]];
      i.style.width = sz + "px";

      air.append(i);

      ps._P.push({
        i,
        x: W * (0.35 + Math.random() * 0.7),
        y: H * (Math.random() * 0.5 - 0.1),
        vx: -(60 + Math.random() * 200),
        vy: 16 + Math.random() * 30,
        a: 0,
        ph: Math.random() * 6,
      });
    }

    ps._P = ps._P.filter((o) => {
      o.a += dt;
      o.x += o.vx * dt;
      o.y += o.vy * dt;

      const f = Math.min(
        1,
        o.a / 1.1,
        Math.max(0, (7 - o.a) / 1.1)
      );

      o.i.style.opacity = f;

      o.i.style.transform =
        "translate(" +
        o.x +
        "px," +
        (o.y + Math.sin(t + o.ph) * 14) +
        "px) rotate(" +
        (o.a * 60 + o.ph * 40) +
        "deg)";

      if (o.a > 7 || o.x < -30) {
        o.i.remove();
        return false;
      }

      return true;
    });

    /* Flying bird */

    if (idx % 2 == 0) {
      const go = r.top <= vh * 0.2;

      if (go && !ps._sw && !ps._swo) {
        ps._sw = 1;

        const e = document.createElement("div");

        e.className = "fly";
        e.innerHTML = SW;

        air.append(e);

        ps._swo = {
          e,
          a: 0,
          d: 3 + Math.random() * 0.8,
          y: H * (0.45 + Math.random() * 0.15),
          r: H * (0.25 + Math.random() * 0.1),
          to: !L,
        };
      }

      if (!go) ps._sw = 0;

      const o = ps._swo;

      if (o) {
        o.a += dt;

        const k = o.a / o.d,
          x = o.to
            ? -120 + (W + 160) * k
            : W + 40 - (W + 160) * k,

          y = o.y - o.r * EZ.si(o.a / 3.4);

        o.e.style.transform =
          "translate(" +
          x +
          "px," +
          y +
          "px) scale(" +
          (o.to ? 1 : -1) +
          ",1) rotate(" +
          (o.to ? -1 : 1) *
            (8 + 8 * Math.sin(o.a * 1.85)) +
          "deg)";

        o.e.firstChild.style.transform =
          "scaleY(" +
          [1, 0.55, 0.25, 0.55][
            Math.floor(o.a / 0.085) % 4
          ] +
          ")";

        if (k >= 1) {
          o.e.remove();
          ps._swo = null;
        }
      }
    } else {

      /* Butterfly */

      let b = ps._bf;

      if (!b) {
        const e = document.createElement("div");

        e.className = "bfl";
        e.innerHTML = BF;

        air.append(e);

        b = ps._bf = {
          e,
          x: W * 0.5,
          y: H * 0.45,
          tx: W * 0.5,
          ty: H * 0.45,
          sx: W * 0.5,
          sy: H * 0.45,
          a: 0,
          d: 2.5,
          rest: 0,
        };
      }

      b.a += dt;

      if (b.a >= b.d + b.rest) {
        const op = [...tr.querySelectorAll(".bloom")].filter(
          (e) =>
            +e.style.opacity > 0.9 &&
            +e.children[2].style.opacity > 0.9
        );

        b.sx = b.x;
        b.sy = b.y;
        b.rest = 0;

        if (op.length && Math.random() < 0.45) {
          const q =
              op[Math.floor(Math.random() * op.length)]
                .getBoundingClientRect(),

            ar = air.getBoundingClientRect();

          b.tx = q.left + q.width / 2 - ar.left;
          b.ty = q.top + q.height / 2 - ar.top - 10;

          b.rest = 1.6 + Math.random() * 1;
        } else {
          b.tx = W * (0.12 + Math.random() * 0.76);
          b.ty = H * (0.12 + Math.random() * 0.58);
        }

        b.d = 2.2 + Math.random() * 1.2;
        b.a = 0;
      }

      const k = EZ.si(Math.min(1, b.a / b.d));

      b.x = b.sx + (b.tx - b.sx) * k;
      b.y = b.sy + (b.ty - b.sy) * k;

      const fl = Math.abs(
        Math.sin(t * (b.a > b.d ? 6 : 21))
      );

      b.e.style.transform =
        "translate(" +
        (b.x - 32) +
        "px," +
        (b.y - 24) +
        "px) rotate(" +
        cl((b.tx - b.sx) * 0.06, -30, 30) +
        "deg)";

      b.e.querySelector(".l").style.cssText =
        b.e.querySelector(".r").style.cssText =
          "transform-box:fill-box;transform-origin:center;transform:scaleX(" +
          (0.22 + 0.78 * fl) +
          ")";
    }
  }
}

/* =========================================
   HEADING ANIMATION — CORRECTED

   Removes unwanted whitespace.
   Preserves intentional line breaks.
   Retains original w and wi animation classes.
========================================= */

const sp = (r) =>
  r.querySelectorAll(".sp").forEach((h) => {
    if (h.dataset.s) return;

    h.dataset.s = 1;

    const lines = h.innerHTML.split(/<br\s*\/?>/gi);

    h.innerHTML = lines
      .map((line) =>
        line
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map(
            (w) =>
              '<span class="w"><span class="wi">' +
              w +
              "</span></span>"
          )
          .join(" ")
      )
      .join("<br>");
  });

sp(document);
hy();

setTimeout(() => {
  build();
  lastBuilt = 1;
}, 700);

var lastBuilt = 0;

/* =========================================
   HERO HANGING TAGS
========================================= */

$("#tags").insertAdjacentHTML(
  "beforeend",

  [
    [1, "Python APIs", 5, 0.02],
    [3, "Go services", 31, 0.045],
    [2, "Databases", 58, 0.075],
    [4, "Deployment", 84, 0.1],
  ]

    .map(
      (a) =>
        '<div class="tg" style="left:' +
        a[2] +
        "%;top:calc(var(--tw) * " +
        a[3] +
        ')">' +
        im("tag-strip-" + a[0]) +
        "<span>" +
        a[1] +
        "</span></div>"
    )

    .join("")
);

hy($("#tags"));

if (rm) R.classList.add("rm");
else {
  R.classList.add("io", "ld");
  scrollTo(0, 0);

  var it;
}

function endI() {
  clearTimeout(it);

  R.classList.remove("io");

  setTimeout(() => R.classList.add("eo"), 500);
}

if (rm) R.classList.add("eo");

$("#skip").onclick = () => {
  R.classList.add("sk");

  endI();
};

/* =========================================
   PETALS AND SKILLS ANIMATION
========================================= */

const pet = [
    "petal-1",
    "petal-2",
    "petal-3",
    "petal-5",
  ],

  lay = $$(".ly[data-y]"),

  tg = $$(".tg"),

  pr = (e) => {
    const r = e.getBoundingClientRect();

    return cl(
      (innerHeight - r.top) /
      (innerHeight + r.height)
    );
  };

const pti = $("#pti"),
  pmi = $("#pmi"),
  pn = pet[Math.floor(Math.random() * 4)];

pti.src = pmi.src = A[pn];

const rest =
  pn == "petal-3"
    ? 90
    : pn == "petal-5"
      ? 20
      : 35;

let Ap = 0,
  landed = 0,
  tms = [],
  tv = 0,
  sOpen = 0,
  last = 0,
  parts = [],
  nx = 1,
  hn = 1,
  pn2 = 0;

/* Petal landing and ripple animation */

function land() {
  if (landed) return;

  landed = 1;

  $("#pm").classList.add("on");

  const w = $("#wt"),
    st = $$("#st li");

  const s = (n) => {
    w.className = "wt on" + Math.min(n, 3);

    w.style.transform =
      "scale(" + [0.8, 0.92, 1.04][n - 1] + ")";

    st.forEach((e, i) =>
      e.classList.toggle("on", i < n)
    );
  };

  s(1);

  tms = [
    setTimeout(() => s(2), 1200),
    setTimeout(() => s(3), 2400),
  ];
}

function lift() {
  landed = 0;

  tms.forEach(clearTimeout);

  $("#pm").classList.remove("on");

  $("#wt").className = "wt";
  $("#wt").style.transform = "scale(.8)";

  $$("#st li").forEach((e) =>
    e.classList.remove("on")
  );
}

/* Falling particle creation */

function spawn(host, srcs, o) {
  const i = document.createElement("img");

  i.src = A[srcs[Math.floor(Math.random() * srcs.length)]];

  i.style.width = o.s + "px";

  host.append(i);

  parts.push({
    i,
    h: host,
    x: o.x(),
    y: o.y,
    ph: Math.random() * 6,
    v: o.v,
    w: o.w || 0,
    r: Math.random() * 360,
  });
}

/* =========================================
   MAIN ANIMATION LOOP
========================================= */

function frame(t) {
  t /= 1000;

  const dt = Math.min(0.05, t - last);

  last = t;

  const H = cl(scrollY / innerHeight);

  /* Hero parallax */

  lay.forEach(
    (g) =>
      (g.style.transform =
        "translate(" +
        H * (+g.dataset.x || 0) * innerWidth +
        "px," +
        H * g.dataset.y * innerHeight +
        "px)")
  );

  const wl = $("#wl");

  wl.style.opacity = cl(1 - H * 1.5);

  /* Hanging tag movement */

  tg.forEach(
    (g, i) =>
      (g.style.transform =
        "rotate(" +
        ((i % 2 ? 0.6 : -0.8) +
          Math.sin((t / 3.6) * 6.283 + i * 0.9) * 1.2) +
        "deg)")
  );

  const bk = t % 5 < 0.18;

  document
    .querySelector(".hero")
    .classList.toggle(
      "eo",
      R.classList.contains("eo") && !bk
    );

  /* Project animations */

  $$("#list .passage").forEach(
    (ps, i) => updPs(ps, dt, t, i)
  );

  /* Skills petal animation */

  const pb = $("#pd").getBoundingClientRect(),

    g = cl(
      (innerHeight - pb.top) /
      (innerHeight * 0.55)
    );

  Ap += (g - Ap) * Math.min(1, dt / 0.32);

  const pt = $("#pt"),
    pm = $("#pm");

  if (!landed) {
    pt.style.opacity = Ap > 0 ? 1 : 0;

    pt.style.transform =
      "translate(" +
      Math.sin(Ap * 6.283) * 60 * (1 - Ap) +
      "px," +
      -(1 - Ap) * innerHeight * 0.8 +
      "px) rotate(" +
      (rest + (1 - Ap) * 260) +
      "deg) scaleX(" +
      (Math.cos(Ap * 9.4) * 0.8 + 0.2) +
      ")";
  } else {
    pt.style.transform =
      "translate(0,0) rotate(" +
      rest +
      "deg) scaleY(.55)";

    pt.style.opacity = 1;
  }

  pm.style.transform =
    "translate(0,22px) rotate(" +
    rest +
    "deg) scaleY(-.5)";

  if (Ap > 0.995 && g == 1) land();
  else if (landed && g < 0.9) lift();

  /* Heading and scroll reveal */

  $$(".sp:not(.ct2),.ru,.bw,.rv,.tw").forEach((e) => {
    if (
      e.getBoundingClientRect().top <
      innerHeight * 0.82
    ) {
      e.classList.add("in");
    }
  });

  /* Profile tree animation */

  const art = $("#art"),

    on =
      art.getBoundingClientRect().top <
      innerHeight * 0.6;

  tv +=
    ((on ? 1 : 0) - tv) *
    Math.min(1, dt / (on ? 0.9 : 0.4));

  if (rm) tv = 1;

  const ink = cl(tv * 1.5),
    col = cl((tv - 0.5) / 0.5),
    tr = $("#tree");

  tr.style.opacity = ink;

  tr.style.filter =
    "blur(" +
    (1 - ink) * 10 +
    "px) grayscale(" +
    (1 - col) +
    ")";

  tr.style.transform =
    "rotate(" +
    (col > 0.99 ? Math.sin(t * 0.6) * 0.5 : 0) +
    "deg)";

  /* Samurai animation */

  const sit = $("#sit");

  sit.style.opacity = col > 0.8 ? 1 : 0;

  sit.style.transform =
    "scale(" +
    (1 + Math.sin(t * 2.8) * 0.01) +
    ")";

  if (col > 0.99 && !sOpen) {
    sOpen = t + 0.4;
  }

  if (sOpen && t > sOpen && t < sOpen + 2.6) {
    sit.classList.add("o");
  } else {
    sit.classList.remove("o");
  }

  /* Footer cherry blossom branch */

  const tw = $("#tw");

  tw.style.transform =
    "rotate(" +
    Math.sin(t * 0.7) * 1.5 +
    "deg)";

  /* Footer water ripples */

  rl.forEach((e, i) => {
    const f = Math.sin(t * 0.35 + i * 1.7);

    e.style.transform =
      "translateX(" + f * 40 + "px)";

    e.style.opacity = Math.max(
      0,
      0.1 + 0.12 * Math.sin(t * 0.6 + i * 2.3)
    );
  });

  /* Original hidden profile counter */

  $("#cnt").textContent = Math.round(
    cl((pr($("#profile")) - 0.35) / 0.2) * 3
  );

  /* Falling leaves and petals */

  if (!rm) {
    if (
      H < 0.5 &&
      t > hn &&
      parts.filter((p) => p.h.id == "hl").length < 3
    ) {
      hn = t + 3 + Math.random() * 3;

      spawn($("#hl"), ["leaf0", "leaf1"], {
        s: 26,
        x: () =>
          innerWidth * (0.5 + Math.random() * 0.5),

        y: -30,
        v: 22 + Math.random() * 14,
      });
    }

    if (
      scrollY > innerHeight * 0.7 &&
      t > nx &&
      parts.filter((p) => p.h.id == "pl").length < 3
    ) {
      nx = t + 2.5 + Math.random() * 2.5;

      spawn($("#pl"), pet, {
        s: 16,
        x: () => Math.random() * innerWidth,
        y: -20,
        v: 30 + Math.random() * 25,
      });
    }

    if (
      col > 0.99 &&
      t > pn2 &&
      parts.filter((p) => p.h.id == "pp").length < 7
    ) {
      pn2 = t + 0.6 + Math.random() * 1;

      const w = art.offsetWidth;

      spawn($("#pp"), pet, {
        s: 11 + Math.random() * 7,
        x: () => w * (0.2 + Math.random() * 0.7),
        y: w * 0.1,
        v: 30 + Math.random() * 20,
        w: -40 - Math.random() * 60,
      });
    }
  }

  parts = parts.filter((p) => {
    p.y += p.v * dt;
    p.x += p.w * dt;

    const hh = p.h.clientHeight || innerHeight;

    p.i.style.transform =
      "translate(" +
      (p.x + Math.sin(t * 0.8 + p.ph) * 30) +
      "px," +
      p.y +
      "px) rotate(" +
      (p.r + t * 40) +
      "deg)";

    if (p.y > hh + 30) {
      p.i.remove();

      return false;
    }

    return true;
  });

  requestAnimationFrame(frame);
}

/* =========================================
   FOOTER WATER RIPPLE CREATION
========================================= */

const rl = [];

for (let i = 0; i < 10; i++) {
  const e = document.createElement("i");

  e.style.left =
    ((8 + i * 9) % 86) + "%";

  e.style.top =
    6 + ((i * 37) % 88) + "%";

  e.style.width =
    7 + ((i * 5) % 11) + "%";

  $("#rpl").append(e);

  rl.push(e);
}

/* =========================================
   LOADING SCREEN
========================================= */

{
  const L = $("#ldr"),
    L2 = $("#ldr2");

  if (rm) {
    L.remove();
    L2.remove();
  } else {
    const imgs = [
        ...document.querySelectorAll(
          ".scene img,.tags img"
        ),
      ],

      tot = imgs.length + 1;

    let done = 0;

    imgs.forEach((i) => {
      (i.decode ? i.decode() : Promise.resolve())
        .catch(() => {})
        .then(() => done++);
    });

    (
      document.fonts
        ? document.fonts.ready
        : Promise.resolve()
    )
      .catch(() => {})
      .then(() => done++);

    setTimeout(() => {
      done = tot;
    }, 4500);

    const W = $("#ldw"),

      G = [
        ["Hello", 1200],
        ["Bonjour", 330],
        ["こんにちは", 330],
        ["Hola", 330],
        ["Ciao", 330],
        ["नमस्ते", 950],
      ];

    let k = 0;

    const lift = () => {
      if (done < tot) {
        setTimeout(lift, 120);

        return;
      }

      L.classList.add("out");
      L2.classList.add("out");

      R.classList.remove("ld");

      it = setTimeout(endI, 3800);

      setTimeout(() => {
        L.remove();
        L2.remove();
      }, 1500);
    };

    const show = () => {
      W.textContent = G[k][0];

      W.classList.add("on");

      setTimeout(() => {
        if (k < G.length - 1) {
          k++;

          show();
        } else {
          lift();
        }
      }, G[k][1]);
    };

    setTimeout(show, 250);
  }
}

/* =========================================
   MOBILE NAVIGATION
========================================= */

{
  const mn = $("#mn"),
    mp = $("#mp");

  mn.onclick = () => {
    const o = mp.hidden;

    mp.hidden = !o;

    mn.setAttribute("aria-expanded", o);
  };

  mp.addEventListener("click", (e) => {
    if (e.target.tagName == "A") {
      mp.hidden = true;

      mn.setAttribute("aria-expanded", false);
    }
  });

  addEventListener("keydown", (e) => {
    if (e.key == "Escape") {
      mp.hidden = true;

      mn.setAttribute("aria-expanded", false);
    }
  });
}

/* Start original animation loop */

requestAnimationFrame(frame);

/* =========================================
   FINAL CHAPTER — FOOTER CONTROLS
========================================= */

const back_top = document.getElementById("back_top");

const footer_year = document.getElementById("footer_year");

if (footer_year) {
  footer_year.textContent = new Date().getFullYear();
}

if (back_top) {
  back_top.addEventListener("click", () => {
    const reduced_motion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reduced_motion ? "instant" : "smooth",
    });
  });
}
