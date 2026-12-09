class Enemies extends Phaser.Physics.Arcade.Group {
  constructor(scene) {
    super(scene.physics.world, scene);
    this.scene = scene;

    this.fires = new Fires(this.scene);
    
    this.currentWave = 1;
    this.totalWaves = waves.length + 1;
    this.counterCreated = 0;
    this.waveEnemiesCount = 0;
    this.waveComplete = false;
    
    this.startWave();
  }

  startWave() {
    if (this.currentWave >= this.totalWaves) {
      this.scene.events.emit('all-waves-complete');
      return;
    }

    const wave = waves[this.currentWave - 1];
    this.waveEnemiesCount = wave.count;
    this.counterCreated = 0;
    this.waveComplete = false;

    this.timer = this.scene.time.addEvent({
      delay: wave.delay,
      loop: true,
      callback: this.tick,
      callbackScope: this,
    });
  }

  startNextWave() {
    this.currentWave++;
    this.startWave();
  }

  tick() {
    if (this.counterCreated < this.waveEnemiesCount) {
      this.createEnemy();
    } else {
      this.timer.remove();
      this.waveComplete = true;
    }
  }

  checkAllEnemiesGone() {
    if (!this.waveComplete) return false;
    
    const children = this.getChildren();
    for (let i = 0; i < children.length; i++) {
      if (children[i].active) {
        return false;
      }
    }
    
    return true;
  }

  createEnemy() {
    let enemy = this.getFirstDead();

    if (!enemy) {
      enemy = Enemy.generate(this.scene, this.fires);
      this.add(enemy);
    } else {
      enemy.reset();
    }

    enemy.move();
    ++this.counterCreated;
  }
}