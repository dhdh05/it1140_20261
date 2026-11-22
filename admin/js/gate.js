// Khoá trang admin bằng mật khẩu. Code mẫu nằm trong code.enc.js ở dạng mã hoá (AES-GCM),
// mật khẩu đúng mới giải mã được. Mở khoá xong mới nạp nội dung trang (js/include.js).
(function () {
  var KEY = "it1140-admin-pw";
  var gate = document.getElementById("admin-gate");
  var form = document.getElementById("gate-form");
  var input = document.getElementById("gate-pw");
  var msg = document.getElementById("gate-msg");
  var E = window.GIAI_BAI_CODE_ENC;
  function b64(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function store(get, v) {
    try { return get ? sessionStorage.getItem(KEY) : sessionStorage.setItem(KEY, v); } catch (e) { return null; }
  }
  function unlock(pw) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveKey"]).then(function (base) {
      return crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64(E.salt), iterations: E.iter, hash: "SHA-256" },
        base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    }).then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(E.iv) }, key, b64(E.ct));
    }).then(function (buf) {
      window.GIAI_BAI_CODE = JSON.parse(new TextDecoder().decode(buf));
      store(false, pw);
      gate.remove();
      document.body.classList.remove("locked");
      var s = document.createElement("script");
      s.src = "js/include.js";
      document.body.appendChild(s);
    });
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    msg.textContent = "Đang kiểm tra…";
    unlock(input.value).catch(function () {
      msg.textContent = "Sai mật khẩu.";
      input.select();
    });
  });
  var saved = store(true);
  if (saved !== null) unlock(saved).catch(function () { input.focus(); });
  else input.focus();
})();
