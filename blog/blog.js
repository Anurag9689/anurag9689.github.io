(function () {
  "use strict";

  const POSTS = window.BLOG_POSTS || [];
  const BODIES = window.BLOG_BODIES || {};

  function esc(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function slugify(text) {
    return String(text)
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function resolveRelativePath(baseDir, href) {
    if (!href) return "";
    if (/^(https?:|mailto:|#|\/)/i.test(href)) return href;
    const clean = href.replace(/^\.\//, "");
    return baseDir ? baseDir + "/" + clean : clean;
  }

  function resolvePostLink(href, baseDir) {
    if (!href) return "";
    if (/^(https?:|mailto:|#)/i.test(href)) return href;
    const mdMatch = href.match(/([^/]+)\.md(#.*)?$/i);
    if (mdMatch) {
      const targetSlug = mdMatch[1];
      const hash = mdMatch[2] || "";
      return "post.html?slug=" + encodeURIComponent(targetSlug) + hash;
    }
    return resolveRelativePath(baseDir, href);
  }

  // --------------------------------------------------------------------------
  // BLOG INDEX PAGE (/blog/index.html)
  // --------------------------------------------------------------------------
  function initIndexPage() {
    const listEl = document.getElementById("blog-post-list");
    const tagsEl = document.getElementById("blog-tag-filters");
    const searchEl = document.getElementById("blog-search");
    if (!listEl) return;

    let activeTag = "all";
    let query = "";

    const tagCounts = {};
    POSTS.forEach((p) => {
      (p.tags || []).forEach((t) => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });

    const topTags = Object.keys(tagCounts).sort(
      (a, b) => tagCounts[b] - tagCounts[a] || a.localeCompare(b)
    );

    if (tagsEl) {
      tagsEl.innerHTML = [
        `<button type="button" class="tag-btn active" data-tag="all">All (${POSTS.length})</button>`,
        ...topTags.map(
          (t) =>
            `<button type="button" class="tag-btn" data-tag="${esc(t)}">#${esc(t)}</button>`
        ),
      ].join("");

      tagsEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".tag-btn");
        if (!btn) return;
        tagsEl.querySelectorAll(".tag-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeTag = btn.dataset.tag || "all";
        renderList();
      });
    }

    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        query = e.target.value.toLowerCase().trim();
        renderList();
      });
    }

    function renderList() {
      const filtered = POSTS.filter((p) => {
        const tagOk = activeTag === "all" || (p.tags || []).includes(activeTag);
        if (!tagOk) return false;
        if (!query) return true;
        const hay = [p.title, p.subtitle, p.summary, (p.tags || []).join(" ")]
          .join(" ")
          .toLowerCase();
        return hay.includes(query);
      });

      if (!filtered.length) {
        listEl.innerHTML = `<p style="color:#6b7280;font-size:14px;">No posts matched "${esc(query)}".</p>`;
        return;
      }

      listEl.innerHTML = filtered
        .map((p) => {
          const url = "post.html?slug=" + encodeURIComponent(p.slug);
          const kindLabel =
            p.kind === "summary" ? "2-min Glance Summary" : "Engineering Deep-Dive";
          const pillCls =
            p.kind === "summary" ? "kind-pill summary-pill" : "kind-pill";
          const tagsHtml = (p.tags || [])
            .map((t) => `<span class="post-tag">${esc(t)}</span>`)
            .join("");
          const thumbHtml = p.coverImage
            ? `<a href="${url}" class="post-thumb"><img src="${esc(p.coverImage)}" alt="${esc(p.title)}" loading="lazy" /></a>`
            : "";
          const repoLink = p.repoUrl
            ? `<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener">GitHub Repo ↗</a>`
            : "";

          return `
            <article class="post-card ${p.coverImage ? "" : "no-thumb"}">
              <div>
                <div class="post-meta-top">
                  <span class="${pillCls}">${kindLabel}</span>
                  <span>${esc(formatDate(p.date))}</span>
                  <span>·</span>
                  <span>${esc(p.readingTime)}</span>
                </div>
                <h2><a href="${url}">${esc(p.title)}</a></h2>
                <p class="post-summary">${esc(p.summary || p.subtitle)}</p>
                <div class="post-tags">${tagsHtml}</div>
                <div class="post-links">
                  <a href="${url}">Read post →</a>
                  ${repoLink}
                </div>
              </div>
              ${thumbHtml}
            </article>
          `;
        })
        .join("");
    }

    renderList();
  }

  // --------------------------------------------------------------------------
  // SINGLE POST READER PAGE (/blog/post.html?slug=...)
  // --------------------------------------------------------------------------
  async function loadPostBody(post) {
    if (BODIES[post.slug]) return BODIES[post.slug];
    if (post.mdPath) {
      const resp = await fetch(post.mdPath);
      if (resp.ok) {
        const raw = await resp.text();
        return raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "").trim();
      }
    }
    return "";
  }

  function setupLightbox() {
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbCap = document.getElementById("lightbox-caption");
    if (!lb || !lbImg || !lbCap) return;

    function close() {
      lb.classList.remove("open");
      lbImg.src = "";
    }

    lb.addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });

    document.getElementById("article-root").addEventListener("click", (e) => {
      const img = e.target.closest(".prose img");
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || "";
      lbCap.textContent = img.alt || "";
      lb.classList.add("open");
    });
  }

  function setupProgressBar() {
    const bar = document.getElementById("read-progress");
    if (!bar) return;
    window.addEventListener(
      "scroll",
      () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        bar.style.width = pct.toFixed(1) + "%";
      },
      { passive: true }
    );
  }

  async function initPostPage() {
    const root = document.getElementById("article-root");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug") || (POSTS[0] && POSTS[0].slug);
    const post = POSTS.find((p) => p.slug === slug);

    if (!post) {
      root.innerHTML = `
        <h1>Post not found</h1>
        <p style="margin-top:10px;color:#4b5563;">No blog post exists for slug <code>${esc(slug)}</code>. <a href="index.html">Browse all posts →</a></p>
      `;
      return;
    }

    document.title = `${post.title} — Anurag Pandey`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && post.summary) metaDesc.setAttribute("content", post.summary);

    let mdBody = await loadPostBody(post);
    // Strip leading H1 if duplicated by frontmatter title
    mdBody = mdBody.replace(/^#\s+[^\n]+\r?\n+/, "");

    const companion = post.companionSlug
      ? POSTS.find((p) => p.slug === post.companionSlug)
      : null;

    const companionHtml = companion
      ? `<div class="companion-banner">
           <span><strong>${
             post.kind === "summary" ? "Want the full technical post-mortem?" : "Short on time?"
           }</strong> ${
             post.kind === "summary"
               ? "Every experiment, Mermaid architecture diagram, and all 20 screenshots."
               : "Read the 2-minute visual executive overview."
           }</span>
           <a href="post.html?slug=${encodeURIComponent(companion.slug)}">${
             post.kind === "summary"
               ? "Read 14-min Deep-Dive →"
               : "Switch to 2-min Glance Summary →"
           }</a>
         </div>`
      : "";

    const kindLabel =
      post.kind === "summary" ? "2-min Glance Summary" : "Engineering Deep-Dive";
    const pillCls =
      post.kind === "summary" ? "kind-pill summary-pill" : "kind-pill";
    const tagsHtml = (post.tags || [])
      .map((t) => `<span class="post-tag">${esc(t)}</span>`)
      .join("");

    // Render Markdown with custom renderer for images, links, mermaid, tables, headings
    const tocItems = [];
    const renderer = new marked.Renderer();

    renderer.heading = function (text, level) {
      const id = slugify(text);
      if (level === 2 || level === 3) {
        tocItems.push({ level, id, text: text.replace(/<[^>]+>/g, "") });
      }
      return `<h${level} id="${esc(id)}">${text}</h${level}>`;
    };

    renderer.code = function (code, lang) {
      const cleanLang = (lang || "").trim().toLowerCase();
      if (cleanLang === "mermaid") {
        return `<div class="mermaid-wrap"><div class="mermaid">${esc(code)}</div></div>`;
      }
      let highlighted = esc(code);
      if (typeof hljs !== "undefined") {
        try {
          if (cleanLang && hljs.getLanguage(cleanLang)) {
            highlighted = hljs.highlight(code, { language: cleanLang }).value;
          } else {
            highlighted = hljs.highlightAuto(code).value;
          }
        } catch (_) {}
      }
      return `<div class="code-block-wrap"><button type="button" class="copy-btn">Copy</button><pre><code class="hljs language-${esc(cleanLang)}">${highlighted}</code></pre></div>`;
    };

    renderer.image = function (href, title, alt) {
      const src = resolveRelativePath(post.baseDir, href);
      const safeAlt = esc(alt || title || "");
      return `<img src="${esc(src)}" alt="${safeAlt}" loading="lazy" />`;
    };

    renderer.link = function (href, title, text) {
      const resolved = resolvePostLink(href, post.baseDir);
      const isExternal = /^https?:\/\//i.test(resolved);
      const attrs = isExternal ? ' target="_blank" rel="noopener"' : "";
      const titleAttr = title ? ` title="${esc(title)}"` : "";
      return `<a href="${esc(resolved)}"${titleAttr}${attrs}>${text}</a>`;
    };

    renderer.table = function (header, body) {
      return `<div class="table-wrap"><table><thead>${header}</thead><tbody>${body}</tbody></table></div>`;
    };

    marked.setOptions({
      gfm: true,
      breaks: false,
      renderer,
    });

    // Protect LaTeX math spans from Markdown parsing (underscores, asterisks, backslashes)
    const mathTokens = [];
    const protectedMd = mdBody
      .replace(/(```[\s\S]*?```|`[^`\n]+`)/g, (m) => {
        const idx = mathTokens.push(m) - 1;
        return `@@CODE_TOKEN_${idx}@@`;
      })
      .replace(/(\$\$[\s\S]+?\$\$|\$(?!\s)(?:\\.|[^$\\\n])+(?<!\s)\$)/g, (m) => {
        const idx = mathTokens.push(m) - 1;
        return `@@MATH_TOKEN_${idx}@@`;
      })
      .replace(/@@CODE_TOKEN_(\d+)@@/g, (_, i) => mathTokens[Number(i)]);

    let htmlBody = marked.parse(protectedMd);
    htmlBody = htmlBody.replace(/@@MATH_TOKEN_(\d+)@@/g, (_, i) => esc(mathTokens[Number(i)]));

    const restoreMathText = (s) =>
      String(s).replace(/@@MATH_TOKEN_(\d+)@@/g, (_, i) => mathTokens[Number(i)]);

    const tocHtml =
      tocItems.length >= 3
        ? `<details class="toc-box">
             <summary>Table of Contents (${tocItems.length} sections)</summary>
             <ul class="toc-list">
               ${tocItems
                 .map(
                   (item) =>
                     `<li class="toc-h${item.level}"><a href="#${esc(item.id)}">${esc(restoreMathText(item.text))}</a></li>`
                 )
                 .join("")}
             </ul>
           </details>`
        : "";

    root.innerHTML = `
      <header class="article-header">
        <div class="post-meta-top">
          <span class="${pillCls}">${kindLabel}</span>
          <span>${esc(formatDate(post.date))}</span>
          <span>·</span>
          <span>${esc(post.readingTime)}</span>
          ${post.wordCount ? `<span>·</span><span>${post.wordCount.toLocaleString()} words</span>` : ""}
        </div>
        <h1>${esc(post.title)}</h1>
        ${post.subtitle ? `<p class="article-subtitle">${esc(post.subtitle)}</p>` : ""}
        <div class="article-meta">
          <span>By <strong>${esc(post.author || "Anurag Pandey")}</strong></span>
          ${post.repoUrl ? `<span>·</span><a href="${esc(post.repoUrl)}" target="_blank" rel="noopener">Source Repository ↗</a>` : ""}
          ${post.mdPath ? `<span>·</span><a href="${esc(post.mdPath)}" target="_blank">Raw Markdown ↗</a>` : ""}
        </div>
        <div class="post-tags">${tagsHtml}</div>
      </header>
      ${companionHtml}
      ${tocHtml}
      <div class="prose" id="prose-body">${htmlBody}</div>
      ${companionHtml ? `<div style="margin-top:36px;">${companionHtml}</div>` : ""}
    `;

    // Wrap standalone paragraph images into semantic <figure> with alt captions
    const prose = document.getElementById("prose-body");
    if (prose) {
      prose.querySelectorAll("p").forEach((p) => {
        if (
          p.childNodes.length === 1 &&
          p.firstChild.nodeType === 1 &&
          p.firstChild.tagName === "IMG"
        ) {
          const img = p.firstChild;
          const fig = document.createElement("figure");
          fig.className = "blog-fig";
          fig.appendChild(img.cloneNode(true));
          if (img.alt) {
            const cap = document.createElement("figcaption");
            cap.textContent = img.alt;
            fig.appendChild(cap);
          }
          p.replaceWith(fig);
        }
      });

      // Wire Copy buttons on code blocks
      prose.querySelectorAll(".copy-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const codeEl = btn.parentElement.querySelector("code");
          if (!codeEl) return;
          navigator.clipboard.writeText(codeEl.textContent || "").then(() => {
            btn.textContent = "Copied";
            setTimeout(() => (btn.textContent = "Copy"), 1400);
          });
        });
      });

      // Render LaTeX math via KaTeX across article + TOC
      if (typeof renderMathInElement === "function") {
        renderMathInElement(root, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
          ],
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
          throwOnError: false,
        });
      }

      // Render Mermaid diagrams
      if (typeof mermaid !== "undefined") {
        mermaid.initialize({
          startOnLoad: false,
          theme: "neutral",
          securityLevel: "loose",
          fontFamily: "Inter, -apple-system, sans-serif",
        });
        try {
          await mermaid.run({ nodes: prose.querySelectorAll(".mermaid") });
        } catch (err) {
          console.error("Mermaid render failed:", err);
        }
      }
    }

    setupLightbox();
    setupProgressBar();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initIndexPage();
    initPostPage();
  });
})();
