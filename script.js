(function () {
  const PROJECTS = [
    {
      id: "birhan-reader",
      categories: ["mobile", "ai"],
      kind: "Android • AI & OCR",
      status: "Active",
      title: "Birhan Reader / Birhan Suite",
      summary: "Offline multilingual OCR, TTS, Braille, and shared AI document suite supporting Amharic, Tigrinya, Afaan Oromo, and English.",
      features: [
        "Offline OCR for Amharic, Tigrinya, Afaan Oromo (dictionary-free LSTM), and English",
        "Auto-crop and Bradley-Roth shadow removal for clearer document scans",
        "1-tap Wi-Fi shared AI downloader with live progress bar, MB/% counter, and TalkBack milestones",
        "Offline PDF, DOCX, HTML, MD, TXT, and Braille (.BRF) creation",
        "Clean service-grouped settings with zero version clutter"
      ],
      tags: ["Kotlin", "Compose", "Tesseract OCR", "Offline AI", "TalkBack"]
    },
    {
      id: "birhan-walk",
      categories: ["mobile", "ai"],
      kind: "Android • Mobility",
      status: "Active",
      title: "Birhan Walk",
      summary: "Outdoor mobility and safety assistant for blind users featuring offline LiteRT camera radar and adaptive voice guidance.",
      features: [
        "On-device Google LiteRT EfficientDet-Lite0 object detection radar",
        "Automatic Lite CV fallback so older phones stay fast and responsive",
        "Calibrated pocket-safe shake guard and contrast-normalized drop-off alerts",
        "Offline Ethiopia emergency dialer, breadcrumb backtrack, and solar sunset helper",
        "Connects directly to the shared Download/BirhanAI/ offline brain"
      ],
      tags: ["Kotlin", "LiteRT", "CameraX", "GPS", "Accessibility"]
    },
    {
      id: "milligram",
      categories: ["mobile", "ai"],
      kind: "Android • Messaging",
      status: "Play Store Ready",
      title: "Milligram",
      summary: "Accessibility-first messaging client powered by the Telegram API with universal classic actions, live radio, studio audio, and shared offline AI.",
      features: [
        "Universal classic message actions across every chat and message type",
        "Ethiopian calendar, smart Birr/receipt TalkBack reader, and live Ethiopian radio",
        "48 kHz voice recording, dual-mic stereo fallback, offline denoise, and podcast silence-skip",
        "Shared Download/BirhanAI/ 1-tap Wi-Fi downloader and optional personal Gemini key",
        "Dual build pipeline: direct APK and Play-policy-safe AAB (com.birhan.milligram)"
      ],
      tags: ["Java", "Telegram API", "TalkBack", "Offline AI", "Audio"],
      link: {
        url: "https://millifeka-sketch.github.io/milligram-privacy/",
        label: "Privacy Policy"
      }
    },
    {
      id: "goldaccess-studio",
      categories: ["desktop"],
      kind: "Windows Desktop",
      status: "Released",
      title: "GoldAccess Studio",
      summary: "Desktop audio and video editor blending 100% screen-reader shortcut accessibility with a modern PySide6/Qt6 visual studio interface.",
      features: [
        "Modern PySide6 / Qt6 studio interface with untouched classic wxPython fallback",
        "Verified accessibility audit (47 checked controls, 0 missing accessible names)",
        "VU meters, video canvas, timeline, and full keyboard-first editing workflow",
        "Standalone Windows installer package (GoldAccessStudio-Setup-v8.0.0.exe)"
      ],
      tags: ["Python", "PySide6 / Qt6", "wxPython", "NVDA / JAWS", "Media"]
    },
    {
      id: "braille-voyager",
      categories: ["desktop"],
      kind: "NVDA Add-on",
      status: "Built",
      title: "Braille Voyager Driver",
      summary: "Driver add-on bringing Tieman / Optelec Braille Voyager refreshable displays smoothly to the NVDA screen reader.",
      features: [
        "Dedicated Braille Voyager hardware display driver for NVDA",
        "Reliable key routing and crisp Braille output"
      ],
      tags: ["Python", "NVDA", "Braille", "Hardware Driver"]
    },
    {
      id: "youtube-downloader-nvda",
      categories: ["desktop"],
      kind: "NVDA Add-on",
      status: "Built",
      title: "Accessible YouTube Downloader",
      summary: "Keyboard-driven, screen-reader-friendly YouTube downloader add-on built specifically for NVDA users.",
      features: [
        "Simple, cleanly labeled NVDA dialog workflow",
        "Fast keyboard-accessible audio and video downloads"
      ],
      tags: ["Python", "NVDA", "Accessibility"]
    },
    {
      id: "autorecordtap",
      categories: ["mobile"],
      kind: "Android",
      status: "Built",
      title: "AutoRecordTap",
      summary: "Accessible Amharic & English Android utility that automatically activates Samsung's built-in call Record button.",
      features: [
        "Bilingual Amharic and English TalkBack-friendly UI",
        "Lightweight automation for Samsung's native call recorder"
      ],
      tags: ["Android", "Accessibility", "Automation"]
    },
    {
      id: "selam-vpn",
      categories: ["mobile"],
      kind: "Android • Privacy",
      status: "Built",
      title: "SelamVPN",
      summary: "TalkBack-accessible Android VPN combining WireGuard, Cloudflare WARP, and Tor support.",
      features: [
        "TalkBack-accessible controls designed for simplicity",
        "Support for WireGuard, Cloudflare WARP, and Tor routing"
      ],
      tags: ["Android", "WireGuard", "Privacy", "TalkBack"]
    },
    {
      id: "kidan-app",
      categories: ["mobile"],
      kind: "Flutter • Community",
      status: "In Progress",
      title: "Kidan",
      summary: "Faith-first Ethiopian Protestant Christian courtship and marriage mobile app built with Flutter and Supabase.",
      features: [
        "Modern cross-platform mobile architecture with Flutter & Supabase",
        "Designed thoughtfully around Ethiopian Christian community values"
      ],
      tags: ["Flutter", "Supabase", "Mobile"]
    }
  ];

  let activeFilter = "all";
  let lastFocused = null;

  const announcer = document.getElementById("sr-announcer");
  const grid = document.getElementById("projects-grid");
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const copyBtn = document.getElementById("copy-email-btn");
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");

  function announce(message) {
    if (!announcer) return;
    announcer.textContent = "";
    window.setTimeout(() => {
      announcer.textContent = message;
    }, 30);
  }

  function renderProjects() {
    const filtered = activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

    grid.innerHTML = "";
    filtered.forEach((project) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-card";
      card.setAttribute("aria-label", `${project.title} — ${project.summary}`);

      const meta = document.createElement("div");
      meta.className = "project-meta";
      const kind = document.createElement("span");
      kind.className = "project-kind";
      kind.textContent = project.kind;
      const status = document.createElement("span");
      status.className = "project-status";
      status.textContent = project.status;
      meta.append(kind, status);

      const title = document.createElement("h3");
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.textContent = project.summary;

      const tags = document.createElement("div");
      tags.className = "tag-row";
      project.tags.forEach((t) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        tags.appendChild(span);
      });

      const cta = document.createElement("span");
      cta.className = "card-cta";
      cta.textContent = "View details →";

      card.append(meta, title, summary, tags, cta);
      card.addEventListener("click", () => openModal(project, card));
      grid.appendChild(card);
    });
  }

  function openModal(project, triggerEl) {
    lastFocused = triggerEl || document.activeElement;
    document.getElementById("modal-category").textContent = `${project.kind} • ${project.status}`;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-summary").textContent = project.summary;

    const list = document.getElementById("modal-features");
    list.innerHTML = "";
    project.features.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });

    const tags = document.getElementById("modal-tags");
    tags.innerHTML = "";
    project.tags.forEach((t) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = t;
      tags.appendChild(span);
    });

    const linkEl = document.getElementById("modal-link");
    if (project.link) {
      linkEl.href = project.link.url;
      linkEl.textContent = project.link.label;
      linkEl.hidden = false;
    } else {
      linkEl.hidden = true;
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  const savedTheme = localStorage.getItem("portfolio_theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeBtn.setAttribute("aria-pressed", "true");
    themeIcon.textContent = "☾";
  }

  themeBtn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    localStorage.setItem("portfolio_theme", isLight ? "light" : "dark");
    themeBtn.setAttribute("aria-pressed", String(isLight));
    themeIcon.textContent = isLight ? "☾" : "☀";
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      renderProjects();
      const count = activeFilter === "all"
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.categories.includes(activeFilter)).length;
      announce(`Showing ${count} projects in ${btn.textContent}.`);
    });
  });

  copyBtn.addEventListener("click", async () => {
    const email = "millifeka@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const tmp = document.createElement("textarea");
      tmp.value = email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
    }
    const msg = "Copied millifeka@gmail.com to clipboard!";
    announce(msg);
    const prev = copyBtn.textContent;
    copyBtn.textContent = "✓ " + msg;
    window.setTimeout(() => {
      copyBtn.textContent = prev;
    }, 2400);
  });

  const contactForm = document.getElementById("contact-form");
  const cfStatus = document.getElementById("cf-status");
  const cfSubmit = document.getElementById("cf-submit");
  if (contactForm && cfStatus && cfSubmit) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      cfStatus.className = "form-status";
      cfStatus.textContent = "Sending your message...";
      announce("Sending your message...");
      cfSubmit.disabled = true;
      try {
        const res = await fetch("https://formspree.io/f/xkjbygrk", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(contactForm)
        });
        if (res.ok) {
          cfStatus.className = "form-status ok";
          cfStatus.textContent = "✓ Message sent successfully! I will get back to you soon.";
          announce("Message sent successfully! I will get back to you soon.");
          contactForm.reset();
        } else {
          const data = await res.json().catch(() => null);
          const errMsg = (data && data.errors && data.errors.map((err) => err.message).join(" "))
            || "Could not send right now — please email millifeka@gmail.com directly.";
          cfStatus.className = "form-status err";
          cfStatus.textContent = errMsg;
          announce(errMsg);
        }
      } catch (_) {
        cfStatus.className = "form-status err";
        cfStatus.textContent = "Could not send right now — please email millifeka@gmail.com directly.";
        announce("Could not send right now — please email millifeka@gmail.com directly.");
      } finally {
        cfSubmit.disabled = false;
      }
    });
  }

  modal.addEventListener("click", (e) => {
    if (e.target.hasAttribute("data-close-modal")) {
      closeModal();
    }
  });
  modalClose.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  renderProjects();
})();
