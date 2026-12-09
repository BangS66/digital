(() => {
  // 1. Personalize Guest Name from ?to=...
  const params = new URLSearchParams(window.location.search);
  const rawGuest = (params.get("to") || "").trim().slice(0, 90);
  const guestEl = document.getElementById("guestName");
  if (guestEl) guestEl.textContent = rawGuest || "Tamu Undangan";

  // 2. Cover Gate Staggered Entrance on Page Load
  const coverGate = document.getElementById("coverGate");
  const heroStage = document.getElementById("heroStage");
  const openBtn = document.getElementById("openBtn");
  const quickNav = document.getElementById("quickNav");

  requestAnimationFrame(() => {
    window.setTimeout(() => coverGate?.classList.add("ready"), 90);
  });

  // 3. Audio Controller
  const musicBtn = document.getElementById("musicBtn");
  const bgm = new Audio("music.mp3");
  bgm.loop = true;
  bgm.volume = 0.52;
  let isPlaying = false;

  function syncAudioUI() {
    if (!musicBtn) return;
    musicBtn.classList.toggle("playing", isPlaying);
  }

  async function playMusic() {
    try {
      await bgm.play();
      isPlaying = true;
    } catch (_) {
      isPlaying = false;
    }
    syncAudioUI();
  }

  musicBtn?.addEventListener("click", async () => {
    if (isPlaying) {
      bgm.pause();
      isPlaying = false;
      syncAudioUI();
    } else {
      await playMusic();
    }
  });

  // 4. Open Invitation -> Smooth Curtain Lift + 6-Beat Hero Element Assembly
  function openInvitation() {
    if (!coverGate || !heroStage) return;
    coverGate.classList.add("opening");
    document.body.classList.remove("locked");
    window.scrollTo({ top: 0, behavior: "instant" });
    playMusic();

    window.setTimeout(() => {
      heroStage.classList.add("is-assembled");
      quickNav?.classList.add("visible");
    }, 340);

    window.setTimeout(() => {
      coverGate.style.display = "none";
    }, 1320);
  }

  openBtn?.addEventListener("click", openInvitation);

  // Replay Opening Choreography Button
  document.getElementById("replayIntroBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => {
      heroStage?.classList.remove("is-assembled");
      void heroStage?.offsetWidth;
      heroStage?.classList.add("is-assembled");
    }, 520);
  });

  // 5. Countdown Timer to Akad Nikah: Senin, 21 Desember 2026 08:00 WIB (+07:00)
  const targetTs = new Date("2026-12-21T08:00:00+07:00").getTime();
  const cdNodes = {
    days: document.getElementById("cdDays"),
    hours: document.getElementById("cdHours"),
    mins: document.getElementById("cdMins"),
    secs: document.getElementById("cdSecs")
  };

  function updateCountdown() {
    const diff = Math.max(0, targetTs - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    if (cdNodes.days) cdNodes.days.textContent = String(d).padStart(2, "0");
    if (cdNodes.hours) cdNodes.hours.textContent = String(h).padStart(2, "0");
    if (cdNodes.mins) cdNodes.mins.textContent = String(m).padStart(2, "0");
    if (cdNodes.secs) cdNodes.secs.textContent = String(s).padStart(2, "0");
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  // 6. Smooth Scroll Reveal (IntersectionObserver for Staggered Element-by-Element Transitions)
  const revealItems = document.querySelectorAll(".reveal-up, .reveal-down, .reveal-left, .reveal-right, .reveal-scale");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -36px 0px" });

  revealItems.forEach((el) => revealObserver.observe(el));

  // Panel-level smooth section transitions & Active Nav Dot tracking
  const panels = document.querySelectorAll("[data-panel], #heroStage");
  const navLinks = document.querySelectorAll(".quick-nav a");

  const panelObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.target === id);
        });
      }
    });
  }, { threshold: 0.35 });

  panels.forEach((sec) => panelObserver.observe(sec));

  // Scroll Progress Bar + Subtle Parallax on Joglo & Bleed Backgrounds
  const scrollBar = document.getElementById("scrollBar");
  const jogloImg = document.querySelector(".joglo-backdrop img");
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      if (scrollBar) scrollBar.style.width = pct + "%";

      if (jogloImg && window.scrollY < window.innerHeight * 1.2) {
        jogloImg.style.transform = `translateY(${window.scrollY * 0.16}px)`;
      }
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  // 7. WhatsApp Share Link
  const waBtn = document.getElementById("waShareBtn");
  if (waBtn) {
    const shareUrl = new URL(window.location.href);
    if (rawGuest) shareUrl.searchParams.set("to", rawGuest);
    const msg = `Assalamualaikum Wr. Wb.\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i${rawGuest ? ` (${rawGuest})` : ""} untuk menghadiri pernikahan kami:\n\n*Achmad Rozikin & Reva Dwi Anggun Prasasti*\nSenin, 21 Desember 2026\n\nInfo lengkap & lokasi acara:\n${shareUrl.href}`;
    waBtn.href = "https://wa.me/?text=" + encodeURIComponent(msg);
  }

  // 8. Ambient Warm Firefly / Gold Bokeh Particles
  const canvas = document.getElementById("bokehCanvas");
  const ctx = canvas?.getContext("2d");
  if (canvas && ctx) {
    let w = 0, h = 0;
    const particles = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.00035,
      vy: -0.00025 - Math.random() * 0.00045,
      phase: Math.random() * Math.PI * 2
    }));

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function renderBokeh(t) {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        const alpha = 0.22 + 0.35 * Math.sin(t * 0.0018 + p.phase);
        const px = p.x * w;
        const py = p.y * h;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 3.2);
        grad.addColorStop(0, `rgba(245, 199, 107, ${alpha})`);
        grad.addColorStop(1, "rgba(245, 199, 107, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(renderBokeh);
    }
    requestAnimationFrame(renderBokeh);
  }

  // 9. Love Gift Copy-to-Clipboard with fallback + Toast feedback
  const copyToast = document.getElementById("copyToast");
  let toastTimer = null;

  function showToast(msg) {
    if (!copyToast) return;
    copyToast.textContent = msg;
    copyToast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => copyToast.classList.remove("show"), 2600);
  }

  async function copyAccountNumber(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const num = btn.getAttribute("data-copy") || "";
      const label = btn.getAttribute("data-label") || "Rekening";
      const ok = await copyAccountNumber(num);
      const labelSpan = btn.querySelector(".copy-text");
      if (ok) {
        btn.classList.add("copied");
        if (labelSpan) labelSpan.textContent = "Nomor Tersalin ✓";
        showToast(`Nomor ${num} (${label}) disalin`);
        window.setTimeout(() => {
          btn.classList.remove("copied");
          if (labelSpan) labelSpan.textContent = "Salin Nomor";
        }, 2200);
      } else {
        showToast(`Silakan salin manual: ${num}`);
      }
    });
  });
})();
