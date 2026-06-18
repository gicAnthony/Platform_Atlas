// "The Interactive Document Factory" - a document chip travels through
// extraction, interaction design, approval and reusable record stages.
class DocuWeaveScene extends Phaser.Scene {
  constructor() {
    super("DocuWeave");
  }

  create() {
    const C = window.PA_CHROME;
    const content = window.PA_CONTENT.docuweave;
    this.cameras.main.fadeIn(220, 255, 255, 255);
    window.PA_NAV.setActive("DocuWeave");
    this.matter.world.setGravity(0, 0.9);

    const { simArea, ctaButton, insight } = C.buildAppScene(this, content);
    this.busy = false;
    this.insight = insight;

    const top = 110, bottom = simArea.height - 70;
    const stageNames = ["Source", "Extract", "Interact", "Approve"];
    const rowCount = stageNames.length;
    const rowGap = (bottom - top - 40) / (rowCount - 1);

    this.rowThresholds = [];
    stageNames.forEach((name, row) => {
      const y = top + row * rowGap;
      this.rowThresholds.push(y);
      this.add.text(36, y, name, {
        fontFamily: "Inter, sans-serif", fontSize: "12px", fontStyle: "700", color: "#14406B",
      }).setOrigin(0, 0.5);

      const pegCount = 7;
      const usableW = simArea.width - 170;
      for (let i = 0; i < pegCount; i++) {
        const offset = row % 2 === 0 ? 0 : (usableW / pegCount) / 2;
        const x = 150 + offset + (i * usableW) / pegCount;
        if (x > simArea.width - 40) continue;
        this.matter.add.circle(x, y, 5, { isStatic: true, render: { visible: false } });
        this.add.circle(x, y, 4, C.COLORS.navy100);
      }
    });

    // Walls.
    this.matter.add.rectangle(140, simArea.height / 2, 12, simArea.height, { isStatic: true, render: { visible: false } });
    this.matter.add.rectangle(simArea.width - 20, simArea.height / 2, 12, simArea.height, { isStatic: true, render: { visible: false } });
    this.add.rectangle(140, 0, 2, simArea.height, C.COLORS.navy100).setOrigin(0.5, 0);
    this.add.rectangle(simArea.width - 20, 0, 2, simArea.height, C.COLORS.navy100).setOrigin(0.5, 0);

    // Reusable record tray.
    this.matter.add.rectangle((simArea.width - 20 + 140) / 2, bottom + 26, simArea.width - 160, 16, { isStatic: true, render: { visible: false } });
    this.add.rectangle(140, bottom + 18, simArea.width - 160, 4, C.COLORS.navy700).setOrigin(0, 0.5);
    this.add.text((simArea.width - 20 + 140) / 2, bottom + 42, "Reusable digital record", {
      fontFamily: "Inter, sans-serif", fontSize: "12px", fontStyle: "700", color: "#5B6B7F",
    }).setOrigin(0.5);

    // Stage tracker panel (top-right of sim area).
    this.tracker = [];
    const trackerStages = [...stageNames, "Record"];
    trackerStages.forEach((name, i) => {
      const ty = 36 + i * 22;
      const dot = this.add.circle(simArea.width - 130, ty, 5, C.COLORS.navy100);
      const label = this.add.text(simArea.width - 118, ty, name, {
        fontFamily: "Inter, sans-serif", fontSize: "12px", fontStyle: "600", color: "#5B6B7F",
      }).setOrigin(0, 0.5);
      this.tracker.push({ dot, label, name });
    });

    ctaButton.button.on("pointerdown", () => this.dropDocument(simArea, bottom));
  }

  resetTracker() {
    const C = window.PA_CHROME;
    this.tracker.forEach((t) => {
      t.dot.setFillStyle(C.COLORS.navy100);
      t.label.setColor("#5B6B7F");
    });
  }

  markTracker(index) {
    const C = window.PA_CHROME;
    const t = this.tracker[index];
    if (!t) return;
    t.dot.setFillStyle(C.COLORS.orange500);
    t.label.setColor("#0B2545");
    this.setStage(index);
  }

  dropDocument(simArea, bottom) {
    if (this.busy) return;
    this.busy = true;
    this.resetTracker();
    const C = window.PA_CHROME;

    const startX = 200 + Math.random() * (simArea.width - 400);
    this.setStage(0);
    const body = this.matter.add.circle(startX, 70, 11, {
      restitution: 0.45,
      friction: 0.02,
      frictionAir: 0.012,
    });
    const gfx = this.add.rectangle(startX, 70, 20, 22, C.COLORS.navy700).setStrokeStyle(1.5, C.COLORS.white);

    let passedRows = 0;
    const checkInterval = this.time.addEvent({
      delay: 60,
      loop: true,
      callback: () => {
        gfx.setPosition(body.position.x, body.position.y);
        gfx.setRotation(body.angle);

        while (passedRows < this.rowThresholds.length && body.position.y > this.rowThresholds[passedRows] - 4) {
          this.markTracker(passedRows);
          passedRows++;
        }

        if (body.position.y > bottom - 4) {
          this.markTracker(this.tracker.length - 1);
          checkInterval.remove();
          this.tweens.add({
            targets: gfx,
            alpha: 0,
            delay: 500,
            duration: 400,
            onComplete: () => {
              gfx.destroy();
              this.matter.world.remove(body);
              this.busy = false;
            },
          });
        }
      },
    });
  }

  setStage(index) {
    const stage = window.PA_CONTENT.docuweave.stages[index];
    if (!stage || !this.insight) return;
    this.insight.set(stage.title, stage.body, stage.tone);
  }
}
