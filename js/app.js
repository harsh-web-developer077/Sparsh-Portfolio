
/* ==========================================
   SPARSH PORTFOLIO — FRONTEND API INTEGRATION
   ========================================== */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const API_BASE = (
  window.SP_API_BASE_URL ||
  "https://sparsh-portfolio-backend-bepz.onrender.com/api"
).replace(/\/+$/, "");

let csrfToken = null;

// Navigation
function toggleMenu() {
  const nav = $("#navlinks");
  if (nav) nav.classList.toggle("open");
}

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-menu-toggle]")) toggleMenu();

  if (event.target.closest("#navlinks a")) {
    $("#navlinks")?.classList.remove("open");
  }
});

$$("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Notices
function showNotice(element, message, type = "success") {
  if (!element) return;

  element.textContent = message;
  element.className = `notice show ${type}`;
}

// Safe HTML output
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Obtain a fresh CSRF token before protected requests
async function getCsrfToken() {
  const response = await fetch(`${API_BASE}/auth/csrf`, {
    method: "GET",
    credentials: "include",
    cache: "no-store"
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.csrfToken) {
    throw new Error(
      data.message || "Could not initialize security token."
    );
  }

  csrfToken = data.csrfToken;
  return csrfToken;
}

// Common API function
async function apiRequest(path, options = {}) {
  const method = (options.method || "GET").toUpperCase();

  const headers = {
    ...(options.headers || {})
  };

  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  if (!["GET", "HEAD", "OPTIONS"].includes(method)) {
    const token = await getCsrfToken();
    headers["X-CSRF-Token"] = token;
  }

  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      method,
      headers,
      credentials: "include"
    });
  } catch (error) {
    throw new Error(
      "Cannot connect to the backend. Check the backend URL and CORS settings."
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.message || "Request failed. Please try again."
    );

    error.status = response.status;
    throw error;
  }

  return data;
}

// ==========================================

// CONTACT FORM — DATABASE + EMAIL + WHATSAPP

const contactForm = $("#contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const notice = $("#contactNotice");

    const data = Object.fromEntries(
      new FormData(contactForm).entries()
    );

    if (!data.name || !data.email || !data.message) {
      showNotice(
        notice,
        "Please complete your name, email and message.",
        "error"
      );
      return;
    }

    const button = $('button[type="submit"]', contactForm);
    const oldText = button?.textContent;

    if (button) {
      button.disabled = true;
      button.textContent = "Sending...";
    }

    try {
      // Save contact enquiry in MongoDB.
      await apiRequest("/contact", {
        method: "POST",
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          phone: (data.phone || "").trim(),
          subject: (
            data.subject ||
            data.service ||
            "Website enquiry"
          ).trim(),
          message: data.message.trim()
        })
      });

      // Optional email notification through FormSubmit.
      let emailAccepted = false;

      try {
        const r = await fetch(
          "https://formsubmit.co/ajax/harshjaju07@gmail.com",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({
              _subject: "Sparsh Portfolio enquiry",
              ...data
            })
          }
        );

        const result = await r.json().catch(() => ({}));

        emailAccepted = r.ok && result.success !== false;
      } catch (_) {}

      showNotice(
        notice,
        emailAccepted
          ? "Your message has been saved. Email notification was accepted."
          : "Your message has been saved successfully. Email notification is unavailable right now.",
        "success"
      );

      const message = [
        "Hello Sparsh Portfolio,",
        "Name: " + data.name,
        "Email: " + data.email,
        "Phone: " + (data.phone || "Not provided"),
        "Service: " + (data.service || data.subject || "General"),
        "Message: " + data.message
      ].join("\n");

      window.open(
        "https://wa.me/918302491321?text=" +
        encodeURIComponent(message),
        "_blank",
        "noopener"
      );

      contactForm.reset();

    } catch (error) {
      showNotice(
        notice,
        error.message || "Could not submit your enquiry. Please try again.",
        "error"
      );

    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = oldText || "Send enquiry →";
      }
    }
  });
}


// SIGNUP / SIGNIN / FORGOT / RESET PASSWORD

const authForm = $("[data-auth-form]");

