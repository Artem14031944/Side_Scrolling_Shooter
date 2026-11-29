class Enemy extends Essence {
  static generateAttributes() {
    const x = config.width + 200;
    const y = Phaser.Math.Between(100, config.height - 100); 
    const id = Phaser.Math.Between(1, 4);

    return { x, y, frame: `enemy${id}` };
  }

  static generate(scene, fires) {
    const { x, y, frame } = Enemy.generateAttributes();

    return new Enemy({
      scene, 
      fires,
      x, 
      y, 
      texture: 'enemy', 
      frame: frame,
      velocity: -250,
      bullet: {
        delay: 1000,
        texture: 'bullet',
        velocity: -500,
      },
      origin: { 
        x: 0, 
        y: 0.5 
      },
    });
  }

  init(data) {
    super.init(data);

    this.setOrigin(data.origin.x, data.origin.y);

    this.fires = data.fires || new Fires(this.scene);
    this.bullet = data.bullet;

    this.timer = this.scene.time.addEvent({
      delay: data.bullet.delay,
      loop: true,
      callback: this.fire,
      callbackScope: this,
    });
  }

  fire() {
    this.fires.createFire(this);
  }

  reset() {
    const { x, y, frame } = Enemy.generateAttributes();
    super.reset(x, y);
    
    this.setFrame(frame);
  }

  isDead() {
    return this.x < -this.width;
  }
}