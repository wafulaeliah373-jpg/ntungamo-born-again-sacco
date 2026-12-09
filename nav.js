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


(function () {
  const params = new URLSearchParams(window.location.search);
  const formType = params.get("type");
  const banner = document.querySelector(".page-header");
  if (!banner) return;

  // Map each form type to its own photo and heading
  const formBanners = {
    membership: {
      img: "Group LOGO.jpg",
      title: "Membership Registration",
      sub: "Join Ntungamo Municipality Born Again Community SACCO"
    },
    group: {
      img: "Group LOGO.jpg",
      title: "SACCO Group Account Opening",
      sub: "Empowering fellowships, church groups, and community associations"
    },
    family: {
      img: "family.jpg",
      title: "Family Protection Subscription",
      sub: "Securing your household's future with faith-based welfare cover"
    },
    fif: {
      img: "family.jpg",
      title: "Funeral Insurance Fund (F.I.F.)",
      sub: "Standing together with families in times of bereavement"
    },
    loan: {
      img: "loan.jpg",
      title: "Loan Application Portal",
      sub: "Affordable, transparent credit for business, school fees, and growth"
    },
    "fixed-tender": {
      img: "loan.jpg",
      title: "Fixed Deposit Tender",
      sub: "Grow your savings with guaranteed annual returns"
    },
    "fixed-withdrawal": {
      img: "loan.jpg",
      title: "Fixed Deposit Withdrawal Request",
      sub: "Fast and transparent processing for matured fixed deposits"
    },
    investor: {
      img: "investor.jpg",
      title: "Become an Investor",
      sub: "Partner with us in high-impact real estate, trade, and micro-finance"
    },
    virtual: {
      img: "investor.jpg",
      title: "Virtual Business Collaborations",
      sub: "Connect and collaborate with our SACCO enterprises from anywhere"
    },
    shareholder: {
      img: "leadership.jpg",
      title: "Shareholder Guarantees",
      sub: "Governance, transparency, and shareholder protection"
    },
    dividends: {
      img: "leadership.jpg",
      title: "Dividends Request Form",
      sub: "Claim or reinvest your annual SACCO share dividends"
    },
    transfer: {
      img: "leadership.jpg",
      title: "Share Transfer Request",
      sub: "Official share transfer processing for registered members"
    },
    commitment: {
      img: "leadership.jpg",
      title: "Commitment Agreement Form",
      sub: "Formalizing long-term shareholder partnership"
    },
    agent: {
      img: "contact.jpg",
      title: "Become a SACCO Agent",
      sub: "Represent Ntungamo Municipality Born Again Community SACCO in your ward"
    }
  };

  if (formType && formBanners[formType]) {
    const config = formBanners[formType];
    banner.style.display = "flex";
    banner.style.flexDirection = "column";
    banner.style.alignItems = "center";
    banner.style.justifyContent = "center";
    banner.style.minHeight = "280px";
    banner.style.background = `linear-gradient(rgba(15, 23, 42, 0.58), rgba(15, 23, 42, 0.68)), url("${config.img}") center / cover no-repeat`;

    const h1 = banner.querySelector("h1");
    const p = banner.querySelector("p");
    if (h1) h1.textContent = config.title;
    if (p) p.textContent = config.sub;
  }
})();

banner.style.setProperty(
  "background-image",
  `linear-gradient(rgba(15, 23, 42, 0.58), rgba(15, 23, 42, 0.68)), url("${config.img}")`,
  "important"
);
