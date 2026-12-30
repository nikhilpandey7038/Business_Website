/**
 * Juniper Mill Bakehouse — Progressive Enhancement & Accessibility JS
 * 1. Mobile navigation drawer (keyboard friendly, Escape closes, restores focus)
 * 2. Gallery category filter (aria-pressed + live region announcement)
 * 3. Accessible Gallery Lightbox using native <dialog> (Prev/Next/Escape)
 * 4. Accessible Contact Form validation (demonstration only — no data sent)
 * 5. Footer year
 */

(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("primary-navigation");

  if (navToggle && siteNav) {
    const closeNav = (returnFocus) => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      if (returnFocus) {
        navToggle.focus();
      }
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("is-open", !expanded);
      if (!expanded) {
        const firstLink = siteNav.querySelector("a");
        if (firstLink) {
          firstLink.focus();
        }
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav(true);
      }
    });

    // Reset drawer state when resizing back to desktop
    const desktopMq = window.matchMedia("(min-width: 48.0625rem)");
    desktopMq.addEventListener("change", (event) => {
      if (event.matches) {
        closeNav(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Gallery Category Filtering & Accessible <dialog> Lightbox
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const galleryStatus = document.getElementById("gallery-status");

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    const updateFilter = (category) => {
      let visibleCount = 0;

      galleryItems.forEach((item) => {
        const match = category === "all" || item.dataset.category === category;
        item.hidden = !match;
        if (match) visibleCount += 1;
      });

      filterButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === category));
      });

      if (galleryStatus) {
        const label = category === "all" ? "all categories" : category;
        galleryStatus.textContent = `Showing ${visibleCount} ${
          visibleCount === 1 ? "photograph" : "photographs"
        } in ${label}.`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => updateFilter(btn.dataset.filter));
    });
  }

  const lightbox = document.getElementById("gallery-lightbox");
  if (lightbox && typeof lightbox.showModal === "function") {
    const triggers = Array.from(document.querySelectorAll(".gallery-trigger"));
    const imgEl = document.getElementById("lightbox-image");
    const titleEl = document.getElementById("lightbox-title");
    const descEl = document.getElementById("lightbox-description");
    const countEl = document.getElementById("lightbox-counter");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    let activeIndex = 0;
    let lastTrigger = null;

    const getVisibleTriggers = () =>
      triggers.filter((trigger) => {
        const item = trigger.closest(".gallery-item");
        return item && !item.hidden;
      });

    const renderLightbox = () => {
      const visible = getVisibleTriggers();
      if (visible.length === 0) return;

      if (activeIndex < 0) activeIndex = visible.length - 1;
      if (activeIndex >= visible.length) activeIndex = 0;

      const trigger = visible[activeIndex];
      const thumb = trigger.querySelector("img");
      imgEl.src = thumb.getAttribute("src");
      imgEl.alt = thumb.getAttribute("alt");
      titleEl.textContent = trigger.dataset.title || "Bakehouse photograph";
      descEl.textContent = trigger.dataset.description || "";
      countEl.textContent = `Image ${activeIndex + 1} of ${visible.length}`;
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const visible = getVisibleTriggers();
        activeIndex = Math.max(0, visible.indexOf(trigger));
        lastTrigger = trigger;
        renderLightbox();
        lightbox.showModal();
        if (closeBtn) closeBtn.focus();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => lightbox.close());
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        activeIndex -= 1;
        renderLightbox();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        activeIndex += 1;
        renderLightbox();
      });
    }

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        activeIndex -= 1;
        renderLightbox();
      } else if (event.key === "ArrowRight") {
        activeIndex += 1;
        renderLightbox();
      }
    });

    // Click on backdrop closes dialog
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });

    // Return focus to invoking button on close (including Escape key)
    lightbox.addEventListener("close", () => {
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Accessible Contact Form Validation (Demonstration Only — No Data Sent)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const summaryBox = document.getElementById("form-summary");

    const fields = {
      name: {
        el: document.getElementById("full-name"),
        err: document.getElementById("name-error"),
        validate: (v) =>
          v.trim().length >= 2
            ? ""
            : "Error: Enter your full name (at least 2 characters).",
      },
      email: {
        el: document.getElementById("email-address"),
        err: document.getElementById("email-error"),
        validate: (v) => {
          const val = v.trim();
          if (!val) return "Error: Enter your email address.";
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          return emailPattern.test(val)
            ? ""
            : "Error: Enter a valid email address, such as alex@example.com.";
        },
      },
      topic: {
        el: document.getElementById("inquiry-topic"),
        err: document.getElementById("topic-error"),
        validate: (v) =>
          v.trim() ? "" : "Error: Choose a subject for your message.",
      },
      message: {
        el: document.getElementById("message-text"),
        err: document.getElementById("message-error"),
        validate: (v) =>
          v.trim().length >= 12
            ? ""
            : "Error: Enter a message of at least 12 characters so we can help you.",
      },
    };

    const clearFieldError = (field) => {
      if (!field.el || !field.err) return;
      field.el.removeAttribute("aria-invalid");
      field.err.textContent = "";
      field.err.hidden = true;
    };

    const setFieldError = (field, message) => {
      if (!field.el || !field.err) return;
      field.el.setAttribute("aria-invalid", "true");
      field.err.textContent = message;
      field.err.hidden = false;
    };

    Object.values(fields).forEach((field) => {
      if (!field.el) return;
      field.el.addEventListener("input", () => {
        if (field.el.getAttribute("aria-invalid") === "true") {
          const msg = field.validate(field.el.value);
          if (!msg) clearFieldError(field);
        }
      });
      field.el.addEventListener("change", () => {
        if (field.el.getAttribute("aria-invalid") === "true") {
          const msg = field.validate(field.el.value);
          if (!msg) clearFieldError(field);
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const errors = [];
      Object.values(fields).forEach((field) => {
        const message = field.validate(field.el.value);
        if (message) {
          setFieldError(field, message);
          errors.push({ id: field.el.id, message });
        } else {
          clearFieldError(field);
        }
      });

      if (errors.length > 0) {
        summaryBox.className = "form-summary is-error";
        summaryBox.setAttribute("role", "alert");
        summaryBox.setAttribute("aria-live", "assertive");
        summaryBox.hidden = false;

        const heading = document.createElement("h3");
        heading.textContent = `Please fix ${errors.length} ${
          errors.length === 1 ? "error" : "errors"
        } before submitting:`;

        const list = document.createElement("ul");
        errors.forEach((item) => {
          const li = document.createElement("li");
          const link = document.createElement("a");
          link.href = `#${item.id}`;
          link.textContent = item.message;
          link.addEventListener("click", (e) => {
            e.preventDefault();
            document.getElementById(item.id).focus();
          });
          li.appendChild(link);
          list.appendChild(li);
        });

        summaryBox.replaceChildren(heading, list);
        summaryBox.focus();
        return;
      }

      const senderName = fields.name.el.value.trim();
      const topicSelect = fields.topic.el;
      const topicLabel =
        topicSelect.options[topicSelect.selectedIndex]?.textContent || "inquiry";

      summaryBox.className = "form-summary is-success";
      summaryBox.setAttribute("role", "status");
      summaryBox.setAttribute("aria-live", "polite");
      summaryBox.hidden = false;

      const heading = document.createElement("h3");
      heading.textContent = "Demonstration submitted — thank you!";
      const note = document.createElement("p");
      note.textContent = `Thank you, ${senderName}. Your "${topicLabel}" message passed validation. No data was sent or stored because this is a demonstration contact form for Project 10.`;

      summaryBox.replaceChildren(heading, note);
      contactForm.reset();
      summaryBox.focus();
    });
  }
})();
