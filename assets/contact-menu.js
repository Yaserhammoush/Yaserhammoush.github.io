(function () {
  var JUMP = "tf-dl-jump";
  var resetJump = false;
  try {
    resetJump = sessionStorage.getItem(JUMP) === "1" || location.hash === "#downloads";
    if (sessionStorage.getItem(JUMP) === "1") sessionStorage.removeItem(JUMP);
  } catch (err) {
    resetJump = location.hash === "#downloads";
  }
  if (resetJump) {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    var pinTop = function () { window.scrollTo(0, 0); };
    pinTop();
    requestAnimationFrame(pinTop);
    window.addEventListener("load", pinTop);
    setTimeout(pinTop, 80);
    setTimeout(pinTop, 400);
  }
  document.addEventListener("click", function (event) {
    var node = event.target;
    var link = node && node.closest ? node.closest("a.download-jump") : null;
    if (!link || link.getAttribute("href") !== "#downloads") return;
    event.preventDefault();
    var target = document.getElementById("downloads");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    try { sessionStorage.setItem(JUMP, "1"); } catch (err) {}
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }, true);

  if (window.__topoflatContact) return;
  window.__topoflatContact = true;

  var copy = {
    ar: { title: "تواصل معنا", email: "البريد الإلكتروني", message: "الرسالة", send: "إرسال", cancel: "إلغاء", sent: "تم ارسال الايميل بشكل صحيح", fail: "تعذر إرسال الرسالة. حاول مرة أخرى.", close: "إغلاق", attach: "إرفاق صورة", remove: "إزالة الصورة" },
    en: { title: "Contact us", email: "Email", message: "Message", send: "Send", cancel: "Cancel", sent: "The email was sent successfully", fail: "The message could not be sent. Try again.", close: "Close", attach: "Attach an image", remove: "Remove image" },
    fr: { title: "Nous contacter", email: "E-mail", message: "Message", send: "Envoyer", cancel: "Annuler", sent: "L’e-mail a bien été envoyé", fail: "Le message n’a pas pu être envoyé. Réessayez.", close: "Fermer", attach: "Joindre une image", remove: "Retirer l’image" },
    de: { title: "Kontakt", email: "E-Mail", message: "Nachricht", send: "Senden", cancel: "Abbrechen", sent: "Die E-Mail wurde erfolgreich gesendet", fail: "Die Nachricht konnte nicht gesendet werden. Bitte erneut versuchen.", close: "Schließen", attach: "Bild anhängen", remove: "Bild entfernen" },
    it: { title: "Contattaci", email: "E-mail", message: "Messaggio", send: "Invia", cancel: "Annulla", sent: "L’e-mail è stata inviata correttamente", fail: "Il messaggio non è stato inviato. Riprova.", close: "Chiudi", attach: "Allega un’immagine", remove: "Rimuovi immagine" },
    es: { title: "Contacto", email: "Correo electrónico", message: "Mensaje", send: "Enviar", cancel: "Cancelar", sent: "El correo se envió correctamente", fail: "No se pudo enviar el mensaje. Inténtalo de nuevo.", close: "Cerrar", attach: "Adjuntar una imagen", remove: "Quitar imagen" },
  };

  function pack() {
    var id = document.documentElement.lang || "en";
    return copy[id] || copy.en;
  }

  var style = document.createElement("style");
  style.textContent = ".contact-form{display:grid;gap:.85rem}.contact-form label{display:grid;gap:.35rem;color:var(--color-muted);font-size:.85rem}.contact-form input,.contact-form textarea{width:100%;border:1px solid var(--color-line);border-radius:.75rem;background:color-mix(in srgb,var(--color-surface) 82%,transparent);color:var(--color-paper);font:inherit;font-size:.95rem;padding:.7rem .8rem;resize:vertical}.contact-actions{display:flex;align-items:center;gap:.6rem}.contact-send,.contact-cancel,.contact-attach{height:2.6rem;min-width:6.5rem;padding:0 1.1rem;border-radius:999px;font:inherit;font-size:.9rem}.contact-send{border:0;background:var(--color-paper);color:var(--color-bg)}.contact-send:disabled{opacity:.38;cursor:default}.contact-cancel{border:1px solid var(--color-line);background:transparent;color:var(--color-paper)}.contact-attach{min-width:2.6rem;width:2.6rem;margin-inline-start:auto;padding:0;display:grid;place-items:center;border:1px solid var(--color-line);background:transparent;color:var(--color-paper)}.contact-sheet[dir=rtl] .contact-attach{order:-1;margin-inline-start:0}.contact-attach svg{width:1.15rem;height:1.15rem;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.contact-attach:disabled{opacity:.38;cursor:default}.contact-file{display:none}.contact-drop.is-over textarea{outline:1px dashed color-mix(in srgb,var(--color-paper) 70%,transparent);outline-offset:2px}.contact-photos{display:flex;flex-wrap:wrap;gap:.45rem}.contact-photo{position:relative;width:4.2rem;height:4.2rem;border:1px solid var(--color-line);border-radius:.65rem;overflow:hidden}.contact-photo img{width:100%;height:100%;object-fit:cover;display:block}.contact-photo button{position:absolute;top:.15rem;inset-inline-end:.15rem;width:1.15rem;height:1.15rem;border:0;border-radius:999px;background:rgb(0 0 0 / 62%);color:#fff;font:inherit;font-size:.8rem;line-height:1;padding:0}.contact-error{margin:0;color:#e07a72;font-size:.85rem}.sent-toast{position:fixed;top:1.25rem;left:50%;z-index:90;display:flex;align-items:center;gap:.7rem;width:min(32rem,calc(100% - 2rem));padding:.9rem 1rem;padding-inline-end:2.7rem;border:1px solid color-mix(in srgb,#3dbe78 55%,var(--color-line));border-radius:.95rem;background:color-mix(in srgb,var(--color-bg) 90%,#143024);color:var(--color-paper);box-shadow:0 16px 40px rgb(0 0 0 / 38%);transform:translateX(-50%)}.sent-check{display:grid;place-items:center;flex:none;width:1.45rem;height:1.45rem;border-radius:999px;background:#1f8a4c;color:#fff;font-size:.9rem;font-weight:700}.sent-toast p{margin:0;flex:1;font-size:.95rem;line-height:1.45}.sent-toast button{position:absolute;top:.45rem;inset-inline-end:.45rem;width:1.7rem;height:1.7rem;border:0;border-radius:999px;background:transparent;color:var(--color-paper);font:inherit;font-size:1.05rem}";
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

  function shrinkImage(file) {
    return new Promise(function (resolve) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var max = 1600;
        var scale = Math.min(1, max / Math.max(img.width, img.height));
        var canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        canvas.toBlob(function (blob) {
          if (!blob) { resolve(file); return; }
          var name = (file.name || "photo").replace(/\.\w+$/, "") + ".jpg";
          resolve(new File([blob], name, { type: "image/jpeg" }));
        }, "image/jpeg", 0.82);
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        resolve(file);
      };
      img.src = url;
    });
  }

  function postText(email, message) {
    return fetch("https://formsubmit.co/ajax/topoflat.pro@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        email: email,
        message: message,
        _replyto: email,
        _subject: "TopoFlat \u2014 Contact",
        _captcha: "false",
        _template: "box",
      }),
    }).then(function (response) {
      return response.json().catch(function () { return null; }).then(function (data) {
        var note = String((data && data.message) || "").toLowerCase();
        var success = data && data.success;
        if (!response.ok || success === "false" || success === false || note.indexOf("activat") !== -1 || note.indexOf("rate limit") !== -1) {
          throw new Error("send failed");
        }
      });
    });
  }

  function hostImages(files) {
    return Promise.all(files.map(function (file) {
      var body = new FormData();
      body.append("file", file, file.name);
      return fetch("https://tmpfiles.org/api/v1/upload", { method: "POST", body: body })
        .then(function (response) { return response.json(); })
        .then(function (data) {
          var url = data && data.data && data.data.url ? data.data.url : "";
          return url.replace("https://tmpfiles.org/", "https://tmpfiles.org/dl/");
        })
        .catch(function () { return ""; });
    })).then(function (urls) {
      return urls.filter(function (url) { return url.indexOf("https://") === 0; });
    });
  }

  function postFiles(email, message, files) {
    var body = new FormData();
    body.append("email", email);
    body.append("message", message);
    body.append("_replyto", email);
    body.append("_subject", "TopoFlat \u2014 Contact");
    body.append("_captcha", "false");
    body.append("_template", "box");
    body.append("_next", "https://topoflat.com/favicon.png?contact=sent");
    files.forEach(function (file) { body.append("attachment[]", file, file.name); });
    return fetch("https://formsubmit.co/topoflat.pro@gmail.com", {
      method: "POST",
      headers: { Accept: "text/html, application/json" },
      body: body,
    }).then(function (response) {
      return response.text().then(function (text) {
        var note = String(text || "").toLowerCase();
        var redirected = String(response.url || "").indexOf("contact=sent") !== -1;
        var bad = !response.ok || note.indexOf("rate limit") !== -1 || note.indexOf("activat") !== -1 || note.indexOf("web server") !== -1 || note.indexOf("easy form endpoints") !== -1 || note.indexOf('"success":"false"') !== -1 || note.indexOf('"success": false') !== -1;
        if (redirected && response.ok) return;
        if (bad || (note.indexOf("thank") === -1 && note.indexOf("submission") === -1)) throw new Error("send failed");
      });
    });
  }

  function deliver(email, message, files) {
    if (!files.length) return postText(email, message);
    return postFiles(email, message, files).catch(function () {
      return hostImages(files).then(function (urls) {
        var extra = urls.length ? "\n\nImages:\n" + urls.join("\n") : "";
        return postText(email, message + extra);
      });
    });
  }

  function openModal() {
    if (document.querySelector(".contact-sheet")) return;
    var text = pack();
    var photos = [];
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
      '<label class="contact-drop"><span class="js-message-label"></span><textarea rows="6"></textarea><span class="contact-photos"></span></label>' +
      '<div class="contact-actions"><button type="submit" class="contact-send" disabled></button><button type="button" class="contact-cancel"></button><button type="button" class="contact-attach"></button><input class="contact-file" type="file" accept="image/*" multiple></div>' +
      '<p class="contact-error" hidden></p></form>';
    sheet.querySelector("h2").textContent = text.title;
    sheet.querySelector(".info-close").textContent = "\u00d7";
    sheet.querySelector(".info-close").setAttribute("aria-label", text.close);
    sheet.querySelector(".js-email-label").textContent = text.email;
    sheet.querySelector(".js-message-label").textContent = text.message;
    var email = sheet.querySelector("input[type=email]");
    var message = sheet.querySelector("textarea");
    var drop = sheet.querySelector(".contact-drop");
    var gallery = sheet.querySelector(".contact-photos");
    var send = sheet.querySelector(".contact-send");
    var cancel = sheet.querySelector(".contact-cancel");
    var attach = sheet.querySelector(".contact-attach");
    var picker = sheet.querySelector(".contact-file");
    var error = sheet.querySelector(".contact-error");
    send.textContent = text.send;
    cancel.textContent = text.cancel;
    error.textContent = text.fail;
    attach.setAttribute("aria-label", text.attach);
    attach.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="14" rx="2"></rect><circle cx="8.5" cy="10" r="1.3"></circle><path d="M20.5 16.2 15.2 11l-8.2 8"></path></svg>';

    function refresh() {
      send.disabled = !(validEmail(email.value) && message.value.trim().length > 0) || send.dataset.busy === "1";
      attach.disabled = photos.length >= 3;
    }
    function renderPhotos() {
      gallery.textContent = "";
      photos.forEach(function (photo, index) {
        var item = document.createElement("span");
        item.className = "contact-photo";
        var img = document.createElement("img");
        img.src = photo.url;
        img.alt = "";
        var remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "\u00d7";
        remove.setAttribute("aria-label", text.remove);
        remove.addEventListener("click", function () {
          URL.revokeObjectURL(photos[index].url);
          photos.splice(index, 1);
          renderPhotos();
          refresh();
        });
        item.appendChild(img);
        item.appendChild(remove);
        gallery.appendChild(item);
      });
    }
    function addFiles(list) {
      Array.prototype.forEach.call(list, function (file) {
        if (photos.length >= 3 || !file || file.type.indexOf("image/") !== 0) return;
        photos.push({ file: file, url: URL.createObjectURL(file) });
      });
      renderPhotos();
      refresh();
    }
    function clearPhotos() {
      photos.forEach(function (photo) { URL.revokeObjectURL(photo.url); });
      photos.length = 0;
      renderPhotos();
    }
    email.addEventListener("input", refresh);
    message.addEventListener("input", refresh);
    attach.addEventListener("click", function () { picker.click(); });
    picker.addEventListener("change", function () {
      addFiles(picker.files);
      picker.value = "";
    });
    drop.addEventListener("dragover", function (event) {
      event.preventDefault();
      drop.classList.add("is-over");
    });
    drop.addEventListener("dragleave", function (event) {
      if (!drop.contains(event.relatedTarget)) drop.classList.remove("is-over");
    });
    drop.addEventListener("drop", function (event) {
      event.preventDefault();
      drop.classList.remove("is-over");
      if (event.dataTransfer) addFiles(event.dataTransfer.files);
    });

    function close() {
      clearPhotos();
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
      Promise.all(photos.map(function (photo) { return shrinkImage(photo.file); })).then(function (files) {
        return deliver(email.value.trim(), message.value.trim(), files);
      }).then(function () {
        email.value = "";
        message.value = "";
        close();
        showToast(text);
      }).catch(function () {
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
