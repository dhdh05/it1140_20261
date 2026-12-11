// ==UserScript==
// @name         IT1140 - Dán nhận xét + điểm vào Teams
// @namespace    it1140-20261
// @version      1.1
// @description  Trên trang chấm bài của Teams (web): bấm vào ô Feedback rồi Ctrl+V nội dung copy từ nút "Copy nhận xét + điểm" -> tự điền nhận xét vào Feedback và điểm vào ô Points.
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
      .map(id => (document.getElementById(id) || {}).textContent).join(" ")].join(" ");

  /* Tìm ô Points: ưu tiên ô có nhãn "point/điểm", sau đó ô nằm cạnh chữ "/ 10". */
  function findPoints(editor) {
    const inputs = [...document.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=search])")]
      .filter(i => visible(i) && !i.disabled && !i.readOnly);
    let hit = inputs.find(i => /point|điểm|grade|score/i.test(label(i)));
    if (!hit) hit = inputs.find(i => {
      for (let p = i.parentElement, d = 0; p && d < 3; p = p.parentElement, d++)
        if (/\/\s*\d+/.test(p.textContent) && p.textContent.length < 60) return true;
      return false;
    });
    if (!hit && editor) {               // ô nhập đầu tiên nằm sau ô Feedback
      hit = inputs.find(i => editor.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_FOLLOWING);
    }
    return hit || null;
  }

  function setValue(input, v) {
    const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
    input.focus();
    setter.call(input, v);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    input.blur();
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

  window.addEventListener("paste", e => {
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
    else if (!document.execCommand("insertHTML", false, toHtml(note))) document.execCommand("insertText", false, note);

    const pts = findPoints(top);
    if (pts) { setValue(pts, score); toast(`Đã điền nhận xét và điểm ${score}/10`); }
    else toast(`Đã dán nhận xét. Không tìm thấy ô Points, bạn gõ tay ${score}`, true);
  }, true);
})();
