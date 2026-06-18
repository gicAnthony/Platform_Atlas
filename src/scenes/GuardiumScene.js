// "The Security Checkpoint" - a hinged barrier arm only swings open for the
// role that's allowed through. Every attempt is written to a visible log,
// mirroring how Guardium audits every access decision.
class GuardiumScene extends Phaser.Scene {
  constructor() {
    super("Guardium");
  }

  create() {
    const C = window.PA_CHROME;
    const content = window.PA_CONTENT.guardium;
    this.cameras.main.fadeIn(220, 255, 255, 255);
    window.PA_NAV.setActive("Guardium");
    this.matter.world.setGravity(0, 0);

    const { simArea, ctaButton, insight } = C.buildAppScene(this, content);
    this.busy = false;
    this.insight = insight;
    this.selectedRole = content.roleA;

    const laneY = simArea.height / 2 + 20;
    const startX = 90;
    const gateX = simArea.width / 2 + 40;
    const passX = simArea.width - 110;

    // Lane.
    this.add.rectangle(startX - 30, laneY, passX - startX + 60, 4, C.COLORS.navy100).setOrigin(0, 0.5);
    this.add.text(startX - 30, laneY + 26, "Entrance", { fontFamily: "Inter, sans-serif", fontSize: "12px", fontStyle: "700", color: "#5B6B7F" });
    this.add.text(passX - 30, laneY + 26, "Inside", { fontFamily: "Inter, sans-serif", fontSize: "12px", fontStyle: "700", color: "#5B6B7F" });

    // Hinged barrier arm - pivots up to allow, stays down to block.
    const anchor = this.matter.add.circle(gateX, laneY, 4, { isStatic: true, render: { visible: false } });
    this.gateArm = this.matter.add.rectangle(gateX, laneY, 90, 6, { render: { visible: false } });
    this.matter.add.constraint(anchor, this.gateArm, 0, 1, { pointA: { x: 0, y: 0 }, pointB: { x: -45, y: 0 } });
    this.gateGfx = this.add.rectangle(gateX, laneY, 90, 6, C.COLORS.danger).setOrigin(0.5);
    this.add.circle(gateX - 45, laneY, 6, C.COLORS.navy900);

    this.add.text(gateX, laneY - 50, "Checkpoint", {
      fontFamily: "Inter, sans-serif", fontSize: "13px", fontStyle: "800", color: "#0B2545",
    }).setOrigin(0.5);

    // Role toggle.
    const roleA = C.makeButton(this, gateX - 230, laneY - 130, 130, 38, content.roleA, { filled: true });
    const roleB = C.makeButton(this, gateX - 90, laneY - 130, 130, 38, content.roleB, { filled: false });
    const setRole = (role, a, b) => {
      this.selectedRole = role;
      a.button.setFillStyle(C.COLORS.orange500);
      b.button.setFillStyle(C.COLORS.white);
    };
    roleA.button.on("pointerdown", () => setRole(content.roleA, roleA, roleB));
    roleB.button.on("pointerdown", () => setRole(content.roleB, roleB, roleA));

    // Access log.
    this.add.text(40, simArea.height - 150, "ACCESS LOG", {
      fontFamily: "Inter, sans-serif", fontSize: "11px", fontStyle: "700", color: "#5B6B7F", letterSpacing: 1.5,
    });
    this.logLines = [];
    for (let i = 0; i < 4; i++) {
      this.logLines.push(this.add.text(40, simArea.height - 128 + i * 20, "", {
        fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#5B6B7F",
      }));
    }

    ctaButton.button.on("pointerdown", () => this.attemptAccess(startX, gateX, passX, laneY));
  }

  pushLog(text, ok) {
    const C = window.PA_CHROME;
    for (let i = this.logLines.length - 1; i > 0; i--) {
      this.logLines[i].setText(this.logLines[i - 1].text).setColor(this.logLines[i - 1].style.color);
    }
    this.logLines[0].setText(text).setColor(ok ? "#2E9E6B" : "#D6453D");
  }

  attemptAccess(startX, gateX, passX, laneY) {
    if (this.busy) return;
    this.busy = true;
    const C = window.PA_CHROME;
    const content = window.PA_CONTENT.guardium;
    const allowed = this.selectedRole === content.roleA;
    const time = new Date().toLocaleTimeString();
    this.setDecision("checking");

    const avatar = this.add.circle(startX, laneY - 18, 13, C.COLORS.navy700).setStrokeStyle(2, C.COLORS.navy900);

    this.tweens.add({
      targets: avatar,
      x: gateX - 60,
      duration: 650,
      ease: "Sine.easeInOut",
      onComplete: () => {
        if (allowed) {
          this.matter.body.setAngularVelocity(this.gateArm, -0.2);
          this.tweens.add({
            targets: this.gateGfx,
            angle: -80,
            duration: 380,
            ease: "Back.easeOut",
            onUpdate: () => this.gateGfx.setPosition(this.gateArm.position.x, this.gateArm.position.y),
          });
          this.gateGfx.setFillStyle(C.COLORS.success);
          this.setDecision("allowed");
          this.pushLog(`${time} - ${this.selectedRole}: ACCESS GRANTED`, true);

          this.tweens.add({
            targets: avatar,
            x: passX,
            delay: 250,
            duration: 650,
            ease: "Sine.easeInOut",
            onComplete: () => {
              this.time.delayedCall(500, () => {
                this.tweens.add({
                  targets: this.gateGfx, angle: 0, duration: 320, ease: "Sine.easeIn",
                  onComplete: () => { this.matter.body.setAngularVelocity(this.gateArm, 0); this.gateGfx.setFillStyle(C.COLORS.danger); },
                });
                this.tweens.add({ targets: avatar, alpha: 0, duration: 350, onComplete: () => { avatar.destroy(); this.busy = false; } });
              });
            },
          });
        } else {
          this.gateGfx.setFillStyle(C.COLORS.danger);
          this.setDecision("denied");
          this.cameras.main.flash(150, 214, 69, 61);
          this.pushLog(`${time} - ${this.selectedRole}: ACCESS DENIED`, false);
          this.tweens.add({
            targets: avatar,
            x: startX,
            duration: 500,
            ease: "Back.easeOut",
            onComplete: () => this.time.delayedCall(300, () => { avatar.destroy(); this.busy = false; }),
          });
        }
      },
    });
  }

  setDecision(key) {
    const stage = window.PA_CONTENT.guardium.stages[key];
    if (!stage || !this.insight) return;
    this.insight.set(stage.title, stage.body, stage.tone);
  }
}
