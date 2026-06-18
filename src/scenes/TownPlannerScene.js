// "The City Sandbox" - a proposal block free-falls onto a land parcel,
// settles under gravity, then moves through Submitted -> Simulated ->
// Reviewed -> Approved, growing taller and rippling outward once approved.
class TownPlannerScene extends Phaser.Scene {
  constructor() {
    super("TownPlanner");
  }

  create() {
    const C = window.PA_CHROME;
    const content = window.PA_CONTENT.townplanner;
    this.cameras.main.fadeIn(220, 255, 255, 255);
    window.PA_NAV.setActive("TownPlanner");
    this.matter.world.setGravity(0, 1);

    const { simArea, ctaButton, insight } = C.buildAppScene(this, content);
    this.insight = insight;

    const cols = 3, rows = 2;
    const padding = 60;
    const gridW = simArea.width - padding * 2;
    const gridH = simArea.height - 280;
    const cellW = gridW / cols;
    const cellH = gridH / rows;
    const gridTop = 130;
    const groundY = gridTop + gridH;

    this.parcels = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = padding + c * cellW + cellW / 2;
        const cy = gridTop + r * cellH + cellH / 2;
        const w = cellW - 24, h = cellH - 24;

        const plot = this.add.rectangle(cx, cy, w, h, C.COLORS.paper).setStrokeStyle(1, C.COLORS.navy100);
        const dot = this.add.circle(cx, cy - h / 2 + 16, 5, C.COLORS.navy100).setDepth(2);
        const status = this.add.text(cx, cy - h / 2 + 32, "Open parcel", {
          fontFamily: "Inter, sans-serif", fontSize: "11px", fontStyle: "600", color: "#5B6B7F",
        }).setOrigin(0.5).setDepth(2);

        // Static ground for this parcel so a dropped block lands and rests.
        const ground = this.matter.add.rectangle(cx, cy + h / 2 - 6, w - 8, 8, { isStatic: true, render: { visible: false } });

        this.parcels.push({ cx, cy, w, h, plot, dot, status, occupied: false });
      }
    }

    this.nextParcel = 0;
    ctaButton.button.on("pointerdown", () => this.submitProposal());
  }

  submitProposal() {
    const C = window.PA_CHROME;
    const free = this.parcels.find((p) => !p.occupied);
    if (!free) return;
    free.occupied = true;
    free.dot.setFillStyle(C.COLORS.orange500);

    const stages = ["Submitted", "Simulated", "Reviewed", "Approved"];
    let stageIdx = 0;
    free.status.setText(stages[0]).setColor("#0B2545");
    this.setStage(0);

    const blockW = free.w * 0.32, startH = 22;
    const body = this.matter.add.rectangle(free.cx, free.cy - free.h, blockW, startH, {
      restitution: 0.2,
      friction: 0.6,
      frictionAir: 0.02,
    });
    const gfx = this.add.rectangle(free.cx, free.cy - free.h, blockW, startH, C.COLORS.navy700);

    const tick = this.time.addEvent({
      delay: 40,
      loop: true,
      callback: () => {
        gfx.setPosition(body.position.x, body.position.y);
        gfx.setRotation(body.angle);
      },
    });

    this.time.delayedCall(900, () => this.advanceStage(free, body, gfx, tick, stages, ++stageIdx));
  }

  advanceStage(parcel, body, gfx, tick, stages, stageIdx) {
    if (stageIdx >= stages.length) {
      // Approved: settle the block, grow it like construction completing, ripple outward.
      tick.remove();
      this.matter.body.setStatic(body, true);
      const C = window.PA_CHROME;
      parcel.status.setText("Approved ✓").setColor("#2E9E6B");
      parcel.dot.setFillStyle(C.COLORS.success);

      const finalH = parcel.h * 0.62;
      const finalY = parcel.cy + parcel.h / 2 - 6 - finalH / 2;
      this.tweens.add({
        targets: gfx,
        y: finalY,
        scaleY: finalH / 22,
        duration: 700,
        ease: "Back.easeOut",
        onUpdate: () => { gfx.x = parcel.cx; gfx.rotation = 0; },
      });

      const ripple = this.add.circle(parcel.cx, parcel.cy, 4, C.COLORS.orange500, 0.25).setStrokeStyle(1.5, C.COLORS.orange500, 0.6);
      this.tweens.add({
        targets: ripple,
        radius: Math.max(parcel.w, parcel.h) * 0.75,
        alpha: 0,
        duration: 900,
        ease: "Sine.easeOut",
        onComplete: () => ripple.destroy(),
      });
      return;
    }

    parcel.status.setText(stages[stageIdx]).setColor("#0B2545");
    this.setStage(stageIdx);
    this.time.delayedCall(750, () => this.advanceStage(parcel, body, gfx, tick, stages, stageIdx + 1));
  }

  setStage(index) {
    const stage = window.PA_CONTENT.townplanner.stages[index];
    if (!stage || !this.insight) return;
    this.insight.set(stage.title, stage.body, stage.tone);
  }
}
