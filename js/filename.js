// Công cụ tạo tên file chuẩn
(function () {
  var ids = ["f-mssv", "f-name", "f-lop", "f-tuan", "f-bc", "f-cau", "f-ky"];
  var el = {};
  ids.forEach(function (id) { el[id] = document.getElementById(id); });
  var out = document.getElementById("out");
  function noAccent(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D"); }
  function camel(name) {
    return noAccent(name).trim().split(/\s+/).filter(Boolean)
      .map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); })
      .join("").replace(/[^A-Za-z0-9]/g, "");
  }
  function val(id, ph) { var v = el[id].value.trim(); return v || ph; }
  function render() {
    var mssv = val("f-mssv", "2026188888").replace(/\s/g, "");
    var name = camel(el["f-name"].value) || "PhungThanhDo";
    var lop = val("f-lop", "123456").replace(/\s/g, "");
    var tuan = String(parseInt(val("f-tuan", "8").replace(/\D/g, ""), 10) || 8);
    var bc = val("f-bc", "1").replace(/\D/g, "") || "1";
    bc = bc.length < 2 ? ("0" + bc) : bc;
    var cau = val("f-cau", "1.2.1").replace(/[^0-9.]/g, "") || "1.2.1";
    var ky = val("f-ky", "20261").replace(/\D/g, "") || "20261";
    var core = mssv + "_" + name + "_IT1140_" + ky + "_" + lop + "_Tuan" + tuan;
    var base = core + "_BTH" + bc;
    var names = [["pdf", base + ".pdf"], ["doc", base + ".docx"], ["zip", base + ".zip"], ["py", "Bai" + cau + "_" + core + ".py"]];
    out.innerHTML = "";
    names.forEach(function (pair) {
      var n = pair[1];
      var row = document.createElement("div"); row.className = "row";
      var ic = document.createElement("span"); ic.className = "ficon " + pair[0]; ic.textContent = pair[0] === "doc" ? "DOC" : pair[0].toUpperCase();
      var t = document.createElement("span"); t.className = "mono"; t.textContent = n;
      var cp = document.createElement("button"); cp.type = "button"; cp.className = "row-copy"; cp.textContent = "Sao chép";
      cp.setAttribute("aria-label", "Sao chép tên file");
      row.appendChild(ic); row.appendChild(t); row.appendChild(cp); out.appendChild(row);
    });
  }
  // Chặn sao chép/cắt tên file đã tạo (chỉ trong #out, ô nhập vẫn dùng bình thường)
  function inOut(e) { var n = e.target; if (n && n.nodeType !== 1) n = n.parentNode; return !!(n && out.contains(n)); }
  ["copy", "cut", "contextmenu", "selectstart", "dragstart"].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (inOut(e)) { e.preventDefault(); return; }
      if (type === "copy" || type === "cut") {
        var sel = window.getSelection();
        if (sel && sel.rangeCount && sel.containsNode(out, true) && !(document.activeElement && /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))) e.preventDefault();
      }
    });
  });
  // Nút "Sao chép": không chép tên file thật, chỉ chép dòng chữ đùa để nhắc tự gõ tên
  var JOKE = "tugodihehehe";
  function fallbackCopy(text) {
    var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.focus(); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }
  out.addEventListener("click", function (e) {
    var b = e.target.closest(".row-copy"); if (!b) return;
    var done = function () { b.textContent = "Đã sao chép"; b.classList.add("done"); setTimeout(function () { b.textContent = "Sao chép"; b.classList.remove("done"); }, 1500); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(JOKE).then(done, function () { fallbackCopy(JOKE); done(); });
    else { fallbackCopy(JOKE); done(); }
  });
  ids.forEach(function (id) { el[id].addEventListener("input", render); });
  render();

  // Khóa công cụ vào chiều thứ 2 hằng tuần, 12:00–18:00 giờ Việt Nam (UTC+7),
  // tính theo giờ VN dù máy người xem đặt múi giờ nào. Trang /admin/ không bị khóa.
  var gen = out.closest(".gen");
  var fields = gen.querySelector(".gen-fields");
  var head = gen.querySelector(".gen-head span");
  var headText = head ? head.textContent : "";
  var note = document.createElement("p"); note.className = "gen-locked"; note.hidden = true;
  note.innerHTML = "Công cụ tạo tên file <b>tạm khóa vào chiều thứ 2 (12:00–18:00)</b>. Hãy tự đặt tên theo quy tắc và ví dụ ở trên.";
  gen.querySelector(".gen-body").insertBefore(note, fields);
  var isAdmin = /\/admin(\/|$)/.test(location.pathname);
  function lockedNow() {
    if (isAdmin) return false;
    var vn = new Date(Date.now() + 7 * 3600 * 1000); // đọc bằng getUTC* = giờ VN
    var h = vn.getUTCHours();
    return vn.getUTCDay() === 1 && h >= 12 && h < 18;
  }
  var wasLocked = null;
  function applyLock() {
    var lk = lockedNow();
    if (lk === wasLocked) return;
    wasLocked = lk;
    gen.classList.toggle("is-locked", lk);
    fields.hidden = lk; out.hidden = lk; note.hidden = !lk;
    if (head) head.textContent = lk ? "Tạm khóa đến 18:00 hôm nay." : headText;
    if (lk) { ids.forEach(function (id) { el[id].value = ""; }); out.innerHTML = ""; }
    else render();
  }
  applyLock();
  setInterval(applyLock, 30000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) applyLock(); });
})();
