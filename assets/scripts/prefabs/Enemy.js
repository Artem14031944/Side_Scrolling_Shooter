class Enemy extends Essence {
  static generateAttributes() {
    const x = config.width + 200;
    const y = Phaser.Math.Between(100, config.height - 100);
    
    const typeIndex = Phaser.Math.Between(0, enemyTypes.length - 1);
    const type = enemyTypes[typeIndex];

    return { 
      x, 
      y, 
      frame: type.frame,
      hp: type.hp,
      maxHp: type.hp,
      scoreValue: type.score,
    };
  }

  static generate(scene, fires) {
    const attrs = Enemy.generateAttributes();

    return new Enemy({
      scene, 
      fires,
      x: attrs.x, 
      y: attrs.y, 
      texture: 'enemy', 
      frame: attrs.frame,
      velocity: -250,
      hp: attrs.hp,
      maxHp: attrs.maxHp,
      scoreValue: attrs.scoreValue,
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
    
    this.hp = data.hp || 1;
    this.maxHp = data.maxHp || this.hp;
    this.scoreValue = data.scoreValue || 1;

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

  blink() {
    if (this.blinkTween) {
      this.blinkTween.stop();
    }

    this.blinkTween = this.scene.tweens.add({
      targets: this,
      alpha: 0.3,
      duration: 50,
      yoyo: true,
      repeat: 2,
      ease: 'Linear',
      onComplete: () => {
        this.alpha = 1; 
      }
    });
  }

  takeDamage(damage = 1) {
    this.hp -= damage;
    
    if (this.hp <= 0) {
      this.setAlive(false);
      this.emit('killed', this);
    } else {
      this.blink();
    }
  }

  reset() {
    const attrs = Enemy.generateAttributes();
    super.reset(attrs.x, attrs.y);
    
    this.setFrame(attrs.frame);
    this.hp = attrs.hp;
    this.maxHp = attrs.maxHp;
    this.scoreValue = attrs.scoreValue;
    this.alpha = 1;
    
    if (this.blinkTween) {
      this.blinkTween.stop();
      this.blinkTween = null;
    }
  }

  isDead() {
    return this.x < -this.width;
  }
}