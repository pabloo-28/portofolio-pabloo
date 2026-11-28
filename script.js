/* Tugas Praktikum Pemrograman Web | Nama: Muhammad Iqbal Kurnia | NIM: 265830340006
   script.js: umur otomatis, dark mode (localStorage), jam, accordion, array keahlian, validasi form, back to top */
"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s) || document.createElement("div");

  /* 1. Umur otomatis (lahir 28 Maret 2008) */
  const hitungUmur = (lahir) => {
    const now = new Date();
    let umur = now.getFullYear() - lahir.getFullYear();
    const belumUlangTahun =
      now.getMonth() < lahir.getMonth() ||
      (now.getMonth() === lahir.getMonth() && now.getDate() < lahir.getDate());
    return belumUlangTahun ? umur - 1 : umur;
  };
  const umur = hitungUmur(new Date(2008, 2, 28));
  $("#umur").textContent = umur;
  $("#umurHero").textContent = umur;

  /* 2. Dark / Light mode + localStorage */
  const themeBtn = $("#themeToggle, #theme-toggle");
  const applyTheme = (dark) => {
    document.body.classList.toggle("dark-mode", dark);
    themeBtn.setAttribute("aria-checked", dark);
    themeBtn.setAttribute(
      "aria-label",
      dark ? "Ganti ke mode terang" : "Ganti ke mode gelap",
    );
  };
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (e) {
    /* abaikan */
  }
  applyTheme(
    saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  themeBtn.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark-mode");
    document.documentElement.classList.add("theme-anim");
    setTimeout(
      () => document.documentElement.classList.remove("theme-anim"),
      700,
    );
    applyTheme(dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (e) {
      /* abaikan */
    }
  });

  /* Menu mobile */
  const menu = $("#menu"),
    menuBtn = $("#menuToggle");
  menuBtn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      menu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* 7. Jam dan tanggal real-time (format Indonesia) */
  const jam = $("#jam"),
    tanggal = $("#tanggal");
  const tick = () => {
    const d = new Date();
    jam.textContent = d
      .toLocaleTimeString("id-ID", { hour12: false })
      .replace(/\./g, ":");
    tanggal.textContent = d.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };
  tick();
  setInterval(tick, 1000);
  $("#tahun").textContent = new Date().getFullYear();

  /* 4. Accordion pendidikan */
  document.querySelectorAll(".t-head").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });

  /* 5. Data keahlian (array of object) */
  const skills = [
    {
      name: "HTML",
      group: "Web",
      desc: "Menyusun struktur halaman web yang semantik.",
    },
    {
      name: "CSS",
      group: "Web",
      desc: "Mendesain tampilan yang rapi dan responsif.",
    },
    { name: "JavaScript", group: "Web", desc: "Membuat halaman interaktif." },
    {
      name: "Computer Networking",
      group: "Jaringan",
      desc: "Dasar jaringan komputer dari jurusan TKJ.",
    },
    {
      name: "Troubleshooting",
      group: "Jaringan",
      desc: "Mencari dan menyelesaikan masalah teknis.",
    },
    {
      name: "Microsoft Office",
      group: "Aplikasi",
      desc: "Dokumen, presentasi, dan pengolahan data.",
    },
    {
      name: "Teamwork",
      group: "Soft skill",
      desc: "Komunikatif dan mampu bekerja dalam tim.",
    },
    {
      name: "Problem Solving",
      group: "Soft skill",
      desc: "Mencari solusi dari masalah yang dihadapi.",
    },
  ];
  $("#skillGrid").innerHTML = skills
    .map(
      (s) =>
        `<article class="card skill"><span class="tag">${s.group}</span><h3>${s.name}</h3><p>${s.desc}</p></article>`,
    )
    .join("");

  /* 3. Validasi form */
  const form = $("#contactForm"),
    status = $("#formStatus");
  const fields = [
    {
      el: $("#nama"),
      err: $("#errNama"),
      check: (v) => (v ? "" : "Nama wajib diisi."),
    },
    {
      el: $("#email"),
      err: $("#errEmail"),
      check: (v) =>
        !v
          ? "Email wajib diisi."
          : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
            ? ""
            : "Format email tidak valid, contoh: nama@email.com.",
    },
    {
      el: $("#pesan"),
      err: $("#errPesan"),
      check: (v) => (v ? "" : "Pesan wajib diisi."),
    },
  ];
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    fields.forEach((f) => {
      const msg = f.check(f.el.value.trim());
      f.err.textContent = msg;
      f.el.classList.toggle("invalid", !!msg);
      if (msg) valid = false;
    });
    status.className = "status " + (valid ? "ok" : "bad");
    status.textContent = valid
      ? "Pesan berhasil divalidasi. Terima kasih, " +
        $("#nama").value.trim() +
        "!"
      : "Periksa kembali kolom yang berwarna merah.";
    if (valid) form.reset();
  });
  fields.forEach((f) =>
    f.el.addEventListener("input", () => {
      f.err.textContent = "";
      f.el.classList.remove("invalid");
    }),
  );

  /* 6. Back to top */
  const toTop = $("#toTop");
  window.addEventListener(
    "scroll",
    () => toTop.classList.toggle("show", window.scrollY > 300),
    { passive: true },
  );
  toTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
});

