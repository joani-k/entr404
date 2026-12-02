/*
 * Pit Stop: account page (Firebase Authentication, email + password).
 * Create account, sign in/out, reset password, confirm email, edit name, delete account.
 * While signed in, name + email are cached in localStorage ("pitstop.profile.v1") so the
 * header greeting and checkout can use them without loading Firebase on every page.
 */
(function () {
  "use strict";

  const P = window.PitStop;
  const FA = window.FirebaseAuth;
  const root = document.getElementById("account-root");
  if (!P || !P.el || !root) return;

  if (!FA || !window.PitStopFirebase) {
    root.replaceChildren(P.el("p", { class: "notice", text: "Accounts aren't available right now. You can still shop and check out without one." }));
    return;
  }

  const auth = FA.start(window.PitStopFirebase);
  const PROFILE_KEY = "pitstop.profile.v1";
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const MESSAGES = {
    "auth/email-already-in-use": "An account with this email already exists. Sign in instead, or reset your password.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/weak-password": "Use a password with at least 8 characters.",
    "auth/invalid-credential": "That email and password don't match. Try again, or reset your password.",
    "auth/invalid-login-credentials": "That email and password don't match. Try again, or reset your password.",
    "auth/wrong-password": "That email and password don't match. Try again, or reset your password.",
    "auth/user-not-found": "That email and password don't match. Try again, or reset your password.",
    "auth/too-many-requests": "Too many attempts. Wait a few minutes, or reset your password.",
    "auth/network-request-failed": "We couldn't reach the sign-in service. Check your connection and try again.",
    "auth/requires-recent-login": "For your security, enter your password again.",
    "auth/operation-not-allowed": "Creating accounts is turned off right now.",
  };
  const message = (err) => MESSAGES[err && err.code] || "Something went wrong. Try again in a moment.";

  /* ---------- Small form helpers ---------- */

  function field(id, label, attrs, hint) {
    const input = P.el("input", Object.assign({ class: "input", id, name: id }, attrs));
    const parts = [P.el("label", { for: id, text: label })];
    if (hint) {
      parts.push(P.el("p", { class: "hint", id: `${id}-hint`, text: hint }));
      input.setAttribute("aria-describedby", `${id}-hint`);
    }
    parts.push(input);
    return { wrap: P.el("div", { class: "field" }, parts), input };
  }

  function setError(input, msg) {
    const id = `${input.id}-error`;
    let el = document.getElementById(id);
    const ids = new Set((input.getAttribute("aria-describedby") || "").split(" ").filter(Boolean));
    if (msg) {
      if (!el) {
        el = P.el("p", { class: "field__error", id });
        input.closest(".field").append(el);
      }
      el.textContent = msg;
      input.setAttribute("aria-invalid", "true");
      ids.add(id);
    } else {
      if (el) el.remove();
      input.removeAttribute("aria-invalid");
      ids.delete(id);
    }
    if (ids.size) input.setAttribute("aria-describedby", [...ids].join(" "));
    else input.removeAttribute("aria-describedby");
    return !msg;
  }

  function showPassword(input) {
    const id = `${input.id}-show`;
    const box = P.el("input", { type: "checkbox", id });
    box.addEventListener("change", () => (input.type = box.checked ? "text" : "password"));
    return P.el("label", { class: "check check--small", for: id }, box, P.el("span", { text: "Show password" }));
  }

  // Disable the button and show progress while a request is running.
  async function busy(button, label, work) {
    const original = button.textContent;
    button.disabled = true;
    button.textContent = label;
    try {
      return await work();
    } finally {
      button.disabled = false;
      button.textContent = original;
    }
  }

  function formMessage(kind) {
    return P.el("p", { class: kind === "ok" ? "form-ok" : "form-alert", role: kind === "ok" ? "status" : "alert", hidden: true });
  }
  function say(el, text) {
    el.textContent = text;
    el.hidden = !text;
  }

  /* ---------- Signed out: sign in + create account ---------- */

  function signedOutView() {
    // Sign in
    const sEmail = field("signin-email", "Email", { type: "email", autocomplete: "email", spellcheck: "false", maxlength: "120" });
    const sPass = field("signin-password", "Password", { type: "password", autocomplete: "current-password", maxlength: "128" });
    const sAlert = formMessage("alert");
    const sOk = formMessage("ok");
    const sButton = P.el("button", { type: "submit", class: "btn btn--go btn--block", text: "Sign in" });
    const forgot = P.el("button", { type: "button", class: "text-btn", text: "Forgot your password?" });
    const signIn = P.el(
      "form",
      { class: "auth-form", novalidate: true, "aria-labelledby": "signin-title" },
      P.el("h2", { id: "signin-title", text: "Sign in" }),
      sAlert,
      sOk,
      sEmail.wrap,
      sPass.wrap,
      showPassword(sPass.input),
      sButton,
      forgot
    );
    signIn.addEventListener("submit", async (e) => {
      e.preventDefault();
      say(sAlert, "");
      say(sOk, "");
      const email = sEmail.input.value.trim();
      const okEmail = setError(sEmail.input, EMAIL_RE.test(email) ? "" : "Enter the email you signed up with.");
      const okPass = setError(sPass.input, sPass.input.value ? "" : "Enter your password.");
      if (!okEmail || !okPass) return (okEmail ? sPass : sEmail).input.focus();
      await busy(sButton, "Signing in…", async () => {
        try {
          await FA.signInWithEmailAndPassword(auth, email, sPass.input.value);
        } catch (err) {
          say(sAlert, message(err));
          sPass.input.value = "";
          sPass.input.focus();
        }
      });
    });
    forgot.addEventListener("click", async () => {
      say(sAlert, "");
      const email = sEmail.input.value.trim();
      if (!setError(sEmail.input, EMAIL_RE.test(email) ? "" : "Enter your email above, then choose “Forgot your password?” again.")) {
        return sEmail.input.focus();
      }
      await busy(forgot, "Sending…", async () => {
        try {
          await FA.sendPasswordResetEmail(auth, email);
        } catch (err) {
          if (err.code === "auth/network-request-failed" || err.code === "auth/too-many-requests") return say(sAlert, message(err));
        }
        // Same answer whether or not an account exists, so the form can't be used to look up emails.
        say(sOk, `If there's an account for ${email}, we've sent it a link to reset the password.`);
      });
    });

    // Create account
    const cName = field("create-name", "Your name", { type: "text", autocomplete: "name", maxlength: "80" });
    const cEmail = field("create-email", "Email", { type: "email", autocomplete: "email", spellcheck: "false", maxlength: "120" });
    const cPass = field("create-password", "Password", { type: "password", autocomplete: "new-password", maxlength: "128" }, "At least 8 characters.");
    const cAlert = formMessage("alert");
    const cButton = P.el("button", { type: "submit", class: "btn btn--go btn--block", text: "Create your account" });
    const create = P.el(
      "form",
      { class: "auth-form", novalidate: true, "aria-labelledby": "create-title" },
      P.el("h2", { id: "create-title", text: "New to Pit Stop?" }),
      P.el("p", { class: "small", text: "An account fills in your details at checkout. You can still order without one." }),
      cAlert,
      cName.wrap,
      cEmail.wrap,
      cPass.wrap,
      showPassword(cPass.input),
      P.el(
        "p",
        { class: "small" },
        "By creating an account you agree to our ",
        P.el("a", { href: "terms.html", text: "Terms of Use" }),
        " and ",
        P.el("a", { href: "privacy.html", text: "Privacy Policy" }),
        "."
      ),
      cButton
    );
    create.addEventListener("submit", async (e) => {
      e.preventDefault();
      say(cAlert, "");
      const name = cName.input.value.trim();
      const email = cEmail.input.value.trim();
      const checks = [
        [cName, name.length >= 2 ? "" : "Enter your name."],
        [cEmail, EMAIL_RE.test(email) ? "" : "Enter a valid email address, like name@umich.edu."],
        [cPass, cPass.input.value.length >= 8 ? "" : "Use a password with at least 8 characters."],
      ];
      const firstBad = checks.filter(([f, msg]) => !setError(f.input, msg)).map(([f]) => f)[0];
      if (firstBad) return firstBad.input.focus();
      await busy(cButton, "Creating your account…", async () => {
        try {
          const cred = await FA.createUserWithEmailAndPassword(auth, email, cPass.input.value);
          await FA.updateProfile(cred.user, { displayName: name.slice(0, 80) });
          FA.sendEmailVerification(cred.user).catch(() => {});
          render(cred.user, "Your account is ready. We sent you an email to confirm your address.");
        } catch (err) {
          say(cAlert, message(err));
          (err.code === "auth/email-already-in-use" || err.code === "auth/invalid-email" ? cEmail : cPass).input.focus();
        }
      });
    });

    return P.el("div", { class: "auth-grid" }, signIn, create);
  }

  /* ---------- Signed in: overview, name, sign out, delete ---------- */

  function signedInView(user, notice) {
    const name = user.displayName || "";
    const ok = formMessage("ok");
    const heading = P.el("h2", { class: "account-hello", tabindex: "-1", text: name ? `Hello, ${name}` : "Hello" });

    const verify = user.emailVerified
      ? P.el("p", { class: "small", text: `Signed in as ${user.email}. Email confirmed.` })
      : P.el(
          "p",
          { class: "small" },
          `Signed in as ${user.email}. Check your inbox to confirm your email address. `,
          P.el("button", {
            type: "button",
            class: "text-btn",
            text: "Send the email again",
            onclick: (e) =>
              busy(e.currentTarget, "Sending…", async () => {
                try {
                  await FA.sendEmailVerification(user);
                  say(ok, "Confirmation email sent.");
                } catch (err) {
                  say(ok, message(err));
                }
              }),
          })
        );

    // Name
    const nName = field("account-name", "Name on your orders", { type: "text", autocomplete: "name", maxlength: "80", value: name });
    const nButton = P.el("button", { type: "submit", class: "btn btn--small", text: "Save name" });
    const nameForm = P.el("form", { class: "auth-form", novalidate: true, "aria-labelledby": "name-title" }, P.el("h3", { id: "name-title", text: "Your details" }), nName.wrap, nButton);
    nameForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const v = nName.input.value.trim();
      if (!setError(nName.input, v.length >= 2 ? "" : "Enter your name.")) return nName.input.focus();
      await busy(nButton, "Saving…", async () => {
        try {
          await FA.updateProfile(user, { displayName: v.slice(0, 80) });
          saveProfile(user);
          heading.textContent = `Hello, ${v}`;
          say(ok, "Name saved.");
        } catch (err) {
          say(ok, message(err));
        }
      });
    });

    // Delete
    const dPass = field("delete-password", "Enter your password to confirm", { type: "password", autocomplete: "current-password", maxlength: "128" });
    const dAlert = formMessage("alert");
    const dButton = P.el("button", { type: "submit", class: "btn btn--danger", text: "Delete my account" });
    const deleteForm = P.el(
      "form",
      { class: "auth-form", novalidate: true },
      P.el("p", { text: "This permanently deletes your Pit Stop account. Orders you've already sent us by email aren't affected." }),
      dAlert,
      dPass.wrap,
      dButton
    );
    deleteForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      say(dAlert, "");
      if (!setError(dPass.input, dPass.input.value ? "" : "Enter your password.")) return dPass.input.focus();
      await busy(dButton, "Deleting…", async () => {
        try {
          await FA.reauthenticateWithCredential(user, FA.credential(user.email, dPass.input.value));
          await FA.deleteUser(user);
          clearProfile();
          render(null, "Your account has been deleted.");
        } catch (err) {
          say(dAlert, message(err));
          dPass.input.value = "";
          dPass.input.focus();
        }
      });
    });

    const signOutBtn = P.el("button", {
      type: "button",
      class: "btn",
      text: "Sign out",
      onclick: async () => {
        await FA.signOut(auth);
        clearProfile();
        render(null, "You're signed out.");
      },
    });

    const view = P.el(
      "div",
      { class: "account" },
      P.el(
        "section",
        { class: "account__card", "aria-labelledby": "hello" },
        heading,
        ok,
        verify,
        P.el("p", { text: "While you're signed in, checkout fills in your name and email for you." }),
        P.el("div", { class: "hero__actions" }, P.el("a", { class: "btn btn--go", href: "shop.html", text: "Continue shopping" }), signOutBtn)
      ),
      P.el("section", { class: "account__card" }, nameForm),
      P.el(
        "section",
        { class: "account__card" },
        P.el("details", { class: "danger-zone" }, P.el("summary", { text: "Delete your account" }), deleteForm)
      )
    );
    heading.id = "hello";
    if (notice) say(ok, notice);
    return view;
  }

  /* ---------- Profile cache for the header + checkout ---------- */

  function saveProfile(user) {
    P.storage.write("local", PROFILE_KEY, { name: (user.displayName || "").slice(0, 80), email: (user.email || "").slice(0, 120) });
  }
  function clearProfile() {
    try {
      localStorage.removeItem(PROFILE_KEY);
    } catch (e) {
      /* storage blocked */
    }
  }

  let shown = "loading";
  function render(user, notice) {
    if (user) {
      saveProfile(user);
      root.replaceChildren(signedInView(user, notice));
      shown = "in";
      if (notice) root.querySelector(".account-hello").focus();
    } else {
      root.replaceChildren(signedOutView());
      shown = "out";
      if (notice) {
        const note = P.el("p", { class: "form-ok", role: "status", text: notice });
        root.prepend(note);
      }
    }
    document.dispatchEvent(new CustomEvent("pitstop:profile"));
  }

  FA.onAuthStateChanged(auth, (user) => {
    // Avoid re-rendering forms while a sign-up is mid-way (render() is called explicitly there).
    if (user && shown === "in") return;
    if (!user && shown === "out") return;
    if (!user) clearProfile();
    render(user, user && shown === "out" ? "You're signed in." : "");
  });
})();
