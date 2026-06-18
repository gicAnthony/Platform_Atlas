// Mermaid diagram modal controller. Mermaid renders SVG/DOM, so it lives
// outside the Phaser canvas in a plain overlay.
window.PA_MODAL = (function () {
  let mermaidReady = false;
  let renderCounter = 0;

  function ensureMermaid() {
    if (mermaidReady) return;
    mermaid.initialize({
      startOnLoad: false,
      theme: "base",
      themeVariables: {
        primaryColor: "#E7EDF5",
        primaryTextColor: "#0B2545",
        primaryBorderColor: "#14406B",
        lineColor: "#14406B",
        secondaryColor: "#F5A623",
        tertiaryColor: "#FFFFFF",
        fontFamily: "Inter, -apple-system, Segoe UI, sans-serif",
        fontSize: "17px",
      },
      flowchart: { curve: "basis", htmlLabels: true, nodeSpacing: 58, rankSpacing: 72 },
    });
    mermaidReady = true;
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function boundedScore(value, fallback) {
    return Math.max(0, Math.min(100, Number(value ?? fallback)));
  }

  async function open(title, mermaidSrc, caption) {
    ensureMermaid();
    const overlay = document.getElementById("modal-overlay");
    const titleEl = document.getElementById("modal-title");
    const captionEl = document.getElementById("modal-caption");
    const mermaidEl = document.getElementById("modal-mermaid");

    titleEl.textContent = title;
    captionEl.textContent = caption || "";
    mermaidEl.innerHTML = "Rendering diagram...";
    overlay.classList.add("open");

    try {
      const id = "pa-mermaid-" + (renderCounter++);
      const { svg } = await mermaid.render(id, mermaidSrc);
      mermaidEl.innerHTML = svg;
    } catch (err) {
      mermaidEl.innerHTML = "<p style='color:#D6453D'>Diagram failed to render.</p>";
      console.error("Mermaid render error:", err);
    }
  }

  function openMatrix(title, rows, caption) {
    const overlay = document.getElementById("modal-overlay");
    const titleEl = document.getElementById("modal-title");
    const captionEl = document.getElementById("modal-caption");
    const mermaidEl = document.getElementById("modal-mermaid");
    const safeRows = rows || [];
    const avg = (key, fallback) => {
      if (!safeRows.length) return fallback;
      const total = safeRows.reduce((sum, row, index) => {
        return sum + boundedScore(row.scores?.[key], fallback - index * 4);
      }, 0);
      return Math.round(total / safeRows.length);
    };
    const scoreTiles = [
      { label: "Strategic fit", value: avg("fit", 88), className: "fit" },
      { label: "Speed to value", value: avg("speed", 82), className: "speed" },
      { label: "Risk reduction", value: avg("risk", 86), className: "risk" },
    ];
    const portfolioScore = Math.round(scoreTiles.reduce((sum, tile) => sum + tile.value, 0) / scoreTiles.length);
    const ringStyle = scoreTiles.map((tile, index) => `--score-${index + 1}:${tile.value * 3.6}deg`).join(";");

    titleEl.textContent = title;
    captionEl.textContent = caption || "";
    mermaidEl.innerHTML = `
      <div class="decision-viz">
        <div class="decision-viz-hero">
          <div>
            <div class="decision-viz-kicker">Executive strategy model</div>
            <div class="decision-viz-title">Chosen path, rejected alternatives and measurable tradeoffs</div>
          </div>
          <div class="decision-radar" style="${ringStyle}">
            <div class="decision-ring ring-fit"></div>
            <div class="decision-ring ring-speed"></div>
            <div class="decision-ring ring-risk"></div>
            <div class="decision-radar-core">
              <strong>${portfolioScore}</strong>
              <span>portfolio score</span>
            </div>
          </div>
          <div class="decision-viz-scoreboard">
            ${scoreTiles.map((tile) => `
              <div class="score-tile ${tile.className}">
                <strong>${tile.value}</strong>
                <span>${escapeHtml(tile.label)}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="choice-lanes">
          ${safeRows.map((row, index) => {
            const fit = boundedScore(row.scores?.fit, 90 - index * 5);
            const speed = boundedScore(row.scores?.speed, 84 - index * 4);
            const risk = boundedScore(row.scores?.risk, 88 - index * 3);
            const strength = Math.round((fit + speed + risk) / 3);
            return `
              <section class="choice-card" style="--fit:${fit}%;--speed:${speed}%;--risk:${risk}%;--strength:${strength}%;--delay:${index * 90}ms">
                <div class="choice-card-top">
                  <div class="choice-area">${escapeHtml(row.area)}</div>
                  <div class="choice-strength">
                    <strong>${strength}</strong>
                    <span>confidence</span>
                  </div>
                </div>
                <div class="choice-vs">
                  <div class="choice-pick">
                    <span>We chose</span>
                    <strong>${escapeHtml(row.chosen)}</strong>
                  </div>
                  <div class="choice-divider">over</div>
                  <div class="choice-alt">
                    <span>We rejected</span>
                    <strong>${escapeHtml(row.over)}</strong>
                  </div>
                </div>
                <p class="choice-why">${escapeHtml(row.why)}</p>
                <div class="impact-bars">
                  <div><span>Fit</span><i><b class="fit"></b></i></div>
                  <div><span>Speed</span><i><b class="speed"></b></i></div>
                  <div><span>Risk</span><i><b class="risk"></b></i></div>
                </div>
                <p class="choice-tradeoff"><strong>Tradeoff:</strong> ${escapeHtml(row.tradeoff)}</p>
              </section>
            `;
          }).join("")}
        </div>
      </div>`;
    overlay.classList.add("open");
  }

  function openFunctionalities(title, groups, caption) {
    const overlay = document.getElementById("modal-overlay");
    const titleEl = document.getElementById("modal-title");
    const captionEl = document.getElementById("modal-caption");
    const mermaidEl = document.getElementById("modal-mermaid");

    titleEl.textContent = title;
    captionEl.textContent = caption || "";
    mermaidEl.innerHTML = `
      <div class="functionality-grid">
        ${(groups || []).map((group) => `
          <section class="functionality-card">
            <h4>${escapeHtml(group.title)}</h4>
            <ul>
              ${(group.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </section>
        `).join("")}
      </div>`;
    overlay.classList.add("open");
  }

  function initials(name) {
    const words = String(name || "")
      .replace(/[^A-Za-z0-9 &]/g, " ")
      .split(/\s+/)
      .filter((w) => w && w !== "&");
    if (!words.length) return "--";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  function openUseCases(title, scenarios, caption) {
    const overlay = document.getElementById("modal-overlay");
    const titleEl = document.getElementById("modal-title");
    const captionEl = document.getElementById("modal-caption");
    const mermaidEl = document.getElementById("modal-mermaid");
    const list = scenarios || [];
    const accents = ["accent-orange", "accent-navy", "accent-green"];

    titleEl.textContent = title;
    captionEl.textContent = caption || "";
    mermaidEl.innerHTML = `
      <div class="usecase-wrap">
        <div class="usecase-hero">
          <div>
            <div class="usecase-hero-kicker">Field guide</div>
            <div class="usecase-hero-title">Real-world scenarios this system is built for</div>
          </div>
          <div class="usecase-hero-count">
            <strong>${list.length}</strong>
            <span>scenarios</span>
          </div>
        </div>
        <div class="usecase-list">
          ${list.map((uc, index) => {
            const steps = uc.journey || [];
            const flow = steps.map((step, i) => `
              <span class="flow-step">${escapeHtml(step)}</span>
              ${i < steps.length - 1 ? '<i class="flow-arrow" aria-hidden="true">&rarr;</i>' : ""}
            `).join("");
            return `
              <article class="usecase-card ${accents[index % accents.length]}" style="--delay:${index * 110}ms">
                <div class="usecase-rail">
                  <span class="usecase-avatar">${escapeHtml(initials(uc.persona))}</span>
                  <span class="usecase-num">${String(index + 1).padStart(2, "0")}</span>
                </div>
                <div class="usecase-content">
                  <div class="usecase-top">
                    <div class="usecase-persona">${escapeHtml(uc.persona)}</div>
                    ${uc.metric ? `
                      <div class="usecase-metric">
                        <strong>${escapeHtml(uc.metric.value)}</strong>
                        <span>${escapeHtml(uc.metric.label)}</span>
                      </div>` : ""}
                  </div>
                  <p class="usecase-trigger">${escapeHtml(uc.trigger)}</p>
                  <div class="usecase-flow">${flow}</div>
                  <div class="usecase-outcome">
                    <span>Outcome</span>
                    <p>${escapeHtml(uc.outcome)}</p>
                  </div>
                </div>
              </article>`;
          }).join("")}
        </div>
      </div>`;
    overlay.classList.add("open");
  }

  function openOverview(title, overview, caption) {
    const overlay = document.getElementById("modal-overlay");
    const titleEl = document.getElementById("modal-title");
    const captionEl = document.getElementById("modal-caption");
    const mermaidEl = document.getElementById("modal-mermaid");
    const ov = overview || {};
    const timeline = ov.timeline || [];
    const outstanding = ov.outstanding || [];
    const stateLabel = { done: "Done", active: "In progress", upcoming: "Planned" };

    titleEl.textContent = title;
    captionEl.textContent = caption || "";
    mermaidEl.innerHTML = `
      <div class="overview-wrap">
        <div class="overview-hero">
          <div class="overview-hero-main">
            <div class="overview-hero-kicker">Requesting department</div>
            <div class="overview-hero-dept">${escapeHtml(ov.department || "-")}</div>
            <p class="overview-hero-need">${escapeHtml(ov.businessNeed || "")}</p>
          </div>
          <div class="overview-hero-delivery">
            <span>Target delivery</span>
            <strong>${escapeHtml(ov.delivery || "TBC")}</strong>
          </div>
        </div>

        <div class="overview-grid">
          <section class="overview-panel overview-problem">
            <h4>Original problem statement</h4>
            <p>${escapeHtml(ov.problem || "")}</p>
          </section>

          <section class="overview-panel overview-now">
            <h4>Current status</h4>
            <p>${escapeHtml(ov.nowFocus || "")}</p>
          </section>
        </div>

        <section class="overview-panel">
          <h4>Historic timeline</h4>
          <ol class="overview-timeline">
            ${timeline.map((m) => `
              <li class="ov-step state-${escapeHtml(m.state || "done")}">
                <span class="ov-dot"></span>
                <div class="ov-step-body">
                  <div class="ov-step-head">
                    <span class="ov-date">${escapeHtml(m.date || "")}</span>
                    <span class="ov-tag">${escapeHtml(stateLabel[m.state] || "Done")}</span>
                  </div>
                  <div class="ov-step-title">${escapeHtml(m.title || "")}</div>
                  ${m.detail ? `<p class="ov-step-detail">${escapeHtml(m.detail)}</p>` : ""}
                </div>
              </li>
            `).join("")}
          </ol>
        </section>

        <section class="overview-panel">
          <h4>Outstanding milestones</h4>
          <div class="overview-outstanding">
            ${outstanding.map((o) => `
              <div class="ov-milestone">
                <div class="ov-milestone-text">
                  <strong>${escapeHtml(o.title || "")}</strong>
                  ${o.detail ? `<span>${escapeHtml(o.detail)}</span>` : ""}
                </div>
                <span class="ov-eta">${escapeHtml(o.eta || ov.delivery || "TBC")}</span>
              </div>
            `).join("")}
          </div>
        </section>
      </div>`;
    overlay.classList.add("open");
  }

  function close() {
    document.getElementById("modal-overlay").classList.remove("open");
  }

  document.getElementById("modal-close").addEventListener("click", close);
  document.getElementById("modal-overlay").addEventListener("click", (e) => {
    if (e.target.id === "modal-overlay") close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  return { open, openMatrix, openFunctionalities, openUseCases, openOverview, close };
})();
