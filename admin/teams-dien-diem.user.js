// ==UserScript==
// @name         IT1140 - Dán nhận xét + điểm vào Teams
// @namespace    it1140-20261
// @version      1.6
// @description  Trên trang chấm bài của Teams (web): bấm vào ô Feedback rồi Ctrl+V nội dung copy từ nút "Copy nhận xét + điểm" -> tự điền nhận xét vào Feedback và điểm vào ô Points.
// @match        https://assignments.edu.cloud.microsoft/*
// @match        *://*.onenote.com/*
// @match        *://*.microsoft.com/*
// @match        *://*.cloud.microsoft/*
// @match        *://*.office.com/*
// @match        *://*.office365.com/*
// @match        *://*.microsoft365.com/*
// @match        *://*.officeapps.live.com/*
// @match        *://*.live.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

/* Teams mở phần Bài tập trong một khung (iframe) riêng, nên script chạy trong mọi khung.
   Chỉ can thiệp khi nội dung dán kết thúc bằng dòng "Điểm: x/10"; dán bình thường không bị ảnh hưởng. */
(function () {
  "use strict";
  const MARK = /\n*\s*Điểm:\s*([0-9]+(?:[.,][0-9]+)?)\s*\/\s*10\s*$/;

  const esc = t => t.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  function toHtml(text) {
    let out = "", inList = false;
    for (const line of text.split("\n")) {
      if (line.startsWith("- ")) { if (!inList) { out += "<ul>"; inList = true; } out += `<li>${esc(line.slice(2))}</li>`; }
      else { if (inList) { out += "</ul>"; inList = false; } if (line.trim()) out += `<p>${esc(line)}</p>`; }
    }
    return out + (inList ? "</ul>" : "");
  }

  const visible = el => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  const label = el => [el.getAttribute("aria-label"), el.getAttribute("placeholder"), el.name, el.id,
    el.getAttribute("aria-labelledby") && el.getAttribute("aria-labelledby").split(/\s+/)
      .map(id => (document.getElementById(id) || {}).textContent).join(" ")].filter(Boolean).join(" ");

  /* Tìm ô Points: ưu tiên ô nằm ngay cạnh chữ "/ 10", rồi ô có nhãn bắt đầu bằng Points/Điểm,
     cuối cùng là ô nhập đầu tiên nằm sau ô Feedback. */
  function nearSlash(i) {
    for (let p = i.parentElement, d = 0; p && d < 3; p = p.parentElement, d++)
      if (/\/\s*\d+/.test(p.textContent) && p.textContent.length < 40) return true;
    return false;
  }
  /* Ô thật sự nhìn thấy và nằm trên cùng (không bị che): loại các ô Points của danh sách phía sau. */
  function onTop(i) {
    const r = i.getBoundingClientRect();
    if (r.width < 4 || r.height < 4 || r.bottom < 0 || r.top > innerHeight) return false;
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!hit && (hit === i || i.contains(hit) || hit.contains(i));
  }
  function findPoints(editor) {
    const inputs = [...document.querySelectorAll("input")]
      .filter(i => /^(text|number|tel|)$/i.test(i.getAttribute("type") || "") && !i.disabled && !i.readOnly
        && i.getAttribute("role") !== "combobox" && !(editor && editor.contains(i)) && onTop(i));
    if (editor) {                       // ô gần nhất nằm bên dưới ô Feedback, cùng cột
      const e = editor.getBoundingClientRect();
      const below = inputs.filter(i => {
        const r = i.getBoundingClientRect();
        return r.top >= e.bottom - 4 && r.left < e.right && r.right > e.left;
      }).sort((x, y) => x.getBoundingClientRect().top - y.getBoundingClientRect().top);
      if (below.length) return below[0];
    }
    return inputs.find(nearSlash) || inputs.find(i => /^\s*(points?|điểm)\b/i.test(label(i))) || null;
  }

  /* Điền như người gõ (insertText) để React nhận; nếu không được thì dùng setter gốc + sự kiện input. */
  function setValue(input, v) {
    input.focus();
    input.select && input.select();
    let ok = false;
    try { ok = document.execCommand("insertText", false, v) && input.value === v; } catch (err) {}
    if (!ok) {
      const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, "value").set.call(input, v);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    input.dispatchEvent(new Event("change", { bubbles: true }));
    input.dispatchEvent(new FocusEvent("blur"));
    input.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
  }

  function toast(msg, bad) {
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = "position:fixed;z-index:2147483647;left:50%;bottom:24px;transform:translateX(-50%);" +
      `padding:10px 16px;border-radius:8px;font:600 14px system-ui,sans-serif;color:#fff;background:${bad ? "#c4314b" : "#237b4b"};box-shadow:0 4px 16px #0006`;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  /* Dấu hiệu nhận biết: lần đầu bấm vào một ô soạn thảo trong khung này thì báo script đã chạy */
  let greeted = false;
  window.addEventListener("focusin", e => {
    if (greeted) return;
    const el = e.composedPath()[0];
    if (el && el.nodeType === 1 && el.isContentEditable) { greeted = true; toast("Script IT1140 đã sẵn sàng, Ctrl+V để điền"); }
  }, true);
  console.log("[IT1140] script dán điểm đã chạy trong", location.host);

  /* Teams bật Trusted Types nên insertHTML có thể bị chặn: cho chính trình soạn thảo xử lý
     một lần dán giả (chỉ chứa nhận xét), nếu nó không nhận thì mới tự chèn. */
  let busy = false;
  function insertRich(editor, note) {
    editor.focus();
    try {
      const dt = new DataTransfer();
      dt.setData("text/plain", note);
      dt.setData("text/html", toHtml(note));
      busy = true;
      const ev = new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true, composed: true });
      editor.dispatchEvent(ev);
      busy = false;
      if (ev.defaultPrevented) return;                // trình soạn thảo đã tự dán
    } catch (err) { busy = false; }
    try { if (document.execCommand("insertHTML", false, toHtml(note))) return; } catch (err) {}
    const lines = note.split("\n");                   // phương án cuối: chèn chữ thuần từng dòng
    lines.forEach((l, i) => {
      document.execCommand("insertText", false, l);
      if (i < lines.length - 1) document.execCommand("insertParagraph");
    });
  }

  window.addEventListener("paste", e => {
    if (busy) return;
    const text = (e.clipboardData && e.clipboardData.getData("text/plain") || "").replace(/\r\n?/g, "\n");
    const m = text.match(MARK);
    if (!m) return;                                     // không phải nội dung từ trang chấm điểm
    const editor = e.composedPath().find(n => n.nodeType === 1 &&
      (n.isContentEditable || n.tagName === "TEXTAREA"));
    if (!editor) return;                                // dán vào ô điểm hoặc chỗ khác: để mặc định
    e.preventDefault();
    e.stopImmediatePropagation();

    const note = text.slice(0, m.index).replace(/\s+$/, "");
    const score = m[1].replace(",", ".");
    let top = editor;                                   // lấy khung soạn thảo ngoài cùng
    while (top.parentElement && top.parentElement.isContentEditable) top = top.parentElement;
    if (editor.tagName === "TEXTAREA") setValue(editor, note);
    else insertRich(editor, note);

    const pts = findPoints(top);
    if (pts) {
      setValue(pts, score);
      const name = (pts.getAttribute("aria-label") || pts.getAttribute("placeholder") || pts.name || "ô nhập").slice(0, 30);
      if (pts.value === score) toast(`Đã điền nhận xét và điểm ${score}/10`);
      else toast(`Đã dán nhận xét. Điền điểm vào "${name}" không được, bạn gõ tay ${score}`, true);
      console.log("[IT1140] ô điểm:", pts, "giá trị:", pts.value);
    }
    else toast(`Đã dán nhận xét. Không tìm thấy ô Points, bạn gõ tay ${score}`, true);
  }, true);
})();
