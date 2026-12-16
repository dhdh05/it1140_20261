/* Tab Chấm điểm: tick lỗi + bài tự luyện → ra điểm, copy điểm/phản hồi dán vào Teams.
   Chạy sau khi js/include.js ghép xong admin/sections/cham-diem.html. */
document.addEventListener("partials:ready", () => {
  const $ = id => document.getElementById(id);
  if (!$("p-cham-diem")) return;
  /* Tab nằm trong /admin/ (đã khoá bằng Cloudflare Access) nên không cần mật khẩu riêng */

  const num = x => String(Math.round(x * 100) / 100);
  const roundUp = x => Math.ceil(x * 2 - 1e-9) / 2;          // làm tròn lên bội 0.5: 8.25 → 8.5, 8.75 → 9
  const SKEY = "it1140-tinhdiem-settings";

  let settings = { ...DEFAULT_SETTINGS };
  try { Object.assign(settings, JSON.parse(localStorage.getItem(SKEY)) || {}); } catch (e) {}
  let buoi = BUOI[0];
  try { buoi = BUOI.find(b => b.id === localStorage.getItem("it1140-tinhdiem-tab")) || buoi; } catch (e) {}
  let m = { ex: {}, ns: {} };

  function toast(msg) {
    const t = $("cd-toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toast.h); toast.h = setTimeout(() => (t.hidden = true), 1600);
  }

  /* ---------- vẽ giao diện ---------- */
  function renderTabs() {
    $("cd-tabs").innerHTML = BUOI.map(b =>
      `<button type="button" data-b="${b.id}" aria-pressed="${b === buoi}">${b.id}</button>`).join("");
  }
  function valueOf(e) {
    if (e.kind === "half") return "½";
    if (e.kind === "zero") return "0đ";
    return "−" + num(settings[e.key]);
  }
  function renderErrors() {
    $("cd-errs").innerHTML = ERRORS.map(e =>
      `<label class="cd-toggle ${e.kind}"><input type="checkbox" data-f="${e.id}"${e.group ? ` data-group="${e.group}"` : ""}${m[e.id] ? " checked" : ""}>
        <span class="cd-label">${e.label}</span><span class="cd-val">${valueOf(e)}</span></label>`).join("");
  }
  function renderEx() {
    $("cd-topic").textContent = buoi.title;
    $("cd-exlist").innerHTML = buoi.ex.map(([k, t]) =>
      `<label class="cd-ex"><input type="checkbox" data-ex="${k}"${m.ex[k] ? " checked" : ""}>
        <span class="cd-ex-num">${k}</span><span class="cd-ex-name">${t}</span><span class="cd-ex-ns" title="Thiếu ảnh chạy trên IDE/hệ thống: không cộng điểm"><input type="checkbox" data-ns="${k}"${m.ns[k] ? " checked" : ""}>thiếu ảnh</span></label>`).join("");
  }
  document.addEventListener("click", e => {
    const sp = e.target.closest(".cd-ex-ns");
    if (!sp || e.target.matches("input")) return;
    e.preventDefault();
    const cb = sp.querySelector("input"); cb.checked = !cb.checked;
    cb.dispatchEvent(new Event("change", { bubbles: true }));
  });
  function renderSettings() {
    $("cd-settings").innerHTML = SETTING_FIELDS.map(([k, label]) =>
      `<label><span>${label}</span><input type="number" step="0.05" min="0" data-k="${k}" value="${settings[k] ?? ""}"></label>`).join("") +
      `<label><span>Thiếu 1 file: chia đôi cả điểm cộng</span>
        <select data-k="halfAll"><option value="1"${settings.halfAll ? " selected" : ""}>Có</option><option value="0"${settings.halfAll ? "" : " selected"}>Không</option></select></label>
       <div><button class="cd-btn" id="cd-default" type="button">Khôi phục mặc định</button></div>`;
  }

  /* ---------- tính và hiển thị điểm ---------- */
  function feedbackLines(r) {
    if (m.cheat) return [`Báo cáo ${buoi.id}: 0 điểm do gian lận.`];
    const L = [];
    const errs = ERRORS.filter(e => e.key && m[e.id]);
    if (errs.length) {
      L.push("Lỗi bị trừ điểm:");
      errs.forEach(e => L.push(`- ${e.fb || e.label} (−${num(settings[e.key])})`));
    }
    if (m.half) L.push("- Thiếu 1 trong 2 file (.pdf/.zip) nên chỉ được nửa số điểm.");
    const ns = buoi.ex.filter(([k]) => m.ns[k]).map(([k]) => k);
    const ex = buoi.ex.filter(([k]) => m.ex[k] && !m.ns[k]).map(([k]) => k);
    if (ex.length) L.push(m.ai
      ? `Bài tự luyện ${ex.join(", ")} có dấu hiệu lạm dụng AI nên không được cộng điểm.`
      : `Bài tự luyện được cộng: ${ex.join(", ")} (+${num(r.cong)}).`);
    if (ns.length) L.push(`Bài tự luyện ${ns.join(", ")} thiếu ảnh chạy trên IDE/hệ thống nên không được cộng điểm.`);
    if (!L.length) L.push("Báo cáo đạt yêu cầu.");
    return punct(L);
  }
  /* Dòng "- ..." thêm ";" ở cuối, dòng cuối của mỗi danh sách thêm "." (để dán vào Teams vẫn dễ đọc khi mất gạch đầu dòng) */
  function punct(L) {
    return L.map((l, i) => {
      if (!l.startsWith("- ")) return l;
      const t = l.replace(/[\s.;,]+$/, "");
      return t + ((L[i + 1] || "").startsWith("- ") ? ";" : ".");
    });
  }
  function syncAll() {
    const n = buoi.ex.filter(([k]) => m.ex[k]).length;
    const all = $("cd-exall");
    all.checked = n === buoi.ex.length;
    all.indeterminate = n > 0 && n < buoi.ex.length;
  }
  function update() {
    syncAll();
    const r = computeScore(m, buoi, settings);
    $("cd-buoi").textContent = buoi.id;
    $("cd-final").textContent = num(r.final);
    $("cd-round").textContent = num(roundUp(r.final));
    $("cd-tru").textContent = r.tru ? "−" + num(r.tru) : "0";
    $("cd-cong").textContent = r.cong ? "+" + num(r.cong) : "0";
    $("cd-flag").textContent = r.flag;
    $("cd-score").dataset.state = m.cheat ? "zero" : m.half ? "half" : r.final >= Number(settings.base) ? "good" : r.tru ? "minus" : "";
    $("cd-note").value = feedbackLines(r).join("\n");
    $("cd-base").textContent = num(settings.base);
    $("cd-bonus").textContent = `+${num(settings.bonus)} / bài`;
    return r;
  }
  function renderAll() { renderTabs(); renderErrors(); renderEx(); $("cd-ai").checked = !!m.ai; update(); }

  /* ---------- sự kiện ---------- */
  $("cd-tabs").addEventListener("click", e => {
    const b = e.target.closest("[data-b]"); if (!b) return;
    buoi = BUOI.find(x => x.id === b.dataset.b);
    try { localStorage.setItem("it1140-tinhdiem-tab", buoi.id); } catch (err) {}
    m = { ex: {}, ns: {} };                    // đổi buổi = chấm bài mới
    renderAll();
  });
  document.querySelector(".cd-main").addEventListener("change", e => {
    const t = e.target;
    if (t.closest("#cd-settings")) return;
    if (t.dataset.f) {
      m[t.dataset.f] = t.checked;
      // các mức trong cùng nhóm chỉ chọn được 1 (vd. thiếu ảnh từ 3 bài −2 / 1–2 bài −0.5)
      if (t.checked && t.dataset.group) document.querySelectorAll(`#cd-errs input[data-group="${t.dataset.group}"]`).forEach(o => {
        if (o !== t) { o.checked = false; m[o.dataset.f] = false; }
      });
    }
    else if (t.dataset.ns) {                       // thiếu ảnh => bài đó coi như có làm nhưng không cộng
      m.ns[t.dataset.ns] = t.checked;
      if (t.checked) { m.ex[t.dataset.ns] = true; t.closest("label").querySelector("[data-ex]").checked = true; }
    }
    else if (t.dataset.ex) { m.ex[t.dataset.ex] = t.checked; if (!t.checked && m.ns[t.dataset.ex]) { m.ns[t.dataset.ex] = false; renderEx(); } }
    else if (t.id === "cd-ai") m.ai = t.checked;
    else if (t.id === "cd-exall") { buoi.ex.forEach(([k]) => { m.ex[k] = t.checked; if (!t.checked) m.ns[k] = false; }); renderEx(); }
    else return;
    update();
  });
  $("cd-settings").addEventListener("input", e => {
    const k = e.target.dataset.k; if (!k) return;
    const v = e.target.value;
    settings[k] = k === "halfAll" ? v === "1" : (v === "" ? (k === "cap" ? null : 0) : Number(v));
    try { localStorage.setItem(SKEY, JSON.stringify(settings)); } catch (err) {}
    renderErrors(); update();
  });
  $("cd-settings").addEventListener("click", e => {
    if (e.target.id !== "cd-default") return;
    settings = { ...DEFAULT_SETTINGS };
    try { localStorage.removeItem(SKEY); } catch (err) {}
    renderSettings(); renderErrors(); update();
  });

  async function copy(text, msg, html) {
    try {
      if (html && window.ClipboardItem) {
        await navigator.clipboard.write([new ClipboardItem({
          "text/plain": new Blob([text], { type: "text/plain" }),
          "text/html": new Blob([html], { type: "text/html" }) })]);
      } else await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy"); ta.remove();
    }
    toast(msg);
  }
  $("cd-copyround").addEventListener("click", () => { const v = num(roundUp(update().final)); copy(v, `Đã copy điểm làm tròn ${v}`); });
  $("cd-copyscore").addEventListener("click", () => { const r = update(); copy(num(r.final), `Đã copy điểm ${num(r.final)}`); });
  // copy kèm HTML để Teams hiện dấu đầu dòng và xuống dòng đúng
  function toHtml(text) {
    const esc = t => t.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    let out = "", inList = false;
    for (const line of text.split("\n")) {
      if (line.startsWith("- ")) { if (!inList) { out += "<ul>"; inList = true; } out += `<li>${esc(line.slice(2))}</li>`; }
      else { if (inList) { out += "</ul>"; inList = false; } if (line.trim()) out += `<p>${esc(line)}</p>`; }
    }
    return out + (inList ? "</ul>" : "");
  }
  $("cd-copynote").addEventListener("click", () => { const t = $("cd-note").value; copy(t, "Đã copy phản hồi", toHtml(t)); });
  // nhận xét + dòng "Điểm: x/10" cuối cùng; script Teams (admin/teams-dien-diem.user.js) tách ra điền 2 ô
  $("cd-copyall").addEventListener("click", () => {
    const r = update(), t = $("cd-note").value.replace(/\s+$/, ""), d = `Điểm: ${num(roundUp(r.final))}/10`;
    copy(`${t}\n\n${d}`, `Đã copy nhận xét + điểm ${num(roundUp(r.final))}`, toHtml(t) + `<p><b>${d}</b></p>`);
  });

  function reset() {
    m = { ex: {}, ns: {} }; renderAll();
    $("p-cham-diem").scrollIntoView({ behavior: "smooth", block: "start" });
    toast("Sẵn sàng chấm bài tiếp theo");
  }
  $("cd-reset").addEventListener("click", reset);
  // không nộp bài: copy sẵn "KHÔNG NỘP BÀI" + điểm 0, dán vào Teams là điền đủ 2 ô
  $("cd-nonop").addEventListener("click", () =>
    copy("KHÔNG NỘP BÀI\n\nĐiểm: 0/10", "Đã copy: KHÔNG NỘP BÀI, 0 điểm", "<p>KHÔNG NỘP BÀI</p><p><b>Điểm: 0/10</b></p>"));
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape" || $("p-cham-diem").hidden || $("cd-body").hidden) return;      // chỉ khi đang ở tab Chấm điểm và đã mở khoá
    if (e.target.closest("input[type=number], select, textarea")) return;
    reset();
  });

  renderSettings();
  renderAll();
});
