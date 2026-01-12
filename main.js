document.addEventListener("DOMContentLoaded", () => {
  setActiveNavLink();

  enableSmoothAnchorScroll();

  enableScrollRevealForCards();

  addScrollToTopButton();

  secureExternalLinks();
});

function setActiveNavLink() {
  const currentPage = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  document.querySelectorAll(".nav a").forEach((link) => {
    const href = (link.getAttribute("href") || "").toLowerCase();

    link.classList.remove("active");

    if (href === currentPage) {
      link.classList.add("active");
    }
  });
}

function enableSmoothAnchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id ? document.querySelector(id) : null;
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function enableScrollRevealForCards() {
  const cards = document.querySelectorAll(".card");
  if (!cards.length) return;

  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(16px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  cards.forEach((card) => observer.observe(card));
}

function addScrollToTopButton() {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "↑ Top";
  btn.setAttribute("aria-label", "Scroll to top");

  btn.style.position = "fixed";
  btn.style.right = "16px";
  btn.style.bottom = "16px";
  btn.style.padding = "10px 12px";
  btn.style.borderRadius = "12px";
  btn.style.border = "1px solid rgba(255,255,255,0.18)";
  btn.style.background = "rgba(124,58,237,0.35)";
  btn.style.color = "white";
  btn.style.fontWeight = "700";
  btn.style.cursor = "pointer";
  btn.style.boxShadow = "0 10px 25px rgba(0,0,0,0.25)";
  btn.style.backdropFilter = "blur(8px)";
  btn.style.display = "none";
  btn.style.zIndex = "99";

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.body.appendChild(btn);

  const toggleBtn = () => {
    btn.style.display = window.scrollY > 450 ? "block" : "none";
  };

  window.addEventListener("scroll", toggleBtn);
  toggleBtn();
}

function secureExternalLinks() {
  document.querySelectorAll('a[target="_blank"]').forEach((a) => {
    a.setAttribute("rel", "noopener noreferrer");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("lectureSearch");
  const cards = Array.from(document.querySelectorAll(".lecture-card"));
  const chips = Array.from(document.querySelectorAll(".chip"));
  const results = document.getElementById("resultsCount");

  if (!cards.length || !chips.length) return; 

  let activeFilter = "all";

  const applyFilters = () => {
    const q = (search?.value || "").trim().toLowerCase();
    let visible = 0;

    cards.forEach(card => {
      const tags = (card.getAttribute("data-tags") || "").toLowerCase();
      const text = card.innerText.toLowerCase();

      const matchesFilter = activeFilter === "all" || tags.includes(activeFilter);
      const matchesSearch = !q || text.includes(q);

      const show = matchesFilter && matchesSearch;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });

    if (results) {
      results.textContent = `${visible} lecture(s) shown`;
    }
  };

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter || "all";
      applyFilters();
    });
  });

  search?.addEventListener("input", applyFilters);

  applyFilters();
});