if (authForm) {
  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const notice = $("#formNotice");
    const button = $('button[type="submit"]', authForm);
    const oldText = button?.textContent;

    const formData = Object.fromEntries(
      new FormData(authForm).entries()
    );

    const action = authForm.dataset.authForm;

    if (
      (action === "signup" || action === "reset") &&
      formData.password !== formData.confirmPassword
    ) {
      showNotice(notice, "Passwords do not match.", "error");
      return;
    }

    const endpoints = {
      signup: "/auth/register",
      signin: "/auth/login",
      forgot: "/auth/forgot-password",
      reset: "/auth/reset-password"
    };

    if (!endpoints[action]) {
      showNotice(notice, "Invalid form action.", "error");
      return;
    }

    let payload;

    if (action === "signup") {
      payload = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone || "",
        password: formData.password
      };

    } else if (action === "signin") {
      payload = {
        email: formData.email,
        password: formData.password
      };

    } else if (action === "forgot") {
      payload = {
        email: formData.email
      };

    } else {
      payload = {
        token: new URLSearchParams(location.search).get("token") || "",
        password: formData.password
      };
    }

    if (action === "reset" && !payload.token) {
      showNotice(
        notice,
        "Reset link is missing its token. Request a new link.",
        "error"
      );
      return;
    }

    if (button) {
      button.disabled = true;
      button.textContent = "Please wait...";
    }

    try {
      const result = await apiRequest(endpoints[action], {
        method: "POST",
        body: JSON.stringify(payload)
      });

      showNotice(
        notice,
        result.message || "Request completed.",
        "success"
      );

      if (action === "signin") {
        const session = await apiRequest("/auth/me");
        const user = session.user || session;

        const requested = new URLSearchParams(
          location.search
        ).get("next");

        const safe = requested &&
          /^[a-zA-Z0-9_/-]+\.html$/.test(requested) &&
          !requested.includes("..")
          ? requested
          : "dashboard.html";

        setTimeout(() => {
          location.href =
            user.role === "admin"
              ? "/admin/index.html"
              : safe;
        }, 500);

      } else if (action === "signup") {
        setTimeout(() => {
          location.href = "signin.html";
        }, 800);

      } else if (action === "reset") {
        setTimeout(() => {
          location.href = "signin.html";
        }, 1000);
      }

    } catch (error) {
      showNotice(
        notice,
        error.message || "Request failed.",
        "error"
      );

    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = oldText || "Submit";
      }
    }
  });
}

// BOOKING FORM
// ==========================================

const bookingForm = $("#bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const notice = $("#bookingNotice");
    const button = $('button[type="submit"]', bookingForm);
    const originalText = button?.textContent;

    const formData = Object.fromEntries(
      new FormData(bookingForm).entries()
    );

    const payload = {
      name: formData.customerName,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      budget: formData.budget,
      timeline: formData.timeline,
      description: formData.description
    };

    if (button) {
      button.disabled = true;
      button.textContent = "Submitting...";
    }

    try {
      const result = await apiRequest("/bookings", {
        method: "POST",
        body: JSON.stringify(payload)
      });

      const booking = result.booking || result;

      showNotice(
        notice,
        `Booking submitted successfully. Reference: ${booking.reference || result.reference || "Created"}`,
        "success"
      );

      bookingForm.reset();
    } catch (error) {
      if (error.status === 401) {
        showNotice(
          notice,
          "Please sign in before submitting a booking.",
          "error"
        );

        setTimeout(() => {
          window.location.href = "signin.html?next=booking.html";
        }, 1200);
      } else {
        showNotice(notice, error.message, "error");
      }
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalText || "Submit booking request →";
      }
    }
  });
}

// ==========================================
// CUSTOMER DASHBOARD
// ==========================================

const dashboard = $("#dashboardContent");

if (dashboard) {
  async function loadDashboard() {
    try {
      const authResult = await apiRequest("/auth/me");

      const user = authResult.user || authResult;

      dashboard.innerHTML = `
        <h2>Welcome, ${escapeHtml(user.name || "Customer")}</h2>
        <p class="muted">
          ${escapeHtml(user.email || "")}
        </p>
        <p class="muted">Your account is connected.</p>
      `;

      const bookingResult = await apiRequest("/bookings");

      const bookings = Array.isArray(bookingResult)
        ? bookingResult
        : bookingResult.bookings || [];

      const list = $("#bookingList");

      if (!list) return;

      if (!bookings.length) {
        list.innerHTML =
          '<p class="muted">No bookings yet.</p>';
        return;
      }

      list.innerHTML = bookings.map((booking) => `
        <article class="card">
          <h3>${escapeHtml(booking.service || "Service request")}</h3>
          <p>
            Reference:
            ${escapeHtml(booking.reference || "—")}
          </p>
          <p>
            Status:
            ${escapeHtml(booking.status || "Pending")}
          </p>
          <p>
            Timeline:
            ${escapeHtml(booking.timeline || "Not specified")}
          </p>
        </article>
      `).join("");
    } catch (error) {
      dashboard.innerHTML = `
        <p class="muted">
          ${error.status === 401
            ? "Please sign in to access your dashboard."
            : escapeHtml(error.message)}
        </p>
        <a class="btn btn-primary" href="signin.html">
          Sign in
        </a>
      `;

      const list = $("#bookingList");

      if (list) {
        list.innerHTML = "";
      }
    }
  }

  loadDashboard();
}

// ==========================================
// LOGOUT
// ==========================================

$$("[data-logout]").forEach((button) => {
  button.addEventListener("click", async () => {
    button.disabled = true;

    try {
      await apiRequest("/auth/logout", {
        method: "POST",
        body: JSON.stringify({})
      });
    } catch (error) {
      console.error("Logout error:", error.message);
    }

    window.location.href = "index.html";
  });
});
