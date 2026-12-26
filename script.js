document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.querySelector(".menu-icon");
  const popup = document.querySelector(".pop-up");
  const closeIcon = document.querySelector(".remove");

  if (menuIcon && popup) {
    menuIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      popup.classList.toggle("active");
    });

    closeIcon?.addEventListener("click", () => {
      popup.classList.remove("active");
    });

    document.addEventListener("click", (e) => {
      if (!popup.contains(e.target) && !menuIcon.contains(e.target)) {
        popup.classList.remove("active");
      }
    });

    popup.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => popup.classList.remove("active"));
    });
  }

  // ===== LIVE DATE & TIME CLOCK =====

  function updateClock() {
    const now = new Date();

    // Current Date (IST)
    const date = now.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });

    // 24 Hours Time (IST)
    const time = now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: "Asia/Kolkata",
    });

    // Display Date & Time
    document.getElementById("live-date").textContent = date;
    document.getElementById("live-time").textContent = time;
  }

  // Update immediately
  updateClock();

  // Update every second
  setInterval(updateClock, 1000);

  // FAQ accordion

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".question");

    question?.addEventListener("click", () => {
      // Close other questions
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("active");
          other
            .querySelector(".question")
            ?.setAttribute("aria-expanded", "false");
        }
      });

      // Toggle selected question
      item.classList.toggle("active");

      question.setAttribute("aria-expanded", item.classList.contains("active"));
    });

    question?.setAttribute("aria-expanded", "false");
  });

  // Experience animation

  const timelineItems = document.querySelectorAll(".timeline-item");

  if ("IntersectionObserver" in window) {
    const timelineObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    timelineItems.forEach((item) => {
      timelineObserver.observe(item);
    });
  } else {
    timelineItems.forEach((item) => {
      item.classList.add("visible");
    });
  }

  // Stats counters

  const counters = document.querySelectorAll(".counter");

  function startCounter(counter) {
    const target = Number(counter.dataset.target);

    if (!Number.isFinite(target)) return;

    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const value = Math.floor(target * progress);

      counter.textContent = value;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  if ("IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    counters.forEach((counter) => {
      statsObserver.observe(counter);
    });
  } else {
    counters.forEach(startCounter);
  }

  const projectTrack = document.getElementById("projectTrack");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");

  const dots = document.querySelectorAll(".slider-dots .dot");
  const projects = document.querySelectorAll(".project-card");
  const slider = document.querySelector(".project-slider");

  let currentIndex = 0;
  let autoSlide;

  // UPDATE SLIDER
  function updateSlider() {
    projectTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  // NEXT PROJECT
  nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= projects.length) {
      currentIndex = 0;
    }

    updateSlider();
    resetAutoSlide();
  });

  // PREVIOUS PROJECT
  prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = projects.length - 1;
    }

    updateSlider();
    resetAutoSlide();
  });

  // DOT NAVIGATION
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentIndex = index;
      updateSlider();
      resetAutoSlide();
    });
  });

  // AUTOMATIC SLIDER
  function startAutoSlide() {
    autoSlide = setInterval(() => {
      currentIndex++;

      if (currentIndex >= projects.length) {
        currentIndex = 0;
      }

      updateSlider();
    }, 4000);
  }

  // RESET TIMER
  function resetAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  // PAUSE ON HOVER
  slider.addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
  });

  slider.addEventListener("mouseleave", () => {
    startAutoSlide();
  });

  // INITIALIZE
  updateSlider();
  startAutoSlide();

  // Contact form

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!contactForm.reportValidity()) return;

      const name = document.getElementById("name").value.trim();

      const email = document.getElementById("email").value.trim();

      const message = document.getElementById("message").value.trim();

      const subject = encodeURIComponent(`Portfolio Contact - ${name}`);

      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      );

      window.location.href = `mailto:vermaashu6375@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Footer year

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile navigation

  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const nav = document.querySelector(".nav-links");

      nav?.classList.remove("open");
    });
  });
});
