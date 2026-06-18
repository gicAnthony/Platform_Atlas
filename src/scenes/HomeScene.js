class HomeScene extends Phaser.Scene {
  constructor() {
    super("Home");
  }

  create() {
    const C = window.PA_CHROME;
    const content = window.PA_CONTENT.home;
    this.cameras.main.fadeIn(220, 255, 255, 255);
    window.PA_NAV.setActive("Home");

    this.add.rectangle(0, 0, C.GAME_W, C.GAME_H, C.COLORS.white).setOrigin(0, 0);

    // Drifting topographic line field - the reference image's motif,
    // lightened onto white and pushed behind the hero content.
    this.lineGraphics = this.add.graphics().setDepth(-10);
    this.phase = 0;

    // Dotted grid accent, top-right corner (echoes the reference image).
    const dots = this.add.graphics().setDepth(-9);
    dots.fillStyle(C.COLORS.orange500, 0.55);
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 6; col++) {
        dots.fillCircle(C.GAME_W - 40 - col * 16, 30 + row * 16, 2);
      }
    }

    // Hero copy.
    this.add.text(C.GAME_W / 2, 96, content.eyebrow.toUpperCase(), {
      fontFamily: "Inter, sans-serif",
      fontSize: "13px",
      fontStyle: "700",
      color: "#E08E00",
      letterSpacing: 3,
    }).setOrigin(0.5);

    this.add.text(C.GAME_W / 2, 140, content.headline, {
      fontFamily: "Inter, sans-serif",
      fontSize: "38px",
      fontStyle: "800",
      color: "#0B2545",
      align: "center",
    }).setOrigin(0.5);

    this.add.text(C.GAME_W / 2, 188, content.sub, {
      fontFamily: "Inter, sans-serif",
      fontSize: "15px",
      color: "#5B6B7F",
      align: "center",
      wordWrap: { width: 620 },
    }).setOrigin(0.5);

    // App cards.
    const keys = ["classiq", "docuweave", "guardium", "townplanner"];
    const cardW = 270, cardH = 230, gap = 30;
    const totalW = keys.length * cardW + (keys.length - 1) * gap;
    const startX = (C.GAME_W - totalW) / 2 + cardW / 2;
    const cardY = 380;

    keys.forEach((k, i) => {
      const data = window.PA_CONTENT[k];
      this.buildCard(startX + i * (cardW + gap), cardY, cardW, cardH, data);
    });

    // Ecosystem CTA.
    const eco = C.makeButton(this, C.GAME_W / 2, 600, 280, 48, "See how they connect →", { filled: true });
    eco.button.on("pointerdown", () => window.PA_ROUTER.goTo("Ecosystem"));
  }

  buildCard(x, y, w, h, data) {
    const C = window.PA_CHROME;
    const container = this.add.container(x, y);

    const bg = this.add.rectangle(0, 0, w, h, C.COLORS.paper).setStrokeStyle(1, C.COLORS.navy100);
    const accent = this.add.rectangle(-w / 2, -h / 2, 46, 6, data.nodeColor).setOrigin(0, 0);

    const title = this.add.text(-w / 2 + 24, -h / 2 + 30, data.title, {
      fontFamily: "Inter, sans-serif",
      fontSize: "20px",
      fontStyle: "800",
      color: "#0B2545",
    });

    const tagline = this.add.text(-w / 2 + 24, -h / 2 + 60, data.tagline, {
      fontFamily: "Inter, sans-serif",
      fontSize: "12.5px",
      fontStyle: "700",
      color: "#E08E00",
    });

    const summary = this.add.text(-w / 2 + 24, -h / 2 + 92, data.summary, {
      fontFamily: "Inter, sans-serif",
      fontSize: "13.5px",
      color: "#5B6B7F",
      wordWrap: { width: w - 48 },
      lineSpacing: 4,
    });

    const explore = this.add.text(-w / 2 + 24, h / 2 - 36, "Explore →", {
      fontFamily: "Inter, sans-serif",
      fontSize: "13.5px",
      fontStyle: "700",
      color: "#14406B",
    });

    container.add([bg, accent, title, tagline, summary, explore]);
    container.setSize(w, h);
    bg.setInteractive({ useHandCursor: true });

    bg.on("pointerover", () => {
      bg.setStrokeStyle(1.5, data.nodeColor);
      explore.setColor("#E08E00");
      this.tweens.add({ targets: container, y: y - 4, duration: 160, ease: "Sine.easeOut" });
    });
    bg.on("pointerout", () => {
      bg.setStrokeStyle(1, C.COLORS.navy100);
      explore.setColor("#14406B");
      this.tweens.add({ targets: container, y: y, duration: 160, ease: "Sine.easeOut" });
    });
    bg.on("pointerdown", () => window.PA_ROUTER.goTo(data.key));

    return container;
  }

  update(time) {
    const C = window.PA_CHROME;
    this.phase = time / 1400;
    const g = this.lineGraphics;
    g.clear();
    for (let i = 0; i < 7; i++) {
      g.lineStyle(1, C.COLORS.navy100, 0.7);
      const y = 250 + i * 60;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= C.GAME_W; x += 32) {
        g.lineTo(x, y + Math.sin(x / 110 + this.phase + i) * 8);
      }
      g.strokePath();
    }
  }
}
