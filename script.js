(function () {
  const config = window.SITE_CONFIG;
  if (!config) return;

  const SOCIAL_ICONS = {
    tiktok: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.86 4.86 0 0 1-1-.15z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
    email: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  };

  // Document title & profile info
  if (config.pageTitle) {
    document.title = config.pageTitle;
  }

  const avatarEl = document.getElementById("profileAvatar");
  const nameEl = document.getElementById("profileName");
  const bioEl = document.getElementById("profileBio");

  avatarEl.src = config.profile.avatarUrl;
  avatarEl.alt = `${config.profile.name} avatar`;
  nameEl.textContent = config.profile.name;
  bioEl.textContent = config.profile.bio;

  // Render social icons
  const socialRow = document.getElementById("socialRow");
  (config.socials || []).forEach((social) => {
    const a = document.createElement("a");
    a.className = "social-link";
    a.href = social.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.ariaLabel = social.label || social.platform;
    a.title = social.label || social.platform;
    a.innerHTML =
      SOCIAL_ICONS[social.platform.toLowerCase()] || SOCIAL_ICONS.email;
    socialRow.appendChild(a);
  });

  // Render link pills
  const linksList = document.getElementById("linksList");
  const menuBackdrop = document.getElementById("linkMenuBackdrop");
  const menuTitle = document.getElementById("linkMenuTitle");
  const copyMenuLinkBtn = document.getElementById("copyMenuLinkBtn");
  const openMenuLinkBtn = document.getElementById("openMenuLinkBtn");
  const closeMenuBtn = document.getElementById("closeMenuBtn");

  let activeMenuUrl = "";

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2200);
  }

  async function copyToClipboard(text, message = "Link copied!") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(message);
    } catch {
      const input = document.createElement("input");
      input.value = text;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showToast(message);
    }
  }

  function openLinkMenu(link) {
    activeMenuUrl = link.url;
    menuTitle.textContent = link.title;
    openMenuLinkBtn.href = link.url;
    menuBackdrop.hidden = false;
  }

  function closeLinkMenu() {
    menuBackdrop.hidden = true;
  }

  (config.links || []).forEach((link) => {
    const li = document.createElement("li");
    li.className = "link-item";

    const pill = document.createElement("a");
    pill.className = "link-pill";
    pill.href = link.url;
    pill.target = "_blank";
    pill.rel = "noopener noreferrer";

    const thumbSlot = document.createElement("span");
    thumbSlot.className = "link-thumb-slot";
    if (link.thumbnail) {
      const img = document.createElement("img");
      img.className = "link-thumb";
      img.src = link.thumbnail;
      img.alt = "";
      thumbSlot.appendChild(img);
    }

    const textWrap = document.createElement("span");
    textWrap.className = "link-text";

    const titleSpan = document.createElement("span");
    titleSpan.className = "link-title";
    titleSpan.textContent = link.title;
    textWrap.appendChild(titleSpan);

    if (link.subtitle) {
      const subSpan = document.createElement("span");
      subSpan.className = "link-subtitle";
      subSpan.textContent = link.subtitle;
      textWrap.appendChild(subSpan);
    }

    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "link-more-btn";
    moreBtn.ariaLabel = `More options for ${link.title}`;
    moreBtn.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="12" cy="19" r="1.75"/></svg>`;
    moreBtn.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      openLinkMenu(link);
    });

    pill.appendChild(thumbSlot);
    pill.appendChild(textWrap);
    pill.appendChild(moreBtn);
    li.appendChild(pill);
    linksList.appendChild(li);
  });

  // Top bar actions
  document.getElementById("brandBtn").addEventListener("click", () => {
    showToast(`${config.profile.name} • Personal Link Hub`);
  });

  document.getElementById("sharePageBtn").addEventListener("click", async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: config.profile.name,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard if share sheet is dismissed or unavailable
      }
    }
    copyToClipboard(shareUrl, "Page URL copied!");
  });

  // Modal listeners
  copyMenuLinkBtn.addEventListener("click", () => {
    copyToClipboard(activeMenuUrl, "Link copied!");
    closeLinkMenu();
  });

  closeMenuBtn.addEventListener("click", closeLinkMenu);
  menuBackdrop.addEventListener("click", (event) => {
    if (event.target === menuBackdrop) {
      closeLinkMenu();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menuBackdrop.hidden) {
      closeLinkMenu();
    }
  });
})();
