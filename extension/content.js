// Gemini Inline Diagrams - content script.
// Watches the Gemini chat for code blocks that contain <svg>...</svg>. Once a block
// has finished streaming, it draws the SVG right above the code block (inside a
// sandboxed extension frame, so nothing in the SVG can touch the Gemini page or
// your session) and folds the code away behind a "Show code" button.
(() => {
  "use strict";

  const RENDER_URL = chrome.runtime.getURL("render.html");
  const SETTLE_MS = 900;     // block must stop changing this long before we draw it
  const SCAN_DELAY_MS = 250; // coalesce bursts of DOM changes while Gemini streams
  const MAX_CLIMB = 6;       // how far up to look for the code block's outer box

  const state = new WeakMap(); // code element -> { text, timer, done }
  const frames = new Map();    // frame id -> { frame, wrap, block }

  function extractSvgs(text) {
    return text.match(/<svg[\s>][\s\S]*?<\/svg>/gi) || [];
  }

  // The code element sits inside Gemini's code-block box (language label, copy
  // button, code). Climb while the parent holds little besides this code, so we
  // find that box without depending on Gemini's class names.
  function outerBlock(code) {
    const len = code.textContent.length;
    let el = code;
    for (let i = 0; i < MAX_CLIMB; i++) {
      const p = el.parentElement;
      if (!p || p === document.body) break;
      if (p.textContent.length > len + 150) break;
      el = p;
    }
    return el;
  }

  function makeFrame(svg, block, wrap) {
    const id = "gid-" + Math.random().toString(36).slice(2, 10);
    const frame = document.createElement("iframe");
    frame.className = "gid-frame";
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("title", "Diagram");
    frame.setAttribute("loading", "eager");
    frame.src = RENDER_URL + "#" + id;
    frames.set(id, { frame, wrap, block });
    frame.addEventListener("load", () => {
      frame.contentWindow.postMessage({ gid: "render", id, svg }, "*");
    });
    return frame;
  }

  function draw(code) {
    const svgs = extractSvgs(code.textContent);
    if (!svgs.length) return;
    const block = outerBlock(code);
    if (block.dataset.gidDone) return;
    block.dataset.gidDone = "1";

    const wrap = document.createElement("div");
    wrap.className = "gid-wrap";
    for (const svg of svgs) wrap.append(makeFrame(svg, block, wrap));

    const bar = document.createElement("div");
    bar.className = "gid-bar";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gid-toggle";
    btn.textContent = "Show code";
    btn.addEventListener("click", () => {
      const hidden = block.classList.toggle("gid-hidden");
      btn.textContent = hidden ? "Show code" : "Hide code";
    });
    bar.append(btn);
    wrap.append(bar);

    block.before(wrap);
    block.classList.add("gid-hidden");
  }

  function check(code) {
    const text = code.textContent;
    if (!text || text.indexOf("<svg") === -1) return;
    let st = state.get(code);
    if (!st) {
      st = {};
      state.set(code, st);
    }
    if (st.done || st.text === text) return;
    st.text = text;
    clearTimeout(st.timer);
    st.timer = setTimeout(() => {
      if (code.isConnected && code.textContent === st.text && /<\/svg>/i.test(st.text)) {
        st.done = true;
        draw(code);
      }
    }, SETTLE_MS);
  }

  function scan() {
    for (const code of document.querySelectorAll("code")) check(code);
    // Code blocks rendered as <pre> without an inner <code>.
    for (const pre of document.querySelectorAll("pre")) {
      if (!pre.querySelector("code")) check(pre);
    }
  }

  let pending = null;
  function scheduleScan() {
    if (pending) return;
    pending = setTimeout(() => {
      pending = null;
      scan();
    }, SCAN_DELAY_MS);
  }

  window.addEventListener("message", (e) => {
    const d = e.data;
    if (!d || typeof d !== "object" || typeof d.id !== "string") return;
    const entry = frames.get(d.id);
    if (!entry || e.source !== entry.frame.contentWindow) return;
    if (d.gid === "size") {
      const h = Math.max(24, Math.min(5000, Math.ceil(Number(d.height) || 0)));
      entry.frame.style.height = h + "px";
    } else if (d.gid === "error") {
      // Couldn't draw it: put the code back so nothing is lost.
      entry.frame.remove();
      frames.delete(d.id);
      if (!entry.wrap.querySelector(".gid-frame")) {
        entry.wrap.remove();
        entry.block.classList.remove("gid-hidden");
      }
    }
  });

  new MutationObserver(scheduleScan).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  scan();
})();
