(function () {
  if (window.__topoflatContact) return;
  window.__topoflatContact = true;

  var copy = {
    ar: { title: "تواصل معنا", email: "البريد الإلكتروني", message: "الرسالة", send: "إرسال", cancel: "إلغاء", sent: "تم ارسال الايميل بشكل صحيح", fail: "تعذر إرسال الرسالة. حاول مرة أخرى.", close: "إغلاق" },
    en: { title: "Contact us", email: "Email", message: "Message", send: "Send", cancel: "Cancel", sent: "The email was sent successfully", fail: "The message could not be sent. Try again.", close: "Close" },
    fr: { title: "Nous contacter", email: "E-mail", message: "Message", send: "Envoyer", cancel: "Annuler", sent: "L’e-mail a bien été envoyé", fail: "Le message n’a pas pu être envoyé. Réessayez.", close: "Fermer" },
    de: { title: "Kontakt", email: "E-Mail", message: "Nachricht", send: "Senden", cancel: "Abbrechen", sent: "Die E-Mail wurde erfolgreich gesendet", fail: "Die Nachricht konnte nicht gesendet werden. Bitte erneut versuchen.", close: "Schließen" },
    it: { title: "Contattaci", email: "E-mail", message: "Messaggio", send: "Invia", cancel: "Annulla", sent: "L’e-mail è stata inviata correttamente", fail: "Il messaggio non è stato inviato. Riprova.", close: "Chiudi" },
    es: { title: "Contacto", email: "Correo electrónico", message: "Mensaje", send: "Enviar", cancel: "Cancelar", sent: "El correo se envió correctamente", fail: "No se pudo enviar el mensaje. Inténtalo de nuevo.", close: "Cerrar" },
  };

  function pack() {
    var id = document.documentElement.lang || "en";
    return copy[id] || copy.en;
  }

  var style = document.createElement("style");
  style.textContent = ".contact-form{display:grid;gap:.85rem}.contact-form label{display:grid;gap:.35rem;color:var(--color-muted);font-size:.85rem}.contact-form input,.contact-form textarea{width:100%;border:1px solid var(--color-line);border-radius:.75rem;background:color-mix(in srgb,var(--color-surface) 82%,transparent);color:var(--color-paper);font:inherit;font-size:.95rem;padding:.7rem .8rem;resize:vertical}.contact-actions{display:flex;gap:.6rem}.contact-send,.contact-cancel{height:2.6rem;min-width:6.5rem;padding:0 1.1rem;border-radius:999px;font:inherit;font-size:.9rem}.contact-send{border:0;background:var(--color-paper);color:var(--color-bg)}.contact-send:disabled{opacity:.38;cursor:default}.contact-cancel{border:1px solid var(--color-line);background:transparent;color:var(--color-paper)}.contact-error{margin:0;color:#e07a72;font-size:.85rem}.sent-toast{position:fixed;top:1.25rem;left:50%;z-index:90;display:flex;align-items:center;gap:.7rem;width:min(32rem,calc(100% - 2rem));padding:.9rem 1rem;padding-inline-end:2.7rem;border:1px solid color-mix(in srgb,#3dbe78 55%,var(--color-line));border-radius:.95rem;background:color-mix(in srgb,var(--color-bg) 90%,#143024);color:var(--color-paper);box-shadow:0 16px 40px rgb(0 0 0 / 38%);transform:translateX(-50%)}.sent-check{display:grid;place-items:center;flex:none;width:1.45rem;height:1.45rem;border-radius:999px;background:#1f8a4c;color:#fff;font-size:.9rem;font-weight:700}.sent-toast p{margin:0;flex:1;font-size:.95rem;line-height:1.45}.sent-toast button{position:absolute;top:.45rem;inset-inline-end:.45rem;width:1.7rem;height:1.7rem;border:0;border-radius:999px;background:transparent;color:var(--color-paper);font:inherit;font-size:1.05rem}";
  document.head.appendChild(style);

  function knownTitle(text) {
    return Object.keys(copy).some(function (id) {
      return copy[id].title === text;
    });
  }

  function ensureItem() {
    var list = document.querySelector(".site-menu-list");
    if (!list || list.querySelector("[data-contact]")) return;
    var buttons = list.querySelectorAll("button");
    for (var i = 0; i < buttons.length; i++) {
      if (knownTitle((buttons[i].textContent || "").trim())) return;
    }
    var button = document.createElement("button");
    button.type = "button";
    button.dataset.contact = "1";
    button.setAttribute("role", "menuitem");
    button.textContent = pack().title;
    button.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      openModal();
      var menu = document.querySelector(".menu-btn");
      if (menu) menu.click();
    });
    list.appendChild(button);
  }

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function openModal() {
    if (document.querySelector(".contact-sheet")) return;
    var text = pack();
    var root = document.createElement("div");
    root.className = "info-modal";
    root.innerHTML = '<div class="info-veil"></div><div class="info-sheet contact-sheet" role="dialog" aria-modal="true"></div>';
    var sheet = root.querySelector(".contact-sheet");
    sheet.dir = (document.documentElement.lang || "en") === "ar" ? "rtl" : "ltr";
    sheet.setAttribute("aria-label", text.title);
    sheet.innerHTML =
      '<div class="info-head"><h2></h2><button type="button" class="info-close"></button></div>' +
      '<form class="contact-form">' +
      '<label><span class="js-email-label"></span><input type="email" inputmode="email" autocomplete="email"></label>' +
      '<label><span class="js-message-label"></span><textarea rows="6"></textarea></label>' +
      '<div class="contact-actions"><button type="submit" class="contact-send" disabled></button><button type="button" class="contact-cancel"></button></div>' +
      '<p class="contact-error" hidden></p></form>';
    sheet.querySelector("h2").textContent = text.title;
    sheet.querySelector(".info-close").textContent = "\u00d7";
    sheet.querySelector(".info-close").setAttribute("aria-label", text.close);
    sheet.querySelector(".js-email-label").textContent = text.email;
    sheet.querySelector(".js-message-label").textContent = text.message;
    var email = sheet.querySelector("input");
    var message = sheet.querySelector("textarea");
    var send = sheet.querySelector(".contact-send");
    var cancel = sheet.querySelector(".contact-cancel");
    var error = sheet.querySelector(".contact-error");
    send.textContent = text.send;
    cancel.textContent = text.cancel;
    error.textContent = text.fail;

    function refresh() {
      send.disabled = !(validEmail(email.value) && message.value.trim().length > 0) || send.dataset.busy === "1";
    }
    email.addEventListener("input", refresh);
    message.addEventListener("input", refresh);

    function close() {
      root.remove();
      document.removeEventListener("keydown", onKey);
    }
    function onKey(event) {
      if (event.key === "Escape") close();
    }
    root.querySelector(".info-veil").addEventListener("click", close);
    sheet.querySelector(".info-close").addEventListener("click", close);
    cancel.addEventListener("click", function () {
      email.value = "";
      message.value = "";
      close();
    });
    sheet.querySelector("form").addEventListener("submit", function (event) {
      event.preventDefault();
      if (send.disabled) return;
      send.dataset.busy = "1";
      refresh();
      error.hidden = true;
      fetch("https://formsubmit.co/ajax/topoflat.pro@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: email.value.trim(),
          message: message.value.trim(),
          _replyto: email.value.trim(),
          _subject: "TopoFlat \u2014 Contact",
          _captcha: "false",
          _template: "box",
        }),
      })
        .then(function (response) {
          return response.json().catch(function () { return null; }).then(function (data) {
            var note = String((data && data.message) || "").toLowerCase();
            if (!response.ok || (data && data.success === "false") || note.indexOf("activat") !== -1) throw new Error("send failed");
          });
        })
        .then(function () {
          email.value = "";
          message.value = "";
          close();
          showToast(text);
        })
        .catch(function () {
          send.dataset.busy = "0";
          refresh();
          error.hidden = false;
        });
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(root);
    email.focus();
  }

  function showToast(text) {
    var old = document.querySelector(".sent-toast");
    if (old) old.remove();
    var toast = document.createElement("div");
    toast.className = "sent-toast";
    toast.setAttribute("role", "status");
    toast.dir = (document.documentElement.lang || "en") === "ar" ? "rtl" : "ltr";
    toast.innerHTML = '<span class="sent-check" aria-hidden="true">\u2713</span><p></p><button type="button">\u00d7</button>';
    toast.querySelector("p").textContent = text.sent;
    var closeBtn = toast.querySelector("button");
    closeBtn.setAttribute("aria-label", text.close);
    closeBtn.addEventListener("click", function () { toast.remove(); });
    document.body.appendChild(toast);
  }

  ensureItem();
  new MutationObserver(ensureItem).observe(document.documentElement, { childList: true, subtree: true });
})();