/* ===== ANIMASI ===== */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (s) => document.querySelector(s) || document.createElement("div");
  const $$ = (s) => document.querySelectorAll(s);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const add = (cls, html = "") => {
    const d = document.createElement("div");
    d.className = cls;
    d.innerHTML = html;
    document.body.appendChild(d);
    return d;
  };

  /* Preloader */
  const pre = add(
    "preloader",
    'Iqbal<span style="color:#e62429">.</span><div class="bar"></div>',
  );
  window.addEventListener("load", () =>
    setTimeout(() => pre.classList.add("hide"), 700),
  );
  setTimeout(() => pre.classList.add("hide"), 2500);

  /* Progress scroll */
  const prog = add("progress");
  window.addEventListener(
    "scroll",
    () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    },
    { passive: true },
  );

  /* Blob hero */
  const hero = $(".hero");
  ["b1", "b2", "b3"].forEach((c) => {
    const b = document.createElement("span");
    b.className = "blob " + c;
    hero.prepend(b);
  });

  /* Efek ketik */
  const chip = $(".chip");
  const phrases = [
    "Internet Technology Student",
    "Teknologi Rekayasa Internet",
    "Network & Engineer Profesional",
  ];
  if (reduce) {
    chip.textContent = phrases[0];
  } else {
    let p = 0,
      i = 0,
      del = false;
    const type = () => {
      const txt = phrases[p];
      chip.textContent = txt.slice(0, i);
      if (!del && i === txt.length) {
        del = true;
        return setTimeout(type, 1800);
      }
      if (del && i === 0) {
        del = false;
        p = (p + 1) % phrases.length;
      }
      i += del ? -1 : 1;
      setTimeout(type, del ? 35 : 70);
    };
    type();
  }

  /* Scroll reveal dengan jeda bertahap */
  const targets = $$(".title, .card, .medal, .motto, .t-item, .timeline");
  targets.forEach((el) => {
    el.classList.add(
      el.classList.contains("timeline") || el.classList.contains("title")
        ? "title-base"
        : "reveal",
    );
    if (el.parentElement)
      el.style.setProperty(
        "--d",
        (Array.from(el.parentElement.children).indexOf(el) % 4) * 0.12 + "s",
      );
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
          if (en.target.classList.contains("reveal"))
            setTimeout(() => en.target.classList.remove("reveal", "in"), 1500);
        }
      });
    },
    { threshold: 0.12 },
  );
  targets.forEach((el) => io.observe(el));

  /* Count-up angka hero */
  const countUp = (el, to) => {
    if (reduce) {
      el.textContent = to;
      return;
    }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min((t - t0) / 1600, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const stats = $$(".stats b");
  const umurEl = $("#umurHero");
  const umurVal = parseInt(umurEl.textContent, 10);
  setTimeout(() => {
    if (!isNaN(umurVal)) countUp(umurEl, umurVal);
    countUp(stats[3], 2030);
  }, 900);

  /* Cursor glow */
  if (!reduce && matchMedia("(hover:hover)").matches) {
    const glow = add("glow");
    window.addEventListener(
      "mousemove",
      (e) => {
        glow.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      },
      { passive: true },
    );
  }

  /* Tilt 3D + kilau mengikuti kursor */
  $$(".card, .medal").forEach((c) => {
    c.addEventListener("mousemove", (e) => {
      const r = c.getBoundingClientRect(),
        x = e.clientX - r.left,
        y = e.clientY - r.top;
      c.style.setProperty("--mx", x + "px");
      c.style.setProperty("--my", y + "px");
      if (reduce || c.classList.contains("b-wide") || c.id === "contactForm")
        return;
      c.style.transform = `perspective(800px) rotateX(${(y / r.height - 0.5) * -6}deg) rotateY(${(x / r.width - 0.5) * 6}deg) translateY(-4px)`;
    });
    c.addEventListener("mouseleave", () => {
      c.style.transform = "";
    });
  });

  /* Ripple tombol */
  $$(".btn").forEach((b) =>
    b.addEventListener("click", (e) => {
      const r = b.getBoundingClientRect(),
        s = Math.max(r.width, r.height);
      const sp = document.createElement("span");
      sp.className = "ripple";
      sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
      b.appendChild(sp);
      setTimeout(() => sp.remove(), 600);
    }),
  );

  /* Menu aktif sesuai section */
  const links = $$(".menu a");
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting)
          links.forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + en.target.id,
            ),
          );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  $$("main section[id]").forEach((s) => spy.observe(s));
});

