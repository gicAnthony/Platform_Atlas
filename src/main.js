(function () {
  const C = window.PA_CHROME;

  const config = {
    type: Phaser.AUTO,
    parent: "game-container",
    width: C.GAME_W,
    height: C.GAME_H,
    backgroundColor: "#ffffff",
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    physics: {
      default: "matter",
      matter: {
        gravity: { x: 0, y: 1 },
        debug: false,
      },
    },
    scene: [
      BootScene,
      HomeScene,
      EcosystemScene,
      ClassIqScene,
      DocuWeaveScene,
      GuardiumScene,
      TownPlannerScene,
    ],
  };

  const game = new Phaser.Game(config);

  window.PA_ROUTER = {
    transitioning: false,
    goTo(key) {
      if (this.transitioning) return;
      const actives = game.scene.getScenes(true);
      const current = actives[0];
      if (current && current.scene.key === key) return;

      const finish = () => {
        // game.scene.start() on the global manager does not stop other
        // running scenes by itself - stop everything explicitly so scenes
        // never stack/render on top of one another.
        actives.forEach((s) => game.scene.stop(s.scene.key));
        game.scene.start(key);
        this.transitioning = false;
      };

      this.transitioning = true;
      if (current && current.cameras && current.cameras.main) {
        current.cameras.main.fadeOut(180, 255, 255, 255);
        current.cameras.main.once("camerafadeoutcomplete", finish);
      } else {
        finish();
      }
    },
  };

  window.PA_GAME = game;
})();
