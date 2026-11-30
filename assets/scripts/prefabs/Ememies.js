class Enemies extends Phaser.Physics.Arcade.Group {
  constructor(scene) {
    super(scene.physics.world, scene);
    this.scene = scene;

    this.fires = new Fires(this.scene);
    this.countMax = 10;
    this.counterCreated = 0;
    this.counterKilled = 0;


    this.timer = this.scene.time.addEvent({
      delay: 1000,
      loop: true,
      callback: this.tick,
      callbackScope: this,
    });
  }

  tick() {
    if (this.counterCreated < this.countMax) {
      this.createEnemy();
    } else {
      this.timer.remove();
    }
  }

  onEnemyKilled() {
    ++this.counterKilled;    

    if (this.counterKilled >= this.countMax) {
      this.scene.events.emit('enemies-killed');
    }
  }

  createEnemy() {
    let enemy = this.getFirstDead();

    if (!enemy) {
      enemy = Enemy.generate(this.scene, this.fires);
      enemy.on('killed', () => this.onEnemyKilled());
      this.add(enemy);
    } else {
      enemy.reset();
    }

    enemy.move();
    ++this.counterCreated;
  }
}