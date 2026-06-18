// Shared visual "chrome" for every app scene: heading, side caption panel,
// CTA button and "How it works" button. Keeps the four app scenes focused
// on just their simulation logic.
window.PA_CHROME = (function () {
  const COLORS = {
    white: 0xffffff,
    paper: 0xf5f7fa,
    navy900: 0x0b2545,
    navy700: 0x14406b,
    navy100: 0xe7edf5,
    orange500: 0xf5a623,
    orange600: 0xe08e00,
    inkMuted: 0x5b6b7f,
    success: 0x2e9e6b,
    danger: 0xd6453d,
  };

  const GAME_W = 1280;
  const GAME_H = 760;
  const PANEL_W = 380;
  const PANEL_X = GAME_W - PANEL_W;

  function drawBackdrop(scene) {
    scene.add.rectangle(0, 0, GAME_W, GAME_H, COLORS.white).setOrigin(0, 0).setDepth(-20);

    // Faint topographic-line motif drifting in the simulation area, echoing
    // the corporate reference image but lightened onto a white field.
    const lines = scene.add.graphics();
    lines.setDepth(-10);
    for (let i = 0; i < 6; i++) {
      lines.lineStyle(1, COLORS.navy100, 0.6);
      const y = 90 + i * 110;
      lines.beginPath();
      lines.moveTo(0, y);
      for (let x = 0; x <= PANEL_X; x += 40) {
        lines.lineTo(x, y + Math.sin(x / 90 + i) * 10);
      }
      lines.strokePath();
    }
    scene.tweens.add({
      targets: lines,
      x: 18,
      alpha: 0.72,
      duration: 6200,
      yoyo: true,
      repeat: -1,
      ease: "Sine.easeInOut",
    });
    return lines;
  }

  function makeButton(scene, x, y, width, height, label, opts) {
    opts = opts || {};
    const filled = opts.filled !== false;
    const container = scene.add.container(x, y);

    const bg = scene.add.rectangle(0, 0, width, height, filled ? COLORS.orange500 : COLORS.white, 1)
      .setStrokeStyle(filled ? 0 : 1.5, COLORS.navy700)
      .setOrigin(0.5);
    const txt = scene.add.text(0, 0, label, {
      fontFamily: "Inter, sans-serif",
      fontSize: opts.fontSize || "15px",
      fontStyle: "700",
      color: filled ? "#0B2545" : "#14406B",
    }).setOrigin(0.5);

    container.add([bg, txt]);
    container.setSize(width, height);
    bg.setInteractive({ useHandCursor: true });

    bg.on("pointerover", () => {
      bg.setFillStyle(filled ? COLORS.orange600 : COLORS.navy100);
      scene.tweens.add({ targets: container, scaleX: 1.025, scaleY: 1.025, duration: 120, ease: "Sine.easeOut" });
    });
    bg.on("pointerout", () => {
      bg.setFillStyle(filled ? COLORS.orange500 : COLORS.white);
      scene.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 140, ease: "Sine.easeOut" });
    });

    container.setAlpha(0).setY(y + 6);
    scene.tweens.add({
      targets: container,
      alpha: 1,
      y,
      duration: 360,
      ease: "Sine.easeOut",
      delay: opts.delay || 0,
    });

    container.setLabel = (text) => txt.setText(text);
    container.button = bg;
    return container;
  }

  /**
   * Builds the standard app-scene layout: header (eyebrow/title/tagline) +
   * right-hand caption panel + CTA button + "How it works" button.
   * Returns the simulation drawing area rect plus the CTA button object.
   */
  function buildAppScene(scene, content) {
    drawBackdrop(scene);

    // Header, top-left of the simulation area.
    scene.add.text(40, 32, content.tagline.toUpperCase(), {
      fontFamily: "Inter, sans-serif",
      fontSize: "12px",
      fontStyle: "700",
      color: "#E08E00",
      letterSpacing: 2,
    });
    scene.add.text(40, 52, content.title, {
      fontFamily: "Inter, sans-serif",
      fontSize: "30px",
      fontStyle: "800",
      color: "#0B2545",
    });

    // Right panel.
    scene.add.rectangle(PANEL_X, 0, PANEL_W, GAME_H, COLORS.paper).setOrigin(0, 0);
    scene.add.rectangle(PANEL_X, 0, 2, GAME_H, COLORS.navy100).setOrigin(0, 0);

    let cursorY = 36;
    content.body.forEach((para) => {
      const t = scene.add.text(PANEL_X + 28, cursorY, para, {
        fontFamily: "Inter, sans-serif",
        fontSize: "13px",
        color: "#5B6B7F",
        lineSpacing: 3,
        wordWrap: { width: PANEL_W - 56 },
      });
      cursorY += t.height + 12;
    });

    if (content.maturity || content.currentState || content.nextDirection) {
      const cardY = cursorY + 8;
      const cardH = 148;
      scene.add.rectangle(PANEL_X + 28, cardY, PANEL_W - 56, cardH, COLORS.white)
        .setOrigin(0, 0)
        .setStrokeStyle(1, COLORS.navy100);

      if (content.maturity) {
        scene.add.text(PANEL_X + 44, cardY + 16, content.maturity.toUpperCase(), {
          fontFamily: "Inter, sans-serif",
          fontSize: "10.5px",
          fontStyle: "800",
          color: "#E08E00",
          letterSpacing: 1.1,
        });
      }

      let nextTextY = cardY + 42;
      if (content.currentState) {
        const currentText = scene.add.text(PANEL_X + 44, cardY + 38, "Now: " + content.currentState, {
          fontFamily: "Inter, sans-serif",
          fontSize: "12px",
          fontStyle: "600",
          color: "#0B2545",
          lineSpacing: 3,
          wordWrap: { width: PANEL_W - 88 },
        });
        nextTextY = currentText.y + currentText.height + 10;
      }

      if (content.nextDirection) {
        scene.add.text(PANEL_X + 44, nextTextY, "Next: " + content.nextDirection, {
          fontFamily: "Inter, sans-serif",
          fontSize: "12px",
          color: "#5B6B7F",
          lineSpacing: 3,
          wordWrap: { width: PANEL_W - 88 },
        });
      }

      cursorY += cardH + 24;
    }

    const insightTop = cursorY + 4;
    const insightH = 112;
    const insightBox = scene.add.rectangle(PANEL_X + 28, insightTop, PANEL_W - 56, insightH, COLORS.navy900)
      .setOrigin(0, 0);
    const insightEyebrow = scene.add.text(PANEL_X + 44, insightTop + 16, "WHAT THIS SHOWS", {
      fontFamily: "Inter, sans-serif",
      fontSize: "10.5px",
      fontStyle: "800",
      color: "#F5A623",
      letterSpacing: 1.2,
    });
    const insightTitle = scene.add.text(PANEL_X + 44, insightTop + 38, content.defaultInsight?.title || "Ready to run", {
      fontFamily: "Inter, sans-serif",
      fontSize: "14px",
      fontStyle: "800",
      color: "#FFFFFF",
      wordWrap: { width: PANEL_W - 88 },
    });
    const insightBody = scene.add.text(PANEL_X + 44, insightTop + 62, content.defaultInsight?.body || "Use the action button to see the business flow step by step.", {
      fontFamily: "Inter, sans-serif",
      fontSize: "11.5px",
      color: "#DDE7F2",
      lineSpacing: 2,
      wordWrap: { width: PANEL_W - 88 },
    });
    const insight = {
      box: insightBox,
      eyebrow: insightEyebrow,
      title: insightTitle,
      body: insightBody,
      set: (title, body, tone) => {
        insightTitle.setText(title);
        insightBody.setText(body);
        const fill = tone === "success" ? COLORS.success : tone === "danger" ? COLORS.danger : COLORS.navy900;
        insightBox.setFillStyle(fill);
      },
    };

    cursorY += insightH + 18;

    const controlsY = GAME_H - 178;
    const ctaBtn = makeButton(scene, PANEL_X + PANEL_W / 2, controlsY + 30, PANEL_W - 56, 46, content.cta || "Try it", { filled: true });

    const secondaryCount = 1
      + (content.decisionMatrix ? 1 : 0)
      + (content.functionalities ? 1 : 0)
      + (content.useCases ? 1 : 0);
    const secondaryGap = 10;
    const secondaryBtnW = secondaryCount > 1
      ? (PANEL_W - 56 - secondaryGap * (secondaryCount - 1)) / secondaryCount
      : PANEL_W - 56;
    const secondaryStartX = PANEL_X + 28 + secondaryBtnW / 2;
    const secondaryFont = secondaryCount >= 4 ? "13px" : "15px";
    let secondaryIndex = 0;
    const nextSecondaryX = () => secondaryStartX + (secondaryBtnW + secondaryGap) * secondaryIndex++;
    const secondaryOpts = (delay) => ({ filled: false, delay, fontSize: secondaryFont });
    const howBtn = makeButton(scene, nextSecondaryX(), controlsY + 90, secondaryBtnW, 42, "Diagram", secondaryOpts(60));
    if (content.decisionMatrix) {
      const matrixBtn = makeButton(scene, nextSecondaryX(), controlsY + 90, secondaryBtnW, 42, "Strategy", secondaryOpts(90));
      matrixBtn.button.on("pointerdown", () => {
        window.PA_MODAL.openMatrix(content.title + " - strategy visual", content.decisionMatrix, content.decisionCaption);
      });
    }
    if (content.functionalities) {
      const funcsBtn = makeButton(scene, nextSecondaryX(), controlsY + 90, secondaryBtnW, 42, "Functions", secondaryOpts(120));
      funcsBtn.button.on("pointerdown", () => {
        window.PA_MODAL.openFunctionalities(content.title + " - functionality list", content.functionalities, content.functionalitiesCaption);
      });
    }
    if (content.useCases) {
      const useBtn = makeButton(scene, nextSecondaryX(), controlsY + 90, secondaryBtnW, 42, "Use Cases", secondaryOpts(150));
      useBtn.button.on("pointerdown", () => {
        window.PA_MODAL.openUseCases(content.title + " - use cases", content.useCases, content.useCasesCaption);
      });
    }
    howBtn.button.on("pointerdown", () => {
      window.PA_MODAL.open(content.title + " - how it works", content.mermaid, content.modalCaption);
    });

    const backTxt = scene.add.text(PANEL_X + 28, GAME_H - 46, "< Back to Ecosystem", {
      fontFamily: "Inter, sans-serif",
      fontSize: "13px",
      fontStyle: "600",
      color: "#14406B",
    }).setInteractive({ useHandCursor: true });
    backTxt.on("pointerdown", () => window.PA_ROUTER.goTo("Ecosystem"));
    backTxt.on("pointerover", () => backTxt.setColor("#E08E00"));
    backTxt.on("pointerout", () => backTxt.setColor("#14406B"));

    return {
      simArea: { x: 0, y: 0, width: PANEL_X, height: GAME_H },
      ctaButton: ctaBtn,
      insight,
      panelBottomY: controlsY,
    };
  }

  return { COLORS, GAME_W, GAME_H, PANEL_W, PANEL_X, drawBackdrop, makeButton, buildAppScene };
})();