/* ===== TEMA RAMAI: jaringan partikel, marquee, ikon skill ===== */
document.addEventListener("DOMContentLoaded", () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Marquee keahlian */
  const words = [
    "HTML",
    "CSS",
    "JavaScript",
    "Computer Networking",
    "Troubleshooting",
    "Microsoft Office",
    "Teamwork",
    "Problem Solving",
  ];
  const mq = document.createElement("div");
  mq.className = "marquee";
  mq.setAttribute("aria-hidden", "true");
  const row = words.map((w) => `<span>${w}</span>`).join("");
  mq.innerHTML = `<div class="track">${row}${row}</div>`;
  const heroEl = document.querySelector(".hero");
  if (heroEl) heroEl.after(mq);

  /* Ikon kartu keahlian */
  const icons = ["🌐", "🎨", "⚡", "🛰️", "🛠️", "📊", "🤝", "🧩"];
  document.querySelectorAll("#skillGrid .skill").forEach((c, i) => {
    c.insertAdjacentHTML(
      "afterbegin",
      `<span class="ico" aria-hidden="true">${icons[i] || "✦"}</span>`,
    );
  });

  /* Jaringan partikel (cocok untuk tema Rekayasa Internet) */
  if (reduce) return;
  const cv = document.createElement("canvas");
  cv.id = "netCanvas";
  document.body.prepend(cv);
  const ctx = cv.getContext("2d");
  let w,
    h,
    pts = [];
  const mouse = { x: -999, y: -999 };
  const init = () => {
    w = cv.width = innerWidth;
    h = cv.height = innerHeight;
    const n = Math.min(70, Math.floor(w / 20));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));
  };
  init();
  window.addEventListener("resize", init);
  window.addEventListener(
    "mousemove",
    (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    },
    { passive: true },
  );
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const dark = document.body.classList.contains("dark-mode");
    const rgb = dark ? "255,255,255" : "28,63,148";
    pts.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.8, 0, 6.283);
      ctx.fillStyle = `rgba(${rgb},${dark ? 0.7 : 0.5})`;
      ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j],
          d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(${rgb},${(1 - d / 130) * (dark ? 0.35 : 0.25)})`;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 170) {
        ctx.strokeStyle = `rgba(255,70,75,${(1 - dm / 170) * 0.7})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    });
    requestAnimationFrame(draw);
  };
  draw();
});

