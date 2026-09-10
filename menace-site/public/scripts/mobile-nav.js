const mobileHeader = document.querySelector(".app-bar");
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
const mobileCta = document.querySelector(".mobile-cta");
const mainNavigation = document.querySelector("#main-navigation");

if (mobileHeader && mobileMenuToggle && mainNavigation) {
  const menuIcon = mobileMenuToggle.querySelector(".material-symbols-outlined");
  const menuLabel = mobileMenuToggle.querySelector(".sr-only");
  let hideBottomNavTimer;

  function closeMobileMenu() {
    mobileHeader.classList.remove("menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    menuIcon.textContent = "menu";
    menuLabel.textContent = "Open menu";
  }

  function hideBottomNav() {
    mobileHeader.classList.remove("bottom-nav-visible");
    mobileHeader.classList.add("bottom-nav-hiding");
    window.setTimeout(() => {
      mobileHeader.classList.remove("bottom-nav-hiding");
    }, 300);
  }

  function scheduleBottomNavHide() {
    window.clearTimeout(hideBottomNavTimer);
    hideBottomNavTimer = window.setTimeout(() => {
      if (!mobileHeader.classList.contains("menu-open")) hideBottomNav();
    }, 2000);
  }

  function updateBottomNav() {
    if (window.innerWidth > 760) {
      mobileHeader.classList.remove("bottom-nav-visible");
      return;
    }

    const headerIsOutOfView = mobileHeader.getBoundingClientRect().bottom <= 0;
    const hasPassedInitialFold = window.scrollY > window.innerHeight * 0.2;
    const shouldShow = headerIsOutOfView && hasPassedInitialFold;

    window.clearTimeout(hideBottomNavTimer);
    mobileHeader.classList.toggle("bottom-nav-visible", shouldShow);
    mobileHeader.classList.remove("bottom-nav-hiding");

    if (shouldShow && !mobileHeader.classList.contains("menu-open")) {
      scheduleBottomNavHide();
    }
  }

  mobileMenuToggle.addEventListener("click", () => {
    const isOpen = mobileHeader.classList.toggle("menu-open");
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    menuIcon.textContent = isOpen ? "close" : "menu";
    menuLabel.textContent = isOpen ? "Close menu" : "Open menu";
    if (isOpen) {
      window.clearTimeout(hideBottomNavTimer);
    } else if (mobileHeader.classList.contains("bottom-nav-visible")) {
      scheduleBottomNavHide();
    }
  });

  mobileCta.addEventListener("click", () => {
    closeMobileMenu();
    window.clearTimeout(hideBottomNavTimer);
    if (mobileHeader.classList.contains("bottom-nav-visible")) hideBottomNav();
  });

  mainNavigation.addEventListener("click", event => {
    if (event.target.closest("a")) closeMobileMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMobileMenu();
    updateBottomNav();
  });

  window.addEventListener("scroll", updateBottomNav, { passive: true });
}