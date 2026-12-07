(function () {
  // 1. Floating "Back" button
  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "floating-back-btn";
  backBtn.innerHTML = "&#8592; Back";
  backBtn.addEventListener("click", function () {
    if (window.history.length > 1 && document.referrer) {
      window.history.back();
    } else {
      window.location.href = "index.html";
    }
  });
  document.body.appendChild(backBtn);

  // 2. Hamburger & Drawer
  const navContainer = document.querySelector(".nav-container");
  const nav = document.querySelector(".nav-container nav");
  if (!navContainer || !nav) return;

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "ms-hamburger-btn";
  toggleBtn.innerHTML = '<span class="ms-bar"></span><span class="ms-bar"></span><span class="ms-bar"></span>';
  navContainer.appendChild(toggleBtn);

  const backdrop = document.createElement("div");
  backdrop.className = "ms-nav-backdrop";
  document.body.appendChild(backdrop);

  function closeDrawer() {
    nav.classList.remove("ms-drawer-open");
    toggleBtn.classList.remove("is-active");
    backdrop.classList.remove("is-visible");
    document.body.style.overflow = "";
  }

  toggleBtn.addEventListener("click", function () {
    if (nav.classList.contains("ms-drawer-open")) {
      closeDrawer();
    } else {
      nav.classList.add("ms-drawer-open");
      toggleBtn.classList.add("is-active");
      backdrop.classList.add("is-visible");
      document.body.style.overflow = "hidden";
    }
  });

  backdrop.addEventListener("click", closeDrawer);

  // 3. Force bright white text on all mobile submenu links
  nav.querySelectorAll(".dropdown a").forEach(function (subLink) {
    subLink.style.setProperty("color", "#ffffff", "important");
  });

  nav.querySelectorAll("li > a").forEach(function (link) {
    const dropdown = link.nextElementSibling;
    if (dropdown && dropdown.classList.contains("dropdown")) {
      link.addEventListener("click", function (e) {
        if (window.innerWidth <= 900) {
          e.preventDefault();
          const parentLi = link.parentElement;
          nav.querySelectorAll("li.ms-sub-open").forEach(function (openLi) {
            if (openLi !== parentLi) openLi.classList.remove("ms-sub-open");
          });
          parentLi.classList.toggle("ms-sub-open");
        }
      });
    }
  });
})();


  // 3. Force bright white text & clean hover highlight on mobile submenu links
  nav.querySelectorAll(".dropdown a").forEach(function (subLink) {
    subLink.style.setProperty("color", "#ffffff", "important");
    subLink.style.setProperty("background", "transparent", "important");

    subLink.addEventListener("mouseenter", function () {
      if (window.innerWidth <= 900) {
        subLink.style.setProperty("background", "rgba(253, 230, 138, 0.16)", "important");
        subLink.style.setProperty("color", "#fde68a", "important");
      }
    });

    subLink.addEventListener("mouseleave", function () {
      if (window.innerWidth <= 900) {
        subLink.style.setProperty("background", "transparent", "important");
        subLink.style.setProperty("color", "#ffffff", "important");
      }
    });
  });