/* ===== Riwayat pendidikan: tombol Buka/Tutup semua + item terbaru terbuka ===== */
document.addEventListener("DOMContentLoaded", () => {
  const items = Array.from(document.querySelectorAll(".t-item"));
  const btn = document.getElementById("toggleAll");
  const setOpen = (item, open) => {
    item.classList.toggle("open", open);
    item.querySelector(".t-head").setAttribute("aria-expanded", open);
  };
  if (items.length) setOpen(items[items.length - 1], true); // Perguruan Tinggi terbuka saat halaman dimuat
  if (!btn) return;
  btn.addEventListener("click", () => {
    const open = items.some((i) => !i.classList.contains("open"));
    items.forEach((i) => setOpen(i, open));
    btn.textContent = open ? "Tutup semua" : "Buka semua";
  });
});

/* ===== TEMA SPIDER-MAN: jaring laba-laba, laba-laba menggantung, efek klik ===== */
document.addEventListener("DOMContentLoaded", () => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";

  // Membuat path jaring: jari-jari (spoke) + cincin melengkung (menjuntai ke pusat)
  const webPath = (R, arc, spokes, rings, sag = 0.84) => {
    const full = arc >= 360;
    const ang = Array.from(
      { length: spokes },
      (_, i) => (((i * arc) / (full ? spokes : spokes - 1)) * Math.PI) / 180,
    );
    const P = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
    let d = "";
    ang.forEach((a) => {
      const [x, y] = P(R, a);
      d += `M0 0L${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    for (let k = 1; k <= rings; k++) {
      const r = R * Math.pow(k / rings, 1.15);
      const n = full ? spokes : spokes - 1;
      for (let i = 0; i < n; i++) {
        const [x1, y1] = P(r, ang[i]),
          [x2, y2] = P(r, ang[(i + 1) % spokes]);
        const cx = ((x1 + x2) / 2) * sag,
          cy = ((y1 + y2) / 2) * sag; // tarik ke tengah agar terlihat menjuntai
        d += `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      }
    }
    return d;
  };
  const makeWeb = (cls) => {
    // Versi abstrak: garis lurus bergeometri + busur merah + lingkaran putus-putus + titik simpul
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "web " + cls);
    svg.setAttribute("viewBox", "0 0 300 300");
    svg.setAttribute("aria-hidden", "true");
    let dots = "";
    for (let i = 0; i < 6; i++) {
      const a = (i * 18 * Math.PI) / 180;
      [100, 200].forEach((r) => {
        dots += `<circle class="dot" cx="${(r * Math.cos(a)).toFixed(1)}" cy="${(r * Math.sin(a)).toFixed(1)}" r="3"/>`;
      });
    }
    svg.innerHTML =
      `<path class="w1" d="${webPath(290, 90, 6, 5, 1)}" pathLength="1000"/>` +
      '<path class="w2" d="M290 0A290 290 0 0 1 205 205" pathLength="1000"/>' +
      '<circle class="w3" cx="0" cy="0" r="150"/>' +
      dots;
    return svg;
  };

  // Jaring di sudut hero dan footer
  const hero = document.querySelector(".hero"),
    foot = document.querySelector(".footer");
  if (hero) {
    hero.prepend(makeWeb("tl"), makeWeb("tr"));
  }
  if (foot) {
    foot.prepend(makeWeb("bl"), makeWeb("br"));
  }

  // Bentuk abstrak di hero: pecahan diagonal, lingkaran besar, pola titik
  if (hero)
    hero.prepend(
      ...["shard s1", "shard s2", "shard s3", "ring r1", "ring r2", "dots"].map(
        (c) => {
          const e = document.createElement("span");
          e.className = "abs " + c;
          e.setAttribute("aria-hidden", "true");
          return e;
        },
      ),
    );

  // Efek jaring saat klik
  if (reduce) return;
  document.addEventListener("click", (e) => {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "web-burst");
    svg.setAttribute("viewBox", "-80 -80 160 160");
    svg.style.left = e.clientX - 80 + "px";
    svg.style.top = e.clientY - 80 + "px";
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", webPath(70, 360, 10, 3));
    svg.appendChild(p);
    document.body.appendChild(svg);
    setTimeout(() => svg.remove(), 900);
  });
});
