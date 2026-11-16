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
    var lop = val("f-lop", "768072").replace(/\s/g, "");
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
      row.appendChild(ic); row.appendChild(t); out.appendChild(row);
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
  ids.forEach(function (id) { el[id].addEventListener("input", render); });
  render();
})();
