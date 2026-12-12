// Gemini Inline Diagrams - renderer.
// Runs inside a sandboxed extension page (unique origin, no extension APIs, a CSP
// that blocks inline scripts and all network). It receives SVG text from the
// content script, strips anything active, draws it, and reports its height.
(() => {
  "use strict";

  const id = location.hash.slice(1);
  const root = document.getElementById("root");

  const DROP = new Set([
    "script", "foreignobject", "iframe", "object", "embed", "handler", "listener",
    "audio", "video", "image", "feimage",
  ]);
  const URL_ATTRS = new Set(["href", "xlink:href", "src", "action", "formaction"]);

  function clean(svg) {
    const all = [svg, ...svg.querySelectorAll("*")];
    for (const el of all) {
      const tag = el.localName.toLowerCase();
      if (DROP.has(tag)) {
        el.remove();
        continue;
      }
      // <animate>/<set> could swap a link to something active.
      if ((tag === "animate" || tag === "set") &&
          /href/i.test(el.getAttribute("attributeName") || "")) {
        el.remove();
        continue;
      }
      for (const attr of [...el.attributes]) {
        const name = attr.name.toLowerCase();
        const value = attr.value.trim().toLowerCase();
        if (name.startsWith("on")) {
          el.removeAttribute(attr.name);
        } else if (URL_ATTRS.has(name) && !value.startsWith("#")) {
          el.removeAttribute(attr.name); // only in-diagram references like url(#ah) / href="#x"
        } else if (value.includes("javascript:")) {
          el.removeAttribute(attr.name);
        }
      }
    }
    // Make it scale to the chat column.
    if (svg.hasAttribute("viewBox")) {
      svg.setAttribute("width", "100%");
      svg.removeAttribute("height");
    }
    return svg;
  }

  function report() {
    const h = Math.ceil(root.getBoundingClientRect().height);
    parent.postMessage({ gid: "size", id, height: h }, "*");
  }

  window.addEventListener("message", (e) => {
    if (e.source !== window.parent) return;
    const d = e.data;
    if (!d || d.gid !== "render" || d.id !== id || typeof d.svg !== "string") return;
    try {
      // Drop on*="..." handlers from the text first (they could never run here, but Chrome
      // would log a CSP warning while parsing them). clean() below is the real filter.
      const text = d.svg.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
      // The HTML parser is forgiving (missing xmlns, stray &) and never runs scripts here.
      const doc = new DOMParser().parseFromString("<!doctype html><body>" + text, "text/html");
      const svg = doc.querySelector("svg");
      if (!svg) throw new Error("no svg");
      root.replaceChildren(document.importNode(clean(svg), true));
      report();
      new ResizeObserver(report).observe(root);
    } catch (err) {
      parent.postMessage({ gid: "error", id }, "*");
    }
  });
})();
