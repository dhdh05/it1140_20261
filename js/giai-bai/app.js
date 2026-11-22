/* Tab Giải bài thực hành: dựng giao diện từ window.GIAI_BAI (js/giai-bai/bth0x.js).
   Trang công khai chỉ có bước 1–5. Trang /admin/ nạp thêm window.GIAI_BAI_CODE nên hiện thêm bước 6 (code mẫu + test).
   Địa chỉ: #giai-bai/3.1 mở thẳng bài 3.1. */
document.addEventListener("partials:ready", function () {
  var $ = function (id) { return document.getElementById(id); };
  if (!$("gb-bai") || !window.GIAI_BAI) return;
  var DATA = window.GIAI_BAI.slice().sort(function (a, b) { return a.buoi - b.buoi; });
  var CODE = window.GIAI_BAI_CODE || null;
  var ALL = [];
  DATA.forEach(function (d) { d.bai.forEach(function (b) { b.buoi = d.buoi; ALL.push(b); }); });
  var KEY = "it1140-gb-bai";
  var svgCache = {};

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // `x` trong chữ thường -> <code>x</code>; còn lại để nguyên
  function rich(s) { return esc(s); }

  var KW = ["CHƯƠNG TRÌNH CHÍNH", "BẮT ĐẦU", "KẾT THÚC", "NGƯỢC LẠI NẾU", "NGƯỢC LẠI", "TRONG KHI", "VỚI MỖI", "TRẢ VỀ", "NẾU", "THÌ", "LÀM", "LẶP", "TRONG", "HÀM", "THỬ", "VỚI", "VÀ", "HOẶC"];
  var KWRE = new RegExp("(" + KW.join("|") + ")(?![\\p{L}])", "gu");
  function pseudo(s) {
    return esc(s).split("\n").map(function (line) {
      var m = line.match(/^(.*?)(\s{2,}\(.*\))$/);
      var body = m ? m[1] : line, cm = m ? '<span class="pc">' + m[2] + "</span>" : "";
      return body.replace(KWRE, '<b class="pk">$1</b>') + cm;
    }).join("\n");
  }
  var PYK = /\b(def|return|if|elif|else|for|while|in|not|and|or|import|from|as|with|try|except|True|False|None|continue|break|lambda|pass)\b/;
  var PYB = /\b(print|input|int|float|str|len|range|sum|max|min|list|map|open|sorted|set|abs)\b(?=\()/;
  function py(code) {
    var re = /(#[^\n]*)|(f?"(?:[^"\\\n]|\\.)*"|f?'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;
    var out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      var t = m[0], e = esc(t);
      if (m[1]) out += '<span class="c-cm">' + e + "</span>";
      else if (m[2]) out += '<span class="c-st">' + e + "</span>";
      else if (m[3]) out += '<span class="c-nu">' + e + "</span>";
      else if (PYK.test(t) && t.match(PYK)[0] === t) out += '<span class="c-kw">' + e + "</span>";
      else if (code.charAt(m.index + t.length) === "(" && PYB.test(t + "(")) out += '<span class="c-bi">' + e + "</span>";
      else out += e;
      last = m.index + t.length;
    }
    return out + esc(code.slice(last));
  }

  function renderBuoi(cur) {
    $("gb-buoi").innerHTML = DATA.map(function (d) {
      var on = d.buoi === cur.buoi;
      return '<button type="button" role="tab" aria-selected="' + on + '" data-b="' + d.buoi + '"><b>Buổi ' + d.buoi + "</b><span>" + esc(d.chu_de) + "</span></button>";
    }).join("");
    var d = DATA.filter(function (x) { return x.buoi === cur.buoi; })[0];
    var tren = d.bai.filter(function (b) { return !b.tu_luyen; }), tl = d.bai.filter(function (b) { return b.tu_luyen; });
    function chips(list) {
      return list.map(function (b) {
        return '<button type="button" class="gb-chip" data-id="' + b.id + '" aria-current="' + (b.id === cur.id) + '"><span class="mono">' + b.id + "</span>" + esc(b.ten) + "</button>";
      }).join("");
    }
    $("gb-list").innerHTML = '<div class="gb-grp"><span class="gb-lbl">Trên lớp</span><div class="gb-chips">' + chips(tren) + "</div></div>" +
      '<div class="gb-grp"><span class="gb-lbl">Tự luyện</span><div class="gb-chips">' + chips(tl) + "</div></div>";
  }

  // Mỗi bước là một ô kiểu Jupyter notebook: In [n]: bên trái, nội dung bên phải
  function step(n, title, body, cls) {
    return '<section class="nb-cell gb-step' + (cls ? " " + cls : "") + '" id="gb-s' + n + '"><div class="nb-p" aria-hidden="true">In&nbsp;[' + n + ']:</div><div class="nb-in"><h3><span class="nb-hash">##</span> ' + title + "</h3>" + body + "</div></section>";
  }
  function ul(list) { return '<ul class="gb-ul">' + list.map(function (x) { return "<li>" + rich(x) + "</li>"; }).join("") + "</ul>"; }
  function box(label, text) { return '<div class="gb-io"><span>' + label + "</span><pre>" + esc(text) + "</pre></div>"; }

  function renderBai(b) {
    var h = '<div class="nb-bar"><span class="nb-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="nb-file">Bai' + b.id + '.ipynb</span><span class="nb-menu" aria-hidden="true">File · Edit · View · Run</span><span class="nb-k">Python 3 <i aria-hidden="true"></i></span></div>';
    h += '<header class="gb-head nb-md"><div class="gb-kick"><span class="mono">Bài ' + b.id + "</span><span>" + esc(b.chu_de) + "</span>" +
      (b.tu_luyen ? '<span class="gb-tag">Tự luyện</span>' : '<span class="gb-tag on">Trên lớp</span>') + "</div><h3>" + esc(b.ten) + "</h3></header>";
    h += '<nav class="gb-jump" aria-label="Các bước">' + ["Đọc đề", "Input / Output", "Sơ đồ khối", "Mã giả", "Hàm sử dụng"].concat(CODE ? ["Code mẫu"] : [])
      .map(function (t, i) { return '<a href="' + location.pathname + '#gb-s' + (i + 1) + '" data-jump="gb-s' + (i + 1) + '"><b>' + (i + 1) + "</b>" + t + "</a>"; }).join("") + "</nav>";
    var s = '<div class="nb-cells">';
    s += step(1, "Đọc đề", '<blockquote class="gb-de">' + rich(b.de) + "</blockquote>" +
      (b.ghi_chu ? '<p class="note">' + rich(b.ghi_chu) + "</p>" : "") + '<h4>Ý tưởng giải</h4>' + ul(b.y_tuong));
    var io = '<div class="gb-iog"><div class="gb-card"><h4>Input</h4>' + ul(b.input) + '</div><div class="gb-card"><h4>Output</h4>' + ul(b.output) + "</div></div>";
    if (b.vi_du) {
      io += '<h4>Ví dụ</h4><div class="gb-ex">' + box("Input", b.vi_du.inp) + '<span class="gb-arrow" aria-hidden="true">→</span>' + box("Output", b.vi_du.out) + "</div>";
      if (b.vi_du.giai && b.vi_du.giai.length) io += '<div class="gb-trace">' + b.vi_du.giai.map(function (x) { return "<div>" + esc(x) + "</div>"; }).join("") + "</div>";
    }
    if (b.ket_qua) io += '<h4>Kết quả mong đợi</h4><figure class="gb-kq"><img src="' + b.anh + '" alt="' + esc(b.ket_qua) + '" loading="lazy"><figcaption>' + esc(b.ket_qua) + "</figcaption></figure>";
    s += step(2, "Xác định Input / Output", io);
    s += step(3, "Sơ đồ khối", '<div class="gb-legend"><span class="lg-t">Bắt đầu / Kết thúc</span><span class="lg-io">Nhập / Xuất</span><span class="lg-p">Xử lý</span><span class="lg-d">Điều kiện</span><span class="lg-s">Nhóm lệnh / gọi hàm</span></div>' +
      '<div class="gb-flow" id="gb-flow"><p class="gb-load">Đang tải sơ đồ…</p></div>' + (b.flow_notes && b.flow_notes.length ? ul(b.flow_notes) : ""));
    s += step(4, "Mã giả", '<div class="editor gb-pseudo"><pre>' + pseudo(b.ma_gia) + "</pre></div>");
    s += step(5, "Hàm / cú pháp sử dụng", '<div class="gb-fn" role="table"><div class="gb-fn-h" role="row"><span role="columnheader">Hàm / cú pháp</span><span role="columnheader">Dùng để</span></div>' +
      b.ham.map(function (r) { return '<div role="row"><span role="cell"><code>' + esc(r[0]) + '</code></span><span role="cell">' + esc(r[1]) + "</span></div>"; }).join("") + "</div>");
    var c = CODE && CODE[b.id];
    if (c) {
      var t = '<div class="editor gb-code"><div class="term-bar"><span>' + esc(c.file) + '</span><button type="button" class="gb-copy" data-copy="code">Copy code</button></div><pre>' + py(c.code) + "</pre></div>";
      if (c.tests && c.tests.length) {
        t += '<h4>Test case (' + c.tests.length + ")</h4><div class=\"gb-tests\"><div class=\"gb-tr gb-th\"><span>#</span><span>Input</span><span>Output</span></div>" + c.tests.map(function (x, i) {
          var inp = "";
          Object.keys(x.files || {}).forEach(function (f) { inp += "[" + f + "]\n" + x.files[f]; });
          if (!Object.keys(x.files || {}).length && b.buoi === "4" && !x.stdin) inp = "(không có tệp)\n";
          if (x.stdin) inp += (inp ? "[bàn phím]\n" : "") + x.stdin;
          var out = x.out;
          if (x.show) out += "--- " + x.show + (x.fout === null ? ": không được tạo ---" : " ---\n" + x.fout);
          return '<div class="gb-tr"><span>' + (i + 1) + "</span><pre>" + esc(inp.replace(/\n$/, "")) + "</pre><pre>" + esc(out.replace(/\n$/, "")) + "</pre></div>";
        }).join("") + "</div>";
      } else if (b.anh) {
        t += '<p class="gb-small">Bài vẽ hình không có test tự động: chạy code, đối chiếu với hình ở bước 2.</p>';
      }
      if (c.luu_y) t += '<p class="note"><b>Lưu ý:</b> ' + esc(c.luu_y) + "</p>";
      s += step(6, "Code mẫu và kiểm thử", t, "gb-admin");
    }
    s += "</div>";
    var i = ALL.indexOf(b), prev = ALL[i - 1], next = ALL[i + 1];
    var foot = '<div class="gb-foot">' + (CODE ? "" : '<p class="gb-tip"><b>Bước tiếp theo:</b> tự viết code từ mã giả, chạy thử với ví dụ ở bước 2 và với dữ liệu đặc biệt (rỗng, một phần tử, trùng nhau).</p>') +
      '<div class="gb-nav">' + (prev ? '<button type="button" data-id="' + prev.id + '">← Bài ' + prev.id + "</button>" : "<span></span>") +
      (next ? '<button type="button" data-id="' + next.id + '">Bài ' + next.id + " →</button>" : "") + "</div></div>";
    $("gb-bai").innerHTML = '<div class="nb">' + h + s + "</div>" + foot;
    loadFlow(b);
    if (c) $("gb-bai").querySelector('[data-copy="code"]').addEventListener("click", function (e) {
      var btn = e.currentTarget;
      var done = function () { btn.textContent = "Đã copy"; setTimeout(function () { btn.textContent = "Copy code"; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(c.code).then(done, function () {}); else done();
    });
  }

  function fitFlow() {
    var box = $("gb-flow"); if (!box) return;
    var svg = box.querySelector("svg"); if (!svg) return;
    var w = +svg.getAttribute("width"), avail = box.clientWidth - 2;
    // thu nhỏ cho vừa khung, nhưng không nhỏ hơn 72% để chữ vẫn đọc được (khung tự cuộn ngang)
    var target = Math.min(w, Math.max(avail, w * 0.72));
    svg.style.width = target + "px"; svg.style.height = "auto";
  }
  function loadFlow(b) {
    var put = function (txt) {
      var box = $("gb-flow"); if (!box) return;
      box.innerHTML = txt; fitFlow();
    };
    if (svgCache[b.so_do]) return put(svgCache[b.so_do]);
    fetch(b.so_do).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) { svgCache[b.so_do] = t; put(t); },
      function () { put('<p class="note">Không tải được sơ đồ.</p>'); });
  }

  function show(id, scroll, quiet) {
    var b = ALL.filter(function (x) { return x.id === id; })[0] || ALL[0];
    renderBuoi(b); renderBai(b);
    try { localStorage.setItem(KEY, b.id); } catch (e) {}
    if (!quiet) { try { history.replaceState(null, "", location.pathname + location.search + "#giai-bai/" + b.id); } catch (e) {} }
    if (scroll) $("gb-bai").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $("gb-buoi").addEventListener("click", function (e) {
    var t = e.target.closest("[data-b]"); if (!t) return;
    var first = ALL.filter(function (x) { return x.buoi === t.dataset.b; })[0];
    show(first.id);
  });
  $("gb-list").addEventListener("click", function (e) { var t = e.target.closest("[data-id]"); if (t) show(t.dataset.id, true); });
  $("gb-bai").addEventListener("click", function (e) {
    var t = e.target.closest(".gb-nav [data-id]"); if (t) return show(t.dataset.id, true);
    var j = e.target.closest("[data-jump]");
    if (j) { e.preventDefault(); var el = $(j.dataset.jump); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  window.addEventListener("resize", fitFlow);

  var start = (location.hash.match(/^#giai-bai\/([\d.]+)/) || [])[1];
  if (!start) { try { start = localStorage.getItem(KEY); } catch (e) {} }
  show(start || ALL[0].id, false, true);
  // sơ đồ nằm trong tab đang ẩn thì chưa đo được bề rộng: đo lại khi mở tab
  document.addEventListener("click", function (e) { if (e.target.closest('[data-tab="giai-bai"]')) setTimeout(fitFlow, 0); });
});
