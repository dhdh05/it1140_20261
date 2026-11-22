/* Tab Đánh giá: dựng dashboard từ window.DANH_GIA (js/danh-gia/data.js). Địa chỉ #danh-gia/BTH02 mở thẳng một buổi. */
document.addEventListener("partials:ready", function () {
  var $ = function (id) { return document.getElementById(id); };
  var D = window.DANH_GIA;
  if (!$("dg-body") || !D) return;
  var ALL = ["BTH01", "BTH02", "BTH03", "BTH04"];
  var BUCKET = ["Dưới 5", "5 – dưới 7", "7 – dưới 8,5", "8,5 – dưới 9,5", "Từ 9,5"];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
  // Mã lớp chỉ giữ số đầu và số cuối.
  var TEN = { "1": "7xxxx2", "2": "7xxxx7", "3": "7xxxx2", "4": "7xxxx7" };
  function ten(l) { return TEN[l] || "Lớp " + l; }
  function num(x) { return String(x).replace(".", ","); }
  $("dg-date").textContent = D.cap_nhat;

  function render(bth) {
    $("dg-pick").innerHTML = ALL.map(function (b) {
      var has = !!D.bth[b];
      return '<button type="button" role="tab" data-b="' + b + '" aria-selected="' + (b === bth) + '"' + (has ? "" : " disabled") + "><b>" + b + "</b><span>" +
        (has ? Object.keys(D.bth[b]).length + " lớp đã chấm" : "Chưa chấm") + "</span></button>";
    }).join("");
    var L = D.bth[bth], lops = Object.keys(L).sort();
    var sum = function (f) { return lops.reduce(function (a, l) { return a + f(L[l]); }, 0); };
    var siSo = sum(function (x) { return x.si_so; }), nop = sum(function (x) { return x.da_nop; });
    var tb = sum(function (x) { return x.tb * x.da_nop; }) / nop, dat = sum(function (x) { return x.dat; });
    var muon = sum(function (x) { return x.muon; }), cong = sum(function (x) { return x.cong; });
    var h = '<div class="dg-kpi">' +
      kpi("Đã nộp", nop + "<small>/" + siSo + "</small>", pct(nop, siSo) + "% sinh viên " + lops.length + " lớp") +
      kpi("Điểm trung bình", num(tb.toFixed(2)), "trên các bài đã nộp") +
      kpi("Đạt từ 8,5", pct(dat, nop) + "%", dat + " bài không bị trừ điểm") +
      kpi("Có bài tự luyện", pct(cong, nop) + "%", cong + " bài được cộng điểm") + "</div>";
    // lỗi gộp 4 lớp
    var loi = D.loai.map(function (c) { var n = sum(function (x) { return x.loi[c.id] || 0; }); return { c: c, n: n, p: pct(n, nop) }; })
      .filter(function (x) { return x.n > 0; }).sort(function (a, b) { return b.n - a.n; });
    var max = loi.length ? loi[0].p : 1;
    h += '<section class="dg-card"><h3>Lỗi hay gặp nhất</h3><p class="dg-sub">Tỷ lệ bài nộp mắc lỗi, gộp ' + lops.length + " lớp (" + nop + " bài). Một bài có thể mắc nhiều lỗi.</p>" +
      '<ol class="dg-bars">' + loi.map(function (x, i) {
        return '<li title="' + esc(x.c.ten) + ": " + x.n + "/" + nop + ' bài"><div class="dg-bl"><b>' + esc(x.c.ten) + "</b>" + (i < 3 ? '<span class="dg-tip">' + esc(x.c.tip) + "</span>" : "") +
          '</div><div class="dg-track"><i style="width:' + Math.max(2, x.p * 100 / max) + '%"></i></div><span class="dg-v">' + x.p + "%<small>" + x.n + " bài</small></span></li>";
      }).join("") + "</ol></section>";
    // bảng nhiệt theo lớp
    h += '<section class="dg-card"><h3>Theo từng lớp</h3><p class="dg-sub">% bài nộp của lớp mắc lỗi. Ô càng đậm, lỗi càng phổ biến ở lớp đó.</p><div class="dg-scroll"><table class="dg-heat"><thead><tr><th scope="col">Lỗi</th>' +
      lops.map(function (l) { return '<th scope="col">' + ten(l) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      loi.map(function (x) {
        return '<tr><th scope="row">' + esc(x.c.ten) + "</th>" + lops.map(function (l) {
          var n = L[l].loi[x.c.id] || 0, p = pct(n, L[l].da_nop), lv = p === 0 ? 0 : p < 10 ? 1 : p < 25 ? 2 : p < 50 ? 3 : 4;
          return '<td class="h' + lv + '" title="' + ten(l) + ": " + n + "/" + L[l].da_nop + ' bài">' + (n ? p + "%" : "–") + "</td>";
        }).join("") + "</tr>";
      }).join("") +
      '<tr class="dg-tot"><th scope="row">Đã nộp / sĩ số</th>' + lops.map(function (l) { return "<td>" + L[l].da_nop + "/" + L[l].si_so + "</td>"; }).join("") + "</tr>" +
      '<tr class="dg-tot"><th scope="row">Điểm trung bình</th>' + lops.map(function (l) { return "<td>" + num(L[l].tb.toFixed(2)) + "</td>"; }).join("") + "</tr>" +
      "</tbody></table></div></section>";
    // phân bố điểm
    var hist = BUCKET.map(function (_, i) { return sum(function (x) { return x.hist[i]; }); }), hm = Math.max.apply(null, hist);
    h += '<section class="dg-card"><h3>Phân bố điểm</h3><p class="dg-sub">Số bài theo khoảng điểm, gộp ' + lops.length + ' lớp.</p><div class="dg-hist">' +
      hist.map(function (n, i) {
        return '<div class="dg-col" title="' + BUCKET[i] + ": " + n + ' bài"><span class="dg-n">' + n + '</span><div class="dg-bar"><i style="height:' + Math.max(2, n * 100 / hm) + '%"></i></div><span class="dg-x">' + BUCKET[i] + "</span></div>";
      }).join("") + "</div></section>";
    h += '<p class="dg-note">Cách tránh từng lỗi xem ở tab <b>Nộp báo cáo</b>, mục Tiêu chí chấm điểm.</p>';
    $("dg-body").innerHTML = h;
  }
  function kpi(t, v, s) { return '<div class="dg-k"><span>' + t + "</span><b>" + v + "</b><small>" + s + "</small></div>"; }

  $("dg-pick").addEventListener("click", function (e) {
    var t = e.target.closest("[data-b]"); if (!t || t.disabled) return;
    render(t.dataset.b);
    try { history.replaceState(null, "", location.pathname + location.search + "#danh-gia/" + t.dataset.b); } catch (er) {}
  });
  var have = ALL.filter(function (b) { return D.bth[b]; });
  var start = (location.hash.match(/^#danh-gia\/(BTH0\d)/) || [])[1];
  render(D.bth[start] ? start : have[have.length - 1]);
});
