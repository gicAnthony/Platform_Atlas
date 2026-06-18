// Spring-physics node graph: four app nodes tethered to a central Guardium
// hub. Dragging a node stretches the spring and it settles back, the physical
// metaphor for "every app answers to the same identity/access check."
class EcosystemScene extends Phaser.Scene {
  constructor() {
    super("Ecosystem");
  }

  create() {
    const C = window.PA_CHROME;
    const content = window.PA_CONTENT.ecosystem;
    this.cameras.main.fadeIn(220, 255, 255, 255);
    window.PA_NAV.setActive("Ecosystem");
    this.matter.world.setGravity(0, 0);

    C.drawBackdrop(this);

    this.add.text(40, 32, "ECOSYSTEM".toUpperCase(), {
      fontFamily: "Inter, sans-serif", fontSize: "12px", fontStyle: "700", color: "#E08E00", letterSpacing: 2,
    });
    this.add.text(40, 52, content.title, {
      fontFamily: "Inter, sans-serif", fontSize: "30px", fontStyle: "800", color: "#0B2545",
    });

    // Side caption panel (reuse same geometry as app scenes for consistency).
    this.add.rectangle(C.PANEL_X, 0, C.PANEL_W, C.GAME_H, C.COLORS.paper).setOrigin(0, 0);
    this.add.rectangle(C.PANEL_X, 0, 2, C.GAME_H, C.COLORS.navy100).setOrigin(0, 0);

    let cursorY = 36;
    content.body.forEach((para) => {
      const t = this.add.text(C.PANEL_X + 28, cursorY, para, {
        fontFamily: "Inter, sans-serif", fontSize: "14.5px", color: "#5B6B7F",
        lineSpacing: 6, wordWrap: { width: C.PANEL_W - 56 },
      });
      cursorY += t.height + 18;
    });

    // Two-by-two action grid: Architecture / Strategy on top, Functions / Use Cases below.
    const actionGap = 10;
    const actionW = (C.PANEL_W - 56 - actionGap) / 2;
    const colA = C.PANEL_X + 28 + actionW / 2;
    const colB = colA + actionW + actionGap;
    const rowAY = cursorY + 20;
    const rowBY = rowAY + 42 + actionGap;
    const howBtn = C.makeButton(this, colA, rowAY, actionW, 42, "Architecture", { filled: true });
    const matrixBtn = C.makeButton(this, colB, rowAY, actionW, 42, "Strategy", { filled: false, delay: 60 });
    const funcsBtn = C.makeButton(this, colA, rowBY, actionW, 42, "Functions", { filled: false, delay: 100 });
    const useBtn = C.makeButton(this, colB, rowBY, actionW, 42, "Use Cases", { filled: false, delay: 140 });
    matrixBtn.button.on("pointerdown", () => {
      window.PA_MODAL.openMatrix("Ecosystem - strategy visual", content.decisionMatrix, content.decisionCaption);
    });
    funcsBtn.button.on("pointerdown", () => {
      window.PA_MODAL.openFunctionalities("Ecosystem - functionality list", content.functionalities, content.functionalitiesCaption);
    });
    useBtn.button.on("pointerdown", () => {
      window.PA_MODAL.openUseCases("Ecosystem - use cases", content.useCases, content.useCasesCaption);
    });
    howBtn.button.on("pointerdown", () => {
      window.PA_MODAL.open("Ecosystem - architecture", content.mermaid, content.modalCaption);
    });

    const boardY = rowBY + 38;
    this.add.rectangle(C.PANEL_X + 28, boardY, C.PANEL_W - 56, 210, C.COLORS.white)
      .setOrigin(0, 0)
      .setStrokeStyle(1, C.COLORS.navy100);
    this.add.text(C.PANEL_X + 44, boardY + 14, "PORTFOLIO STATUS", {
      fontFamily: "Inter, sans-serif",
      fontSize: "10.5px",
      fontStyle: "800",
      color: "#E08E00",
      letterSpacing: 1.2,
    });
    this.add.text(C.PANEL_X + 44, boardY + 34, "Now and next", {
      fontFamily: "Inter, sans-serif",
      fontSize: "14px",
      fontStyle: "800",
      color: "#0B2545",
    });
    content.portfolio.forEach((row, i) => {
      const y = boardY + 60 + i * 36;
      this.add.text(C.PANEL_X + 44, y, row.app + ": " + row.state, {
        fontFamily: "Inter, sans-serif",
        fontSize: "11px",
        fontStyle: "800",
        color: "#0B2545",
      });
      this.add.text(C.PANEL_X + 44, y + 11, "Next: " + row.next, {
        fontFamily: "Inter, sans-serif",
        fontSize: "10px",
        color: "#5B6B7F",
        lineSpacing: 2,
        wordWrap: { width: C.PANEL_W - 88 },
      });
    });

    // ----- physics graph -----
    const centerX = C.PANEL_X / 2;
    const centerY = C.GAME_H / 2 + 30;

    const hub = this.matter.add.circle(centerX, centerY, 56, {
      isStatic: true,
      render: { visible: false },
    });
    const hubPulse = this.add.circle(centerX, centerY, 70, C.COLORS.orange500, 0.11);
    this.tweens.add({
      targets: hubPulse,
      scaleX: 1.22,
      scaleY: 1.22,
      alpha: 0,
      duration: 1800,
      repeat: -1,
      ease: "Sine.easeOut",
    });
    this.add.circle(centerX, centerY, 56, C.COLORS.navy900);
    this.add.text(centerX, centerY, "Guardium", {
      fontFamily: "Inter, sans-serif", fontSize: "14px", fontStyle: "800", color: "#FFFFFF", align: "center",
    }).setOrigin(0.5);
    this.add.text(centerX, centerY + 76, "identity & access for every app", {
      fontFamily: "Inter, sans-serif", fontSize: "11.5px", fontStyle: "600", color: "#5B6B7F", align: "center",
    }).setOrigin(0.5);

    const radius = 220;
    const apps = ["classiq", "docuweave", "townplanner"];
    this.nodeLabels = [];
    this.nodeBodies = [];
    this.constraints = [];

    apps.forEach((key, i) => {
      const data = window.PA_CONTENT[key];
      const angle = (i / apps.length) * Math.PI * 2 - Math.PI / 2;
      const x = centerX + Math.cos(angle) * radius;
      const y = centerY + Math.sin(angle) * radius;

      const body = this.matter.add.circle(x, y, 46, {
        restitution: 0.6,
        frictionAir: 0.08,
        render: { visible: false },
      });

      const circleGfx = this.add.circle(x, y, 46, data.nodeColor).setInteractive({ useHandCursor: true, draggable: true });
      const nodeTitle = data.title === "Town-Planner" ? "Town\nPlanner" : data.title;
      const label = this.add.text(x, y, nodeTitle, {
        fontFamily: "Inter, sans-serif", fontSize: "13px", fontStyle: "800", color: "#FFFFFF", align: "center",
        wordWrap: { width: 80 },
      }).setOrigin(0.5);

      const constraint = this.matter.add.constraint(hub, body, radius, 0.02, {
        damping: 0.12,
      });

      let wasDragged = false;
      this.input.setDraggable(circleGfx);
      circleGfx.on("dragstart", () => { wasDragged = false; });
      circleGfx.on("drag", (pointer, dragX, dragY) => {
        wasDragged = true;
        this.matter.body.setPosition(body, { x: dragX, y: dragY });
        this.matter.body.setVelocity(body, { x: 0, y: 0 });
      });
      circleGfx.on("pointerover", () => circleGfx.setScale(1.06));
      circleGfx.on("pointerout", () => circleGfx.setScale(1));
      circleGfx.on("pointerup", () => {
        if (!wasDragged) window.PA_ROUTER.goTo(data.key);
      });

      this.nodeLabels.push({ gfx: circleGfx, label, body });
    });

    const hint = this.add.text(centerX, centerY - radius - 56, "Drag a node - it always settles back. Click to open that app.", {
      fontFamily: "Inter, sans-serif", fontSize: "12.5px", fontStyle: "600", color: "#5B6B7F",
    }).setOrigin(0.5);

  }

  update() {
    this.nodeLabels.forEach((n) => {
      n.gfx.setPosition(n.body.position.x, n.body.position.y);
      n.label.setPosition(n.body.position.x, n.body.position.y);
    });
  }
}
