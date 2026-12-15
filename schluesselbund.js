/* =====================================================================
   Schlüsselbund für alle Lese-Apps unter lesecoach.github.io
   (LeseFuchs, Lese-Tandem, Genau lesen, KICO – dieselbe Datei in jeder App)

   1. Schlüsselbund: Alle Apps unter derselben Adresse teilen sich in Safari den Browser-Speicher.
      „Für alle Lese-Apps speichern“ legt die Schlüssel dort ab, „Aus dem Schlüsselbund übernehmen“ holt sie.
   2. Schlüssel-Paket: Apps auf dem Home-Bildschirm haben auf dem iPad jeweils einen eigenen Speicher.
      Dafür gibt es ein mit Passwort verschlüsseltes Paket (AES-GCM, Schlüssel aus PBKDF2), das man kopiert
      und in der anderen App wieder einfügt. Ohne Passwort ist das Paket nicht lesbar.

   Die Schlüssel verlassen das Gerät dabei nicht; nichts wird an einen Server geschickt.
   ===================================================================== */
(function () {
  "use strict";
  var STORE = "lesecoach.schluesselbund";
  var PREFIX = "LESECOACH-SCHLUESSEL-1:";
  var LABELS = { azureKey: "Azure", azureRegion: "Azure-Region", elKey: "ElevenLabs", aiKey: "Anthropic (Claude)", geminiKey: "Gemini", openaiKey: "OpenAI" };
  var ORDER = ["azureKey", "azureRegion", "elKey", "aiKey", "geminiKey", "openaiKey"];

  function readStore() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } }
  function writeStore(o) { try { o.updated = new Date().toISOString(); localStorage.setItem(STORE, JSON.stringify(o)); return true; } catch (e) { return false; } }

  function b64(bytes) { var s = ""; for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s); }
  function unb64(str) { var s = atob(str), out = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) out[i] = s.charCodeAt(i); return out; }
  async function deriveKey(pw, salt) {
    var base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", salt: salt, iterations: 200000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
  }
  async function encrypt(obj, pw) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    var key = await deriveKey(pw, salt);
    var ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, key, new TextEncoder().encode(JSON.stringify(obj))));
    var all = new Uint8Array(28 + ct.length); all.set(salt, 0); all.set(iv, 16); all.set(ct, 28);
    return PREFIX + b64(all);
  }
  async function decrypt(text, pw) {
    var t = String(text || "").replace(/\s+/g, "");
    var i = t.indexOf(PREFIX); if (i < 0) throw new Error("Das ist kein Schlüssel-Paket.");
    var all = unb64(t.slice(i + PREFIX.length));
    var key = await deriveKey(pw, all.slice(0, 16));
    try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: all.slice(16, 28) }, key, all.slice(28)))); }
    catch (e) { throw new Error("Das Passwort stimmt nicht."); }
  }

  function getVal(f) { return f && (typeof f.get === "function" ? f.get() : (f.value || "")).trim(); }
  function setVal(f, v) {
    if (!f || !v) return;
    if (typeof f.set === "function") return f.set(v);
    if (f.tagName === "SELECT" && ![].some.call(f.options, function (o) { return o.value === v; })) {
      var o = document.createElement("option"); o.value = v; o.textContent = v; f.appendChild(o);
    }
    f.value = v;
    f.dispatchEvent(new Event("input", { bubbles: true }));
    f.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function names(obj) { return ORDER.filter(function (k) { return k !== "azureRegion" && obj[k]; }).map(function (k) { return LABELS[k]; }); }

  /* fields: { azureKey: <input>, azureRegion: <input|select>, elKey, aiKey, geminiKey, openaiKey } – nur die, die die App kennt
     opts.saveHint: Satz, was danach zu tun ist (z. B. „Danach auf Speichern tippen.“) */
  function mount(container, fields, opts) {
    opts = opts || {};
    var css = "border:2px solid #eadfce;border-radius:14px;padding:12px 14px;margin:12px 0;background:#fffdf7;font-size:15px;line-height:1.4";
    var btn = "font:inherit;font-size:15px;padding:8px 12px;margin:4px 6px 4px 0;border-radius:10px;border:2px solid #d8cbb8;background:#fff;cursor:pointer";
    container.innerHTML =
      '<div style="' + css + '">' +
      '<div style="font-weight:700;font-size:17px;margin-bottom:4px">🔑 Schlüsselbund für alle Lese-Apps</div>' +
      '<div data-kb="state" style="font-size:14px;color:#666;margin-bottom:6px"></div>' +
      '<div><button type="button" data-kb="take" style="' + btn + '">Aus dem Schlüsselbund übernehmen</button>' +
      '<button type="button" data-kb="store" style="' + btn + '">Diese Schlüssel für alle Lese-Apps speichern</button></div>' +
      '<div><button type="button" data-kb="pack" style="' + btn + '">Schlüssel-Paket erstellen</button>' +
      '<button type="button" data-kb="unpack" style="' + btn + '">Schlüssel-Paket einfügen</button></div>' +
      '<div data-kb="area" style="display:none;margin-top:6px"><textarea data-kb="text" rows="3" style="width:100%;font-family:monospace;font-size:12px;border:2px solid #d8cbb8;border-radius:8px;padding:6px" placeholder="Schlüssel-Paket hier einfügen"></textarea>' +
      '<button type="button" data-kb="go" style="' + btn + '">Entschlüsseln und übernehmen</button></div>' +
      '<div data-kb="msg" style="font-size:14px;margin-top:4px" aria-live="polite"></div>' +
      '<div style="font-size:13px;color:#777;margin-top:6px">Der Schlüsselbund wirkt, wenn die Apps in <b>Safari</b> geöffnet sind. Apps auf dem <b>Home-Bildschirm</b> haben auf dem iPad je einen eigenen Speicher – dort das <b>Schlüssel-Paket</b> nutzen: in einer App erstellen, kopieren, in der anderen App einfügen. Das Paket ist mit einem Passwort verschlüsselt.</div>' +
      "</div>";
    var q = function (k) { return container.querySelector('[data-kb="' + k + '"]'); };
    var msg = function (t, ok) { q("msg").textContent = t; q("msg").style.color = ok === false ? "#c0392b" : "#2e7d32"; };
    var showState = function () {
      var st = readStore(), n = names(st);
      q("state").textContent = n.length ? "Im Schlüsselbund dieses Browsers: " + n.join(", ") + "." : "Der Schlüsselbund dieses Browsers ist noch leer.";
    };
    var current = function () { var o = {}; Object.keys(fields).forEach(function (k) { var v = getVal(fields[k]); if (v) o[k] = v; }); return o; };
    var apply = function (src) {
      var taken = [];
      Object.keys(fields).forEach(function (k) { if (src[k] && src[k] !== getVal(fields[k])) { setVal(fields[k], src[k]); if (k !== "azureRegion") taken.push(LABELS[k]); } });
      return taken;
    };
    var after = opts.saveHint ? " " + opts.saveHint : "";

    q("take").onclick = function () {
      var taken = apply(readStore());
      msg(taken.length ? "Übernommen: " + taken.join(", ") + "." + after : "Nichts Neues im Schlüsselbund für diese App.", taken.length ? true : false);
    };
    q("store").onclick = function () {
      var cur = current();
      if (!names(cur).length) { msg("In dieser App ist noch kein Schlüssel eingetragen.", false); return; }
      var st = readStore(); Object.keys(cur).forEach(function (k) { st[k] = cur[k]; });
      if (writeStore(st)) { msg("Gespeichert: " + names(cur).join(", ") + ". Andere Lese-Apps in Safari können sie jetzt übernehmen."); showState(); }
      else msg("Speichern nicht möglich.", false);
    };
    q("pack").onclick = async function () {
      var all = readStore(), cur = current(); Object.keys(cur).forEach(function (k) { all[k] = cur[k]; });
      delete all.updated;
      if (!names(all).length) { msg("Es gibt noch keine Schlüssel zum Einpacken.", false); return; }
      var pw = prompt("Passwort für das Schlüssel-Paket (mindestens 6 Zeichen). Du brauchst es beim Einfügen:");
      if (!pw) return;
      if (pw.length < 6) { msg("Das Passwort ist zu kurz (mindestens 6 Zeichen).", false); return; }
      if (prompt("Passwort zur Sicherheit noch einmal eingeben:") !== pw) { msg("Die Passwörter stimmen nicht überein.", false); return; }
      try {
        var text = await encrypt(all, pw);
        q("area").style.display = ""; q("go").style.display = "none"; q("text").value = text; q("text").select();
        var copied = false;
        try { await navigator.clipboard.writeText(text); copied = true; } catch (e) { try { copied = document.execCommand("copy"); } catch (e2) {} }
        msg((copied ? "Paket kopiert" : "Paket erstellt – bitte den Text oben markieren und kopieren") + " (enthält: " + names(all).join(", ") + "). In der anderen App „Schlüssel-Paket einfügen“ wählen.");
      } catch (e) { msg("Das Paket konnte nicht erstellt werden: " + e.message, false); }
    };
    q("unpack").onclick = async function () {
      q("area").style.display = ""; q("go").style.display = ""; q("text").value = "";
      try { var t = await navigator.clipboard.readText(); if (t && t.indexOf(PREFIX) >= 0) q("text").value = t; } catch (e) {}
      q("text").focus();
      msg("Paket einfügen, dann „Entschlüsseln und übernehmen“ tippen.");
    };
    q("go").onclick = async function () {
      var pw = prompt("Passwort des Schlüssel-Pakets:");
      if (!pw) return;
      try {
        var obj = await decrypt(q("text").value, pw);
        var st = readStore(); ORDER.forEach(function (k) { if (obj[k]) st[k] = obj[k]; }); writeStore(st);   // auch für andere Apps in diesem Speicher
        var taken = apply(obj);
        q("text").value = ""; q("area").style.display = "none"; showState();
        msg(taken.length ? "Übernommen: " + taken.join(", ") + "." + after : "Die Schlüssel aus dem Paket waren hier schon eingetragen.");
      } catch (e) { msg(e.message, false); }
    };
    showState();
  }

  window.LeseKeys = { mount: mount, read: readStore, encrypt: encrypt, decrypt: decrypt };
})();
