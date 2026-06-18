// "The Learning Conveyor" - a learner token travels Enrol -> Learn -> Assess
// -> Credential. The Assess gate is a real hinged physics barrier that has
// to swing open before the learner can pass.
class ClassIqScene extends Phaser.Scene {
  constructor() {
    super("ClassIq");
  }

  create() {
    const C = window.PA_CHROME;
    const content = window.PA_CONTENT.classiq;
    this.cameras.main.fadeIn(220, 255, 255, 255);
    window.PA_NAV.setActive("ClassIq");
    this.matter.world.setGravity(0, 0);

    const { simArea, ctaButton, insight } = C.buildAppScene(this, content);
    this.busy = false;
    this.insight = insight;

    const beltY = simArea.height / 2 + 60;
    const stationXs = [110, simArea.width / 2 - 60, simArea.width / 2 + 220, simArea.width - 120];
    const labels = ["Enrol", "Learn", "Assess", "Credential"];

    // Belt.
    this.add.rectangle(60, beltY, simArea.width - 120, 14, C.COLORS.navy100).setOrigin(0, 0.5);
    this.add.rectangle(60, beltY, simArea.width - 120, 14, C.COLORS.navy700, 0)
      .setStrokeStyle(1, C.COLORS.navy700, 0.25).setOrigin(0, 0.5);

    stationXs.forEach((x, i) => {
      this.add.circle(x, beltY, 7, C.COLORS.navy700);
      this.add.text(x, beltY - 34, labels[i], {
        fontFamily: "Inter, sans-serif", fontSize: "13px", fontStyle: "700", color: "#0B2545",
      }).setOrigin(0.5);
    });

    // Hinged gate at the Assess station - real physics barrier arm.
    const gateX = stationXs[2];
    const anchor = this.matter.add.circle(gateX, beltY - 36, 4, { isStatic: true, render: { visible: false } });
    this.gateArm = this.matter.add.rectangle(gateX, beltY - 18, 6, 36, {
      render: { visible: false },
      chamfer: { radius: 2 },
    });
    this.matter.add.constraint(anchor, this.gateArm, 0, 1, { pointA: { x: 0, y: 0 }, pointB: { x: 0, y: -18 } });
    this.gateGfx = this.add.rectangle(gateX, beltY - 18, 6, 36, C.COLORS.orange500).setOrigin(0.5);

    this.add.text(gateX, beltY + 30, "gate", {
      fontFamily: "Inter, sans-serif", fontSize: "10.5px", fontStyle: "600", color: "#5B6B7F",
    }).setOrigin(0.5);

    ctaButton.button.on("pointerdown", () => this.enrolLearner(stationXs, beltY));

    this.beltY = beltY;
  }

  enrolLearner(stationXs, beltY) {
    if (this.busy) return;
    this.busy = true;
    const C = window.PA_CHROME;

    const token = this.add.circle(stationXs[0], beltY - 18, 14, C.COLORS.orange500).setStrokeStyle(2, C.COLORS.navy900);
    this.setStage(0);

    this.tweens.add({
      targets: token,
      x: stationXs[1],
      duration: 700,
      ease: "Sine.easeInOut",
      onComplete: () => {
        this.setStage(1);
        this.tweens.add({
          targets: token,
          y: beltY - 26,
          duration: 220,
          yoyo: true,
          ease: "Sine.easeInOut",
          onComplete: () => {
            this.tweens.add({
              targets: token,
              x: stationXs[2] - 26,
              duration: 650,
              ease: "Sine.easeInOut",
              onComplete: () => {
                this.setStage(2);
                this.openGateThen(token, stationXs, beltY);
              },
            });
          },
        });
      },
    });
  }

  openGateThen(token, stationXs, beltY) {
    // Real hinge rotation: swing the gate arm up and out of the way.
    this.matter.body.setAngularVelocity(this.gateArm, 0.22);
    this.tweens.add({
      targets: this.gateGfx,
      angle: -85,
      duration: 420,
      ease: "Back.easeOut",
      onUpdate: () => {
        this.gateGfx.setPosition(this.gateArm.position.x, this.gateArm.position.y);
      },
      onComplete: () => {
        this.tweens.add({
          targets: token,
          x: stationXs[3],
          duration: 700,
          ease: "Sine.easeInOut",
          onComplete: () => this.issueCredential(token, stationXs, beltY),
        });
        this.tweens.add({
          targets: this.gateGfx,
          angle: 0,
          delay: 500,
          duration: 380,
          ease: "Sine.easeIn",
          onComplete: () => this.matter.body.setAngularVelocity(this.gateArm, 0),
        });
      },
    });
  }

  issueCredential(token, stationXs, beltY) {
    const C = window.PA_CHROME;
    this.setStage(3);
    this.tweens.add({
      targets: token,
      scale: 1.6,
      duration: 260,
      ease: "Back.easeOut",
      onComplete: () => {
        token.setFillStyle(C.COLORS.navy900);
        const badge = this.add.text(token.x, token.y - 36, "Credential ✓", {
          fontFamily: "Inter, sans-serif", fontSize: "13px", fontStyle: "800", color: "#2E9E6B",
        }).setOrigin(0.5).setAlpha(0);

        this.tweens.add({ targets: badge, alpha: 1, y: badge.y - 14, duration: 380 });

        // Lightweight manual burst (no texture/particle-system needed): small graphics dots.
        for (let i = 0; i < 10; i++) {
          const dot = this.add.circle(token.x, token.y, 3, C.COLORS.orange500);
          const angle = Math.random() * Math.PI * 2;
          const dist = 30 + Math.random() * 30;
          this.tweens.add({
            targets: dot,
            x: token.x + Math.cos(angle) * dist,
            y: token.y + Math.sin(angle) * dist,
            alpha: 0,
            duration: 600,
            ease: "Sine.easeOut",
            onComplete: () => dot.destroy(),
          });
        }

        this.time.delayedCall(900, () => {
          this.tweens.add({
            targets: [token, badge],
            alpha: 0,
            duration: 400,
            onComplete: () => {
              token.destroy();
              badge.destroy();
              this.busy = false;
            },
          });
        });
      },
    });
  }

  setStage(index) {
    const stage = window.PA_CONTENT.classiq.stages[index];
    if (!stage || !this.insight) return;
    this.insight.set(stage.title, stage.body, stage.tone);
  }
}
